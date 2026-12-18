import type { Path } from '@/types/common';

/**
 * Posts written by the CRM's blog agent and approved in the CRM (Website › Blogs).
 *
 * Read on the server with the CRM's publishable key, through two read-only
 * functions that only ever return this site's live posts. Cached for an hour;
 * the CRM calls /api/crm-revalidate the moment a post goes live, so a new post
 * appears within seconds. If the CRM cannot be reached the site simply shows
 * its own articles, never an error.
 */
const CRM = {
  url: process.env.CRM_SUPABASE_URL || 'https://syytqcadmtgowckdnbqh.supabase.co',
  key: process.env.CRM_SUPABASE_KEY || 'sb_publishable_So4yMfPoNDJz0Q8rn5fLtw_OXfoWzIa',
  host: 'bookmycharter.in',
};

export const CRM_BLOG_TAG = 'crm-blog';
export const CRM_BLOG_REVALIDATE = 3600;
export const BLOG_BASE = '/insights' as const;

export type CrmLang = 'en' | 'hi';

export interface CrmPostSummary {
  readonly slug: string;
  readonly lang: CrmLang;
  readonly title: string;
  readonly description: string;
  readonly published_at: string;
  readonly updated_at: string;
  readonly pair_slug: string | null;
}

export interface CrmPost extends CrmPostSummary {
  readonly h1: string | null;
  readonly body_md: string;
  readonly faqs: readonly { q?: string; a?: string; question?: string; answer?: string }[];
  readonly sources: readonly { title?: string; label?: string; url?: string }[];
}

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

async function call<T>(fn: string, args: Record<string, unknown>): Promise<T | null> {
  try {
    const res = await fetch(`${CRM.url}/rest/v1/rpc/${fn}`, {
      method: 'POST',
      headers: { apikey: CRM.key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_host: CRM.host, ...args }),
      next: { revalidate: CRM_BLOG_REVALIDATE, tags: [CRM_BLOG_TAG] },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

/** Every live CRM post (both languages), newest first. Empty when the CRM is unreachable. */
export async function crmPosts(): Promise<readonly CrmPostSummary[]> {
  const rows = await call<CrmPostSummary[]>('pub_blog_list', {});
  return Array.isArray(rows) ? rows.filter((r) => SLUG.test(r.slug) && (r.lang === 'en' || r.lang === 'hi')) : [];
}

/** One live post, `{ redirect }` when its address moved, or null. */
export async function crmPost(
  slug: string,
  lang: CrmLang,
): Promise<CrmPost | { redirect: string | null } | null> {
  if (!SLUG.test(slug)) return null;
  const row = await call<(CrmPost & { redirect?: string | null }) | null>('pub_blog_post', { p_slug: slug, p_lang: lang });
  if (!row || typeof row !== 'object') return null;
  if ('redirect' in row) return { redirect: row.redirect && SLUG.test(row.redirect) ? row.redirect : null };
  return row;
}

export const crmPath = (slug: string, lang: CrmLang): Path =>
  `${lang === 'hi' ? '/hi' : ''}${BLOG_BASE}/${slug}` as Path;

/** Body Markdown → the blocks the site's Prose component renders (one per blank-line gap). */
export const crmBlocks = (md: string): string[] =>
  md
    .replace(/\r\n/g, '\n')
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean)
    // A post repeats its title as H1 in the page header; drop a leading "# " line if the agent added one.
    .filter((b, i) => !(i === 0 && /^# /.test(b)));

export const isoDay = (ts: string | null | undefined) => String(ts ?? '').slice(0, 10);
