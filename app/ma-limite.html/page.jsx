import Link from 'next/link';
import LimitCard from '@/components/LimitCard';
import { meta } from '@/lib/site';

export const metadata = meta('ma-limite.html', 'Fixer sa limite de jeu', 'Préparez un plafond mensuel et imprimez votre engagement. Rien n’est enregistré.');

export default function MaLimite() {
  return (
    <article className="wrap page wide">
      <h1>Ma limite, sur papier</h1>
      <p className="lead">Une limite se décide avant le match, pas après une défaite. Partez de ce qu’il vous reste une fois les dépenses et l’épargne payées.</p>
      <LimitCard />
      <h2>Reportez-la dans votre compte</h2>
      <p>Les sites agréés vous demandent de fixer un plafond de dépôt et de mise. La loi n° 2026-725 du 3 août 2026 y ajoute un plafond de pertes à partir du 1<sup>er</sup> janvier 2027. Recopiez vos chiffres au lieu d’accepter un montant élevé par défaut.</p>
      <h2>Si zéro est le bon chiffre</h2>
      <p>Si vous avez des dettes, si vous empruntez pour jouer ou si vous cherchez à récupérer une perte, la bonne limite est zéro. <Link href="/aide.html">Trouvez une aide gratuite</Link>.</p>
    </article>
  );
}
