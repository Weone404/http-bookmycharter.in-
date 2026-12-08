import type { Faq } from '@/types/faq';
import type { Path } from '@/types/common';
import { ADDRESS, AREA_SERVED, CONTACT, SITE, SOCIAL, absoluteUrl } from './site';
import { breadcrumbTrail, getRoute, type DynamicCrumb } from './routes';
import { voice } from './business-model';

/**
 * JSON-LD builders.
 *
 * Two rules, enforced by review not by types: every node must correspond to
 * something visible on the page, and nothing here may invent a rating, review,
 * price, availability, award or credential.
 */
type JsonLdNode = Record<string, unknown>;

/**
 * The organisation.
 *
 * `LocalBusiness` is claimed alongside `Organization` only because there is one
 * real office at a real address. No branches are implied.
 *
 * The sister property bookmychardham.in is NOT listed in `sameAs` until A1
 * confirms the two sites belong to the same legal entity. Asserting a
 * relationship that may not exist is the same error as denying one that does.
 */
export function organizationSchema(): JsonLdNode {
  return {
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    legalName: SITE.legalName,
    alternateName: ['BookMyCharter', 'bookmycharter.in'],
    // Separates this business from the similarly named BookMyCharters (bookmycharters.com).
    disambiguatingDescription:
      'Book My Charter (bookmycharter.in) is a Delhi-based private jet, aircraft and helicopter charter desk. It is not BookMyCharters (bookmycharters.com).',
    url: SITE.url,
    logo: SITE.logo,
    description: voice().whatWeDo,
    telephone: CONTACT.phone,
    email: CONTACT.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: ADDRESS.street,
      addressLocality: ADDRESS.locality,
      addressRegion: ADDRESS.region,
      postalCode: ADDRESS.postalCode,
      addressCountry: ADDRESS.country,
    },
    ...(ADDRESS.geo
      ? {
          geo: { '@type': 'GeoCoordinates', latitude: ADDRESS.geo.lat, longitude: ADDRESS.geo.lng },
        }
      : {}),
    areaServed: AREA_SERVED.map((name) => ({ '@type': 'Place', name })),
    // Topics, not credentials: what the site explains and arranges.
    knowsAbout: [
      'Private jet charter',
      'Helicopter charter',
      'Aircraft charter',
      'Helicopter rental',
      'Corporate charter',
      'Empty leg flights',
      'Char Dham helicopter charter',
      'Helicopter flower dropping',
    ],
    availableLanguage: SITE.languages,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: CONTACT.phone,
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: SITE.languages,
    },
    ...(SOCIAL.length > 0 ? { sameAs: SOCIAL } : {}),
  };
}

export function websiteSchema(): JsonLdNode {
  return {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    description: SITE.description,
    inLanguage: 'en-IN',
    publisher: { '@id': `${SITE.url}/#organization` },
  };
}

export function webPageSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: Path;
}): JsonLdNode {
  return {
    '@type': 'WebPage',
    '@id': `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    isPartOf: { '@id': `${SITE.url}/#website` },
    about: { '@id': `${SITE.url}/#organization` },
    inLanguage: 'en-IN',
    // The same editing date the page shows and the sitemap publishes.
    ...(getRoute(path)?.lastModified ? { dateModified: getRoute(path)?.lastModified } : {}),
  };
}

/**
 * A service.
 *
 * No `offers` node: an Offer without a real price is an invented price, and no
 * indicative charter rate is published yet (docs/BUSINESS-DATA-REQUIRED E2).
 */
export function serviceSchema({
  name,
  description,
  path,
  area,
}: {
  name: string;
  description: string;
  path: Path;
  /** A specific place (e.g. a district and its state) instead of the site-wide list. */
  area?: JsonLdNode;
}): JsonLdNode {
  return {
    '@type': 'Service',
    '@id': `${absoluteUrl(path)}#service`,
    name,
    description,
    serviceType: name,
    provider: { '@id': `${SITE.url}/#organization` },
    areaServed: area ?? AREA_SERVED.map((placeName) => ({ '@type': 'Place', name: placeName })),
    url: absoluteUrl(path),
  };
}

/** Breadcrumbs, built from the route registry so they match what is rendered. */
export function breadcrumbSchema(path: Path, dynamic?: DynamicCrumb): JsonLdNode {
  const trail = breadcrumbTrail(path, dynamic);
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(path)}#breadcrumb`,
    itemListElement: trail.map((route, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: route.label,
      item: absoluteUrl(route.path),
    })),
  };
}

/**
 * FAQPage.
 *
 * Only ever emitted for questions rendered visibly on the same page. The
 * schema answer is the first sentence only — the elaboration stays on the page
 * where a reader can see it.
 */
export function faqSchema(faqs: readonly Faq[], path: Path): JsonLdNode | null {
  if (faqs.length === 0) return null;
  return {
    '@type': 'FAQPage',
    '@id': `${absoluteUrl(path)}#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}

/**
 * HowTo, for a step-by-step process rendered visibly on the same page (the
 * home page's "How to book a charter in 5 steps").
 */
export function howToSchema({
  name,
  description,
  steps,
  path,
}: {
  name: string;
  description: string;
  steps: readonly { title: string; description: string }[];
  path: Path;
}): JsonLdNode {
  return {
    '@type': 'HowTo',
    '@id': `${absoluteUrl(path)}#howto`,
    name,
    description,
    step: steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.title,
      text: s.description,
    })),
  };
}

/** Wrap nodes into a single @graph. One script tag per page, not five. */
export function graph(nodes: readonly (JsonLdNode | null)[]): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': nodes.filter((node): node is JsonLdNode => node !== null),
  });
}
