import Link from 'next/link';
import { Ext } from '@/components/ui';
import NOTES from '@/content/notes.json';
import { COLS, LIVE, file, meta, ops, total } from '@/lib/site';

export const metadata = meta('protections.html', 'Pari en direct : protections comparées', 'Auto-exclusion, limites et constats de l’ANJ sur le pari en direct, opérateur par opérateur, avec les décisions officielles.');

const groups = Object.entries(LIVE).map(([id, [title, text]]) => ({ id, title, text, members: ops.filter(o => o.live === id) })).filter(g => g.members.length);

export default function Protections() {
  return (
    <article className="wrap page wide">
      <h1>Le pari en direct, opérateur par opérateur</h1>
      <p className="lead">Le direct enchaîne les décisions en quelques secondes. L’ANJ le range parmi les offres à risque accru de jeu excessif. Voici ce que ses décisions de janvier 2026 disent des protections de {ops.length} opérateurs.</p>
      <p>Source : les décisions du 22 janvier 2026 sur les plans d’actions contre le jeu excessif. Elles s’appuient en partie sur les déclarations des opérateurs. Un outil a pu changer depuis : vérifiez-le dans votre compte avant de jouer.</p>
      <p>Cette comparaison n’est pas exhaustive : elle porte sur {ops.length} des {total} opérateurs agréés par l’ANJ pour les paris sportifs. Ce choix est commercial. <Link href="/transparence.html">Conditions de référencement</Link></p>
      <p>Chaque décision contient d’autres remarques, favorables ou non. Nous résumons surtout ce qui touche au direct. Dans chaque groupe, l’ordre est alphabétique.</p>
      <nav className="jump" aria-label="Catégories">{groups.map(g => <a key={g.id} href={`#${g.id}`}>{g.title} ({g.members.length})</a>)}</nav>
      {groups.map(g => (
        <section key={g.id} className="level" id={g.id}>
          <div><h2>{g.title}</h2><p>{g.text}</p></div>
          <ul>{g.members.map(o => (
            <li key={o.domain}>
              <h3><Link href={`/${file(o)}`}>{o.brand}</Link></h3>
              <p>{o.liveNote}</p>
              <Ext href={o.decisionUrl}>Décision n° {o.decision} (PDF)</Ext>
            </li>
          ))}</ul>
        </section>
      ))}
      <h2 id="tableau">Les outils cités dans chaque décision</h2>
      <p>Lecture des décisions du 22 janvier 2026. Un tiret signifie que la décision n’en parle pas. Il ne veut pas dire que l’outil n’existe pas.</p>
      <div className="scrollx" role="region" aria-labelledby="tableau" tabIndex={0}>
        <table>
          <thead><tr><th scope="col">Opérateur</th>{COLS.map(c => <th key={c} scope="col">{c}</th>)}</tr></thead>
          <tbody>{ops.map(o => (
            <tr key={o.domain}><th scope="row"><Link href={`/${file(o)}`}>{o.brand}</Link></th>{NOTES[o.brand].table.map((c, k) => <td key={COLS[k]}>{c}</td>)}</tr>
          ))}</tbody>
        </table>
      </div>
      <p>« Tableau de bord » : une vue d’ensemble des dépôts, des mises et des pertes. « Retour comparatif » : la pratique du joueur située par rapport à un repère.</p>
      <h2>Ce que ce classement ne dit pas</h2>
      <p>Une auto-exclusion disponible ne rend pas le pari en direct sans danger. À l’inverse, un outil simplement suggéré peut avoir été créé depuis janvier. Les plans de ces {ops.length} opérateurs ont tous été approuvés sous réserve de prescriptions.</p>
      <h2>Trois réglages à chercher avant le premier pari</h2>
      <ul><li>Une option pour bloquer uniquement les paris en direct.</li><li>Un plafond de pertes, en plus du plafond de dépôt.</li><li>Une limite de temps, avec un rappel ou une déconnexion.</li></ul>
      <p>Si aucun n’existe, vous pouvez renoncer au direct ou <Link href="/ma-limite.html">écrire votre propre limite</Link>. Si vous n’arrivez plus à vous y tenir, <Link href="/aide.html">une aide gratuite existe</Link>.</p>
    </article>
  );
}
