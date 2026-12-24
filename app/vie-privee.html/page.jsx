import { Ext, Mail } from '@/components/ui';
import { affiliate, googleTagId, host, meta, paidOps, publisher, viaNetwork } from '@/lib/site';

export const metadata = meta('vie-privee.html', 'Vie privée et cookies', 'Données traitées, cookies et droits des visiteurs.');

export default function ViePrivee() {
  return (
    <article className="wrap page">
      <h1>Vie privée et cookies</h1>
      <p className="lead">Aucun compte, aucun formulaire à envoyer. Les outils calculent dans votre navigateur et ne transmettent pas vos chiffres.</p>
      <h2>Qui est responsable</h2>
      <p>{publisher.name}, joignable à <Mail />.</p>
      <h2>Ce qui peut être traité</h2>
      <ul>
        <li>Votre adresse IP, la date et la page demandée, dans les journaux de l’hébergeur, pour la sécurité du site. Base légale : intérêt légitime. Durée : {host.logRetention || 'le temps nécessaire à la sécurité, selon la durée fixée par l’hébergeur'}.</li>
        <li>Votre adresse et votre message si vous nous écrivez, pour vous répondre. Base légale : intérêt légitime. Durée : un an au plus après le dernier échange, sauf obligation légale.</li>
        {googleTagId && <li>Des données de navigation et un identifiant de clic, transmis à Google pour mesurer l’efficacité de nos annonces, seulement si vous acceptez. Base légale : consentement. Elles peuvent être transférées hors de l’Union européenne avec les garanties prévues par le RGPD.</li>}
        {paidOps.length > 0 && (viaNetwork
          ? <li>Si vous suivez un lien «&nbsp;Publicité&nbsp;», il peut passer par un réseau d’affiliation, qui reçoit alors votre adresse IP et un identifiant de clic.{affiliate.networks && ` Réseaux concernés : ${affiliate.networks}.`}</li>
          : <li>Les liens «&nbsp;Publicité&nbsp;» mènent directement chez l’opérateur. Leur adresse contient des paramètres (utm_) qui indiquent que la visite vient de ce site. Ils ne contiennent aucune donnée sur vous.</li>)}
      </ul>
      <h2>Cookies</h2>
      {googleTagId ? <>
        <p>La balise de Google Ireland Limited n’est chargée qu’après votre accord. Elle sert uniquement à mesurer nos annonces. Refuser ne change rien au fonctionnement du site.</p>
        <ul><li><code>_gcl_au</code> et <code>_gcl_aw</code>, déposés par Google : 90 jours.</li><li>Votre réponse, gardée dans votre navigateur : six mois.</li></ul>
        <p>Vous pouvez retirer votre consentement à tout moment, sans effet sur les traitements déjà réalisés. Utilisez « Gérer mes cookies » en bas de chaque page.</p>
      </> : <p>Ce site n’en dépose aucun. Il ne charge ni outil de mesure, ni police, ni image depuis un autre service. Aucun bandeau n’est donc nécessaire.</p>}
      <h2>Qui y a accès</h2>
      <p>L’éditeur, établi en Azerbaïdjan, l’hébergeur du site ({host.name}, établi aux États-Unis) et, si vous nous écrivez, notre fournisseur de messagerie (Google). {googleTagId && 'Google reçoit aussi les données de mesure si vous avez accepté. '}Ces données peuvent donc être traitées hors de l’Union européenne. Vos données ne sont pas vendues. Les sites vers lesquels nous renvoyons appliquent leurs propres règles.</p>
      <h2>Vos droits</h2>
      <p>Accès, rectification, effacement, limitation et opposition : une demande à <Mail /> suffit. Vous pouvez aussi déposer une réclamation auprès de la <Ext href="https://www.cnil.fr/">CNIL</Ext>.</p>
    </article>
  );
}
