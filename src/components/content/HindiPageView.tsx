import type { CSSProperties } from 'react';
import { Noto_Sans_Devanagari, Noto_Serif_Devanagari } from 'next/font/google';
import Link from 'next/link';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import type { HindiPage } from '@/data/hindi';
import { HINDI_PAGES, hindiHref } from '@/data/hindi';
import { CONTACT, whatsappLink } from '@/lib/site';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { SiteImageFill } from '@/components/ui/SiteImageFill';
import { heroImageFor } from '@/lib/page-images';

// Devanagari faces, loaded only on Hindi pages: the Latin display and body
// fonts have no Devanagari glyphs, and a matched pair keeps the editorial feel.
const hiSerif = Noto_Serif_Devanagari({
  subsets: ['devanagari'],
  weight: ['500', '600'],
  display: 'swap',
});
const hiSans = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '600'],
  display: 'swap',
});

/**
 * One layout for every Hindi page. The page is marked lang="hi" so browsers,
 * screen readers and search engines read it as Hindi inside the English site
 * shell. WhatsApp leads, because it is how most visitors here start a request.
 */
export function HindiPageView({ page }: { page: HindiPage }) {
  const others = HINDI_PAGES.filter((p) => p.slug !== page.slug);
  return (
    <div
      lang="hi"
      style={
        {
          '--font-display': `${hiSerif.style.fontFamily}, var(--font-cormorant), serif`,
          '--font-sans': `${hiSans.style.fontFamily}, var(--font-manrope), sans-serif`,
          fontFamily: 'var(--font-sans)',
        } as CSSProperties
      }
    >
      <section className="on-dark relative isolate overflow-hidden bg-[var(--color-midnight)] text-[var(--color-ink-inverse)]">
        <SiteImageFill
          name={heroImageFor(page.enPath)}
          sizes="100vw"
          className="absolute! inset-0 -z-10 h-full w-full"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(18,23,30,0.94)_0%,rgba(18,23,30,0.78)_50%,rgba(18,23,30,0.35)_100%)]"
        />
        <Container width="wide">
          <div className="py-[clamp(4rem,3rem+5vw,8rem)]">
            <nav aria-label="Breadcrumb" className="text-[length:var(--text-small)]">
              <Link href="/hi" className="hover:underline">
                होम
              </Link>
              {page.slug ? <span className="opacity-70"> / {page.eyebrow}</span> : null}
              <span className="opacity-70"> · </span>
              <Link href={page.enPath} hrefLang="en" className="hover:underline">
                English
              </Link>
            </nav>
            <p className="eyebrow mt-8">{page.eyebrow}</p>
            <h1 className="mt-5 max-w-[18ch] text-[length:var(--text-display)] leading-[1.1]">
              {page.h1}
            </h1>
            <p className="mt-6 max-w-[52ch] text-[length:var(--text-lead)] leading-relaxed text-[var(--color-ink-inverse)]/85">
              {page.lead}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={whatsappLink(page.whatsapp)}
                data-track="whatsapp_click"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-accent)] px-6 py-3.5 text-sm font-semibold text-[var(--color-on-accent)] hover:bg-[var(--color-accent-strong)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp पर कोटेशन लें
              </a>
              <a
                href={`tel:${CONTACT.phone}`}
                data-track="phone_click"
                className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-current/30 px-6 py-3.5 text-sm font-semibold hover:border-[var(--color-gilt)]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" /> कॉल करें {CONTACT.phoneDisplay}
              </a>
            </div>
            <p className="mt-5 text-[length:var(--text-small)] text-[var(--color-ink-inverse-muted)]">
              कोटेशन मुफ़्त · पूछताछ के लिए कोई भुगतान नहीं
            </p>
          </div>
        </Container>
      </section>

      <Section ground="ivory" width="wide">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div className="max-w-[68ch] space-y-12">
            {page.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-[length:var(--text-h2)] leading-tight">{section.heading}</h2>
                <div className="mt-5 space-y-4 text-[1.0625rem] leading-[1.85]">
                  {section.body.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <aside className="self-start rounded-[var(--radius-card)] border border-[var(--color-hairline)] bg-[var(--color-surface)] p-7">
            <h2 className="text-[length:var(--text-h3)]">एक नज़र में</h2>
            <ul className="mt-5 space-y-3">
              {page.points.map((point) => (
                <li key={point} className="flex gap-3 leading-relaxed">
                  <span
                    aria-hidden="true"
                    className="mt-[0.8em] h-px w-4 shrink-0 bg-[var(--color-gilt)]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/request-a-charter"
              className="mt-7 inline-flex items-center gap-2 text-[length:var(--text-small)] font-semibold text-[var(--color-accent)] hover:underline"
            >
              ऑनलाइन अनुरोध भेजें (English फ़ॉर्म) <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </Section>

      <Section ground="surface" width="wide">
        <h2 className="text-[length:var(--text-h1)]">अक्सर पूछे जाने वाले सवाल</h2>
        <div className="mt-8 max-w-[72ch] divide-y divide-[var(--color-hairline-strong)] border-y border-[var(--color-hairline-strong)]">
          {page.faqs.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="cursor-pointer list-none text-[1.15rem] font-semibold">
                {faq.question}
              </summary>
              <p className="mt-3 leading-[1.85] text-[var(--color-ink-muted)]">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section ground="ivory" width="wide">
        <h2 className="text-[length:var(--text-h2)]">हिंदी में और पढ़ें</h2>
        <ul className="mt-6 flex flex-wrap gap-2">
          {others.map((p) => (
            <li key={p.slug || 'home'}>
              <Link
                href={hindiHref(p)}
                className="inline-flex rounded-[var(--radius-pill)] border border-[var(--color-hairline-strong)] px-4 py-2 text-[length:var(--text-small)] hover:border-[var(--color-accent)]"
              >
                {p.h1}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
