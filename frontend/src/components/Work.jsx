import { copy, work } from '../content';
import Section from './Section';
import Headline from './Headline';
import Reveal from './Reveal';
import ProjectCard from './ProjectCard';

export default function Work({ as }) {
  return (
    <Section id="work" tone="ink" atmosphere={{ reactive: false }}>
      <div className="shell">
        <div className="section-head">
          <p className="t-eyebrow">Client and in-house projects</p>
          <Headline as={as} lines={[copy.workHeadline]} className="t-h1" />
        </div>
        <Reveal className="work__grid">
          {work.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </Reveal>
      </div>
    </Section>
  );
}
