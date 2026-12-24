import Link from 'next/link';
import { file, games, publisher } from '@/lib/site';

export const Ext = ({ href, children }) => <a href={href} rel="noopener">{children}</a>;

export const Mail = () => <a href={`mailto:${publisher.email}`}>{publisher.email}</a>;

// Ligne de fiche : absente si la valeur manque.
export const Row = ({ label, value }) => value ? <><dt>{label}</dt><dd>{value}</dd></> : null;

// Bouton vers l'opérateur : lien d'affiliation s'il existe, sinon site officiel.
export function Cta({ op }) {
  if (!op.linkOut) return <p className="nolink">{op.domain} <span>sans lien*</span></p>;
  const ad = Boolean(op.affiliateUrl);
  return (
    <>
      {ad && <p className="adline"><b className="ad">Publicité</b></p>}
      <a className="go" href={ad ? op.affiliateUrl : op.landingUrl || `https://www.${op.domain}/`} rel={`${ad ? 'sponsored ' : ''}nofollow noopener`} target="_blank">
        Aller sur {op.brand}<span className="sr"> (nouvel onglet)</span>
      </a>
      <p className="dest">{op.domain}</p>
    </>
  );
}

export const OperatorCard = ({ op }) => (
  <li className="card-op">
    <h3><Link href={`/${file(op)}`}>{op.brand}</Link></h3>
    <p className="co">{op.company}</p>
    <p className="tags">{games(op).map(g => <span key={g}>{g}</span>)}</p>
    <div className="foot"><Cta op={op} /></div>
  </li>
);
