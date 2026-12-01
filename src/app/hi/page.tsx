import type { Metadata } from 'next';
import { HINDI_PAGES, hindiHref } from '@/data/hindi';
import { pageMetadata } from '@/lib/metadata';
import { faqSchema, graph, webPageSchema } from '@/lib/schema';
import { JsonLd } from '@/components/seo/JsonLd';
import { HindiPageView } from '@/components/content/HindiPageView';

const page = HINDI_PAGES.find((p) => p.slug === '');
if (!page) throw new Error('Hindi home page missing.');

export const metadata: Metadata = pageMetadata({
  title: page.title,
  description: page.description,
  path: hindiHref(page),
});

export default function HindiHome() {
  if (!page) return null;
  const path = hindiHref(page);
  return (
    <>
      <HindiPageView page={page} />
      <JsonLd
        json={graph([
          {
            ...webPageSchema({
              path,
              name: page.title,
              description: page.description,
            }),
            inLanguage: 'hi-IN',
          },
          faqSchema(page.faqs, path),
        ])}
      />
    </>
  );
}
