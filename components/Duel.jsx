'use client';
import { useState } from 'react';
import { fmt, num } from '@/lib/numbers';

const valid = v => { const n = num(v); return n > 1 && n <= 1000; };
const payout = odds => (odds.every(valid) ? 100 / odds.reduce((t, v) => t + 1 / num(v), 0) : null);

function verdict(a, b) {
  if (a.back === null || b.back === null) return 'Saisissez les trois cotes relevées sur chaque site. Chacune doit être supérieure à 1.';
  if (a.back > 100 || b.back > 100) return 'Un retour supérieur à 100 € est très inhabituel. Vérifiez les cotes saisies.';
  if (a.name === b.name) return 'Choisissez deux opérateurs différents.';
  if (Math.abs(a.back - b.back) < 0.005) return 'D’après les cotes que vous avez saisies, les deux sites gardent la même part.';
  const [hi, lo] = a.back > b.back ? [a, b] : [b, a];
  return `D’après les cotes que vous avez saisies, ${lo.name} garde en moyenne ${fmt(hi.back - lo.back)} € de plus que ${hi.name} pour 100 € misés.`;
}

function Side({ id, side, back, brands, onChange }) {
  const setOdd = (i, v) => onChange({ ...side, odds: side.odds.map((o, k) => (k === i ? v : o)) });
  return (
    <fieldset>
      <legend>Site {id}</legend>
      {/* Des cotes d'exemple ne doivent jamais être attribuées à un opérateur réel : changer de nom les efface. */}
      <label>Opérateur <select name={`${id}-name`} value={side.name} onChange={e => onChange({ name: e.target.value, odds: ['', '', ''] })}>
        <option value={`Site ${id}`}>{`Site ${id} (exemple)`}</option>
        {brands.map(b => <option key={b}>{b}</option>)}
      </select></label>
      <div className="three">
        {['Domicile', 'Nul', 'Extérieur'].map((l, i) => (
          <label key={l}>{l}<input name={`${id}-${i}`} inputMode="decimal" autoComplete="off" value={side.odds[i]} aria-invalid={!valid(side.odds[i])} onChange={e => setOdd(i, e.target.value)} /></label>
        ))}
      </div>
      <p className="result"><output>{back === null ? 'Il manque une cote valide' : `Rend ${fmt(back)} € sur 100 €`}</output></p>
      <div className="gauge" aria-hidden="true"><i style={{ width: `${Math.min(back || 0, 100)}%` }} /></div>
    </fieldset>
  );
}

export default function Duel({ brands }) {
  const [a, setA] = useState({ name: 'Site A', odds: ['2,05', '3,30', '3,55'] });
  const [b, setB] = useState({ name: 'Site B', odds: ['1,95', '3,20', '3,40'] });
  const backA = payout(a.odds), backB = payout(b.odds);
  return (
    <form id="duel" className="duel" onSubmit={e => e.preventDefault()}>
      <Side id="A" side={a} back={backA} brands={brands} onChange={setA} />
      <Side id="B" side={b} back={backB} brands={brands} onChange={setB} />
      <p id="duel-out" className="duel-out" role="status">{verdict({ name: a.name, back: backA }, { name: b.name, back: backB })}</p>
    </form>
  );
}
