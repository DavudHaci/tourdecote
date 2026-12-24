import Link from 'next/link';
import Consent, { CookieSettings } from '@/components/Consent';
import Nav from '@/components/Nav';
import { Ext } from '@/components/ui';
import { EXCLUSION, JIS, brand, cfg, domain, googleTagId, publisher } from '@/lib/site';
import './globals.css';

export const metadata = {
  metadataBase: new URL(`https://${domain}`),
  title: { template: `%s | ${brand}`, default: brand },
};

const FOOTER = [['transparence', 'Transparence'], ['controler-un-site', 'Contrôler un site'], ['ma-limite', 'Ma limite'], ['lexique', 'Lexique'], ['contact', 'Contact'], ['mentions-legales', 'Mentions légales'], ['vie-privee', 'Vie privée et cookies'], ['conditions', 'Conditions d’utilisation']];

// Texte et format imposés par l'arrêté du 11 juillet 2023 et son annexe (2°) :
// bandeau fixe en bas, fond jaune, capitales noires Roboto Bold, texte à gauche,
// au moins 15 % de la hauteur, logo du Gouvernement sur rectangle blanc. Ne pas modifier.
const Warning = () => (
  <aside className="warning" aria-label="Message de mise en garde">
    <a href={JIS} rel="noopener">
      <div className="txt">
        <p>LES JEUX D’ARGENT ET DE HASARD PEUVENT ÊTRE DANGEREUX : PERTES D’ARGENT, CONFLITS FAMILIAUX, ADDICTION…</p>
        <p>RETROUVEZ NOS CONSEILS SUR <span className="nb">JOUEURS-INFO-SERVICE.FR</span> (<span className="nb">09-74-75-13-13</span> - APPEL NON SURTAXÉ)</p>
      </div>
      {cfg.governmentLogo && <span className="gov"><img src={`/${cfg.governmentLogo}`} alt="Gouvernement" /></span>}
    </a>
  </aside>
);

export default function RootLayout({ children }) {
  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#contenu">Aller au contenu</a>
        <header className="wrap top">
          <Link className="logo" href="/">
            <svg viewBox="0 0 38 24" fill="none" strokeWidth="4" aria-hidden="true"><rect x="2" y="2" width="34" height="20" rx="10" stroke="#0a5cb8" /><path d="M19 22h7a10 10 0 0 0 10-10" stroke="#cf2a1e" /></svg>
            {brand}
          </Link>
          <Nav />
          <span className="adult">Interdit aux moins de 18 ans</span>
        </header>
        <main id="contenu">{children}</main>
        <footer><div className="wrap">
          <p><strong>Tous les liens sortants vers des sites de jeux mènent exclusivement à des opérateurs agréés par l’Autorité nationale des jeux (ANJ) et autorisés en France.</strong> {brand} informe et compare. Il n’organise aucun jeu et n’encaisse aucune mise.</p>
          <p>Jeux d’argent interdits aux moins de 18 ans. <Ext href={JIS}>Joueurs Info Service</Ext>, <a href="tel:+33974751313">09 74 75 13 13</a>. <Ext href={EXCLUSION}>Interdiction volontaire de jeux</Ext>. <Ext href="https://www.anj.fr/">Site de l’ANJ</Ext>.</p>
          <nav aria-label="Informations sur le site">
            {FOOTER.map(([page, text]) => <Link key={page} href={`/${page}.html`}>{text}</Link>)}
            {googleTagId && <CookieSettings />}
          </nav>
          <p>Site édité par {publisher.name}</p>
        </div></footer>
        <div className="dock">
          {googleTagId && <Consent tag={googleTagId} />}
          <Warning />
        </div>
      </body>
    </html>
  );
}
