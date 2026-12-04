// The guide's abstract mark card: monogram in ink on a brand-colour fill; labels sit on top so stacked cards never hide them
export default function MarkCard({ project, label, className = '' }) {
  return (
    <div className={`mark-card mark-card--${project.tone} ${className}`.trim()}>
      <div className="mark-card__top">
        <span className="t-eyebrow mark-card__label">{label ?? project.id}</span>
        <span className="t-eyebrow mark-card__label">{project.category}</span>
      </div>
      <span className="mark-card__mono">{project.monogram}</span>
    </div>
  );
}
