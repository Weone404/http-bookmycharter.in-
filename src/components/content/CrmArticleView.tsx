import Link from 'next/link';
import type { Path } from '@/types/common';
import type { Faq } from '@/types/faq';
import { absoluteUrl, SITE } from '@/lib/site';
import { breadcrumbSchema, faqSchema, graph, webPageSchema } from '@/lib/schema';
import { BLOG_BASE, crmBlocks, crmPath, isoDay, type CrmLang, type CrmPost } from '@/lib/crm-blog';
import { HINDI_FONT_STYLE } from '@/lib/hindi-fonts';
import { JsonLd } from '@/components/seo/JsonLd';
import { Section } from '@/components/ui/Section';
import { PageIntro } from '@/components/content/PageIntro';
import { GlanceCard, IntroLayout } from '@/components/content/GlanceCard';
import { Prose } from '@/components/content/Prose';
import { OnThisPage } from '@/components/content/OnThisPage';
import { proseHeadings } from '@/lib/heading-id';

const TEXT = {
  en: {
    eyebrow: 'Guide',
    by: 'By the Book My Charter team',
    published: 'Published',
    updated: 'Updated',
    glance: 'In this guide',
    reading: 'Reading time',
    min: 'min',
    faqs: 'Frequently asked questions',
    sources: 'Sources',
    other: 'यह गाइड हिंदी में पढ़ें',
    request: 'Request a Charter',
    onPage: 'On this page',
  },
  hi: {
    eyebrow: 'गाइड',
    by: 'Book My Charter टीम',
    published: 'प्रकाशित',
    updated: 'अपडेट',
    glance: 'इस गाइड में',
    reading: 'पढ़ने का समय',
    min: 'मिनट',
    faqs: 'अक्सर पूछे जाने वाले सवाल',
    sources: 'स्रोत',
    other: 'Read this guide in English',
    request: 'चार्टर के लिए पूछें',
    onPage: 'इस पेज पर',
  },
} as const;

/** Only official/primary sources with a real web address are listed. */
function cleanSources(post: CrmPost) {
  return post.sources
    .map((s) => ({ label: String(s.title || s.label || s.url || '').trim(), url: String(s.url || '').trim() }))
    .filter((s) => s.label && /^https:\/\//.test(s.url));
}

function cleanFaqs(post: CrmPost): Faq[] {
  return post.faqs
    .map((f) => ({ question: String(f.q ?? f.question ?? '').trim(), answer: String(f.a ?? f.answer ?? '').trim() }))
    .filter((f) => f.question && f.answer);
}

/**
 * One CRM-published guide, in the same layout as the site's own guides.
 * Byline is always the team (the site names no individual), and the FAQ
 * schema is emitted only for the questions shown on the page.
 */
export function CrmArticleView({ post, lang }: { post: CrmPost; lang: CrmLang }) {
  const t = TEXT[lang];
  const path = crmPath(post.slug, lang);
  const blocks = crmBlocks(post.body_md);
  const toc: [string, string][] = [];
  const faqs = cleanFaqs(post);
  const sources = cleanSources(post);
  toc.push(...proseHeadings(blocks), ...(faqs.length ? [['guide-faqs', t.faqs] as [string, string]] : []));
  const published = isoDay(post.published_at);
  const updated = isoDay(post.updated_at);
  const words = [post.body_md, ...faqs.map((f) => `${f.question} ${f.answer}`)].join(' ').split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  const otherLang: CrmLang = lang === 'en' ? 'hi' : 'en';
  const otherPath = post.pair_slug ? crmPath(post.pair_slug, otherLang) : null;
  const crumb =
    lang === 'en'
      ? { path, label: post.title, parent: BLOG_BASE as Path }
      : { path, label: post.title, parent: '/' as Path, between: [{ path: '/hi' as Path, label: 'हिंदी' }] };

  const article = {
    '@type': 'Article',
    '@id': `${absoluteUrl(path)}#article`,
    headline: post.title,
    description: post.description,
    datePublished: published,
    ...(updated && updated !== published ? { dateModified: updated } : {}),
    inLanguage: lang === 'hi' ? 'hi-IN' : 'en-IN',
    mainEntityOfPage: absoluteUrl(path),
    author: { '@id': `${SITE.url}/#organization` },
    publisher: { '@id': `${SITE.url}/#organization` },
  };

  const content = (
    <>
      <Section ground="ivory" width="wide">
        <IntroLayout
          intro={
            <PageIntro path={path} dynamic={crumb} eyebrow={t.eyebrow} title={post.h1 || post.title} summary={post.description}>
              <p className="mt-6 text-[length:var(--text-small)] text-[var(--color-ink-muted)]">
                {t.by} · {t.published}{' '}
                <time dateTime={published} className="numeric">
                  {published}
                </time>
                {updated && updated !== published ? (
                  <>
                    {` · ${t.updated} `}
                    <time dateTime={updated} className="numeric">
                      {updated}
                    </time>
                  </>
                ) : null}
              </p>
              {otherPath ? (
                <p className="mt-3 text-[length:var(--text-small)]">
                  <Link
                    href={otherPath}
                    hrefLang={otherLang === 'hi' ? 'hi-IN' : 'en-IN'}
                    lang={otherLang}
                    className="font-medium text-[var(--color-accent)] underline decoration-[var(--color-hairline-strong)] underline-offset-4 hover:decoration-[var(--color-accent)]"
                  >
                    {t.other}
                  </Link>
                </p>
              ) : null}
            </PageIntro>
          }
          aside={
            <div className="rail-sticky">
              <GlanceCard
                heading={t.glance}
                stats={[
                  { label: t.reading, value: `${minutes} ${t.min}` },
                  ...(faqs.length ? [{ label: t.faqs, value: faqs.length }] : []),
                ]}
                primaryLabel={t.request}
              />
              <OnThisPage heading={t.onPage} items={toc} />
            </div>
          }
        >
          <article>
            <Prose paragraphs={blocks} />
            {faqs.length ? (
              <section className="mt-12 max-w-[68ch] space-y-6">
                <h2 id="guide-faqs" className="scroll-mt-28 text-[length:var(--text-h2)] leading-tight">{t.faqs}</h2>
                {faqs.map((f) => (
                  <div key={f.question}>
                    <h3 className="text-[length:var(--text-h3)] font-semibold tracking-tight">{f.question}</h3>
                    <p className="mt-2">{f.answer}</p>
                  </div>
                ))}
              </section>
            ) : null}
            {sources.length ? (
              <aside className="mt-12 max-w-[68ch] border-t border-[var(--color-hairline-strong)] pt-6">
                <h2 className="text-[length:var(--text-micro)] font-semibold tracking-[0.14em] text-[var(--color-ink-muted)] uppercase">
                  {t.sources}
                </h2>
                <ul className="mt-3 space-y-2 text-[length:var(--text-small)]">
                  {sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener" className="underline decoration-[var(--color-hairline-strong)] underline-offset-4 hover:decoration-[var(--color-accent)]">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>
            ) : null}
          </article>
        </IntroLayout>
      </Section>

      <JsonLd
        json={graph([
          { ...webPageSchema({ name: post.title, description: post.description, path }), inLanguage: lang === 'hi' ? 'hi-IN' : 'en-IN' },
          article,
          breadcrumbSchema(path, crumb),
          faqSchema(faqs, path),
        ])}
      />
    </>
  );

  return lang === 'hi' ? (
    <div lang="hi" style={HINDI_FONT_STYLE}>
      {content}
    </div>
  ) : (
    content
  );
}
