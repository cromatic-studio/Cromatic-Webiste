import { tools } from '../content';
import Section from './Section';
import Headline from './Headline';
import Reveal from './Reveal';

export default function Tools() {
  return (
    <Section id="tools" tone="ivory" atmosphere={{ reactive: false }}>
      <div className="shell">
        <div className="section-head">
          <p className="t-eyebrow">Tools we use</p>
          <Headline lines={['The kit behind the work.']} className="t-h1" />
        </div>
        <Reveal className="tools__grid">
          {tools.map((g, i) => (
            <div key={g.group} className="tools__group" data-reveal="card" style={{ '--i': i }}>
              <h3 className="t-eyebrow tools__title">{g.group}</h3>
              <ul className="tools__list">
                {g.items.map((t, j) => <li key={t} className="tag" data-reveal="tag" style={{ '--i': j }}>{t}</li>)}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
