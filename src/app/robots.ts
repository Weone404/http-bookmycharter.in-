import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

/**
 * Search and answer-engine crawlers are explicitly welcome.
 *
 * The goal is retrievability, not manipulation: a crawler that cannot read the
 * pricing page cannot cite it. Named allowances exist so a future blanket
 * disallow cannot silently lock out AI retrieval.
 */
const RETRIEVAL_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot',
  'Applebot-Extended',
  'CCBot',
  'Amazonbot',
  'meta-externalagent',
  'Bytespider',
];

/**
 * Pincode and locality pages (/charter/<state>/<district>/<pincode>[/<locality>])
 * stay live for visitors and the area search, but are not offered for crawling:
 * about 186,000 near-template pages would read as scaled content to search
 * engines, and rendering them for crawlers is what used up the hosting quota.
 * State and district pages remain fully crawlable. A named crawler group
 * replaces the * group entirely, so every group carries the same disallow.
 */
const DISALLOW = ['/api/', '/charter/*/*/*'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: DISALLOW },
      ...RETRIEVAL_CRAWLERS.map((userAgent) => ({ userAgent, allow: '/', disallow: DISALLOW })),
    ],
    sitemap: [`${SITE.url}/sitemap.xml`],
    host: SITE.url,
  };
}
