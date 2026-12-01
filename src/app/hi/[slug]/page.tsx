import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HINDI_PAGES, hindiHref } from '@/data/hindi';
import { pageMetadata } from '@/lib/metadata';
import { faqSchema, graph, webPageSchema } from '@/lib/schema';
import { JsonLd } from '@/components/seo/JsonLd';
import { HindiPageView } from '@/components/content/HindiPageView';

export function generateStaticParams() {
  return HINDI_PAGES.filter((p) => p.slug).map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

const find = (slug: string) => HINDI_PAGES.find((p) => p.slug === slug && p.slug !== '');

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const page = find((await params).slug);
  if (!page) return {};
  return pageMetadata({
    title: page.title,
    description: page.description,
    path: hindiHref(page),
  });
}

export default async function HindiPageRoute({ params }: { params: Promise<{ slug: string }> }) {
  const page = find((await params).slug);
  if (!page) notFound();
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
