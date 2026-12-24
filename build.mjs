// node build.mjs            -> dist/ (avec avertissements si des champs manquent)
// node build.mjs --strict   -> échoue si un champ légal manque (à utiliser avant la mise en ligne)
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync, unlinkSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from './src/pages.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const cfg = JSON.parse(readFileSync(join(root, 'site.config.json'), 'utf8'));
const strict = process.argv.includes('--strict');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const todo = label => `<mark class="todo">[À compléter : ${label}]</mark>`;

const missing = [];
if (!cfg.domain) missing.push('domain');
// Bloquants : sans eux, ni page de contact ni responsable de traitement (exigé par Google).
for (const k of ['name', 'email']) if (!cfg.publisher[k]) missing.push(`publisher.${k}`);
// Demandés par le droit français, pas par Google : signalés sans bloquer. La ligne vide disparaît du site.
const legal = [];
for (const k of ['address', 'registration', 'phone', 'director']) if (!cfg.publisher[k]) legal.push(`publisher.${k}`);
for (const k of ['name', 'address', 'phone']) if (!cfg.host[k]) legal.push(`host.${k}`);

for (const o of cfg.operators) {
  for (const d of o.otherDomains || []) if (!/^[a-z0-9-]+\.fr$/.test(d)) throw new Error(`Domaine non .fr : ${d}`);
  if (o.affiliateUrl && !o.listed) throw new Error(`${o.brand} : lien rémunéré sur un opérateur non présenté (listed: false)`);
  if (!/^[a-z0-9-]+\.fr$/.test(o.domain)) throw new Error(`Domaine non .fr : ${o.domain}`);
  // Un lien rémunéré doit partir d'un hôte connu et arriver chez l'opérateur agréé.
  const within = (u, hosts) => {
    const url = new URL(u);
    if (url.protocol !== 'https:') throw new Error(`Lien non HTTPS : ${o.brand}`);
    return hosts.some(h => url.hostname === h || url.hostname.endsWith('.' + h));
  };
  if (o.landingUrl && !within(o.landingUrl, [o.domain])) throw new Error(`landingUrl hors de ${o.domain}`);
  if (o.affiliateUrl) {
    if (!o.linkOut) throw new Error(`${o.brand} : linkOut est désactivé, vérifiez d'abord la page d'arrivée`);
    if (!within(o.affiliateUrl, [o.domain, ...cfg.affiliate.allowedHosts])) throw new Error(`${o.brand} : hôte d'affiliation absent de affiliate.allowedHosts`);
    // Un lien direct vers l'opérateur n'a pas besoin d'une page d'arrivée constatée ; un lien de réseau, si.
    const direct = within(o.affiliateUrl, [o.domain]);
    if ((!direct && !o.affiliateFinalUrl) || (o.affiliateFinalUrl && !within(o.affiliateFinalUrl, [o.domain]))) throw new Error(`${o.brand} : affiliateFinalUrl (page d'arrivée constatée) doit être sur ${o.domain}`);
    if (/^\s*(aucun|néant|non\b)/i.test(cfg.editorial.operatorRelations || '')) throw new Error('editorial.operatorRelations indique « aucune » alors qu’un lien est rémunéré');
  }
}
if (cfg.googleTagId && !/^AW-[A-Z0-9]+$/.test(cfg.googleTagId)) throw new Error('googleTagId invalide');
if (cfg.domain && !/^[a-z0-9.-]+\.[a-z]+$/.test(cfg.domain)) throw new Error('domain : indiquez le nom seul, sans https://');

const age = (Date.now() - new Date(cfg.registerCheckedOn)) / 864e5;
const stale = !(age >= -1 && age <= 30);
// runsAds : true dès qu'une campagne pointe vers le site, même sans balise Google.
if (typeof cfg.runsAds !== 'boolean') missing.push('runsAds (true ou false)');
if (cfg.googleTagId && cfg.runsAds === false) throw new Error('googleTagId est défini alors que runsAds vaut false');
const advertising = cfg.runsAds === true || Boolean(cfg.googleTagId) || cfg.operators.some(o => o.affiliateUrl);
if (advertising && !cfg.governmentLogo) legal.push('governmentLogo');

const checked = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(cfg.registerCheckedOn));
const ctx = { cfg, esc, todo, checked, hasPartners: cfg.operators.some(o => o.affiliateUrl) };
const brand = esc(cfg.brand);

// Texte et format imposés par l'arrêté du 11 juillet 2023 et son annexe (2°) :
// bandeau fixe en bas, fond jaune, capitales noires Roboto Bold, texte à gauche,
// au moins 15 % de la hauteur, logo du Gouvernement sur rectangle blanc. Ne pas modifier.
const WARNING = [
  'LES JEUX D’ARGENT ET DE HASARD PEUVENT ÊTRE DANGEREUX : PERTES D’ARGENT, CONFLITS FAMILIAUX, ADDICTION…',
  'RETROUVEZ NOS CONSEILS SUR JOUEURS-INFO-SERVICE.FR (09-74-75-13-13 - APPEL NON SURTAXÉ)',
];

const nav = [['index.html#sites', 'sites', 'Sites agréés'], ['protections.html', 'protections', 'Protections'], ['face-a-face.html', 'duel', 'Face-à-face'], ['lire-une-cote.html', 'cote', 'Lire une cote'], ['vos-droits.html', 'droits', 'Vos droits'], ['aide.html', 'aide', 'Aide']];

