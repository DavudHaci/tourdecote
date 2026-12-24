import { PAGES, domain } from '@/lib/site';

export default function sitemap() {
  return PAGES.map(page => ({ url: `https://${domain}/${page}` }));
}
