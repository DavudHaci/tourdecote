import { Mail, Row } from '@/components/ui';
import { host, meta, publisher } from '@/lib/site';

export const metadata = meta('mentions-legales.html', 'Mentions légales', 'Éditeur et hébergeur du site.');

export default function MentionsLegales() {
  return (
    <article className="wrap page">
      <h1>Mentions légales</h1>
      <h2>Éditeur du site</h2>
      <dl className="facts">
        <dt>Nom</dt><dd>{publisher.name}</dd>
        <Row label="Statut" value={publisher.legalForm} />
        <Row label="Adresse" value={publisher.address} />
        <Row label="Immatriculation" value={publisher.registration} />
        <Row label="Téléphone" value={publisher.phone} />
        <dt>E-mail</dt><dd><Mail /></dd>
        <Row label="Directeur de la publication" value={publisher.director} />
      </dl>
      {host.name && <>
        <h2>Hébergement</h2>
        <dl className="facts">
          <Row label="Société" value={host.name} />
          <Row label="Adresse" value={host.address} />
          <Row label="Téléphone" value={host.phone} />
        </dl>
      </>}
      <h2>Nature du service</h2>
      <p>Information et comparaison de sites de paris sportifs. Tous les liens vers des sites de jeux mènent exclusivement à des opérateurs agréés par l’ANJ et autorisés en France.</p>
      <h2>Noms cités</h2>
      <p>Les marques appartiennent à leurs propriétaires et servent seulement à désigner les sites concernés.</p>
    </article>
  );
}