const layout = pg => `<!doctype html>
<html lang="fr"${cfg.googleTagId ? ` data-tag="${esc(cfg.googleTagId)}"` : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(pg.title)} | ${brand}</title>
<meta name="description" content="${esc(pg.desc)}">
${missing.length || pg.noindex ? '<meta name="robots" content="noindex">' : ''}
${cfg.domain && !pg.noindex ? `<link rel="canonical" href="https://${cfg.domain}/${pg.file === 'index.html' ? '' : pg.file}">` : ''}
<meta property="og:title" content="${esc(pg.title)}"><meta property="og:description" content="${esc(pg.desc)}"><meta property="og:locale" content="fr_FR"><meta property="og:type" content="website">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="style.css">
<script src="app.js" defer></script>
</head>
<body>
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="wrap top">
  <a class="logo" href="index.html"><svg viewBox="0 0 38 24" fill="none" stroke-width="4" aria-hidden="true"><rect x="2" y="2" width="34" height="20" rx="10" stroke="#0a5cb8"/><path d="M19 22h7a10 10 0 0 0 10-10" stroke="#cf2a1e"/></svg>${brand}</a>
  <nav aria-label="Navigation principale">${nav.map(([f, id, t]) => `<a href="${f}"${pg.nav === id ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
  <span class="adult">Interdit aux moins de 18 ans</span>
</header>
<main id="contenu">${pg.full ? pg.body : `<article class="wrap page${pg.wide ? ' wide' : ''}">${pg.body}</article>`}</main>
<footer><div class="wrap">
  <p><strong>Tous les liens sortants vers des sites de jeux mènent exclusivement à des opérateurs agréés par l’Autorité nationale des jeux (ANJ) et autorisés en France.</strong> ${brand} informe et compare. Il n’organise aucun jeu et n’encaisse aucune mise.</p>
  <p>Jeux d’argent interdits aux moins de 18 ans. <a href="https://www.joueurs-info-service.fr/" rel="noopener">Joueurs Info Service</a>, <a href="tel:+33974751313">09 74 75 13 13</a>. <a href="https://interdictiondejeux.anj.fr/" rel="noopener">Interdiction volontaire de jeux</a>. <a href="https://www.anj.fr/" rel="noopener">Site de l’ANJ</a>.</p>
  <nav aria-label="Informations sur le site"><a href="transparence.html">Transparence</a><a href="controler-un-site.html">Contrôler un site</a><a href="ma-limite.html">Ma limite</a><a href="lexique.html">Lexique</a><a href="contact.html">Contact</a><a href="mentions-legales.html">Mentions légales</a><a href="vie-privee.html">Vie privée et cookies</a><a href="conditions.html">Conditions d’utilisation</a>${cfg.googleTagId ? '<button class="linkbtn" type="button" data-cookie-settings>Gérer mes cookies</button>' : ''}</nav>${cfg.publisher.name ? `
  <p>Site édité par ${esc(cfg.publisher.name)}</p>` : ''}
</div></footer>
<div class="dock">
${cfg.googleTagId ? `<div class="consent" id="consent" role="region" aria-label="Choix des cookies" hidden><p>Acceptez-vous les cookies de Google pour mesurer nos annonces&nbsp;? Le site fonctionne aussi sans. <a href="vie-privee.html">En savoir plus</a></p><div><button class="btn" type="button" data-consent="no">Refuser</button> <button class="btn" type="button" data-consent="yes">Accepter</button></div></div>` : ''}
<aside class="warning" aria-label="Message de mise en garde"><a href="https://www.joueurs-info-service.fr/" rel="noopener"><div class="txt"><p>${WARNING[0]}</p><p>${WARNING[1].replace(/JOUEURS-INFO-SERVICE\.FR|09-74-75-13-13/g, '<span class="nb">$&</span>')}</p></div>${cfg.governmentLogo ? `<span class="gov"><img src="${esc(cfg.governmentLogo)}" alt="Gouvernement"></span>` : ''}</a></aside>
</div>
</body>
</html>
`;

const out = join(root, 'dist');
mkdirSync(out, { recursive: true });
const list = pages(ctx);
// Retire les pages d'un ancien build.
for (const f of readdirSync(out)) if (f.endsWith('.html') && !list.some(p => p.file === f)) unlinkSync(join(out, f));
// La 404 peut être servie depuis n'importe quel chemin : ses liens partent de la racine.
const rooted = html => html.replace(/(href|src)="(?!https?:|tel:|mailto:|#|\/)/g, '$1="/');
for (const pg of list) writeFileSync(join(out, pg.file), pg.file === '404.html' ? rooted(layout(pg)) : layout(pg));
for (const f of ['style.css', 'app.js', 'favicon.svg', 'roboto-700.woff2', 'roboto-LICENSE.txt', ...(cfg.governmentLogo ? [cfg.governmentLogo] : [])]) copyFileSync(join(root, 'src', f), join(out, f));
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n${cfg.domain ? `Sitemap: https://${cfg.domain}/sitemap.xml\n` : ''}`);
if (cfg.domain) writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${list.filter(p => !p.noindex).map(p => `<url><loc>https://${cfg.domain}/${p.file === 'index.html' ? '' : p.file}</loc></url>`).join('\n')}\n</urlset>\n`);

console.log(`${list.length} pages -> dist/`);
if (missing.length) {
  console.warn(`À compléter dans site.config.json : ${missing.join(', ')}\nLe site reste en noindex tant que ces champs sont vides.`);
  if (strict) process.exit(1);
}
if (legal.length) console.warn(`Droit français, à compléter ou à faire valider : ${legal.join(', ')}`);
if (stale) {
  console.warn('registerCheckedOn a plus de 30 jours ou est dans le futur : revérifiez le registre de l’ANJ.');
  if (strict) process.exit(1);
}
