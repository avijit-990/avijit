import { certificates, education, me, moreTraining, skills } from '../content';

export const PDF = 'Avijit-Karmokar-Resume.pdf';

export default function Resume({ canDownload }: { canDownload: boolean }) {
  return (
    <main className="resume-page">
      <nav className="resume-bar">
        <a href="#top">Back to portfolio</a>
        {canDownload && <a className="button" href={`${import.meta.env.BASE_URL}${PDF}`} download>Download PDF</a>}
      </nav>
      <article className="sheet">
        <header>
          <h1>{me.name}</h1>
          <p>Computer science student, Daffodil International University</p>
          <p className="reach">
            <span>{me.place}</span>
            <a href={`mailto:${me.email}`}>{me.email}</a>
            <span>{me.phone}</span>
            <a href="https://avijit.tech">avijit.tech</a>
            <a href={me.github}>github.com/avijit-990</a>
            <a href={me.linkedin}>linkedin.com/in/avijit-karmokar-rony8638</a>
          </p>
        </header>
        <section>
          <h2>Goal</h2>
          <p>{me.goal}</p>
        </section>
        <section>
          <h2>Education</h2>
          {education.map((e) => (
            <div className="row" key={e.what}>
              <h3>{e.what}</h3><span>{e.when}</span>
              <p>{e.where}{e.result && `, ${e.result}`}{e.level && `. ${e.level}.`}</p>
            </div>
          ))}
        </section>
        <section>
          <h2>Projects</h2>
          <div className="row">
            <h3><a href={`${me.github}/LocalShare-Web`}>LocalShare Web</a></h3><span>WebRTC, built with AI tools</span>
            <p>Sends files between two devices on the same Wi-Fi, in the browser. Devices pair with a six-digit code or QR code, files travel over a WebRTC data channel, and a WebSocket relay takes over if a direct connection fails.</p>
          </div>
          <div className="row">
            <h3><a href={`${me.github}/Department-Store-Management`}>Department store manager</a></h3><span>C, course project for CSE113</span>
            <p>Keeps stock, checks it before each sale, prints itemised bills and saves records to a binary file. Every number typed in is validated.</p>
          </div>
          <div className="row">
            <h3><a href={me.bdrisFigma}>BDRIS redesign</a></h3><span>Figma, UI design</span>
            <p>Redesigned the homepage and birth application form of Bangladesh's birth and death registration portal, for desktop and phone. Submitted to the national UI Design Challenge, December 2026.</p>
          </div>
        </section>
        <section>
          <h2>Certificates</h2>
          {certificates.map((c) => (
            <div className="row" key={c.title}>
              <h3><a href={c.links[0].url}>{c.title}</a></h3><span>{c.issuer}</span>
              <p>{c.detail}</p>
            </div>
          ))}
        </section>
        <section>
          <h2>More training</h2>
          <ul>{moreTraining.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>
        <section className="two">
          <div><h2>Skills</h2><p>{skills.join(', ')}</p></div>
          <div><h2>Languages</h2><p>Bengali (native), English (professional)</p></div>
        </section>
      </article>
    </main>
  );
}
