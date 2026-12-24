// npm run check  -> vérifie site.config.json (avertissements)
// npm run build  -> même contrôle en mode strict, puis next build
import { existsSync, readFileSync } from 'node:fs';

const read = p => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));
const cfg = read('../site.config.json');
const notes = read('../content/notes.json');
const strict = process.argv.includes('--strict');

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

for (const o of cfg.operators) if (o.listed && !notes[o.brand]) throw new Error(`${o.brand} : résumé absent de content/notes.json`);
if (cfg.governmentLogo && !existsSync(new URL(`../public/${cfg.governmentLogo}`, import.meta.url))) throw new Error(`public/${cfg.governmentLogo} est introuvable`);

if (legal.length) console.warn(`Droit français, à compléter ou à faire valider : ${legal.join(', ')}`);
if (missing.length) console.error(`À compléter dans site.config.json : ${missing.join(', ')}`);
if (stale) console.error('registerCheckedOn a plus de 30 jours ou est dans le futur : revérifiez le registre de l’ANJ.');
if (strict && (missing.length || stale)) process.exit(1);
