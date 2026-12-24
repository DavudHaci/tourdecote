export const fmt = (n, d = 2) => n.toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });
export const num = s => Number(String(s).trim().replace(/\s/g, '').replace(',', '.'));
