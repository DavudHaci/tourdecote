import Link from 'next/link';
import { Ext } from '@/components/ui';
import { CAP, NOTE, meta } from '@/lib/site';

export const metadata = meta('lire-une-cote.html', 'Lire une cote de pari sportif', 'Gain, retour théorique et combinés expliqués avec un exemple chiffré.');

export default function LireUneCote() {
  return (
    <article className="wrap page">
      <h1>Lire une cote sans se tromper</h1>
      <p className="lead">Une cote répond à deux questions : combien le pari peut rendre, et combien l’opérateur se réserve.</p>
      <h2>Ce que le pari rend</h2><p>Multipliez la mise par la cote. À 2,05, un pari gagnant de 10 € rend 20,50 €. Vous aviez avancé 10 €, le gain net est donc de 10,50 €. Si le pari perd, il ne reste rien.</p>
      <h2>Ce que l’opérateur garde</h2><p>Prenons un match dont les cotes sont 2,05, 3,30 et 3,55. Pour toucher 100 € quel que soit le résultat, il faudrait miser :</p>
      <ul className="sumlist"><li><span>100 ÷ 2,05 sur le domicile</span><b>48,78 €</b></li><li><span>100 ÷ 3,30 sur le nul</span><b>30,30 €</b></li><li><span>100 ÷ 3,55 sur l’extérieur</span><b>28,17 €</b></li><li><span>Total à avancer</span><b>107,25 €</b></li></ul>
      <p>Vous auriez dépensé 107,25 € pour en recevoir 100. Le retour théorique est donc de 100 ÷ 107,25, soit 93,2 %. Le reste rémunère l’opérateur et paie les prélèvements.</p>
      <p>Ce chiffre vaut pour cet exemple. Sur l’année, tous paris confondus, le retour moyen en ligne est plus bas : 84,67 % en 2025 selon l’<Ext href={NOTE}>ANJ</Ext>. Il est <Ext href={CAP}>plafonné à 85 % en moyenne</Ext>.</p>
      <h2>Pourquoi la piste rétrécit</h2><p>Sur la page d’accueil, chaque tour applique ce pourcentage à la somme restante. À 85 %, 100 € deviennent en moyenne 85 €, puis 72,25 €, puis 61,41 €. Rejouer ses gains expose donc à la marge une nouvelle fois.</p>
      <h2>Le piège du combiné</h2><p>Trois paris à 93 % de retour, réunis en un seul, donnent 0,93 × 0,93 × 0,93, soit environ 80 %. La cote totale attire l’œil, mais le coût moyen a presque triplé.</p>
      <p><Link className="btn" href="/face-a-face.html">Comparer deux sites</Link></p>
    </article>
  );
}
