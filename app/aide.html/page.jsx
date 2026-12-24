import { Ext } from '@/components/ui';
import { EXCLUSION, JIS, meta } from '@/lib/site';

export const metadata = meta('aide.html', 'Aide aux joueurs', 'Joueurs Info Service, interdiction volontaire et moyens de faire une pause.');

export default function Aide() {
  return (
    <article className="wrap page">
      <h1>Ralentir, s’arrêter, se faire aider</h1>
      <p className="lead">Demander de l’aide ne vous engage à rien. Un proche peut aussi appeler.</p>
      <h2>Parler à quelqu’un</h2><p className="phone"><a href="tel:+33974751313">09 74 75 13 13</a></p><p>Joueurs Info Service, tous les jours de 8 h à 2 h. Appel anonyme et non surtaxé. Informations et contacts près de chez vous sur <Ext href={JIS}>joueurs-info-service.fr</Ext>.</p>
      <h2>Bloquer l’accès aux jeux</h2><p>L’<Ext href={EXCLUSION}>interdiction volontaire de jeux</Ext> se demande à l’ANJ. Elle couvre les sites agréés, les casinos, les clubs de jeux et les jeux de la FDJ et du PMU avec compte. Sa durée minimale est de trois ans. La demande est personnelle. Seul un tuteur, avec justificatif, peut la faire pour une autre personne.</p>
      <h2>Faire une pause</h2><p>Dans votre compte joueur, cherchez les réglages de jeu responsable. Vous pouvez baisser vos plafonds, suspendre l’accès ou demander la fermeture. Coupez aussi les notifications.</p>
      <h2>Posez-vous ces questions</h2><ul><li>Ai-je déjà caché une perte à quelqu’un&nbsp;?</li><li>Ai-je misé plus pour retrouver la même sensation&nbsp;?</li><li>Ai-je repoussé une facture à cause d’un pari&nbsp;?</li><li>Suis-je tendu quand je ne peux pas jouer&nbsp;?</li></ul><p>Un seul « oui » suffit pour appeler.</p>
      <h2>Pour les moins de 18 ans</h2><p>La loi interdit de leur vendre ou de leur offrir des jeux d’argent. Gardez vos identifiants pour vous et ne laissez pas un compte ouvert sur un appareil partagé.</p>
    </article>
  );
}
