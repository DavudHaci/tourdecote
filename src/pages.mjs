import { readFileSync } from 'node:fs';
// Résumés des décisions de l'ANJ du 22 janvier 2026, un bloc par opérateur, mêmes rubriques pour tous.
const NOTES = JSON.parse(readFileSync(new URL('./notes.json', import.meta.url), 'utf8'));
const DETECT = {
  trop: 'L’ANJ juge encore trop limité le nombre de joueurs repérés, compte tenu de la taille de l’opérateur.',
  limite: 'L’ANJ relève un nombre limité de joueurs repérés, compte tenu de la taille de l’opérateur.',
  coherent: 'L’ANJ relève un nombre de joueurs repérés cohérent avec la taille de l’opérateur.',
};
const REGISTER = 'https://www.anj.fr/offre-de-jeu-et-marche/operateurs-agrees';
const EXCLUSION = 'https://interdictiondejeux.anj.fr/';
const CAP = 'https://www.anj.fr/les-paris-sportifs';
const NOTE = 'https://www.anj.fr/sites/default/files/2026-10/Note%20sports%202025.pdf';
const DISPUTE = 'https://www.anj.fr/joueurs/resoudre-un-litige';
const STAKES = 'https://www.anj.fr/sites/default/files/2026-06/D%C3%A9lib%C3%A9ration%20n%C2%B0%202021-C-01_LimitationMisesParieurs%20modifi%C3%A9e.pdf';
const JIS = 'https://www.joueurs-info-service.fr/';
const ext = (url, text) => `<a href="${url}" rel="noopener">${text}</a>`;

const LAPS = 6;
// Couloirs d'un vélodrome vu de dessus, parcourus dans le sens antihoraire.
function track(w, h, pitch, stroke, cls) {
  const vertical = h > w;
  const lane = i => {
    const d = stroke / 2 + 2 + i * pitch, l = d, r = w - d, t = d, b = h - d;
    if (vertical) {
      const q = (r - l) / 2;
      return `M${r} ${h / 2}V${t + q}A${q} ${q} 0 0 0 ${l} ${t + q}V${b - q}A${q} ${q} 0 0 0 ${r} ${b - q}Z`;
    }
    const q = (b - t) / 2;
    return `M${w / 2} ${b}H${r - q}A${q} ${q} 0 0 0 ${r - q} ${t}H${l + q}A${q} ${q} 0 0 0 ${l + q} ${b}Z`;
  };
  const idx = [...Array(LAPS).keys()];
  return `<svg class="track ${cls}" viewBox="0 0 ${w} ${h}" aria-hidden="true" fill="none" stroke-width="${stroke}">
<path class="infield" d="${lane(LAPS)}"/>
${idx.map(i => `<path class="lane" d="${lane(i)}"/>`).join('')}
${idx.map(i => `<path class="run" data-lap="${i + 1}" pathLength="100" d="${lane(i)}" stroke-dasharray="${(100 * 0.85 ** (i + 1)).toFixed(2)} 100"/>`).join('')}
</svg>`;
}

