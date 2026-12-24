(() => {
  const $ = id => document.getElementById(id);
  const fmt = (n, d = 2) => n.toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });
  const num = s => Number(String(s).trim().replace(/\s/g, '').replace(',', '.'));

  const laps = $('laps');
  if (laps) {
    const draw = () => {
      const n = Number($('lap').value), rate = Number($('rate').value) / 100;
      laps.querySelectorAll('.run').forEach(r => {
        const i = Number(r.dataset.lap);
        r.setAttribute('stroke-dasharray', `${(100 * rate ** i).toFixed(2)} 100`);
        r.classList.toggle('off', i > n);
        r.classList.toggle('last', i === n);
      });
      $('left').textContent = fmt(100 * rate ** n) + '\u00a0€';
      $('left-text').textContent = n ? `restent en moyenne sur 100\u00a0€ rejoués ${n} fois` : 'au départ, avant le premier pari';
      $('lap-out').textContent = n;
      $('rate-out').textContent = $('rate').value + '\u00a0%';
    };
    laps.addEventListener('input', draw);
    laps.addEventListener('submit', e => e.preventDefault());
    draw();
  }

  const check = $('check');
  if (check) {
    const { date, sites } = JSON.parse($('known').textContent);
    check.addEventListener('submit', e => {
      e.preventDefault();
      const raw = $('addr').value.trim().toLowerCase();
      let host = '';
      try { host = new URL(/^https?:\/\//.test(raw) ? raw : 'https://' + raw).hostname.replace(/\.$/, ''); } catch { /* adresse illisible */ }
      if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(host)) {
        $('verdict').textContent = 'Entrez une adresse complète, par exemple exemple.fr.';
        return;
      }
      const hit = Object.keys(sites).find(d => host === d || host.endsWith('.' + d));
      const s = sites[hit];
      $('verdict').textContent = !hit
        ? `${host} ne figure pas parmi les adresses des opérateurs de paris sportifs relevées au registre de l’ANJ le ${date}. Ne vous inscrivez pas avant d’avoir consulté ce registre.`
        : s.main
          ? `${hit} figure au registre de l’ANJ, relevé du ${date}. Société agréée : ${s.c}. Confirmez toujours sur le registre.`
          : s.via
            ? `${hit} figure au registre de l’ANJ (${s.c}). Le lien ${s.via} y renvoie pour les paris sportifs, constat du ${date}.`
            : `${hit} figure au registre de l’ANJ (${s.c}), mais pas comme adresse de paris sportifs dans notre relevé. Vérifiez dans le registre le jeu autorisé.`;
    });
  }

  const duel = $('duel');
  if (duel) {
    const run = () => {
      const r = ['A', 'B'].map(s => {
        const v = [0, 1, 2].map(i => {
          const f = duel.elements[`${s}-${i}`], n = num(f.value), ok = n > 1 && n <= 1000;
          f.setAttribute('aria-invalid', String(!ok));
          return ok ? n : null;
        });
        const back = v.includes(null) ? null : 100 / v.reduce((t, o) => t + 1 / o, 0);
        duel.querySelector(`[data-return=${s}]`).textContent = back === null ? 'Il manque une cote valide' : `Rend ${fmt(back)} € sur 100 €`;
        duel.querySelector(`[data-gauge=${s}]`).style.width = Math.min(back || 0, 100) + '%';
        return { back, name: duel.elements[`${s}-name`].value };
      });
      const [a, b] = r, out = $('duel-out');
      if (a.back === null || b.back === null) out.textContent = 'Saisissez les trois cotes relevées sur chaque site. Chacune doit être supérieure à 1.';
      else if (a.back > 100 || b.back > 100) out.textContent = 'Un retour supérieur à 100 € est très inhabituel. Vérifiez les cotes saisies.';
      else if (a.name === b.name) out.textContent = 'Choisissez deux opérateurs différents.';
      else if (Math.abs(a.back - b.back) < 0.005) out.textContent = 'D’après les cotes que vous avez saisies, les deux sites gardent la même part.';
      else {
        const [hi, lo] = a.back > b.back ? [a, b] : [b, a];
        out.textContent = `D’après les cotes que vous avez saisies, ${lo.name} garde en moyenne ${fmt(hi.back - lo.back)} € de plus que ${hi.name} pour 100 € misés.`;
      }
    };
    // Des cotes d'exemple ne doivent jamais être attribuées à un opérateur réel.
    ['A', 'B'].forEach(s => duel.elements[`${s}-name`].addEventListener('input', () => {
      [0, 1, 2].forEach(i => { duel.elements[`${s}-${i}`].value = ''; });
    }));
    duel.addEventListener('input', run);
    duel.addEventListener('submit', e => e.preventDefault());
    run();
  }

  const limit = $('limit');
  if (limit) {
    const set = (k, t) => { limit.querySelector(`[data-k=${k}]`).textContent = t; };
    const eur = n => fmt(n, Number.isInteger(n) ? 0 : 2) + ' €';
    const run = () => {
      const f = limit.elements, budget = num(f.budget.value), bets = num(f.bets.value);
      const okB = f.budget.value.trim() !== '' && budget >= 0 && budget <= 1e6, okN = Number.isInteger(bets) && bets > 0 && bets <= 1000;
      f.budget.setAttribute('aria-invalid', String(!okB && f.budget.value !== ''));
      f.bets.setAttribute('aria-invalid', String(!okN && f.bets.value !== ''));
      const zero = okB && budget === 0;
      set('budget', okB ? eur(budget) : '…');
      set('bets', zero ? '0 pari' : okN ? `${bets} pari${bets > 1 ? 's' : ''}` : '…');
      set('stake', zero ? '0 €' : okB && okN ? eur(Math.floor(budget / bets * 100) / 100) : '…');
      $('print').disabled = !(okB && (okN || zero));
    };
    limit.addEventListener('input', run);
    limit.addEventListener('submit', e => e.preventDefault());
    $('print').addEventListener('click', () => window.print());
    run();
  }

  // Balise Google : chargée uniquement après acceptation.
  const tag = document.documentElement.dataset.tag;
  if (!tag) return;
  const KEY = 'consent-ads', SIX_MONTHS = 182 * 864e5;
  const box = $('consent');
  const read = () => {
    try {
      const v = JSON.parse(localStorage.getItem(KEY));
      return v && Date.now() - v.at < SIX_MONTHS ? v.choice : null;
    } catch { return null; }
  };
  const load = () => {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    const granted = { ad_storage: 'granted', analytics_storage: 'denied', ad_user_data: 'granted', ad_personalization: 'denied' };
    window.gtag('consent', 'default', granted);
    window.gtag('js', new Date());
    window.gtag('config', tag);
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(tag);
    document.head.append(s);
  };
  const choice = read();
  if (choice === 'yes') load();
  if (!choice) box.hidden = false;
  box.addEventListener('click', e => {
    const c = e.target.dataset.consent;
    if (!c) return;
    const before = read();
    try { localStorage.setItem(KEY, JSON.stringify({ choice: c, at: Date.now() })); } catch { /* stockage indisponible */ }
    box.hidden = true;
    if (c === 'yes' && before !== 'yes') load();
    if (c === 'no' && before === 'yes') {
      document.cookie.split(';').map(x => x.split('=')[0].trim()).filter(n => /^_(ga|gcl|gac)/.test(n)).forEach(n => {
        const parts = location.hostname.split('.');
        document.cookie = `${n}=;max-age=0;path=/`;
        document.cookie = `${n}=;max-age=0;path=/;domain=.${parts.slice(-2).join('.')}`;
      });
      location.reload();
    }
  });
  document.querySelectorAll('[data-cookie-settings]').forEach(b => b.addEventListener('click', () => { box.hidden = false; box.querySelector('button').focus(); }));
})();
