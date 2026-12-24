'use client';
import { useState } from 'react';
import { fmt } from '@/lib/numbers';

const LAPS = 6;
const IDX = [...Array(LAPS).keys()];

// Couloirs d'un vélodrome vu de dessus, parcourus dans le sens antihoraire.
function lanePath(w, h, pitch, stroke, i) {
  const d = stroke / 2 + 2 + i * pitch, l = d, r = w - d, t = d, b = h - d;
  if (h > w) {
    const q = (r - l) / 2;
    return `M${r} ${h / 2}V${t + q}A${q} ${q} 0 0 0 ${l} ${t + q}V${b - q}A${q} ${q} 0 0 0 ${r} ${b - q}Z`;
  }
  const q = (b - t) / 2;
  return `M${w / 2} ${b}H${r - q}A${q} ${q} 0 0 0 ${r - q} ${t}H${l + q}A${q} ${q} 0 0 0 ${l + q} ${b}Z`;
}

function Track({ w, h, pitch, stroke, shape, laps, rate }) {
  const d = i => lanePath(w, h, pitch, stroke, i);
  return (
    <svg className={`track ${shape}`} viewBox={`0 0 ${w} ${h}`} aria-hidden="true" fill="none" strokeWidth={stroke}>
      <path className="infield" d={d(LAPS)} />
      {IDX.map(i => <path key={i} className="lane" d={d(i)} />)}
      {IDX.map(i => (
        <path key={i} className={`run${i + 1 > laps ? ' off' : ''}${i + 1 === laps ? ' last' : ''}`} pathLength="100" d={d(i)} strokeDasharray={`${(100 * rate ** (i + 1)).toFixed(2)} 100`} />
      ))}
    </svg>
  );
}

export default function Velodrome() {
  const [laps, setLaps] = useState(LAPS);
  const [percent, setPercent] = useState(85);
  const rate = percent / 100;
  return (
    <form className="velodrome" id="laps" onSubmit={e => e.preventDefault()}>
      <Track w={1120} h={480} pitch={16} stroke={12} shape="wide" laps={laps} rate={rate} />
      <Track w={343} h={590} pitch={10} stroke={7} shape="tall" laps={laps} rate={rate} />
      <div className="center">
        <p className="sum">
          <output id="left" htmlFor="lap rate">{`${fmt(100 * rate ** laps)}\u00a0€`}</output>
          <span id="left-text">{laps ? `restent en moyenne sur 100\u00a0€ rejoués ${laps} fois` : 'au départ, avant le premier pari'}</span>
        </p>
        <div className="controls">
          <label htmlFor="lap">Nombre de tours <b>{laps}</b></label>
          <input id="lap" type="range" min="0" max={LAPS} value={laps} onChange={e => setLaps(Number(e.target.value))} />
          <label htmlFor="rate">Retour théorique <b>{`${percent}\u00a0%`}</b></label>
          <input id="rate" type="range" min="70" max="95" value={percent} onChange={e => setPercent(Number(e.target.value))} />
        </div>
      </div>
    </form>
  );
}
