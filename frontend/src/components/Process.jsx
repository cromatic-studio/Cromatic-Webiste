import { copy, process } from '../content';
import Section from './Section';
import Headline from './Headline';
import Reveal from './Reveal';

export default function Process() {
  return (
    <Section id="process" tone="violet" wipe="edge" atmosphere={{ reactive: false }}>
      <div className="shell process">
        <div className="section-head">
          <p className="t-eyebrow">How we work</p>
          <Headline lines={copy.promise.split(/(?<=\.)\s+/)} className="t-h1" />
          <p className="t-lead reading">{copy.promiseSupport}</p>
        </div>
        <Reveal as="ol" className="process__steps">
          {process.map((s, i) => (
            <li key={s.n} className="process__step" data-reveal="card" style={{ '--i': i }}>
              <span className="t-eyebrow">{s.n}</span>
              <h3 className="t-h3">{s.title}</h3>
              <p className="reading">{s.desc}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
