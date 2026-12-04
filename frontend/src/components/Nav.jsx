import Image from 'next/image';
import StartProject from './StartProject';

export default function Nav() {
  return (
    <header className="nav-wrap">
      <nav className="nav shell" aria-label="Main">
        <a href="#top" className="nav__logo">
          <Image src="/brand/logo-reversed.png" alt="Cromatic" width={148} height={40} priority />
        </a>
        <ul className="nav__links">
          <li><a href="#services">Services</a></li>
          <li><a href="#work">Work</a></li>
          <li><a href="#reels">Reels</a></li>
          <li><a href="#faq">FAQ</a></li>
        </ul>
        <StartProject variant="ivory" className="nav__cta" />
      </nav>
    </header>
  );
}
