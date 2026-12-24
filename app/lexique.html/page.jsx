import { meta } from '@/lib/site';

export const metadata = meta('lexique.html', 'Lexique du pari sportif', 'Onze mots du pari sportif définis simplement.');

const TERMS = [
  ['Agrément', 'Autorisation donnée par l’ANJ à un opérateur pour un type de jeu précis.'],
  ['Combiné', 'Pari unique réunissant plusieurs sélections. Une seule erreur le fait perdre.'],
  ['Cote', 'Nombre par lequel la mise est multipliée si le pari gagne.'],
  ['Crédit de jeu', 'Somme offerte qui sert à parier. En général, la mise offerte n’est pas rendue avec le gain.'],
  ['Interdiction volontaire', 'Démarche auprès de l’ANJ qui ferme l’accès aux jeux concernés pour trois ans au minimum.'],
  ['Marge', 'Écart entre ce qui est misé et ce qui revient en moyenne aux parieurs.'],
  ['Mise', 'Somme engagée sur un pari. Elle peut être perdue en totalité.'],
  ['Pari en direct', 'Pari pris pendant la rencontre. Son rythme rapide favorise les décisions impulsives.'],
  ['Plafond', 'Limite que le joueur fixe dans son compte pour ses dépôts et ses mises, et aussi pour ses pertes à partir de 2027.'],
  ['Retour théorique', 'Part des mises rendue en moyenne aux parieurs, calculée à partir des cotes.'],
  ['Se refaire', 'Miser pour récupérer une perte. C’est l’un des premiers signes d’un jeu à risque.'],
];

export default function Lexique() {
  return (
    <article className="wrap page">
      <h1>Les mots du pari sportif</h1>
      <p className="lead">Des définitions courtes, y compris pour les termes que la publicité explique mal.</p>
      <dl className="lexicon">{TERMS.map(([word, text]) => <div key={word}><dt>{word}</dt><dd>{text}</dd></div>)}</dl>
    </article>
  );
}
