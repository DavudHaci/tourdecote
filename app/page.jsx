import Link from 'next/link';
import AddressCheck from '@/components/AddressCheck';
import Velodrome from '@/components/Velodrome';
import { Ext, OperatorCard } from '@/components/ui';
import { CAP, NOTE, REGISTER, brand, checked, horseOps, known, many, meta, money, names, noLinkNote, noLinkOps, ops, total, word } from '@/lib/site';

export const metadata = meta('', 'Sites de paris sportifs agréés ANJ et coût réel d’un pari', `${word} opérateurs de paris sportifs agréés en France, leurs protections et un simulateur du coût réel des paris. 18+.`);

export default function Home() {
  return (
    <>
      <section className="hero"><div className="wrap">
        <div className="intro">
          <h1>{word} sites de paris sportifs agréés en France, et ce qu’un pari coûte vraiment</h1>
          <div>
            <p>{brand} présente {ops.length} des {total} opérateurs agréés par l’Autorité nationale des jeux (ANJ) pour les paris sportifs. Nous ne prenons aucun pari. <strong>Interdit aux moins de 18 ans.</strong></p>
            <a className="btn" href="#sites">Voir les {ops.length} opérateurs</a>
          </div>
        </div>
        <Velodrome />
        <p className="caption">À chaque tour, tout ce qui reste est remisé. Chaque couloir montre la somme moyenne restante. C’est un calcul théorique : un parieur réel peut perdre bien plus, et jusqu’à la totalité.</p>
        <p className="caption">Pourquoi 85&nbsp;%&nbsp;? En ligne, la part reversée aux parieurs est <Ext href={CAP}>plafonnée à 85 % en moyenne</Ext>, par an et par opérateur. Elle était de 84,67&nbsp;% en 2025 (<Ext href={NOTE}>note de l’ANJ</Ext>). Un match donné peut s’en écarter. <Link href="/lire-une-cote.html">Voir le calcul</Link></p>
      </div></section>

      <section className="checker"><div className="wrap">
        <div>
          <h2>Un doute sur une adresse&nbsp;?</h2>
          <p>Copiez l’adresse du site. Nous la comparons à notre relevé du registre de l’ANJ, sans l’envoyer nulle part.</p>
        </div>
        <AddressCheck date={checked} sites={known} />
      </div></section>

      <section className="wrap" id="sites">
        <div className="head2">
          <h2>{word} opérateurs agréés pour les paris sportifs</h2>
          <p>Au {checked}, l’ANJ a agréé {total} opérateurs de paris sportifs en ligne. Nous en présentons {ops.length}, par ordre alphabétique. La liste complète est dans le <Ext href={REGISTER}>registre officiel</Ext>.</p>
          <p>{money} <Link href="/transparence.html">Conditions de référencement</Link></p>
          <p>Touchez le nom d’un opérateur pour ouvrir sa page d’information.</p>
        </div>
        <ul className="cards">{ops.map(op => <OperatorCard key={op.domain} op={op} />)}</ul>
        {horseOps.length > 0 && <p className="caption">{names(horseOps)} {many(horseOps, 'est aussi agréé', 'sont aussi agréés')} pour les paris hippiques. Ce site ne compare pas cette activité.{noLinkOps.length > 0 && ` ${noLinkNote}`}</p>}
      </section>

      <section className="tools"><div className="wrap">
        <Link className="full" href="/protections.html"><h2>Le pari en direct, opérateur par opérateur</h2><p>En janvier 2026, l’ANJ a examiné les outils de protection des opérateurs. Nous avons lu les décisions sur ces {ops.length} sites et relevé ce qu’elles disent du direct.</p><span>Comparer les protections</span></Link>
        <Link href="/face-a-face.html"><h2>Un match, deux sites</h2><p>Saisissez les cotes de deux opérateurs et voyez lequel garde la plus grande part.</p><span>Ouvrir le face-à-face</span></Link>
        <Link href="/ma-limite.html"><h2>Ma limite, sur papier</h2><p>Décidez d’un plafond à froid, puis imprimez-le. Rien n’est enregistré.</p><span>Fixer ma limite</span></Link>
      </div></section>

      <section className="wrap refusals">
        <h2>Ce que vous ne trouverez pas ici</h2>
        <dl>
          <div><dt>Des notes sur cinq</dt><dd>Une étoile de plus ne dit pas pourquoi. Nous donnons des faits que vous pouvez contrôler.</dd></div>
          <div><dt>Des montants de bonus</dt><dd>Ils changent sans cesse et poussent à déposer plus que prévu. Lisez les conditions chez l’opérateur.</dd></div>
          <div><dt>Des pronostics</dt><dd>Personne ne connaît le résultat d’un match à l’avance. Ceux qui vendent des certitudes vous trompent.</dd></div>
          <div><dt>Des casinos en ligne</dt><dd>Machines à sous, roulette et blackjack en ligne contre de l’argent ne sont pas autorisés en France.</dd></div>
        </dl>
      </section>

      <section className="stop"><div className="wrap">
        <h2>Le jeu prend trop de place&nbsp;?</h2>
        <p className="phone"><a href="tel:+33974751313">09 74 75 13 13</a></p>
        <p>Joueurs Info Service répond tous les jours de 8 h à 2 h. L’appel est anonyme et non surtaxé. <Link href="/aide.html">Toutes les aides</Link></p>
      </div></section>
    </>
  );
}
