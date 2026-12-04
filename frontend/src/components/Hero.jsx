import { copy, heroCards } from '../content';
import Section from './Section';
import Depth from './Depth';
import Headline from './Headline';
import StartProject from './StartProject';
import MarkCard from './MarkCard';

const [first, ...rest] = copy.tagline.split(' ');
const DEPTHS = [1, 1.6, 2.2];

export default function Hero() {
  return (
    <Section id="top" tone="ink" atmosphere={{ reactive: true }} className="hero">
      <div className="shell hero__grid">
        <Depth z={0.7} className="hero__copy">
          <p className="t-eyebrow hero__eyebrow">{copy.eyebrow}</p>
          <Headline as="h1" lines={[first, rest.join(' ')]} accentFrom={1} load className="t-display" />
          <p className="t-lead hero__lead reading">{copy.heroSentence}</p>
          <StartProject variant="gradient" />
        </Depth>
        <div className="hero__stack" aria-hidden="true">
          <Depth z={0.55}>
            {heroCards.map((c, i) => (
              <Depth key={c.id} z={DEPTHS[i]} tilt className={`hero__card hero__card--${i}`}>
                <MarkCard project={c} className="mark-card--word" />
              </Depth>
            ))}
          </Depth>
        </div>
      </div>
    </Section>
  );
}
