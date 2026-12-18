import type { MetadataRoute } from 'next';
import { indexableRoutes } from '@/lib/routes';
import { absoluteUrl } from '@/lib/site';
import { HINDI_ALTERNATE, HINDI_PAGES, hindiHref } from '@/data/hindi';
import { PUBLISHED_AIRCRAFT } from '@/data/aircraft';
import { INSIGHTS } from '@/data/insights';
import { crmPath, crmPosts } from '@/lib/crm-blog';
import { CHARTER_ROUTES, routeHref } from '@/data/charter-routes';
import { DESTINATION_PAGES } from '@/data/destinations';
import { HELICOPTER_CITIES, helicopterCityHref } from '@/data/helicopter-cities';

/**
 * Only canonical, live, indexable URLs. No redirects, no 404s, no query
 * parameters, no noindex pages, and nothing whose page does not yet exist —
 * `status: 'planned'` routes are filtered out by `indexableRoutes()`.
 *
 * Pages generated from a dynamic segment have no registry entry, so they are
 * appended from the same data that generates them. That is deliberate: if an
 * aircraft stops being published, it leaves the sitemap in the same commit it
 * leaves the site.
 *
 * `lastModified` is a real editing date. A uniform "now" on every URL is
 * discounted as fake freshness.
 */
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const registry = indexableRoutes().map((route) => ({
    url: absoluteUrl(route.path),
    lastModified: new Date(route.lastModified),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const aircraft = PUBLISHED_AIRCRAFT.map((item) => ({
    url: absoluteUrl(item.href),
    lastModified: new Date('2026-09-17'),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  // Guides approved in the CRM: English and Hindi, each pair linked both ways.
  // A CRM rewrite of a built-in guide keeps that guide's one entry, with the rewrite's date.
  const crm = await crmPosts();
  const crmEn = new Map(crm.filter((p) => p.lang === 'en').map((p) => [p.slug, p]));
  const crmEntry = (p: (typeof crm)[number]) => {
    const self = absoluteUrl(crmPath(p.slug, p.lang));
    const other = p.pair_slug ? absoluteUrl(crmPath(p.pair_slug, p.lang === 'en' ? 'hi' : 'en')) : null;
    return {
      url: self,
      lastModified: new Date(p.updated_at),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      ...(other
        ? { alternates: { languages: p.lang === 'en' ? { 'en-IN': self, 'hi-IN': other } : { 'en-IN': other, 'hi-IN': self } } }
        : {}),
    };
  };

  const insights = INSIGHTS.map((item) => {
    const rewrite = crmEn.get(item.slug);
    return rewrite
      ? crmEntry(rewrite)
      : {
          url: absoluteUrl(item.canonical),
          lastModified: new Date(item.updated ?? item.published),
          changeFrequency: 'monthly' as const,
          priority: 0.6,
        };
  });
  const own = new Set(INSIGHTS.map((i) => i.slug));
  const crmEntries = crm.filter((p) => !(p.lang === 'en' && own.has(p.slug))).map(crmEntry);

  const dated = (path: string, priority: number) => ({
    url: absoluteUrl(path),
    lastModified: new Date('2026-09-28'),
    changeFrequency: 'monthly' as const,
    priority,
  });
  const routes = CHARTER_ROUTES.map((r) => dated(routeHref(r), 0.7));
  const cities = DESTINATION_PAGES.map((d) => dated(d.canonical, 0.7));
  const helicopterCities = HELICOPTER_CITIES.map((c) => dated(helicopterCityHref(c), 0.7));

  const hindi = HINDI_PAGES.map((p) => ({
    url: absoluteUrl(hindiHref(p)),
    lastModified: new Date('2026-12-01'),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  // English and Hindi pairs carry hreflang alternates both ways.
  const withLanguages = <T extends { url: string }>(entry: T) => {
    const path = entry.url.replace(absoluteUrl('/').replace(/\/$/, ''), '') || '/';
    const hi = HINDI_ALTERNATE[path];
    const en = Object.entries(HINDI_ALTERNATE).find(([, h]) => h === path)?.[0];
    const pair = hi ? { en: path, hi } : en ? { en, hi: path } : null;
    return pair
      ? {
          ...entry,
          alternates: {
            languages: {
              'en-IN': absoluteUrl(pair.en),
              'hi-IN': absoluteUrl(pair.hi),
            },
          },
        }
      : entry;
  };

  return [
    ...registry,
    ...aircraft,
    ...insights,
    ...cities,
    ...routes,
    ...helicopterCities,
    ...hindi,
  ]
    .map(withLanguages)
    .concat(crmEntries);
}
