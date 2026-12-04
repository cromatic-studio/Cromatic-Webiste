import Image from 'next/image';
import MarkCard from './MarkCard';
import LivePreview from './LivePreview';

const KIND = { client: 'Client project', internal: 'In-house project' };
const STATUS = { completed: ['Completed', 'tag--done'], 'in-progress': ['In progress', 'tag--progress'] };

export default function ProjectCard({ project: p, index = 0 }) {
  const status = STATUS[p.status];
  return (
    <article className="project" data-reveal="card" style={{ '--i': index }}>
      <div className="project__meta">
        <span className="t-eyebrow">{p.id}</span>
        <span className="tag">{KIND[p.kind]}</span>
        {status && <span className={`tag ${status[1]}`}>{status[0]}</span>}
      </div>
      {p.capture ? (
        <LivePreview project={p} />
      ) : p.image ? (
        <div className="frame frame--16x10">
          <div className="frame__bar" aria-hidden="true"><i /><i /><i /></div>
          <div className="frame__shot">
            <Image src={`/${p.image}`} alt={p.imageAlt} width={1600} height={1000} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" />
          </div>
        </div>
      ) : (
        <MarkCard project={p} />
      )}
      <p className="t-eyebrow project__cat">{p.category}</p>
      <h3 className="t-h3">{p.name}</h3>
      <p className="project__desc">{p.desc}</p>
      {p.url && (
        <a className="project__link" href={p.url} target="_blank" rel="noopener noreferrer">
          Visit site <span aria-hidden="true">↗</span>
          <span className="sr-only"> {p.name}, opens in a new tab</span>
        </a>
      )}
    </article>
  );
}
