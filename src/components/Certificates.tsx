import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { certificates, type Certificate } from '../content';
import Modal from './Modal';

export default function Certificates() {
  const [shown, setShown] = useState<Certificate | null>(null);

  return (
    <section id="certificates" className="wrap section certs">
      <h2>Certificates</h2>
      <p className="sub">Every one links to its record on the issuer's own website</p>
      <ul>
        {certificates.map((c) => (
          <li key={c.title} className="card">
            <button type="button" className="thumb" aria-label={`Enlarge: ${c.title}`} onClick={() => setShown(c)}>
              <img src={c.image} width={c.size[0]} height={c.size[1]} alt="" loading="lazy" />
            </button>
            <h3>{c.title}</h3>
            <p className="issuer">{c.issuer}</p>
            <p>{c.detail}</p>
            <p className="checks">
              {c.links.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label}<ExternalLink size={13} aria-hidden="true" /></a>)}
            </p>
          </li>
        ))}
      </ul>
      <Modal open={!!shown} onClose={() => setShown(null)} title={shown?.title ?? 'Certificate'}>
        {shown && <img src={shown.image} width={shown.size[0]} height={shown.size[1]} alt={`${shown.title}, awarded to Avijit Karmokar`} />}
      </Modal>
    </section>
  );
}
