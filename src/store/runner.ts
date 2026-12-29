// Runs department_store.c (compiled to WebAssembly) inside the browser.
//
// A C program waits for the keyboard, and a web page can't pause like that.
// So the page keeps the lines typed so far, and after each new line it runs
// the program again from the start with all of them. The program does the same
// thing every time, so the visitor sees one continuous session.

export type Piece = { text: string; typed: boolean };
export type Result = { pieces: Piece[]; ended: boolean; file: Uint8Array };

class NeedsInput extends Error {}
class Ended extends Error {}

export function run(program: WebAssembly.Module, lines: string[], savedFile: Uint8Array): Result {
  const pieces: Piece[] = [];
  const pending = lines.map((l) => new TextEncoder().encode(l + '\n'));
  const decode = new TextDecoder();
  let file = savedFile.slice();
  let ended = false;
  let nextFd = 4;
  const open = new Map<number, { pos: number }>();
  let memory: WebAssembly.Memory;
  const view = () => new DataView(memory.buffer);

  const add = (text: string, typed: boolean) => {
    const last = pieces[pieces.length - 1];
    if (last && last.typed === typed) last.text += text;
    else pieces.push({ text, typed });
  };

  // Walks the list of buffers that WASI passes to read and write calls.
  const buffers = (ptr: number, count: number) =>
    Array.from({ length: count }, (_, i) => {
      const at = view().getUint32(ptr + i * 8, true);
      const len = view().getUint32(ptr + i * 8 + 4, true);
      return new Uint8Array(memory.buffer, at, len);
    });

  const OK = 0, BAD_FD = 8, NOT_FOUND = 44;

  const wasi = {
    fd_write(fd: number, ptr: number, count: number, written: number) {
      let total = 0;
      for (const b of buffers(ptr, count)) {
        if (fd === 1 || fd === 2) add(decode.decode(b), false);
        else {
          const f = open.get(fd);
          if (!f) return BAD_FD;
          const grown = new Uint8Array(Math.max(file.length, f.pos + b.length));
          grown.set(file);
          grown.set(b, f.pos);
          file = grown;
          f.pos += b.length;
        }
        total += b.length;
      }
      view().setUint32(written, total, true);
      return OK;
    },
    fd_read(fd: number, ptr: number, count: number, read: number) {
      let total = 0;
      if (fd === 0) {
        const line = pending.shift();
        if (!line) throw new NeedsInput();
        add(decode.decode(line), true);
        let from = 0;
        for (const b of buffers(ptr, count)) {
          const part = line.subarray(from, from + b.length);
          b.set(part);
          from += part.length;
        }
        total = from;
      } else {
        const f = open.get(fd);
        if (!f) return BAD_FD;
        for (const b of buffers(ptr, count)) {
          const part = file.subarray(f.pos, f.pos + b.length);
          b.set(part);
          f.pos += part.length;
          total += part.length;
        }
      }
      view().setUint32(read, total, true);
      return OK;
    },
    fd_seek(fd: number, offset: bigint, whence: number, result: number) {
      const f = open.get(fd);
      if (!f) return 70; // not seekable: this is how C knows stdin and stdout are a terminal
      f.pos = Number(offset) + (whence === 1 ? f.pos : whence === 2 ? file.length : 0);
      view().setBigUint64(result, BigInt(f.pos), true);
      return OK;
    },
    fd_close(fd: number) {
      open.delete(fd);
      return OK;
    },
    fd_fdstat_get(fd: number, ptr: number) {
      const v = view();
      v.setUint8(ptr, fd < 3 ? 2 : fd === 3 ? 3 : 4); // terminal, folder or file
      v.setUint8(ptr + 1, 0);
      v.setUint16(ptr + 2, 0, true);
      v.setBigUint64(ptr + 8, 0xffffffffffffffffn, true);
      v.setBigUint64(ptr + 16, 0xffffffffffffffffn, true);
      return OK;
    },
    fd_fdstat_set_flags: () => OK,
    fd_prestat_get(fd: number, ptr: number) {
      if (fd !== 3) return BAD_FD;
      view().setUint32(ptr, 0, true);
      view().setUint32(ptr + 4, 1, true);
      return OK;
    },
    fd_prestat_dir_name(_fd: number, ptr: number) {
      view().setUint8(ptr, 46); // "."
      return OK;
    },
    path_open(
      _dir: number, _look: number, _path: number, _len: number, flags: number,
      _rights: bigint, _inherit: bigint, _fdflags: number, result: number,
    ) {
      const create = flags & 1, truncate = flags & 8;
      if (!create && file.length === 0) return NOT_FOUND;
      if (truncate) file = new Uint8Array();
      open.set(nextFd, { pos: 0 });
      view().setUint32(result, nextFd++, true);
      return OK;
    },
    proc_exit() {
      throw new Ended();
    },
  };

  const instance = new WebAssembly.Instance(program, { wasi_snapshot_preview1: wasi });
  memory = instance.exports.memory as WebAssembly.Memory;
  try {
    (instance.exports._start as () => void)();
    ended = true;
  } catch (e) {
    if (e instanceof Ended) ended = true;
    else if (!(e instanceof NeedsInput)) throw e;
  }
  return { pieces, ended, file };
}

// Writes products.dat in the exact layout the C program uses:
// an int count, then one 72-byte struct Product per item.
export function makeFile(products: [name: string, price: number, quantity: number][]): Uint8Array {
  const bytes = new Uint8Array(4 + products.length * 72);
  const v = new DataView(bytes.buffer);
  v.setInt32(0, products.length, true);
  products.forEach(([name, price, quantity], i) => {
    const at = 4 + i * 72;
    bytes.set(new TextEncoder().encode(name).slice(0, 49), at);
    v.setFloat64(at + 56, price, true);
    v.setInt32(at + 64, quantity, true);
  });
  return bytes;
}

export const SAMPLE_STOCK = makeFile([
  ['Miniket rice 5 kg', 420, 40],
  ['Soybean oil 2 L', 390, 24],
  ['Notebook 200 pages', 90, 120],
  ['LED bulb 12 W', 250, 35],
]);
