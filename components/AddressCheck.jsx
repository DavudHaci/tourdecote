'use client';
import { useState } from 'react';

function verdict(input, date, sites) {
  const raw = input.trim().toLowerCase();
  let host = '';
  try { host = new URL(/^https?:\/\//.test(raw) ? raw : 'https://' + raw).hostname.replace(/\.$/, ''); } catch { /* adresse illisible */ }
  if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(host)) return 'Entrez une adresse complète, par exemple exemple.fr.';
  const hit = Object.keys(sites).find(d => host === d || host.endsWith('.' + d));
  if (!hit) return `${host} ne figure pas parmi les adresses des opérateurs de paris sportifs relevées au registre de l’ANJ le ${date}. Ne vous inscrivez pas avant d’avoir consulté ce registre.`;
  const s = sites[hit];
  if (s.main) return `${hit} figure au registre de l’ANJ, relevé du ${date}. Société agréée : ${s.c}. Confirmez toujours sur le registre.`;
  if (s.via) return `${hit} figure au registre de l’ANJ (${s.c}). Le lien ${s.via} y renvoie pour les paris sportifs, constat du ${date}.`;
  return `${hit} figure au registre de l’ANJ (${s.c}), mais pas comme adresse de paris sportifs dans notre relevé. Vérifiez dans le registre le jeu autorisé.`;
}

// L'adresse saisie est comparée dans le navigateur, rien n'est envoyé.
export default function AddressCheck({ date, sites }) {
  const [text, setText] = useState('');
  const [answer, setAnswer] = useState('');
  return (
    <form id="check" onSubmit={e => { e.preventDefault(); setAnswer(verdict(text, date, sites)); }}>
      <label htmlFor="addr">Adresse du site de paris</label>
      <div className="field">
        <input id="addr" type="text" inputMode="url" autoCapitalize="none" autoComplete="off" spellCheck={false} placeholder="exemple.fr" aria-describedby="verdict" value={text} onChange={e => setText(e.target.value)} />
        <button type="submit">Contrôler</button>
      </div>
      <p id="verdict" role="status">{answer}</p>
    </form>
  );
}
