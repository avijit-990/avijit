import { useState } from 'react';
import { Figma, Github, Maximize2, Terminal } from 'lucide-react';
import bdrisHome from '../assets/bdris-home.webp';
import bdrisPhone from '../assets/bdris-home-phone.webp';
import laptop from '../assets/localshare-laptop.webp';
import phone from '../assets/localshare-phone.webp';
import { me } from '../content';
import BdrisScreens from './BdrisScreens';
import Modal from './Modal';
import StoreDemo from './StoreDemo';

// Printed by the program itself for a sample sale.
const BILL = `============================================
           DEPARTMENT STORE
                SALES BILL
============================================
Product              Qty      Price      Total
--------------------------------------------
Miniket rice 5 kg    2        420.00     840.00
Notebook 200 pages   5        90.00      450.00
--------------------------------------------
GRAND TOTAL: 1290.00
============================================`;

function Tags({ list }: { list: string[] }) {
  return <ul className="tags">{list.map((t) => <li key={t}>{t}</li>)}</ul>;
}

function Code({ repo }: { repo: string }) {
  return <a href={`https://github.com/avijit-990/${repo}`} target="_blank" rel="noreferrer"><Github size={15} aria-hidden="true" />View code</a>;
}

export default function Projects() {
  const [open, setOpen] = useState<'design' | 'program' | null>(null);
  const close = () => setOpen(null);

  return (
    <section id="projects" className="wrap section">
      <h2>Projects</h2>
      <p className="sub">Things I've designed and built</p>
      <div className="projects">
        <article className="card main">
          <div className="shot devices">
            <img className="laptop" src={laptop} width="1376" height="1100" alt="LocalShare in a wide window, showing a QR code and a six-digit room code" />
            <img className="phone" src={phone} width="624" height="1280" alt="LocalShare in a phone-size window, showing two files received" />
          </div>
          <div className="copy">
            <h3>LocalShare Web</h3>
            <p>Sends files between two devices on the same Wi&#8209;Fi, straight from the browser. One device shows a code, the other joins, and there's nothing to install. I built it with AI coding tools.</p>
            <details>
              <summary>How it works</summary>
              <ul>
                <li>A small server introduces the two devices. The files then travel directly between them over WebRTC, in 256 KB pieces.</li>
                <li>The sender pauses whenever the buffer fills up, so a large file doesn't overload the browser.</li>
                <li>If no direct connection opens within four seconds, the transfer goes through the server instead.</li>
              </ul>
            </details>
            <Tags list={['WebRTC', 'File sharing', 'AI-assisted']} />
            <p className="links"><Code repo="LocalShare-Web" /></p>
          </div>
        </article>

        <article className="card">
          <button type="button" className="shot peek" onClick={() => setOpen('design')} aria-label="Open the BDRIS design">
            <img src={bdrisHome} width="1440" height="4209" alt="" />
            <span><img src={bdrisPhone} width="390" height="4404" alt="" loading="lazy" /></span>
          </button>
          <h3>BDRIS redesign</h3>
          <p>Bangladesh's birth and death registration portal, redesigned for computer and phone. Submitted to the national UI Design Challenge 2026.</p>
          <Tags list={['Figma', 'UI design', 'Bangla interface']} />
          <p className="links">
            <button type="button" onClick={() => setOpen('design')}><Maximize2 size={15} aria-hidden="true" />View design</button>
            <a href={me.bdrisFigma} target="_blank" rel="noreferrer"><Figma size={15} aria-hidden="true" />Open in Figma</a>
          </p>
        </article>

        <article className="card">
          <div className="shot"><pre>{BILL}</pre></div>
          <h3>Department store manager</h3>
          <p>My CSE113 course project. It keeps a shop's stock, prints itemised bills and saves everything to a file.</p>
          <Tags list={['C', 'Structs', 'File handling']} />
          <p className="links">
            <button type="button" onClick={() => setOpen('program')}><Terminal size={15} aria-hidden="true" />Try it live</button>
            <Code repo="Department-Store-Management" />
          </p>
        </article>
      </div>

      <Modal open={open === 'design'} onClose={close} title="BDRIS redesign" wide>
        <BdrisScreens />
      </Modal>

      <Modal open={open === 'program'} onClose={close} title="Department store manager">
        <StoreDemo />
        <ul className="notes">
          <li>This is the real C program, running in your browser with sample products. Try making a bill.</li>
          <li>It checks stock before every sale, and every number you type.</li>
          <li>Choose “Save and exit”, then run it again to see the saved stock.</li>
        </ul>
      </Modal>
    </section>
  );
}
