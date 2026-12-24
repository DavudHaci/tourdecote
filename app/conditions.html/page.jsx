import { meta } from '@/lib/site';

export const metadata = meta('conditions.html', 'Conditions d’utilisation', 'Règles d’utilisation du site et de ses outils.');

export default function Conditions() {
  return (
    <article className="wrap page">
      <h1>Conditions d’utilisation</h1>
      <h2>À qui s’adresse le site</h2><p>Aux personnes de 18 ans et plus qui se trouvent en France. La consultation est gratuite.</p>
      <h2>Ce que valent les calculs</h2><p>Les outils donnent des moyennes théoriques à partir des chiffres saisis. Ils ne prédisent aucun résultat et ne sont pas des conseils pour parier ou placer de l’argent.</p>
      <h2>Ce que vaut la liste</h2><p>Elle présente une partie des opérateurs du registre, à la date indiquée. Un agrément peut être accordé ou retiré ensuite. Vérifiez-le avant toute inscription. Les constats sur les protections datent des décisions citées.</p>
      <h2>Vos relations avec les opérateurs</h2><p>Un compte, un dépôt ou un pari vous lie à l’opérateur, jamais à nous.</p>
      <h2>Loi applicable</h2><p>Le droit français s’applique, sans réduire les protections dues aux consommateurs.</p>
    </article>
  );
}
