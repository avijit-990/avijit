import { useEffect, useRef, useState, type FormEvent } from 'react';
import firstScreen from '../store/first-screen.json';
import { run, SAMPLE_STOCK, type Piece } from '../store/runner';
import programUrl from '../store/store.wasm?url';

const MENU = [
  ['1', 'Add product'],
  ['2', 'Update stock'],
  ['3', 'Show products'],
  ['4', 'Make a bill'],
  ['5', 'Save and exit'],
];

async function loadProgram() {
  if (programUrl.startsWith('data:')) {
    const raw = atob(programUrl.slice(programUrl.indexOf(',') + 1));
    return WebAssembly.compile(Uint8Array.from(raw, (c) => c.charCodeAt(0)));
  }
  return WebAssembly.compile(await (await fetch(programUrl)).arrayBuffer());
}

export default function StoreDemo() {
  const program = useRef<Promise<WebAssembly.Module> | null>(null);
  const screen = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState(['3']);
  const [file, setFile] = useState(SAMPLE_STOCK);
  const [pieces, setPieces] = useState<Piece[]>(firstScreen);
  const [ended, setEnded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [text, setText] = useState('');

  useEffect(() => {
    const el = screen.current;
    if (el) el.scrollTop = 0; // the bottom, because the list is reversed in CSS
  }, [pieces]);

  async function play(nextLines: string[], startFile: Uint8Array) {
    try {
      program.current ??= loadProgram();
      const result = run(await program.current, nextLines, startFile);
      setLines(nextLines);
      setPieces(result.pieces);
      setEnded(result.ended);
      setFile(result.ended ? result.file : startFile);
    } catch {
      program.current = null;
      setFailed(true);
    }
  }

  function send(e: FormEvent) {
    e.preventDefault();
    play([...lines, text], file);
    setText('');
  }

  const atMenu = pieces[pieces.length - 1]?.text.endsWith('Enter your choice: ');

  return (
    <div className="store">
      <div className="bar">
        <i /><i /><i />
        <span>department_store.c</span>
        <em>{ended ? 'Finished' : 'Running'}</em>
      </div>
      <div className="screen" ref={screen} tabIndex={0} role="log" aria-label="Program output">
        <pre>{pieces.map((p, i) => (p.typed ? <b key={i}>{p.text}</b> : <span key={i}>{p.text}</span>))}</pre>
      </div>
      {failed ? (
        <p className="store-note">The program couldn't start in this browser. The source code is on GitHub.</p>
      ) : ended ? (
        <div className="keys">
          <button type="button" onClick={() => play([], file)}>Run it again with the saved file</button>
          <button type="button" onClick={() => play(['3'], SAMPLE_STOCK)}>Reset the sample stock</button>
        </div>
      ) : (
        <>
          <form onSubmit={send}>
            <input id="store-line" aria-label="Type an answer for the program" placeholder="Type an answer" value={text} onChange={(e) => setText(e.target.value)} autoComplete="off" maxLength={48} />
            <button type="submit">Enter</button>
          </form>
          <div className="keys" aria-label="Menu shortcuts">
            {MENU.map(([key, label]) => (
              <button key={key} type="button" disabled={!atMenu} onClick={() => play([...lines, key], file)}>{label}</button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
