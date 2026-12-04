import Image from 'next/image';
import { copy } from '../content';
import { CONTACT } from '../config';
import Section from './Section';
import Headline from './Headline';
import StartProject from './StartProject';

// Builds the contact links that have a value
function contactLinks({ email, phone, instagram, linkedin }) {
  return [
    email && { label: email, href: `mailto:${email}` },
    phone && { label: phone, href: `tel:${phone.replace(/[^+\d]/g, '')}` },
    instagram && { label: 'Instagram', href: instagram, external: true },
    linkedin && { label: 'LinkedIn', href: linkedin, external: true },
  ].filter(Boolean);
}

export default function Close({ contact = CONTACT }) {
  const links = contactLinks(contact);
  return (
    <Section id="close" tone="ivory" atmosphere={{ reactive: false }} className="close">
      <div className="shell close__inner">
        <Image src="/brand/logo-primary.png" alt="Cromatic" width={358} height={100} className="close__logo" />
        <Headline lines={[copy.closing]} className="t-h1" />
        <StartProject variant="gradient" />
        {links.length > 0 && (
          <ul className="close__contact">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{l.label}</a>
              </li>
            ))}
          </ul>
        )}
      </div>
      <footer className="shell close__footer">
        <p>© {new Date().getFullYear()} {copy.closeFooter}</p>
        <p>{copy.tagline}</p>
      </footer>
    </Section>
  );
}
