import Nav from './Nav';
import Close from './Close';

// Shell for the standalone section pages: nav, the page's section, then the booking close
export default function Page({ children }) {
  return (
    <>
      <Nav />
      <main className="page">
        {children}
        <Close />
      </main>
    </>
  );
}
