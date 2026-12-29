import { useState } from 'react';
import { Figma } from 'lucide-react';
import formDesktop from '../assets/bdris-form.webp';
import formPhone from '../assets/bdris-form-phone.webp';
import homeDesktop from '../assets/bdris-home.webp';
import homePhone from '../assets/bdris-home-phone.webp';
import { me } from '../content';

// The four screens submitted to the UI Design Challenge.
const PAGES = [
  {
    name: 'Homepage',
    desktop: { src: homeDesktop, height: 4209, alt: 'Redesigned BDRIS homepage in Bangla: four common needs, a status search, birth and death services, how to apply, required papers and fees' },
    phone: { src: homePhone, height: 4404, alt: 'The same homepage on a phone, with the four common needs first' },
    notes: [
      "It opens with what happened, such as “a child has been born”, so people don't need to know the name of the service.",
      'The papers and fees are listed before anyone starts to apply.',
      'Buttons for larger text and for Bangla or English sit at the top.',
    ],
  },
  {
    name: 'Application form',
    desktop: { src: formDesktop, height: 2481, alt: 'Birth registration form in Bangla: six steps on the left, name and birthplace fields in the middle, and tips on the right' },
    phone: { src: formPhone, height: 3746, alt: 'The same form on a phone, with a progress bar showing step 2 of 6' },
    notes: [
      "People can see all six steps and which one they're on.",
      'It shows how the name will appear on the certificate, in Bangla and English.',
      'If someone types Bangla in an English box, it explains the mistake and gives an example.',
    ],
  },
];

export default function BdrisScreens() {
  const [open, setOpen] = useState(0);
  const page = PAGES[open];

  return (
    <>
      <div className="switch">
        {PAGES.map((p, i) => (
          <button key={p.name} type="button" aria-pressed={i === open} onClick={() => setOpen(i)}>{p.name}</button>
        ))}
        <span>Scroll inside each screen to see all of it.</span>
      </div>
      <div className="screens" key={page.name}>
        <figure>
          <div className="page" tabIndex={0} role="group" aria-label={`${page.name} on a computer, scrollable`}>
            <img src={page.desktop.src} width="1440" height={page.desktop.height} alt={page.desktop.alt} />
          </div>
          <figcaption>On a computer</figcaption>
        </figure>
        <figure className="hand">
          <div className="page" tabIndex={0} role="group" aria-label={`${page.name} on a phone, scrollable`}>
            <img src={page.phone.src} width="390" height={page.phone.height} alt={page.phone.alt} />
          </div>
          <figcaption>On a phone</figcaption>
        </figure>
      </div>
      <ul className="notes">{page.notes.map((n) => <li key={n}>{n}</li>)}</ul>
      <div className="design-end">
        <p>This is my concept, not the official site.</p>
        <p className="links"><a href={me.bdrisFigma} target="_blank" rel="noreferrer"><Figma size={15} aria-hidden="true" />Open in Figma</a></p>
      </div>
    </>
  );
}
