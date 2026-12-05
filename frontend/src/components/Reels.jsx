import { copy, reels } from '../content';
import Section from './Section';
import Headline from './Headline';
import Reveal from './Reveal';
import ReelFrame from './ReelFrame';

export default function Reels({ as }) {
  return (
    <Section id="reels" tone="orange" wipe="iris" atmosphere={{ reactive: true }}>
      <div className="shell">
        <div className="section-head">
          <p className="t-eyebrow">Video &amp; creative</p>
          <Headline as={as} lines={[copy.reelsHeadline]} className="t-h1" />
          <p className="t-lead">{copy.reelsHint}</p>
        </div>
        <Reveal className="reels__row">
          {reels.map((r, i) => <ReelFrame key={r.id} reel={r} index={i} total={reels.length} />)}
        </Reveal>
      </div>
    </Section>
  );
}
