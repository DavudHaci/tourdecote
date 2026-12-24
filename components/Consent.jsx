'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

// Balise Google : chargée uniquement après acceptation.
const KEY = 'consent-ads', SIX_MONTHS = 182 * 864e5, OPEN = 'cookie-settings';

const read = () => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY));
    return v && Date.now() - v.at < SIX_MONTHS ? v.choice : null;
  } catch { return null; }
};

function load(tag) {
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', { ad_storage: 'granted', analytics_storage: 'denied', ad_user_data: 'granted', ad_personalization: 'denied' });
  window.gtag('js', new Date());
  window.gtag('config', tag);
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(tag);
  document.head.append(s);
}

function clearCookies() {
  document.cookie.split(';').map(x => x.split('=')[0].trim()).filter(n => /^_(ga|gcl|gac)/.test(n)).forEach(n => {
    document.cookie = `${n}=;max-age=0;path=/`;
    document.cookie = `${n}=;max-age=0;path=/;domain=.${location.hostname.split('.').slice(-2).join('.')}`;
  });
}

export const CookieSettings = () => (
  <button className="linkbtn" type="button" onClick={() => window.dispatchEvent(new Event(OPEN))}>Gérer mes cookies</button>
);

export default function Consent({ tag }) {
  const [open, setOpen] = useState(false);
  const refuse = useRef(null);

  useEffect(() => {
    const choice = read();
    if (choice === 'yes') load(tag);
    if (!choice) setOpen(true);
    const show = () => { setOpen(true); setTimeout(() => refuse.current?.focus()); };
    window.addEventListener(OPEN, show);
    return () => window.removeEventListener(OPEN, show);
  }, [tag]);

  const choose = choice => {
    const before = read();
    try { localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() })); } catch { /* stockage indisponible */ }
    setOpen(false);
    if (choice === 'yes') load(tag);
    if (choice === 'no' && before === 'yes') { clearCookies(); location.reload(); }
  };

  return (
    <div className="consent" id="consent" role="region" aria-label="Choix des cookies" hidden={!open}>
      <p>Acceptez-vous les cookies de Google pour mesurer nos annonces&nbsp;? Le site fonctionne aussi sans. <Link href="/vie-privee.html">En savoir plus</Link></p>
      <div>
        <button className="btn" type="button" ref={refuse} onClick={() => choose('no')}>Refuser</button>{' '}
        <button className="btn" type="button" onClick={() => choose('yes')}>Accepter</button>
      </div>
    </div>
  );
}
