import { copy, services } from '../content';
import Section from './Section';
import Headline from './Headline';
import Reveal from './Reveal';
import ServiceIcon from './ServiceIcon';
import { TONES } from './tones';

const lines = (s) => s.split(/(?<=\.)\s+/);

export default function Services({ as }) {
  return (
    <Section id="services" tone="ivory" wipe="diagonal" atmosphere={{ reactive: false }}>
      <div className="shell">
        <div className="section-head">
          <p className="t-eyebrow">What we do</p>
          <Headline as={as} lines={lines(copy.servicesHeadline)} className="t-h1" />
        </div>
        <Reveal className="services__grid">
          {services.map((s, i) => {
            const t = TONES[s.tone];
            const style = { '--i': i, '--panel-bg': `var(${t.bg})`, '--panel-fg': `var(${t.fg})`, '--panel-accent': `var(${t.accent})` };
            return (
              <article key={s.id} className={`service service--${s.tone}`} data-reveal="card" style={style}>
                <div className="service__top">
                  <span className="t-eyebrow">{s.id} / 06</span>
                  <ServiceIcon name={s.icon} />
                </div>
                <h3 className="t-h3 service__title">{s.title}</h3>
                <p className="service__desc">{s.desc}</p>
                <ul className="service__tags">
                  {s.tags.map((tag, j) => (
                    <li key={tag} className="tag" data-reveal="tag" style={{ '--i': j }}>{tag}</li>
                  ))}
                </ul>
                <details className="service__more">
                  <summary>What&apos;s included</summary>
                  <ul>{s.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
                </details>
              </article>
            );
          })}
        </Reveal>
      </div>
    </Section>
  );
}
