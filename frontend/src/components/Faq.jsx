import { faq } from '../content';
import Section from './Section';
import Headline from './Headline';

export default function Faq({ as }) {
  return (
    <Section id="faq" tone="ink" atmosphere={{ reactive: false }}>
      <div className="shell faq">
        <div className="section-head">
          <p className="t-eyebrow">Questions</p>
          <Headline as={as} lines={['Good to know.']} className="t-h1" />
        </div>
        <div className="faq__list">
          {faq.map((f) => (
            <details key={f.q} className="faq__item">
              <summary className="t-h3">{f.q}<span className="faq__icon" aria-hidden="true" /></summary>
              <p className="t-lead reading">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
