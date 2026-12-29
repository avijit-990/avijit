import { useEffect, useState } from 'react';
import {
  ChevronRight, Copy, Figma, Github, GitBranch, Globe, Linkedin, Mail, MapPin, Palette, Terminal,
} from 'lucide-react';
import avatar from './assets/avatar.webp';
import { education, me } from './content';
import Certificates from './components/Certificates';
import CodeBox from './components/CodeBox';
import GlowButton from './components/GlowButton';
import Header from './components/Header';
import ParticleNetwork from './components/ParticleNetwork';
import Projects from './components/Projects';
import Resume from './components/Resume';

const canDownload = import.meta.env.MODE !== 'artifact';

const STACK = [
  [Terminal, 'C', '#60a5fa'], [Globe, 'HTML5', '#fb923c'], [Palette, 'CSS3', '#818cf8'],
  [Figma, 'Figma', '#f472b6'], [GitBranch, 'Git & GitHub', '#a1a1aa'],
] as const;

function CopyEmail() {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle');
  async function copy() {
    try { await navigator.clipboard.writeText(me.email); setState('done'); } catch { setState('failed'); }
    setTimeout(() => setState('idle'), 2500);
  }
  return (
    <button type="button" className="button" onClick={copy} aria-live="polite">
      <Copy size={16} aria-hidden="true" />
      {state === 'done' ? 'Email copied' : state === 'failed' ? 'Select the address to copy it' : 'Copy email'}
    </button>
  );
}

function Background() {
  return (
    <div className="backdrop" aria-hidden="true">
      <span className="glow-a" /><span className="glow-b" /><span className="glow-c" />
      <ParticleNetwork />
    </div>
  );
}

export default function App() {
  const [showResume, setShowResume] = useState(false);
  useEffect(() => {
    const read = () => {
      const on = location.hash === '#resume';
      setShowResume(on);
      if (on) scrollTo(0, 0);
    };
    read();
    addEventListener('hashchange', read);
    return () => removeEventListener('hashchange', read);
  }, []);

  if (showResume) return <><Background /><Resume canDownload={canDownload} /></>;

  return (
    <>
      <Background />
      <Header />
      <main id="top">
        <section id="about" className="wrap hero">
          <div className="who">
            <div className="avatar"><img src={avatar} width="480" height="480" alt="Avijit Karmokar" fetchPriority="high" /></div>
            <div>
              <div className="tagline">
                <p className="badge">DIU CSE student<i /></p>
                <p className="place"><MapPin size={16} aria-hidden="true" />Dhaka, Bangladesh</p>
              </div>
              <h1>Hi, I'm {me.name}.</h1>
              <p className="intro">{me.intro}</p>
              <p className="actions">
                <a className="button" href="#projects">View work<ChevronRight size={16} aria-hidden="true" /></a>
                <a className="button dark" href="#contact">Contact</a>
              </p>
            </div>
          </div>
          <CodeBox />
        </section>

        <section className="wrap section">
          <h2>Tech stack</h2>
          <ul className="stack">
            {STACK.map(([Icon, name, colour]) => <li key={name}><Icon size={17} color={colour} aria-hidden="true" />{name}</li>)}
          </ul>
        </section>

        <Projects />

        <Certificates />

        <section className="wrap section">
          <h2>Education</h2>
          <ol className="card education">
            {education.map((e) => (
              <li key={e.what}>
                <span>{e.when}</span>
                <h3>{e.what}</h3>
                {e.level && <p className="level">{e.level}</p>}
                <p>{e.where}</p>
                {e.result && <strong>{e.result}</strong>}
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap section goal">
          <h2>My goal</h2>
          <p>{me.goal}</p>
        </section>

        <section id="contact" className="wrap section contact">
          <div className="card">
            <h2>Get in touch</h2>
            <p>Email is the best way to reach me about scholarships, competitions or a project.</p>
            <a className="email" href={`mailto:${me.email}`}><Mail aria-hidden="true" />{me.email}</a>
            <CopyEmail />
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <p>© 2026 Avijit Karmokar</p>
          <div className="social">
            <GlowButton icon={Github} label="GitHub" href={me.github} />
            <GlowButton icon={Linkedin} label="LinkedIn" href={me.linkedin} />
          </div>
          <a className="logo" href="#top">AVIJIT</a>
        </div>
      </footer>
    </>
  );
}
