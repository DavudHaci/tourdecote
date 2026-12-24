import Link from 'next/link';
import { Ext } from '@/components/ui';
import { DISPUTE, STAKES, meta } from '@/lib/site';

export const metadata = meta('vos-droits.html', 'Mise refusée, retrait bloqué : vos droits', 'Refus de mise, réclamation et médiateur de l’ANJ : les étapes pour régler un litige avec un opérateur de paris.');

export default function VosDroits() {
  return (
    <article className="wrap page">
      <h1>Vos droits face à un opérateur</h1>
      <p className="lead">Mise refusée, retrait bloqué, pari annulé : voici ce que l’opérateur doit justifier et à qui vous adresser.</p>
      <h2>Peut-on refuser ou réduire votre mise&nbsp;?</h2>
      <p>En principe, non. L’ANJ considère qu’un opérateur qui propose au public des paris sportifs à cote ne peut pas refuser ou limiter les mises de certains joueurs sans motif légitime. Sa <Ext href={STAKES}>délibération n° 2021-C-01</Ext>, modifiée en juin 2026, cite notamment ces motifs :</p>
      <ul><li>la loi l’impose : joueur mineur, interdit de jeux, auto-exclu, ou plafond de mise du joueur atteint&nbsp;;</li><li>l’opérateur protège un joueur dont la pratique est excessive, par une mesure justifiée et proportionnée&nbsp;;</li><li>il dispose d’éléments sérieux sur une fraude ou un blanchiment&nbsp;;</li><li>le parieur est propriétaire, dirigeant ou salarié de l’opérateur, ou joue pour l’un d’eux&nbsp;;</li><li>le contrat signé avec l’organisateur interdit les paris des acteurs de la compétition&nbsp;;</li><li>un plafond général figure dans les conditions du site et s’applique à tous les parieurs sans discrimination.</li></ul>
      <p>C’est à l’opérateur de prouver que son motif est réel. De votre côté, conservez la preuve du refus.</p>
      <p>Une limite posée pour vous protéger n’est pas un litige à gagner. <Link href="/aide.html">Parlez-en à Joueurs Info Service</Link>.</p>
      <h2>Régler un litige, dans l’ordre</h2>
      <ol><li><strong>Écrivez au service client.</strong> Donnez la date, le numéro du pari ou du retrait et ce que vous demandez. Gardez une copie.</li>
      <li><strong>Attendez la réponse.</strong> Si elle ne vous convient pas, passez à l’étape suivante. Sans réponse, vous pouvez le faire 20 jours après l’envoi de votre réclamation.</li>
      <li><strong>Saisissez le médiateur de l’ANJ</strong> si le désaccord persiste. Joignez la preuve de votre première démarche. La procédure et l’adresse à jour sont sur la page <Ext href={DISPUTE}>« Litige avec un opérateur »</Ext>.</li></ol>
      <p>Le médiateur propose une solution, il ne l’impose pas. Vous pouvez toujours saisir un tribunal.</p>
      <h2>Ce que ces règles ne couvrent pas</h2>
      <p>Perdre un pari n’est pas un litige. Et sur un site non agréé, ni l’ANJ ni son médiateur ne peuvent garantir la restitution de votre argent. <Link href="/controler-un-site.html">Contrôlez l’adresse avant de vous inscrire</Link>.</p>
    </article>
  );
}
