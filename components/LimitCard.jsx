'use client';
import { useState } from 'react';
import { fmt, num } from '@/lib/numbers';

const eur = n => `${fmt(n, Number.isInteger(n) ? 0 : 2)} €`;

export default function LimitCard() {
  const [budgetText, setBudget] = useState('');
  const [betsText, setBets] = useState('');
  const budget = num(budgetText), bets = num(betsText);
  const okBudget = budgetText.trim() !== '' && budget >= 0 && budget <= 1e6;
  const okBets = Number.isInteger(bets) && bets > 0 && bets <= 1000;
  const zero = okBudget && budget === 0;
  return (
    <form id="limit" className="limit" onSubmit={e => e.preventDefault()}>
      <div>
        <label>Somme que je peux perdre ce mois-ci, en euros <input name="budget" inputMode="decimal" autoComplete="off" value={budgetText} aria-invalid={!okBudget && budgetText !== ''} onChange={e => setBudget(e.target.value)} /></label>
        <label>Nombre maximal de paris dans le mois <input name="bets" inputMode="numeric" autoComplete="off" value={betsText} aria-invalid={!okBets && betsText !== ''} onChange={e => setBets(e.target.value)} /></label>
      </div>
      <div className="card" id="card" aria-live="polite">
        <h2>Mon engagement</h2>
        <p>Ce mois-ci, je ne dépose pas plus de <b>{okBudget ? eur(budget) : '…'}</b>.</p>
        <p>Je fais au maximum <b>{zero ? '0 pari' : okBets ? `${bets} pari${bets > 1 ? 's' : ''}` : '…'}</b>, à <b>{zero ? '0 €' : okBudget && okBets ? eur(Math.floor(budget / bets * 100) / 100) : '…'}</b> chacun au plus.</p>
        <p>Quand cette somme est perdue, j’arrête jusqu’au mois prochain.</p>
        <p>Besoin de parler&nbsp;: 09 74 75 13 13</p>
      </div>
      <button className="btn" type="button" id="print" disabled={!(okBudget && (okBets || zero))} onClick={() => window.print()}>Imprimer</button>
    </form>
  );
}
