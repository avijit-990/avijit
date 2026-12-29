import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Code2, Play, Sparkles, Terminal } from 'lucide-react';
import { skills } from '../content';

// The code box from the first version of the site: edit main.c, run it, or use the CLI.
const CODE = `#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    printf("Welcome to Avijit's portfolio.\\n");
    return 0;
}`;

type Line = { kind: 'typed' | 'text' | 'error' | 'good'; text: string };

// Understands a main() made of printf lines with plain text, and says so when it meets anything else.
function runMain(code: string): Line[] {
  if (!/int\s+main\s*\(/.test(code)) return [{ kind: 'error', text: "main.c: error: there is no main() function" }];
  let out = '';
  let exit = '0';
  const lines = code.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    const print = line.match(/^printf\s*\(\s*"((?:[^"\\]|\\.)*)"\s*\)\s*(;?)$/);
    const done = line.match(/^return\s+(\d+)\s*;$/);
    if (print && !print[2]) return [{ kind: 'error', text: `main.c:${i + 1}: error: expected ';' at the end of the line` }];
    if (print && /(^|[^%])%[^%]/.test(print[1])) return [{ kind: 'error', text: `main.c:${i + 1}: this box only prints plain text, without values such as %d` }];
    if (print) out += print[1].replace(/\\(.)/g, (_, c) => (c === 'n' ? '\n' : c === 't' ? '    ' : c)).replace(/%%/g, '%');
    else if (done) { exit = done[1]; break; }
    else if (line && !/^(#include\s*<\w+\.h>|int\s+main\s*\((void)?\)\s*\{?|[{}]|\/\/.*)$/.test(line))
      return [{ kind: 'error', text: `main.c:${i + 1}: this box only runs printf lines. Real C programs are under Projects.` }];
  }
  return [
    ...out.replace(/\n$/, '').split('\n').map((text): Line => ({ kind: 'text', text })),
    { kind: 'good', text: `Process finished with exit code ${exit}.` },
  ];
}

const COMMANDS: Record<string, string> = {
  help: `Commands:
  about      who I am
  projects   what I have built
  skills     what I work with
  contact    go to the contact section
  neofetch   system summary
  clear      empty the screen`,
  about: 'CSE student at Daffodil International University.\nFocus: C programming, HTML and CSS.',
  projects: '1. LocalShare Web\n2. BDRIS redesign\n3. Department store manager',
  skills: skills.join('\n'),
  contact: 'Going to the contact section...',
  neofetch: `  /\\_/\\     avijit@diu
 ( o.o )    ----------
  > ^ <     Host: Daffodil International University
            Focus: C, HTML, CSS
            Shell: Interactive CLI
            Uptime: Infinite Dev Spirit`,
};
const PROMPT = 'avijit@terminal:~$';

export default function CodeBox() {
  const [tab, setTab] = useState<'code' | 'output' | 'cli'>('code');
  const [code, setCode] = useState('');
  const [output, setOutput] = useState<Line[]>([]);
  const [history, setHistory] = useState<Line[]>([{ kind: 'text', text: "Type 'help' to see the commands." }]);
  const [input, setInput] = useState('');
  const typing = useRef(0);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setCode(CODE);
    let shown = 0;
    typing.current = window.setInterval(() => {
      setCode(CODE.slice(0, ++shown));
      if (shown >= CODE.length) clearInterval(typing.current);
    }, 14);
    return () => clearInterval(typing.current);
  }, []);

  function edit(text: string) {
    clearInterval(typing.current);
    setCode(text);
  }

  function runCode() {
    // Pressed before the typing finished: run the whole program.
    const source = CODE.startsWith(code) ? CODE : code;
    edit(source);
    setOutput([{ kind: 'typed', text: '$ gcc main.c -o main && ./main' }, ...runMain(source)]);
    setTab('output');
  }

  function command(text: string) {
    const name = text.trim().toLowerCase();
    if (!name) return;
    setInput('');
    if (name === 'clear') return setHistory([]);
    const reply: Line = Object.hasOwn(COMMANDS, name)
      ? { kind: 'text', text: COMMANDS[name] }
      : { kind: 'error', text: `Command '${name}' not found. Type 'help'.` };
    setHistory((h) => [...h, { kind: 'typed', text: `${PROMPT} ${name}` }, reply]);
    if (name === 'contact') setTimeout(() => document.getElementById('contact')?.scrollIntoView(), 400);
  }

  const lines = (list: Line[]) => <pre>{list.map((l, i) => <span key={i} className={l.kind}>{l.text + '\n'}</span>)}</pre>;

  return (
    <div className="codebox">
      <div className="bar">
        <i /><i /><i />
        <div className="tabs">
          <button type="button" aria-pressed={tab === 'code'} onClick={() => setTab('code')}><Code2 size={13} aria-hidden="true" />main.c</button>
          <button type="button" aria-pressed={tab === 'output'} onClick={() => setTab('output')}><Sparkles size={13} aria-hidden="true" />Output</button>
          <button type="button" aria-pressed={tab === 'cli'} onClick={() => setTab('cli')}><Terminal size={13} aria-hidden="true" />CLI</button>
        </div>
      </div>
      <div className="body">
        {tab === 'code' && (
          <>
            <textarea aria-label="C code, you can edit it" value={code} onChange={(e) => edit(e.target.value)} rows={8} spellCheck={false} autoCapitalize="off" autoCorrect="off" />
            <button type="button" className="run" onClick={runCode}><Play size={13} fill="currentColor" aria-hidden="true" />Run main.c</button>
          </>
        )}
        {tab === 'output' && (
          <>
            <div className="lines" role="log">{output.length ? lines(output) : <p>Nothing has run yet.</p>}</div>
            <button type="button" className="run" onClick={runCode}><Play size={13} fill="currentColor" aria-hidden="true" />{output.length ? 'Run again' : 'Run main.c'}</button>
          </>
        )}
        {tab === 'cli' && (
          <>
            <div className="lines newest" role="log">{lines(history)}</div>
            <div className="chips">
              {['help', 'about', 'skills', 'neofetch', 'clear'].map((c) => <button key={c} type="button" onClick={() => command(c)}>{c}</button>)}
            </div>
            <form onSubmit={(e: FormEvent) => { e.preventDefault(); command(input); }}>
              <label htmlFor="cli-line">{PROMPT}</label>
              <input id="cli-line" value={input} onChange={(e) => setInput(e.target.value)} placeholder="help" autoComplete="off" autoCapitalize="off" maxLength={40} />
            </form>
          </>
        )}
      </div>
    </div>
  );
}