export function pages(ctx) {
  const { cfg, esc, todo, checked, hasPartners } = ctx;
  const p = cfg.publisher, h = cfg.host, tag = Boolean(cfg.googleTagId);
  const brand = esc(cfg.brand);
  const val = (v, label) => (v ? esc(v) : todo(label));
  const mail = p.email ? `<a href="mailto:${esc(p.email)}">${esc(p.email)}</a>` : todo('adresse e-mail');
  // ops : opérateurs présentés. Le contrôle d'adresse garde, lui, tout le registre.
  const ops = cfg.operators.filter(o => o.listed).sort((a, b) => a.brand.localeCompare(b.brand, 'fr', { sensitivity: 'base' }));

  const viaNetwork = ops.some(o => o.affiliateUrl && !new URL(o.affiliateUrl).hostname.endsWith(o.domain));
  const ed = cfg.editorial, af = cfg.affiliate;
  // La liste est une sélection commerciale : le dire partout où elle apparaît.
  const money = `Cette sélection n’est pas exhaustive. Elle réunit des opérateurs avec lesquels l’éditeur a, ou envisage, un lien d’affiliation. Les liens marqués « Publicité » peuvent lui rapporter une rémunération de l’opérateur.${af.commission ? ` Mode de rémunération : ${esc(af.commission)}.` : ''} Cette rémunération ne modifie ni l’ordre de la liste, ni le contenu des fiches.`;

  const LIVE = {
    exclusion: ['Auto-exclusion du direct relevée', 'Le joueur peut se couper des seuls paris en direct, d’après la décision.'],
    projet: ['Limites en projet', 'L’opérateur a annoncé un outil, sans qu’il soit présenté comme disponible.'],
    suggere: ['Outil suggéré par l’ANJ', 'La décision invite l’opérateur à proposer une protection propre au direct.'],
    absent: ['Absence constatée', 'L’ANJ écrit que l’outil ou la protection attendus ne sont toujours pas proposés.'],
    aucun: ['Pas de constat', 'Aucune remarque sur le direct, ou pas de décision trouvée.'],
  };
  const slug = o => o.brand.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const page = o => `operateur-${slug(o)}.html`;
  const games = o => ['Paris sportifs', ...(o.poker ? ['Poker'] : [])];
  const liveLabel = o => o.brand === 'bet365' ? 'Aucune décision trouvée' : LIVE[o.live][0];
  // Bouton vers l'opérateur : lien d'affiliation s'il existe, sinon site officiel.
  const cta = o => {
    const ad = Boolean(o.affiliateUrl);
    if (!o.linkOut) return `<p class="nolink">${esc(o.domain)} <span>sans lien*</span></p>`;
    return `${ad ? '<p class="adline"><b class="ad">Publicité</b></p>' : ''}<a class="go" href="${esc(ad ? o.affiliateUrl : o.landingUrl || `https://www.${o.domain}/`)}" rel="${ad ? 'sponsored ' : ''}nofollow noopener" target="_blank">Aller sur ${esc(o.brand)}<span class="sr"> (nouvel onglet)</span></a>
<p class="dest">${esc(o.domain)}</p>`;
  };
  const card = o => `<li class="card-op"><h3><a href="${page(o)}">${esc(o.brand)}</a></h3>
<p class="co">${esc(o.company)}</p>
<p class="tags">${games(o).map(g => `<span>${g}</span>`).join('')}</p>
<div class="foot">${cta(o)}</div></li>`;
  const known = Object.fromEntries(cfg.operators.flatMap(o => [
    [o.domain, { c: o.company, b: o.brand, main: true }],
    ...o.otherDomains.map(d => [d, { c: o.company, b: o.brand, main: false, via: o.redirectsTo === d ? o.domain : undefined }]),
  ]));
  const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} et ${a[a.length - 1]}`;
  const horse = list(ops.filter(o => o.horse).map(o => esc(o.brand)));
  const noLink = list(ops.filter(o => !o.linkOut).map(o => esc(o.brand)));

  const total = cfg.operators.length;
  const word = ['', 'Un', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf', 'Dix'][ops.length] || String(ops.length);
  const many = (a, one, more) => a.length > 1 ? more : one;
  const horseOps = ops.filter(o => o.horse), noLinkOps = ops.filter(o => !o.linkOut);
  const noLinkNote = '* Pas de lien, car nous n’avons pas confirmé une page d’accueil consacrée aux paris sportifs.';
  const paid = list(ops.filter(o => o.affiliateUrl).map(o => esc(o.brand)));
  const COLS = ['Tableau de bord', 'Retour comparatif', 'Limite de pertes', 'Auto-exclusion du direct', 'Appels aux joueurs'];
  const row = (l, v) => v ? `<dt>${l}</dt><dd>${esc(v)}</dd>` : '';

  const home = `
<section class="hero"><div class="wrap">
  <div class="intro">
    <h1>${word} sites de paris sportifs agréés en France, et ce qu’un pari coûte vraiment</h1>
    <div><p>${brand} présente ${ops.length} des ${total} opérateurs agréés par l’Autorité nationale des jeux (ANJ) pour les paris sportifs. Nous ne prenons aucun pari. <strong>Interdit aux moins de 18 ans.</strong></p>
    <a class="btn" href="#sites">Voir les ${ops.length} opérateurs</a></div>
  </div>
  <form class="velodrome" id="laps">
    ${track(1120, 480, 16, 12, 'wide')}
    ${track(343, 590, 10, 7, 'tall')}
    <div class="center">
      <p class="sum"><output id="left" for="lap rate">37,71&nbsp;€</output><span id="left-text">restent en moyenne sur 100&nbsp;€ rejoués 6 fois</span></p>
      <div class="controls">
        <label for="lap">Nombre de tours <b id="lap-out">6</b></label>
        <input id="lap" type="range" min="0" max="${LAPS}" value="6">
        <label for="rate">Retour théorique <b id="rate-out">85&nbsp;%</b></label>
        <input id="rate" type="range" min="70" max="95" value="85">
      </div>
    </div>
  </form>
  <p class="caption">À chaque tour, tout ce qui reste est remisé. Chaque couloir montre la somme moyenne restante. C’est un calcul théorique : un parieur réel peut perdre bien plus, et jusqu’à la totalité.</p>
  <p class="caption">Pourquoi 85&nbsp;%&nbsp;? En ligne, la part reversée aux parieurs est ${ext(CAP, 'plafonnée à 85 % en moyenne')}, par an et par opérateur. Elle était de 84,67&nbsp;% en 2025 (${ext(NOTE, 'note de l’ANJ')}). Un match donné peut s’en écarter. <a href="lire-une-cote.html">Voir le calcul</a></p>
</div></section>

<section class="checker"><div class="wrap">
  <div><h2>Un doute sur une adresse&nbsp;?</h2><p>Copiez l’adresse du site. Nous la comparons à notre relevé du registre de l’ANJ, sans l’envoyer nulle part.</p></div>
  <form id="check"><label for="addr">Adresse du site de paris</label>
  <div class="field"><input id="addr" type="text" inputmode="url" autocapitalize="none" autocomplete="off" spellcheck="false" placeholder="exemple.fr" aria-describedby="verdict"><button type="submit">Contrôler</button></div>
  <p id="verdict" role="status"></p></form>
  <script type="application/json" id="known">${JSON.stringify({ date: checked, sites: known }).replace(/</g, '\\u003c')}</script>
</div></section>

<section class="wrap" id="sites">
  <div class="head2"><h2>${word} opérateurs agréés pour les paris sportifs</h2>
  <p>Au ${checked}, l’ANJ a agréé ${total} opérateurs de paris sportifs en ligne. Nous en présentons ${ops.length}, par ordre alphabétique. La liste complète est dans le ${ext(REGISTER, 'registre officiel')}.</p>
  <p>${money} <a href="transparence.html">Conditions de référencement</a></p>
  <p>Touchez le nom d’un opérateur pour ouvrir sa page d’information.</p></div>
  <ul class="cards">${ops.map(card).join('')}</ul>
  ${horse ? `<p class="caption">${horse} ${many(horseOps, 'est aussi agréé', 'sont aussi agréés')} pour les paris hippiques. Ce site ne compare pas cette activité.${noLink ? ` ${noLinkNote}` : ''}</p>` : ''}
</section>

<section class="tools"><div class="wrap">
  <a class="full" href="protections.html"><h2>Le pari en direct, opérateur par opérateur</h2><p>En janvier 2026, l’ANJ a examiné les outils de protection des opérateurs. Nous avons lu les décisions sur ces ${ops.length} sites et relevé ce qu’elles disent du direct.</p><span>Comparer les protections</span></a>
  <a href="face-a-face.html"><h2>Un match, deux sites</h2><p>Saisissez les cotes de deux opérateurs et voyez lequel garde la plus grande part.</p><span>Ouvrir le face-à-face</span></a>
  <a href="ma-limite.html"><h2>Ma limite, sur papier</h2><p>Décidez d’un plafond à froid, puis imprimez-le. Rien n’est enregistré.</p><span>Fixer ma limite</span></a>
</div></section>

<section class="wrap refusals">
  <h2>Ce que vous ne trouverez pas ici</h2>
  <dl>
    <div><dt>Des notes sur cinq</dt><dd>Une étoile de plus ne dit pas pourquoi. Nous donnons des faits que vous pouvez contrôler.</dd></div>
    <div><dt>Des montants de bonus</dt><dd>Ils changent sans cesse et poussent à déposer plus que prévu. Lisez les conditions chez l’opérateur.</dd></div>
    <div><dt>Des pronostics</dt><dd>Personne ne connaît le résultat d’un match à l’avance. Ceux qui vendent des certitudes vous trompent.</dd></div>
    <div><dt>Des casinos en ligne</dt><dd>Machines à sous, roulette et blackjack en ligne contre de l’argent ne sont pas autorisés en France.</dd></div>
  </dl>
</section>

<section class="stop"><div class="wrap">
  <h2>Le jeu prend trop de place&nbsp;?</h2>
  <p class="phone"><a href="tel:+33974751313">09 74 75 13 13</a></p>
  <p>Joueurs Info Service répond tous les jours de 8 h à 2 h. L’appel est anonyme et non surtaxé. <a href="aide.html">Toutes les aides</a></p>
</div></section>`;

  const options = ops.map(o => `<option>${esc(o.brand)}</option>`).join('');
  const side = (s, name, vals) => `<fieldset data-side="${s}"><legend>Site ${s}</legend>
<label>Opérateur <select name="${s}-name"><option value="Site ${s}">Site ${s} (exemple)</option>${options}</select></label>
<div class="three">${['Domicile', 'Nul', 'Extérieur'].map((l, i) => `<label>${l}<input name="${s}-${i}" inputmode="decimal" autocomplete="off" value="${vals[i]}"></label>`).join('')}</div>
<p class="result"><output data-return="${s}"></output></p><div class="gauge" aria-hidden="true"><i data-gauge="${s}"></i></div></fieldset>`;

  const duel = `<h1>Un match, deux sites</h1>
<p class="lead">Relevez les trois cotes du même match, au même moment, sur deux sites. Le calcul montre la part rendue aux parieurs par chacun.</p>
<form id="duel" class="duel">${side('A', '', ['2,05', '3,30', '3,55'])}${side('B', '', ['1,95', '3,20', '3,40'])}
<p id="duel-out" class="duel-out" role="status">Activez JavaScript pour lancer le calcul.</p></form>
<p class="caption">Le calcul suppose que la marge est répartie de la même façon sur les trois issues. Les cotes affichées au départ sont inventées. Elles ne proviennent d’aucun opérateur.</p>
<h2>Comment lire le résultat</h2>
<p>Un site qui rend 92 € sur 100 € en garde 8 €. Plus la part rendue est élevée, moins le pari coûte en moyenne. Elle reste inférieure à 100 € : le parieur est désavantagé des deux côtés.</p>
<h2>Trois précautions</h2>
<ul><li>Un seul match ne suffit pas à juger un site. L’écart varie selon le sport et la compétition.</li><li>Les cotes bougent : comparez-les dans la même minute.</li><li>Une cote plus haute n’est pas une raison de miser plus.</li></ul>`;

  const limit = `<h1>Ma limite, sur papier</h1>
<p class="lead">Une limite se décide avant le match, pas après une défaite. Partez de ce qu’il vous reste une fois les dépenses et l’épargne payées.</p>
<form id="limit" class="limit"><div>
<label>Somme que je peux perdre ce mois-ci, en euros <input name="budget" inputmode="decimal" autocomplete="off"></label>
<label>Nombre maximal de paris dans le mois <input name="bets" inputmode="numeric" autocomplete="off"></label></div>
<div class="card" id="card" aria-live="polite"><h2>Mon engagement</h2><p>Ce mois-ci, je ne dépose pas plus de <b data-k="budget">…</b>.</p><p>Je fais au maximum <b data-k="bets">…</b>, à <b data-k="stake">…</b> chacun au plus.</p><p>Quand cette somme est perdue, j’arrête jusqu’au mois prochain.</p><p>Besoin de parler&nbsp;: 09 74 75 13 13</p></div>
<button class="btn" type="button" id="print">Imprimer</button></form>
<h2>Reportez-la dans votre compte</h2><p>Les sites agréés vous demandent de fixer un plafond de dépôt et de mise. La loi n° 2026-725 du 3 août 2026 y ajoute un plafond de pertes à partir du 1<sup>er</sup> janvier 2027. Recopiez vos chiffres au lieu d’accepter un montant élevé par défaut.</p>
<h2>Si zéro est le bon chiffre</h2><p>Si vous avez des dettes, si vous empruntez pour jouer ou si vous cherchez à récupérer une perte, la bonne limite est zéro. <a href="aide.html">Trouvez une aide gratuite</a>.</p>`;

  const odds = `<h1>Lire une cote sans se tromper</h1>
<p class="lead">Une cote répond à deux questions : combien le pari peut rendre, et combien l’opérateur se réserve.</p>
<h2>Ce que le pari rend</h2><p>Multipliez la mise par la cote. À 2,05, un pari gagnant de 10 € rend 20,50 €. Vous aviez avancé 10 €, le gain net est donc de 10,50 €. Si le pari perd, il ne reste rien.</p>
<h2>Ce que l’opérateur garde</h2><p>Prenons un match dont les cotes sont 2,05, 3,30 et 3,55. Pour toucher 100 € quel que soit le résultat, il faudrait miser :</p>
<ul class="sumlist"><li><span>100 ÷ 2,05 sur le domicile</span><b>48,78 €</b></li><li><span>100 ÷ 3,30 sur le nul</span><b>30,30 €</b></li><li><span>100 ÷ 3,55 sur l’extérieur</span><b>28,17 €</b></li><li><span>Total à avancer</span><b>107,25 €</b></li></ul>
<p>Vous auriez dépensé 107,25 € pour en recevoir 100. Le retour théorique est donc de 100 ÷ 107,25, soit 93,2 %. Le reste rémunère l’opérateur et paie les prélèvements.</p>
<p>Ce chiffre vaut pour cet exemple. Sur l’année, tous paris confondus, le retour moyen en ligne est plus bas : 84,67 % en 2025 selon l’${ext(NOTE, 'ANJ')}. Il est ${ext(CAP, 'plafonné à 85 % en moyenne')}.</p>
<h2>Pourquoi la piste rétrécit</h2><p>Sur la page d’accueil, chaque tour applique ce pourcentage à la somme restante. À 85 %, 100 € deviennent en moyenne 85 €, puis 72,25 €, puis 61,41 €. Rejouer ses gains expose donc à la marge une nouvelle fois.</p>
<h2>Le piège du combiné</h2><p>Trois paris à 93 % de retour, réunis en un seul, donnent 0,93 × 0,93 × 0,93, soit environ 80 %. La cote totale attire l’œil, mais le coût moyen a presque triplé.</p>
<p><a class="btn" href="face-a-face.html">Comparer deux sites</a></p>`;

  const control = `<h1>Contrôler un site avant de s’inscrire</h1>
<p class="lead">Un site illégal peut copier un logo, un nom et même une mention de l’ANJ. Son adresse, elle, se vérifie.</p>
<h2>Regardez l’adresse en partant de la fin</h2>
<p>Ce qui compte se trouve juste avant la première barre oblique. Dans <code>exemple.fr.promo-paris.com/accueil</code>, le vrai site est <code>promo-paris.com</code>, pas <code>exemple.fr</code>.</p>
<h2>Cherchez-la dans le registre</h2>
<p>Le ${ext(REGISTER, 'registre de l’ANJ')} indique les adresses autorisées, la société responsable et les jeux concernés. Un agrément pour le poker ne permet pas de proposer des paris sportifs. Notre <a href="index.html#check">contrôle rapide</a> aide à repérer une erreur, mais le registre reste la référence.</p>
<h2>Lisez le bas de page</h2>
<p>La société nommée dans les mentions légales doit être celle du registre. Une licence délivrée dans un autre pays n’autorise pas à proposer des paris en France.</p>
<h2>Ce qui se passe à l’inscription</h2>
<p>Un opérateur agréé contrôle votre identité et votre âge, demande un compte de paiement à votre nom et vous fait choisir des plafonds. L’absence de ces étapes doit vous alerter.</p>
<h2>Vous avez déjà déposé sur un site suspect&nbsp;?</h2>
<p>N’ajoutez pas d’argent pour « débloquer » un retrait. Gardez des captures d’écran, prévenez votre banque et consultez ${ext('https://www.anj.fr/', 'anj.fr')}.</p>`;

  const terms = [
    ['Agrément', 'Autorisation donnée par l’ANJ à un opérateur pour un type de jeu précis.'],
    ['Combiné', 'Pari unique réunissant plusieurs sélections. Une seule erreur le fait perdre.'],
    ['Cote', 'Nombre par lequel la mise est multipliée si le pari gagne.'],
    ['Crédit de jeu', 'Somme offerte qui sert à parier. En général, la mise offerte n’est pas rendue avec le gain.'],
    ['Interdiction volontaire', 'Démarche auprès de l’ANJ qui ferme l’accès aux jeux concernés pour trois ans au minimum.'],
    ['Marge', 'Écart entre ce qui est misé et ce qui revient en moyenne aux parieurs.'],
    ['Mise', 'Somme engagée sur un pari. Elle peut être perdue en totalité.'],
    ['Pari en direct', 'Pari pris pendant la rencontre. Son rythme rapide favorise les décisions impulsives.'],
    ['Plafond', 'Limite que le joueur fixe dans son compte pour ses dépôts et ses mises, et aussi pour ses pertes à partir de 2027.'],
    ['Retour théorique', 'Part des mises rendue en moyenne aux parieurs, calculée à partir des cotes.'],
    ['Se refaire', 'Miser pour récupérer une perte. C’est l’un des premiers signes d’un jeu à risque.'],
  ];
  const lexicon = `<h1>Les mots du pari sportif</h1><p class="lead">Des définitions courtes, y compris pour les termes que la publicité explique mal.</p><dl class="lexicon">${terms.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;

  const help = `<h1>Ralentir, s’arrêter, se faire aider</h1>
<p class="lead">Demander de l’aide ne vous engage à rien. Un proche peut aussi appeler.</p>
<h2>Parler à quelqu’un</h2><p class="phone"><a href="tel:+33974751313">09 74 75 13 13</a></p><p>Joueurs Info Service, tous les jours de 8 h à 2 h. Appel anonyme et non surtaxé. Informations et contacts près de chez vous sur ${ext(JIS, 'joueurs-info-service.fr')}.</p>
<h2>Bloquer l’accès aux jeux</h2><p>L’${ext(EXCLUSION, 'interdiction volontaire de jeux')} se demande à l’ANJ. Elle couvre les sites agréés, les casinos, les clubs de jeux et les jeux de la FDJ et du PMU avec compte. Sa durée minimale est de trois ans. La demande est personnelle. Seul un tuteur, avec justificatif, peut la faire pour une autre personne.</p>
<h2>Faire une pause</h2><p>Dans votre compte joueur, cherchez les réglages de jeu responsable. Vous pouvez baisser vos plafonds, suspendre l’accès ou demander la fermeture. Coupez aussi les notifications.</p>
<h2>Posez-vous ces questions</h2><ul><li>Ai-je déjà caché une perte à quelqu’un&nbsp;?</li><li>Ai-je misé plus pour retrouver la même sensation&nbsp;?</li><li>Ai-je repoussé une facture à cause d’un pari&nbsp;?</li><li>Suis-je tendu quand je ne peux pas jouer&nbsp;?</li></ul><p>Un seul « oui » suffit pour appeler.</p>
<h2>Pour les moins de 18 ans</h2><p>La loi interdit de leur vendre ou de leur offrir des jeux d’argent. Gardez vos identifiants pour vous et ne laissez pas un compte ouvert sur un appareil partagé.</p>`;

  const transparency = `<h1>Qui parle, et qui paie</h1>
<p class="lead">${brand} est un site d’information édité par ${val(p.name, 'nom de l’éditeur')}. Ce n’est ni un opérateur de jeux, ni un site de l’ANJ.</p>
<h2>Qui figure dans la liste</h2><p>Au ${checked}, l’ANJ a agréé ${total} opérateurs de paris sportifs en ligne. Nous en présentons ${ops.length} : ${list(ops.map(o => esc(o.brand)))}. Ce choix est commercial : ce sont des opérateurs avec lesquels l’éditeur a, ou envisage, un lien d’affiliation. Être absent de la liste ne dit rien de la qualité d’un opérateur. Les autres figurent au ${ext(REGISTER, 'registre')}. Un opérateur qui perd son agrément est retiré. Dernier relevé : ${checked}.${ed.updateFrequency ? ` Fréquence de mise à jour : ${esc(ed.updateFrequency)}.` : ' Ce relevé date toujours de moins de 30 jours lors d’une mise à jour du site.'} En cas de différence, fiez-vous au registre.</p>
<h2>Dans quel ordre</h2><p>L’ordre est alphabétique. Aucun opérateur ne peut payer pour être placé plus haut. Chaque opérateur a la même fiche. ${ops.every(o => o.affiliateUrl) ? 'Chaque bouton porte la mention « Publicité ».' : `Seuls changent la mention « Publicité »${noLink ? ` et, pour ${noLink}, l’absence de lien` : ''}.`}</p>
${noLink ? `<h2>Pourquoi une adresse peut être sans lien</h2><p>${noLink} ${many(noLinkOps, 'propose', 'proposent')} aussi des paris hippiques, que ce site ne compare pas. Nous n’avons pas confirmé une page d’accueil consacrée aux paris sportifs. Nous affichons donc l’adresse sans lien.</p>` : ''}
<h2>D’où viennent les constats sur le pari en direct</h2><p>Des décisions que l’ANJ a rendues le 22 janvier 2026 sur les plans d’actions des opérateurs contre le jeu excessif. Nous les résumons sans attribuer de note, avec un lien vers chaque texte. Un outil a pu être ajouté ou retiré depuis.</p>
<h2>Comment le site est financé</h2><p>${money}</p>
${ed.operatorRelations || paid ? `<h2>Nos liens avec les opérateurs</h2><p>${paid ? `Liens d’affiliation : ${paid}. ` : ''}${ed.operatorRelations ? `Autres relations : ${esc(ed.operatorRelations)}.` : ''}</p>` : ''}
<h2>Ce que nous ne voyons pas</h2><p>Nous n’avons pas accès aux comptes des joueurs.</p>
<h2>Pourquoi un vélodrome</h2><p>Au bas de la piste, une bande bleue sert de zone de dégagement. On l’appelle la « côte d’azur ». Elle nous rappelle qu’il faut toujours garder un endroit où ralentir.</p>
<h2>Corriger une erreur</h2><p>Signalez-la à ${mail}. Indiquez la page et, si possible, la source.</p>`;

  const contact = `<h1>Nous écrire</h1><p class="lead">Pour une correction, une question sur vos données ou un sujet professionnel.</p>
<dl class="facts"><dt>E-mail</dt><dd>${mail}</dd>${row('Téléphone', p.phone)}${row('Courrier', p.address)}</dl>
<p>Un retrait bloqué ou un pari contesté se règle avec l’opérateur, par écrit. Nous ne pouvons pas intervenir.</p>
<p>Si le jeu vous met en difficulté, contactez plutôt <a href="aide.html">Joueurs Info Service</a>.</p>`;

  const legal = `<h1>Mentions légales</h1><h2>Éditeur du site</h2><dl class="facts">
<dt>Nom</dt><dd>${val(p.name, 'nom ou raison sociale')}</dd>${p.legalForm ? `<dt>Statut</dt><dd>${esc(p.legalForm)}</dd>` : ''}${row('Adresse', p.address)}${row('Immatriculation', p.registration)}${row('Téléphone', p.phone)}<dt>E-mail</dt><dd>${mail}</dd>${row('Directeur de la publication', p.director)}</dl>
${h.name ? `<h2>Hébergement</h2><dl class="facts">${row('Société', h.name)}${row('Adresse', h.address)}${row('Téléphone', h.phone)}</dl>` : ''}
<h2>Nature du service</h2><p>Information et comparaison de sites de paris sportifs. Tous les liens vers des sites de jeux mènent exclusivement à des opérateurs agréés par l’ANJ et autorisés en France.</p>
<h2>Noms cités</h2><p>Les marques appartiennent à leurs propriétaires et servent seulement à désigner les sites concernés.</p>`;

  const privacy = `<h1>Vie privée et cookies</h1><p class="lead">Aucun compte, aucun formulaire à envoyer. Les outils calculent dans votre navigateur et ne transmettent pas vos chiffres.</p>
<h2>Qui est responsable</h2><p>${val(p.name, 'nom de l’éditeur')}, joignable à ${mail}.</p>
<h2>Ce qui peut être traité</h2><ul><li>Votre adresse IP, la date et la page demandée, dans les journaux de l’hébergeur, pour la sécurité du site. Base légale : intérêt légitime. Durée : ${h.logRetention ? esc(h.logRetention) : 'le temps nécessaire à la sécurité, selon la durée fixée par l’hébergeur'}.</li><li>Votre adresse et votre message si vous nous écrivez, pour vous répondre. Base légale : intérêt légitime. Durée : un an au plus après le dernier échange, sauf obligation légale.</li>${tag ? '<li>Des données de navigation et un identifiant de clic, transmis à Google pour mesurer l’efficacité de nos annonces, seulement si vous acceptez. Base légale : consentement. Elles peuvent être transférées hors de l’Union européenne avec les garanties prévues par le RGPD.</li>' : ''}${!hasPartners ? '' : viaNetwork ? `<li>Si vous suivez un lien « Publicité », il peut passer par un réseau d’affiliation, qui reçoit alors votre adresse IP et un identifiant de clic.${af.networks ? ` Réseaux concernés : ${esc(af.networks)}.` : ''}</li>` : '<li>Les liens « Publicité » mènent directement chez l’opérateur. Leur adresse contient des paramètres (utm_) qui indiquent que la visite vient de ce site. Ils ne contiennent aucune donnée sur vous.</li>'}</ul>
<h2>Cookies</h2>${tag ? `<p>La balise de Google Ireland Limited n’est chargée qu’après votre accord. Elle sert uniquement à mesurer nos annonces. Refuser ne change rien au fonctionnement du site.</p>
<ul><li><code>_gcl_au</code> et <code>_gcl_aw</code>, déposés par Google : 90 jours.</li><li>Votre réponse, gardée dans votre navigateur : six mois.</li></ul>
<p>Vous pouvez retirer votre consentement à tout moment, sans effet sur les traitements déjà réalisés. Utilisez « Gérer mes cookies » en bas de chaque page.</p>` : '<p>Ce site n’en dépose aucun. Il ne charge ni outil de mesure, ni police, ni image depuis un autre service. Aucun bandeau n’est donc nécessaire.</p>'}
<h2>Qui y a accès</h2><p>L’éditeur et l’hébergeur${tag ? ', et Google si vous avez accepté' : ''}. Vos données ne sont pas vendues. Les sites vers lesquels nous renvoyons appliquent leurs propres règles.</p>
<h2>Vos droits</h2><p>Accès, rectification, effacement, limitation et opposition : une demande à ${mail} suffit. Vous pouvez aussi déposer une réclamation auprès de la ${ext('https://www.cnil.fr/', 'CNIL')}.</p>`;

  const order = ['exclusion', 'projet', 'suggere', 'absent', 'aucun'];
  const protections = `<h1>Le pari en direct, opérateur par opérateur</h1>
<p class="lead">Le direct enchaîne les décisions en quelques secondes. L’ANJ le range parmi les offres à risque accru de jeu excessif. Voici ce que ses décisions de janvier 2026 disent des protections de ${ops.length} opérateurs.</p>
<p>Source : les décisions du 22 janvier 2026 sur les plans d’actions contre le jeu excessif. Elles s’appuient en partie sur les déclarations des opérateurs. Un outil a pu changer depuis : vérifiez-le dans votre compte avant de jouer.</p>
<p>Chaque décision contient d’autres remarques, favorables ou non. Nous résumons surtout ce qui touche au direct. Dans chaque groupe, l’ordre est alphabétique.</p>
<nav class="jump" aria-label="Catégories">${order.filter(k => ops.some(o => o.live === k)).map(k => `<a href="#${k}">${LIVE[k][0]} (${ops.filter(o => o.live === k).length})</a>`).join('')}</nav>
${order.filter(k => ops.some(o => o.live === k)).map(k => `<section class="level" id="${k}"><div><h2>${LIVE[k][0]}</h2><p>${LIVE[k][1]}</p></div><ul>${ops.filter(o => o.live === k).map(o => `<li><h3><a href="${page(o)}">${esc(o.brand)}</a></h3><p>${esc(o.liveNote)}</p><a href="${esc(o.decisionUrl)}" rel="noopener">Décision n° ${esc(o.decision)} (PDF)</a></li>`).join('')}</ul></section>`).join('\n')}
<h2 id="tableau">Les outils cités dans chaque décision</h2>
<p>Lecture des décisions du 22 janvier 2026. Un tiret signifie que la décision n’en parle pas. Il ne veut pas dire que l’outil n’existe pas.</p>
<div class="scrollx" role="region" aria-labelledby="tableau" tabindex="0"><table><thead><tr><th scope="col">Opérateur</th>${COLS.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead>
<tbody>${ops.filter(o => NOTES[o.brand]).map(o => `<tr><th scope="row"><a href="${page(o)}">${esc(o.brand)}</a></th>${NOTES[o.brand].table.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
<p>« Tableau de bord » : une vue d’ensemble des dépôts, des mises et des pertes. « Retour comparatif » : la pratique du joueur située par rapport à un repère.</p>
<h2>Ce que ce classement ne dit pas</h2>
<p>Une auto-exclusion disponible ne rend pas le pari en direct sans danger. À l’inverse, un outil simplement suggéré peut avoir été créé depuis janvier. Les plans de ces ${ops.length} opérateurs ont tous été approuvés sous réserve de prescriptions.</p>
<h2>Trois réglages à chercher avant le premier pari</h2>
<ul><li>Une option pour bloquer uniquement les paris en direct.</li><li>Un plafond de pertes, en plus du plafond de dépôt.</li><li>Une limite de temps, avec un rappel ou une déconnexion.</li></ul>
<p>Si aucun n’existe, vous pouvez renoncer au direct ou <a href="ma-limite.html">écrire votre propre limite</a>. Si vous n’arrivez plus à vous y tenir, <a href="aide.html">une aide gratuite existe</a>.</p>`;

  // Une page par opérateur, même plan et mêmes rubriques pour tous.
  const opPage = (o, i) => {
    const name = esc(o.brand), none = o.brand === 'bet365';
    const prev = ops[(i + ops.length - 1) % ops.length], next = ops[(i + 1) % ops.length];
    const n = NOTES[o.brand], li = x => `<li>${esc(x)}</li>`;
    const same = ops.filter(x => x !== o && x.live === o.live && x.brand !== 'bet365').map(x => `<a href="${page(x)}">${esc(x.brand)}</a>`);
    return `<p class="back"><a href="index.html#sites">Retour à la liste</a></p>
<div class="op"><div class="ophead">
<h1>${name}</h1>
<p class="lead">${esc(o.company)} est agréée par l’ANJ pour les paris sportifs en ligne${o.poker ? ' et pour le poker' : ''}. Son site de paris sportifs est ${esc(o.domain)}.</p>
</div>
<aside class="opside" aria-label="Accès au site de ${name}">${cta(o)}
<p class="note">${o.affiliateUrl ? money : o.linkOut ? 'Ce lien n’est pas rémunéré à ce jour.' : noLinkNote}</p>
<p class="note"><strong>Interdit aux moins de 18 ans.</strong></p></aside>
<div class="optext">
<h2>Agrément et adresses</h2>
<dl class="fiche">
<dt>Société agréée</dt><dd>${esc(o.company)}</dd>
<dt>Jeux agréés en ligne</dt><dd>${[...games(o), ...(o.horse ? ['Paris hippiques (non comparés ici)'] : [])].join(', ')}</dd>
<dt>Adresse des paris sportifs</dt><dd>${esc(o.domain)}${o.redirectsTo ? `, qui renvoie vers ${esc(o.redirectsTo)} (constat du ${checked})` : ''}</dd>
${o.otherDomains.length ? `<dt>Autres adresses de la société au registre</dt><dd>${o.otherDomains.map(esc).join(', ')}</dd>` : ''}
<dt>Source</dt><dd>${ext(REGISTER, 'Registre des opérateurs de l’ANJ')}, relevé du ${checked}</dd></dl>
<h2>Protection sur le pari en direct</h2>
<p><strong>${liveLabel(o)}${none ? '' : ' (décision de janvier 2026)'}.</strong> ${esc(o.liveNote)}</p>
<p><a href="${esc(o.decisionUrl)}" rel="noopener">Lire la décision de l’ANJ n° ${esc(o.decision)} (PDF)</a></p>
${none ? '' : `<p>${same.length ? `Nous avons classé dans le même groupe : ${list(same)}. ` : ''}Un outil a pu changer depuis cette décision. Vérifiez-le dans votre compte avant de jouer.</p>`}
<p><a href="protections.html">Comparer les ${ops.length} opérateurs</a></p>
${n ? `<h2>Ce que l’ANJ dit de ${name}</h2>
<p>Résumé de la même décision, rendue le 22 janvier 2026. Elle s’appuie en partie sur les déclarations de l’opérateur. L’ANJ a approuvé son plan d’actions sous réserve de prescriptions, comme ceux des 14 autres opérateurs examinés.</p>
<dl class="grid5">${COLS.map((c, k) => `<div><dt>${c}</dt><dd>${n.table[k] === '–' ? 'Non mentionné' : esc(n.table[k])}</dd></div>`).join('')}</dl>
<h3>Outils pour le joueur</h3><ul>${n.tools.map(li).join('')}</ul>
<h3>Repérage et accompagnement</h3><ul>${[...n.support, ...(n.detect ? [DETECT[n.detect]] : [])].map(li).join('')}</ul>
<h3>Protection des mineurs</h3><p>${esc(n.minors)}</p>
<h3>Points à améliorer</h3><ul>${n.asks.map(li).join('')}</ul>` : `<h2>Un agrément récent</h2>
<p>${name} a déposé son dossier le 5 janvier 2026. L’ANJ lui a délivré son agrément de paris sportifs le 16 avril 2026, sous le numéro 0067-PS-2026-04-16-AGR-00.</p>
<ul><li>Il est valable cinq ans et renouvelable. Il ne peut pas être cédé.</li><li>L’offre de paris sportifs autorisée est accessible depuis www.bet365.fr.</li><li>L’opérateur doit faire certifier, dans l’année qui suit l’agrément, la sécurité de ses systèmes d’information et l’intégrité des opérations de jeu.</li></ul>
<p>Cet agrément est postérieur aux décisions de janvier 2026. Nous ne pouvons donc pas résumer ses outils de protection comme pour les autres opérateurs.</p>`}
<h2>Avant d’ouvrir un compte</h2>
<ul><li>Le nom de domaine doit être exactement ${esc(o.domain)}${o.redirectsTo ? ` ou ${esc(o.redirectsTo)}` : ''}, précédé ou non de « www. ». Un tiret ou un mot collé au nom, ou une autre fin d’adresse, signale un autre site. <a href="controler-un-site.html">Contrôler un site</a></li>
<li>Décidez d’abord de la somme que vous pouvez perdre. <a href="ma-limite.html">Fixer ma limite</a></li>
<li>En cas de mise refusée ou de retrait bloqué, un médiateur existe. <a href="vos-droits.html">Connaître vos droits</a></li></ul>
</div></div>
<nav class="pager" aria-label="Autres opérateurs"><a href="${page(prev)}" rel="prev"><span>Précédent</span>${esc(prev.brand)}</a><a href="${page(next)}" rel="next"><span>Suivant</span>${esc(next.brand)}</a></nav>`;
  };

  const rights = `<h1>Vos droits face à un opérateur</h1>
<p class="lead">Mise refusée, retrait bloqué, pari annulé : voici ce que l’opérateur doit justifier et à qui vous adresser.</p>
<h2>Peut-on refuser ou réduire votre mise&nbsp;?</h2>
<p>En principe, non. L’ANJ considère qu’un opérateur qui propose au public des paris sportifs à cote ne peut pas refuser ou limiter les mises de certains joueurs sans motif légitime. Sa ${ext(STAKES, 'délibération n° 2021-C-01')}, modifiée en juin 2026, cite notamment ces motifs :</p>
<ul><li>la loi l’impose : joueur mineur, interdit de jeux, auto-exclu, ou plafond de mise du joueur atteint&nbsp;;</li><li>l’opérateur protège un joueur dont la pratique est excessive, par une mesure justifiée et proportionnée&nbsp;;</li><li>il dispose d’éléments sérieux sur une fraude ou un blanchiment&nbsp;;</li><li>le parieur est propriétaire, dirigeant ou salarié de l’opérateur, ou joue pour l’un d’eux&nbsp;;</li><li>le contrat signé avec l’organisateur interdit les paris des acteurs de la compétition&nbsp;;</li><li>un plafond général figure dans les conditions du site et s’applique à tous les parieurs sans discrimination.</li></ul>
<p>C’est à l’opérateur de prouver que son motif est réel. De votre côté, conservez la preuve du refus.</p>
<p>Une limite posée pour vous protéger n’est pas un litige à gagner. <a href="aide.html">Parlez-en à Joueurs Info Service</a>.</p>
<h2>Régler un litige, dans l’ordre</h2>
<ol><li><strong>Écrivez au service client.</strong> Donnez la date, le numéro du pari ou du retrait et ce que vous demandez. Gardez une copie.</li>
<li><strong>Attendez la réponse.</strong> Si elle ne vous convient pas, passez à l’étape suivante. Sans réponse, vous pouvez le faire 20 jours après l’envoi de votre réclamation.</li>
<li><strong>Saisissez le médiateur de l’ANJ</strong> si le désaccord persiste. Joignez la preuve de votre première démarche. La procédure et l’adresse à jour sont sur la page ${ext(DISPUTE, '« Litige avec un opérateur »')}.</li></ol>
<p>Le médiateur propose une solution, il ne l’impose pas. Vous pouvez toujours saisir un tribunal.</p>
<h2>Ce que ces règles ne couvrent pas</h2>
<p>Perdre un pari n’est pas un litige. Et sur un site non agréé, ni l’ANJ ni son médiateur ne peuvent garantir la restitution de votre argent. <a href="controler-un-site.html">Contrôlez l’adresse avant de vous inscrire</a>.</p>`;

  const conditions = `<h1>Conditions d’utilisation</h1>
<h2>À qui s’adresse le site</h2><p>Aux personnes de 18 ans et plus qui se trouvent en France. La consultation est gratuite.</p>
<h2>Ce que valent les calculs</h2><p>Les outils donnent des moyennes théoriques à partir des chiffres saisis. Ils ne prédisent aucun résultat et ne sont pas des conseils pour parier ou placer de l’argent.</p>
<h2>Ce que vaut la liste</h2><p>Elle présente une partie des opérateurs du registre, à la date indiquée. Un agrément peut être accordé ou retiré ensuite. Vérifiez-le avant toute inscription. Les constats sur les protections datent des décisions citées.</p>
<h2>Vos relations avec les opérateurs</h2><p>Un compte, un dépôt ou un pari vous lie à l’opérateur, jamais à nous.</p>
<h2>Loi applicable</h2><p>Le droit français s’applique, sans réduire les protections dues aux consommateurs.</p>`;

  return [
    { file: 'index.html', nav: 'sites', title: 'Sites de paris sportifs agréés ANJ et coût réel d’un pari', desc: `${word} opérateurs de paris sportifs agréés en France, leurs protections et un simulateur du coût réel des paris. 18+.`, body: home, full: true },
    ...ops.map((o, i) => ({ file: page(o), nav: 'sites', title: `${o.brand} : agrément ANJ et protections`, desc: `${o.brand} : société agréée, jeux autorisés, adresses officielles et constat de l’ANJ sur le pari en direct. 18+.`, body: opPage(o, i), wide: true })),
    { file: 'protections.html', nav: 'protections', title: 'Pari en direct : protections comparées', desc: 'Auto-exclusion, limites et constats de l’ANJ sur le pari en direct, opérateur par opérateur, avec les décisions officielles.', body: protections, wide: true },
    { file: 'vos-droits.html', nav: 'droits', title: 'Mise refusée, retrait bloqué : vos droits', desc: 'Refus de mise, réclamation et médiateur de l’ANJ : les étapes pour régler un litige avec un opérateur de paris.', body: rights },
    { file: 'face-a-face.html', nav: 'duel', title: 'Comparer les cotes de deux sites', desc: 'Saisissez les cotes d’un même match sur deux sites agréés et comparez la part rendue aux parieurs.', body: duel, wide: true },
    { file: 'ma-limite.html', nav: 'limite', title: 'Fixer sa limite de jeu', desc: 'Préparez un plafond mensuel et imprimez votre engagement. Rien n’est enregistré.', body: limit, wide: true },
    { file: 'lire-une-cote.html', nav: 'cote', title: 'Lire une cote de pari sportif', desc: 'Gain, retour théorique et combinés expliqués avec un exemple chiffré.', body: odds },
    { file: 'controler-un-site.html', nav: 'controle', title: 'Contrôler un site de paris', desc: 'Adresse, registre de l’ANJ et mentions légales : repérer un site de paris illégal.', body: control },
    { file: 'lexique.html', title: 'Lexique du pari sportif', desc: 'Onze mots du pari sportif définis simplement.', body: lexicon },
    { file: 'aide.html', nav: 'aide', title: 'Aide aux joueurs', desc: 'Joueurs Info Service, interdiction volontaire et moyens de faire une pause.', body: help },
    { file: 'transparence.html', title: 'Transparence', desc: 'Origine de la liste, ordre d’affichage et financement du site.', body: transparency },
    { file: 'contact.html', title: 'Contact', desc: 'Écrire à l’éditeur du site.', body: contact },
    { file: 'mentions-legales.html', title: 'Mentions légales', desc: 'Éditeur et hébergeur du site.', body: legal },
    { file: 'vie-privee.html', title: 'Vie privée et cookies', desc: 'Données traitées, cookies et droits des visiteurs.', body: privacy },
    { file: 'conditions.html', title: 'Conditions d’utilisation', desc: 'Règles d’utilisation du site et de ses outils.', body: conditions },
    { file: '404.html', title: 'Page introuvable', desc: 'Cette page est introuvable.', noindex: true, body: '<h1>Sortie de piste</h1><p class="lead">Cette page n’existe pas ou a changé d’adresse.</p><p><a class="btn" href="index.html">Retour aux sites agréés</a></p>' },
  ];
}
