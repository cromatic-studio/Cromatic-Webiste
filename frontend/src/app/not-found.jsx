export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main className="section section--ink not-found">
      <div className="shell not-found__inner">
        <p className="t-eyebrow">Error 404</p>
        <h1 className="t-display">Page not found.</h1>
        <p className="t-lead reading">The page you were looking for has moved or never existed.</p>
        <a className="btn btn--gradient" href="/">Back to home</a>
      </div>
    </main>
  );
}
