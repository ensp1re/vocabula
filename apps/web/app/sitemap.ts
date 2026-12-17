import type { MetadataRoute } from 'next';
import { terms } from '@vocabula/vocabulary';
import { site } from '@/shared/config/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }, ...terms.map((t) => ({ url: `${site.url}/words/${t.slug}` }))];
}
