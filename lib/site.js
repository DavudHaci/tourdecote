import cfg from '@/site.config.json';

export { cfg };
export const { brand, domain, publisher, host, editorial, affiliate, googleTagId } = cfg;

export const REGISTER = 'https://www.anj.fr/offre-de-jeu-et-marche/operateurs-agrees';
export const EXCLUSION = 'https://interdictiondejeux.anj.fr/';
export const CAP = 'https://www.anj.fr/les-paris-sportifs';
export const NOTE = 'https://www.anj.fr/sites/default/files/2026-10/Note%20sports%202025.pdf';
export const DISPUTE = 'https://www.anj.fr/joueurs/resoudre-un-litige';
export const STAKES = 'https://www.anj.fr/sites/default/files/2026-06/D%C3%A9lib%C3%A9ration%20n%C2%B0%202021-C-01_LimitationMisesParieurs%20modifi%C3%A9e.pdf';
export const JIS = 'https://www.joueurs-info-service.fr/';

export const checked = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(cfg.registerCheckedOn));

// ops : opérateurs présentés. Le contrôle d'adresse garde, lui, tout le registre.
export const ops = cfg.operators.filter(o => o.listed).sort((a, b) => a.brand.localeCompare(b.brand, 'fr', { sensitivity: 'base' }));
export const total = cfg.operators.length;
export const word = ['', 'Un', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf', 'Dix'][ops.length] || String(ops.length);

export const list = a => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} et ${a[a.length - 1]}`);
export const many = (a, one, more) => (a.length > 1 ? more : one);
export const horseOps = ops.filter(o => o.horse);
export const noLinkOps = ops.filter(o => !o.linkOut);
export const paidOps = ops.filter(o => o.affiliateUrl);
export const names = a => list(a.map(o => o.brand));
export const viaNetwork = paidOps.some(o => !new URL(o.affiliateUrl).hostname.endsWith(o.domain));

export const file = o => `operateur-${o.brand.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.html`;
export const games = o => ['Paris sportifs', ...(o.poker ? ['Poker'] : [])];

// La liste est une sélection commerciale : le dire partout où elle apparaît.
// Vrai tant que chaque opérateur « listed » a un contrat signé (confirmé par l'éditeur le 25/12/2026).
export const money = `Cette sélection n’est pas exhaustive. L’éditeur a un contrat d’affiliation avec chacun des opérateurs présentés. Les liens marqués « Publicité » peuvent lui rapporter une rémunération versée par l’opérateur.${affiliate.commission ? ` Mode de rémunération : ${affiliate.commission}.` : ''} Cette rémunération ne modifie ni l’ordre de la liste, ni le contenu des fiches.`;
export const noLinkNote = '* Pas de lien, car nous n’avons pas confirmé une page d’accueil consacrée aux paris sportifs.';

export const LIVE = {
  exclusion: ['Auto-exclusion du direct relevée', 'Le joueur peut se couper des seuls paris en direct, d’après la décision.'],
  projet: ['Limites en projet', 'L’opérateur a annoncé un outil, sans qu’il soit présenté comme disponible.'],
  suggere: ['Outil suggéré par l’ANJ', 'La décision invite l’opérateur à proposer une protection propre au direct.'],
  absent: ['Absence constatée', 'L’ANJ écrit que l’outil ou la protection attendus ne sont toujours pas proposés.'],
  aucun: ['Pas de constat', 'Aucune remarque sur le direct, ou pas de décision trouvée.'],
};
export const COLS = ['Tableau de bord', 'Retour comparatif', 'Limite de pertes', 'Auto-exclusion du direct', 'Appels aux joueurs'];

// Adresses connues, pour le contrôle rapide.
export const known = Object.fromEntries(cfg.operators.flatMap(o => [
  [o.domain, { c: o.company, main: true }],
  ...o.otherDomains.map(d => [d, { c: o.company, main: false, via: o.redirectsTo === d ? o.domain : undefined }]),
]));

// Pages du plan du site (hors 404).
export const PAGES = ['', ...ops.map(file), 'protections.html', 'vos-droits.html', 'face-a-face.html', 'ma-limite.html', 'lire-une-cote.html', 'controler-un-site.html', 'lexique.html', 'aide.html', 'transparence.html', 'contact.html', 'mentions-legales.html', 'vie-privee.html', 'conditions.html'];

export const meta = (path, title, description) => ({
  title: { absolute: `${title} | ${brand}` },
  description,
  alternates: { canonical: `/${path}` },
  openGraph: { title, description, locale: 'fr_FR', type: 'website' },
});
