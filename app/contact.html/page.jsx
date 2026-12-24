import Link from 'next/link';
import { Mail, Row } from '@/components/ui';
import { meta, publisher } from '@/lib/site';

export const metadata = meta('contact.html', 'Contact', 'Écrire à l’éditeur du site.');

export default function Contact() {
  return (
    <article className="wrap page">
      <h1>Nous écrire</h1>
      <p className="lead">Pour une correction, une question sur vos données ou un sujet professionnel.</p>
      <dl className="facts">
        <dt>E-mail</dt><dd><Mail /></dd>
        <Row label="Téléphone" value={publisher.phone} />
        <Row label="Courrier" value={publisher.address} />
      </dl>
      <p>Un retrait bloqué ou un pari contesté se règle avec l’opérateur, par écrit. Nous ne pouvons pas intervenir.</p>
      <p>Si le jeu vous met en difficulté, contactez plutôt <Link href="/aide.html">Joueurs Info Service</Link>.</p>
    </article>
  );
}
