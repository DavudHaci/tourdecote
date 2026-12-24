import { domain } from '@/lib/site';

export default function robots() {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `https://${domain}/sitemap.xml` };
}
