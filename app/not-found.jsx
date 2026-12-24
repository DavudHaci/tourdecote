import Link from 'next/link';

export const metadata = { title: 'Page introuvable', description: 'Cette page est introuvable.' };

export default function NotFound() {
  return (
    <article className="wrap page">
      <h1>Sortie de piste</h1>
      <p className="lead">Cette page n’existe pas ou a changé d’adresse.</p>
      <p><Link className="btn" href="/">Retour aux sites agréés</Link></p>
    </article>
  );
}
