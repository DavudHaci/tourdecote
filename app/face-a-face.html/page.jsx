import Duel from '@/components/Duel';
import { meta, ops } from '@/lib/site';

export const metadata = meta('face-a-face.html', 'Comparer les cotes de deux sites', 'Saisissez les cotes d’un même match sur deux sites agréés et comparez la part rendue aux parieurs.');

export default function FaceAFace() {
  return (
    <article className="wrap page wide">
      <h1>Un match, deux sites</h1>
      <p className="lead">Relevez les trois cotes du même match, au même moment, sur deux sites. Le calcul montre la part rendue aux parieurs par chacun.</p>
      <Duel brands={ops.map(o => o.brand)} />
      <p className="caption">Le calcul suppose que la marge est répartie de la même façon sur les trois issues. Les cotes affichées au départ sont inventées. Elles ne proviennent d’aucun opérateur.</p>
      <h2>Comment lire le résultat</h2>
      <p>Un site qui rend 92 € sur 100 € en garde 8 €. Plus la part rendue est élevée, moins le pari coûte en moyenne. Elle reste inférieure à 100 € : le parieur est désavantagé des deux côtés.</p>
      <h2>Trois précautions</h2>
      <ul><li>Un seul match ne suffit pas à juger un site. L’écart varie selon le sport et la compétition.</li><li>Les cotes bougent : comparez-les dans la même minute.</li><li>Une cote plus haute n’est pas une raison de miser plus.</li></ul>
    </article>
  );
}
