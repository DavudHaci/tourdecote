'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV = [['/#sites', 'Sites agréés'], ['/protections.html', 'Protections'], ['/face-a-face.html', 'Face-à-face'], ['/lire-une-cote.html', 'Lire une cote'], ['/vos-droits.html', 'Vos droits'], ['/aide.html', 'Aide']];

export default function Nav() {
  const path = usePathname();
  const current = href => (href === '/#sites' ? path === '/' || path.startsWith('/operateur-') : path === href);
  return (
    <nav aria-label="Navigation principale">
      {NAV.map(([href, text]) => <Link key={href} href={href} aria-current={current(href) ? 'page' : undefined}>{text}</Link>)}
    </nav>
  );
}
