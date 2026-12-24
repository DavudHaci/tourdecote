import Link from 'next/link';
import { Ext } from '@/components/ui';
import { REGISTER, meta } from '@/lib/site';

export const metadata = meta('controler-un-site.html', 'Contrôler un site de paris', 'Adresse, registre de l’ANJ et mentions légales : repérer un site de paris illégal.');

export default function ControlerUnSite() {
  return (
    <article className="wrap page">
      <h1>Contrôler un site avant de s’inscrire</h1>
      <p className="lead">Un site illégal peut copier un logo, un nom et même une mention de l’ANJ. Son adresse, elle, se vérifie.</p>
      <h2>Regardez l’adresse en partant de la fin</h2>
      <p>Ce qui compte se trouve juste avant la première barre oblique. Dans <code>exemple.fr.promo-paris.com/accueil</code>, le vrai site est <code>promo-paris.com</code>, pas <code>exemple.fr</code>.</p>
      <h2>Cherchez-la dans le registre</h2>
      <p>Le <Ext href={REGISTER}>registre de l’ANJ</Ext> indique les adresses autorisées, la société responsable et les jeux concernés. Un agrément pour le poker ne permet pas de proposer des paris sportifs. Notre <Link href="/#check">contrôle rapide</Link> aide à repérer une erreur, mais le registre reste la référence.</p>
      <h2>Lisez le bas de page</h2>
      <p>La société nommée dans les mentions légales doit être celle du registre. Une licence délivrée dans un autre pays n’autorise pas à proposer des paris en France.</p>
      <h2>Ce qui se passe à l’inscription</h2>
      <p>Un opérateur agréé contrôle votre identité et votre âge, demande un compte de paiement à votre nom et vous fait choisir des plafonds. L’absence de ces étapes doit vous alerter.</p>
      <h2>Vous avez déjà déposé sur un site suspect&nbsp;?</h2>
      <p>N’ajoutez pas d’argent pour « débloquer » un retrait. Gardez des captures d’écran, prévenez votre banque et consultez <Ext href="https://www.anj.fr/">anj.fr</Ext>.</p>
    </article>
  );
}
