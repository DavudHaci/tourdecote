import Link from 'next/link';
import { Fragment } from 'react';
import { Cta, Ext } from '@/components/ui';
import NOTES from '@/content/notes.json';
import { COLS, LIVE, REGISTER, checked, file, games, meta, money, noLinkNote, ops } from '@/lib/site';

// Une page par opérateur, même plan et mêmes rubriques pour tous.
export const dynamicParams = false;
export const generateStaticParams = () => ops.map(o => ({ slug: file(o) }));

const find = slug => ops.findIndex(o => file(o) === slug);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { brand } = ops[find(slug)];
  return meta(slug, `${brand} : agrément ANJ et protections`, `${brand} : société agréée, jeux autorisés, adresses officielles et constat de l’ANJ sur le pari en direct. 18+.`);
}

const DETECT = {
  trop: 'L’ANJ juge encore trop limité le nombre de joueurs repérés, compte tenu de la taille de l’opérateur.',
  limite: 'L’ANJ relève un nombre limité de joueurs repérés, compte tenu de la taille de l’opérateur.',
  coherent: 'L’ANJ relève un nombre de joueurs repérés cohérent avec la taille de l’opérateur.',
};

const Items = ({ of }) => <ul>{of.map(x => <li key={x}>{x}</li>)}</ul>;

export default async function Operator({ params }) {
  const i = find((await params).slug), o = ops[i], n = NOTES[o.brand];
  const prev = ops[(i + ops.length - 1) % ops.length], next = ops[(i + 1) % ops.length];
  const same = ops.filter(x => x !== o && x.live === o.live);
  return (
    <article className="wrap page wide">
      <p className="back"><Link href="/#sites">Retour à la liste</Link></p>
      <div className="op">
        <div className="ophead">
          <h1>{o.brand}</h1>
          <p className="lead">{o.company} est agréée par l’ANJ pour les paris sportifs en ligne{o.poker && ' et pour le poker'}. Son site de paris sportifs est {o.domain}.</p>
        </div>
        <aside className="opside" aria-label={`Accès au site de ${o.brand}`}>
          <Cta op={o} />
          <p className="note">{o.affiliateUrl ? money : o.linkOut ? 'Ce lien n’est pas rémunéré à ce jour.' : noLinkNote}</p>
          <p className="note"><strong>Interdit aux moins de 18 ans.</strong></p>
        </aside>
        <div className="optext">
          <h2>Agrément et adresses</h2>
          <dl className="fiche">
            <dt>Société agréée</dt><dd>{o.company}</dd>
            <dt>Jeux agréés en ligne</dt><dd>{[...games(o), ...(o.horse ? ['Paris hippiques (non comparés ici)'] : [])].join(', ')}</dd>
            <dt>Adresse des paris sportifs</dt><dd>{o.domain}{o.redirectsTo && `, qui renvoie vers ${o.redirectsTo} (constat du ${checked})`}</dd>
            {o.otherDomains.length > 0 && <><dt>Autres adresses de la société au registre</dt><dd>{o.otherDomains.join(', ')}</dd></>}
            <dt>Source</dt><dd><Ext href={REGISTER}>Registre des opérateurs de l’ANJ</Ext>, relevé du {checked}</dd>
          </dl>
          <h2>Protection sur le pari en direct</h2>
          <p><strong>{LIVE[o.live][0]} (décision de janvier 2026).</strong> {o.liveNote}</p>
          <p><Ext href={o.decisionUrl}>Lire la décision de l’ANJ n° {o.decision} (PDF)</Ext></p>
          <p>{same.length > 0 && <>Nous avons classé dans le même groupe : {same.map((x, k) => <Fragment key={x.domain}>{k > 0 && (k === same.length - 1 ? ' et ' : ', ')}<Link href={`/${file(x)}`}>{x.brand}</Link></Fragment>)}. </>}Un outil a pu changer depuis cette décision. Vérifiez-le dans votre compte avant de jouer.</p>
          <p><Link href="/protections.html">Comparer les {ops.length} opérateurs</Link></p>
          <h2>Ce que l’ANJ dit de {o.brand}</h2>
          <p>Résumé de la même décision, rendue le 22 janvier 2026. Elle s’appuie en partie sur les déclarations de l’opérateur. L’ANJ a approuvé son plan d’actions sous réserve de prescriptions, comme ceux des 14 autres opérateurs examinés.</p>
          <dl className="grid5">{COLS.map((c, k) => <div key={c}><dt>{c}</dt><dd>{n.table[k] === '–' ? 'Non mentionné' : n.table[k]}</dd></div>)}</dl>
          <h3>Outils pour le joueur</h3><Items of={n.tools} />
          <h3>Repérage et accompagnement</h3><Items of={[...n.support, ...(n.detect ? [DETECT[n.detect]] : [])]} />
          <h3>Protection des mineurs</h3><p>{n.minors}</p>
          <h3>Points à améliorer</h3><Items of={n.asks} />
          <h2>Avant d’ouvrir un compte</h2>
          <ul>
            <li>Le nom de domaine doit être exactement {o.domain}{o.redirectsTo && ` ou ${o.redirectsTo}`}, précédé ou non de « www. ». Un tiret ou un mot collé au nom, ou une autre fin d’adresse, signale un autre site. <Link href="/controler-un-site.html">Contrôler un site</Link></li>
            <li>Décidez d’abord de la somme que vous pouvez perdre. <Link href="/ma-limite.html">Fixer ma limite</Link></li>
            <li>En cas de mise refusée ou de retrait bloqué, un médiateur existe. <Link href="/vos-droits.html">Connaître vos droits</Link></li>
          </ul>
        </div>
      </div>
      <nav className="pager" aria-label="Autres opérateurs">
        <Link href={`/${file(prev)}`} rel="prev"><span>Précédent</span>{prev.brand}</Link>
        <Link href={`/${file(next)}`} rel="next"><span>Suivant</span>{next.brand}</Link>
      </nav>
    </article>
  );
}
