import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pageMetadata } from '@/lib/metadata';
import { breadcrumbSchema, faqSchema, graph, webPageSchema } from '@/lib/schema';
import type { Faq } from '@/types/faq';
import { absoluteUrl } from '@/lib/site';
import { INSIGHTS, INSIGHT_CATEGORY_LABEL, insightBySlug } from '@/data/insights';
import { JsonLd } from '@/components/seo/JsonLd';
import { Section } from '@/components/ui/Section';
import { PageIntro } from '@/components/content/PageIntro';
import { GlanceCard, IntroLayout } from '@/components/content/GlanceCard';
import { Prose } from '@/components/content/Prose';
import { RelatedLinks } from '@/components/content/RelatedLinks';

export function generateStaticParams() {
  return INSIGHTS.map((i) => ({ slug: i.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = insightBySlug(slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description: article.summary,
    path: article.canonical,
  });
}


/** Plain text of a Prose block: links to their words, bold and list marks dropped. */
const plain = (block: string) =>
  block
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*/g, '')
    .split('\n')
    .map((l) => l.replace(/^(- |\d+\. )/, '').trim())
    .filter((l) => !l.startsWith('|'))
    .join(' ');

/**
 * The article's question headings and the answer printed under each, so the
 * FAQ markup repeats only what the page shows. Tables are left out of the
 * answer text; the sentence that introduces them stays.
 */
function questionsOf(body: readonly string[]): Faq[] {
  const out: Faq[] = [];
  body.forEach((block, i) => {
    if (!block.startsWith('## ') || !block.trim().endsWith('?')) return;
    const parts: string[] = [];
    for (let k = i + 1; k < body.length && !body[k]!.startsWith('## ') && parts.length < 2; k += 1) {
      const text = plain(body[k]!);
      if (text) parts.push(text);
    }
    if (parts.length) out.push({ question: block.slice(3).trim(), answer: parts.join(' ') });
  });
  return out;
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = insightBySlug(slug);
  if (!article) notFound();

  /**
   * Article schema authored by the organisation.
   *
   * Guides are written and maintained by the Book My Charter team, so the
   * author is the organisation itself; no individual byline is invented.
   */
  const articleSchema = {
    '@type': 'Article',
    '@id': `${absoluteUrl(article.canonical)}#article`,
    headline: article.title,
    description: article.summary,
    datePublished: article.published,
    ...(article.updated ? { dateModified: article.updated } : {}),
    articleSection: INSIGHT_CATEGORY_LABEL[article.category] ?? article.category,
    mainEntityOfPage: absoluteUrl(article.canonical),
    ...(article.sources?.length ? { citation: article.sources.map((x) => x.url) } : {}),
    inLanguage: 'en-IN',
    author: { '@id': `${absoluteUrl('/')}#organization` },
    publisher: { '@id': `${absoluteUrl('/')}#organization` },
  };

  // Computed from the article itself, at a conventional 200 words a minute,
  // so the figure cannot drift from the text it describes.
  const words = article.body.join(' ').split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  const firstSupport = article.supports[0];

  return (
    <>
      <Section ground="ivory" width="wide">
        <IntroLayout
          aside={
            <GlanceCard
              heading="In this guide"
              stats={[
                { label: 'Reading time', value: `${minutes} min` },
                { label: 'Related pages', value: article.supports.length },
              ]}
              {...(firstSupport
                ? { secondaryHref: firstSupport.href, secondaryLabel: firstSupport.label }
                : {})}
            />
          }
          intro={
            <PageIntro
              path={article.canonical}
              dynamic={{ path: article.canonical, label: article.title, parent: '/insights' }}
              eyebrow={INSIGHT_CATEGORY_LABEL[article.category] ?? article.category}
              title={article.title}
              summary={article.summary}
            >
              <p className="mt-6 text-[length:var(--text-small)] text-[var(--color-ink-muted)]">
                By the Book My Charter team · Published{' '}
                <time dateTime={article.published} className="numeric">
                  {article.published}
                </time>
                {article.updated ? (
                  <>
                    {' · Updated '}
                    <time dateTime={article.updated} className="numeric">
                      {article.updated}
                    </time>
                  </>
                ) : null}
              </p>
            </PageIntro>
          }
        >
          <article>
            <Prose paragraphs={article.body} />
            {article.sources?.length ? (
              <aside className="mt-12 max-w-[68ch] border-t border-[var(--color-hairline-strong)] pt-6">
                <h2 className="text-[length:var(--text-micro)] font-semibold tracking-[0.14em] text-[var(--color-ink-muted)] uppercase">
                  Sources
                </h2>
                <ul className="mt-3 space-y-2 text-[length:var(--text-small)]">
                  {article.sources.map((source) => (
                    <li key={source.url}>
                      <a href={source.url} target="_blank" rel="noopener" className="underline decoration-[var(--color-hairline-strong)] underline-offset-4 hover:decoration-[var(--color-accent)]">
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>
            ) : null}
          </article>
        </IntroLayout>
      </Section>

      <Section ground="ivory" width="wide" className="pt-0">
        <RelatedLinks links={article.supports} heading="Related charter pages" />
      </Section>

      <JsonLd
        json={graph([
          webPageSchema({
            name: article.title,
            description: article.summary,
            path: article.canonical,
          }),
          articleSchema,
          breadcrumbSchema(article.canonical, {
            path: article.canonical,
            label: article.title,
            parent: '/insights',
          }),
          faqSchema(questionsOf(article.body), article.canonical),
        ])}
      />
    </>
  );
}
