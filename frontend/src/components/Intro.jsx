import { intro } from '../content';
import Section from './Section';
import Headline from './Headline';
import Reveal from './Reveal';

export default function Intro() {
  return (
    <Section id="studio" tone="purple" wipe="edge" atmosphere={{ reactive: false }}>
      <div className="shell intro">
        <div className="intro__lead">
          <p className="t-eyebrow">{intro.eyebrow}</p>
          <Headline lines={intro.headline.split(/(?<=\.)\s+/)} className="t-display" />
        </div>
        <div className="intro__body">
          {intro.body.map((p) => <p key={p} className="t-lead">{p}</p>)}
          <Reveal as="ul" className="intro__pillars">
            {intro.pillars.map((p, i) => (
              <li key={p.title} data-reveal="card" style={{ '--i': i }}>
                <h3 className="t-h3">{p.title}</h3>
                <p>{p.desc}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
