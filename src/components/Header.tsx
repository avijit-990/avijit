import { useEffect, useState } from 'react';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import GlowButton from './GlowButton';

const LINKS = [['about', 'About'], ['projects', 'Projects'], ['certificates', 'Certificates'], ['contact', 'Contact']];

export default function Header() {
  const [current, setCurrent] = useState('about');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(scrollY > 20);
      const seen = LINKS.filter(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? 1e9) < innerHeight * 0.4);
      setCurrent(seen.length ? seen[seen.length - 1][0] : 'about');
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  function flip() {
    const light = document.documentElement.classList.toggle('light');
    try { localStorage.setItem('portfolio-theme', light ? 'light' : 'obsidian'); } catch { /* private window */ }
  }

  return (
    <header className={scrolled || open ? 'top solid' : 'top'}>
      <div className="wrap">
        <a className="logo" href="#top" onClick={() => setOpen(false)}>AVIJIT</a>
        <nav id="menu" aria-label="Main" className={open ? 'open' : ''}>
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={current === id ? 'true' : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="only-phone" href="#resume" onClick={() => setOpen(false)}>Resume</a>
        </nav>
        <div className="tools">
          <button type="button" className="round" onClick={flip} aria-label="Switch between dark and light">
            <Sun className="sun" size={17} /><Moon className="moon" size={17} />
          </button>
          <span className="not-phone"><GlowButton icon={FileText} label="View resume" href="#resume" /></span>
          <button type="button" className="round only-phone" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
    </header>
  );
}
