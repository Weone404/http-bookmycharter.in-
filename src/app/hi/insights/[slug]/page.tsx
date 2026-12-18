import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { pageMetadata } from '@/lib/metadata';
import { absoluteUrl } from '@/lib/site';
import { crmPath, crmPost, crmPosts, type CrmPost } from '@/lib/crm-blog';
import { CrmArticleView } from '@/components/content/CrmArticleView';

/** Hindi guides, written for Hindi searchers and approved in the CRM. */
export async function generateStaticParams() {
  return (await crmPosts()).filter((p) => p.lang === 'hi').map((p) => ({ slug: p.slug }));
}

export const dynamicParams = true;
export const revalidate = 3600;

async function load(slug: string): Promise<CrmPost | null> {
  const r = await crmPost(slug, 'hi');
  if (r && 'redirect' in r) {
    if (r.redirect) permanentRedirect(crmPath(r.redirect, 'hi'));
    return null;
  }
  return r;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = await load((await params).slug);
  if (!post) return {};
  const hi = absoluteUrl(crmPath(post.slug, 'hi'));
  // hreflang only when the English version is live too; English is the x-default.
  const languages = post.pair_slug
    ? { 'en-IN': absoluteUrl(crmPath(post.pair_slug, 'en')), 'hi-IN': hi, 'x-default': absoluteUrl(crmPath(post.pair_slug, 'en')) }
    : undefined;
  return pageMetadata({ title: post.title, description: post.description, path: crmPath(post.slug, 'hi'), ...(languages ? { languages } : {}) });
}

export default async function HindiGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const post = await load((await params).slug);
  if (!post) notFound();
  return <CrmArticleView post={post} lang="hi" />;
}
