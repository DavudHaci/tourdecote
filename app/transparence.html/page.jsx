import { Ext, Mail } from '@/components/ui';
import { REGISTER, brand, checked, editorial, many, meta, money, names, noLinkOps, ops, paidOps, publisher, total } from '@/lib/site';

export const metadata = meta('transparence.html', 'Transparence', 'Origine de la liste, ordre d’affichage et financement du site.');

export default function Transparence() {
  const { updateFrequency, operatorRelations } = editorial;
  return (
    <article className="wrap page">
      <h1>Qui parle, et qui paie</h1>
      <p className="lead">{brand} est un site d’information édité par {publisher.name}. Ce n’est ni un opérateur de jeux, ni un site de l’ANJ.</p>
      <h2>Qui figure dans la liste</h2>
      <p>Au {checked}, l’ANJ a agréé {total} opérateurs de paris sportifs en ligne. Nous en présentons {ops.length} : {names(ops)}. Ce choix est commercial : ce sont des opérateurs avec lesquels l’éditeur a, ou envisage, un lien d’affiliation. Être absent de la liste ne dit rien de la qualité d’un opérateur. Les autres figurent au <Ext href={REGISTER}>registre</Ext>. Un opérateur qui perd son agrément est retiré. Dernier relevé : {checked}. {updateFrequency ? `Fréquence de mise à jour : ${updateFrequency}.` : 'Ce relevé date toujours de moins de 30 jours lors d’une mise à jour du site.'} En cas de différence, fiez-vous au registre.</p>
      <h2>Dans quel ordre</h2>
      <p>L’ordre est alphabétique. Aucun opérateur ne peut payer pour être placé plus haut. Chaque opérateur a la même fiche. {paidOps.length === ops.length ? 'Chaque bouton porte la mention «\u00a0Publicité\u00a0».' : `Seuls changent la mention «\u00a0Publicité\u00a0»${noLinkOps.length ? ` et, pour ${names(noLinkOps)}, l’absence de lien` : ''}.`}</p>
      {noLinkOps.length > 0 && <>
        <h2>Pourquoi une adresse peut être sans lien</h2>
        <p>{names(noLinkOps)} {many(noLinkOps, 'propose', 'proposent')} aussi des paris hippiques, que ce site ne compare pas. Nous n’avons pas confirmé une page d’accueil consacrée aux paris sportifs. Nous affichons donc l’adresse sans lien.</p>
      </>}
      <h2>D’où viennent les constats sur le pari en direct</h2>
      <p>Des décisions que l’ANJ a rendues le 22 janvier 2026 sur les plans d’actions des opérateurs contre le jeu excessif. Nous les résumons sans attribuer de note, avec un lien vers chaque texte. Un outil a pu être ajouté ou retiré depuis.</p>
      <h2>Comment le site est financé</h2>
      <p>{money}</p>
      {(paidOps.length > 0 || operatorRelations) && <>
        <h2>Nos liens avec les opérateurs</h2>
        <p>{paidOps.length > 0 && `Liens d’affiliation : ${names(paidOps)}. `}{operatorRelations && `Autres relations : ${operatorRelations}.`}</p>
      </>}
      <h2>Ce que nous ne voyons pas</h2>
      <p>Nous n’avons pas accès aux comptes des joueurs.</p>
      <h2>Pourquoi un vélodrome</h2>
      <p>Au bas de la piste, une bande bleue sert de zone de dégagement. On l’appelle la « côte d’azur ». Elle nous rappelle qu’il faut toujours garder un endroit où ralentir.</p>
      <h2>Corriger une erreur</h2>
      <p>Signalez-la à <Mail />. Indiquez la page et, si possible, la source.</p>
    </article>
  );
}
