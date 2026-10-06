import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { metadataForRoute } from '@/lib/metadata';
import { breadcrumbSchema, faqSchema, graph, howToSchema, webPageSchema } from '@/lib/schema';
import { AIRPORT_COUNT } from '@/lib/airport-search';
import { PUBLISHED_AIRCRAFT } from '@/data/aircraft';
import { classFits, formatKm, greatCircleKm } from '@/lib/route-math';
import { getRoute } from '@/lib/routes';
import { whatsappLink } from '@/lib/site';
import { HOME_MORE_SERVICES, HOME_SERVICES, HOW_IT_WORKS, PRICING_FACTORS } from '@/data/home';
import { FleetCarousel } from '@/components/fleet/FleetCarousel';
import { fleetClasses } from '@/data/fleet-classes';
import { HOME_FAQS } from '@/data/faqs';
import { JsonLd } from '@/components/seo/JsonLd';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { FaqSection } from '@/components/content/FaqSection';
import { HeroBooking } from '@/components/booking/HeroBooking';
import { HeroImage } from '@/components/home/HeroImage';
import { SiteImageFill } from '@/components/ui/SiteImageFill';
import { AreaSearch } from '@/components/areas/AreaSearch';
import { totals } from '@/lib/areas';

const PATH = '/' as const;

export const metadata: Metadata = metadataForRoute(PATH);

const WHATSAPP_MESSAGE = 'Hello, I would like to enquire about a charter.';

// Facts for the opening answer, computed from the site's own data so they
// always match the pages they summarise.
const DEL_BOM_KM = greatCircleKm('VIDP', 'VABB');
const DEL_BOM_JET =
  DEL_BOM_KM === null ? null : classFits(DEL_BOM_KM).find((f) => f.id === 'midsize-jets')?.time;

export default function HomePage() {
  const route = getRoute(PATH);
  if (!route) throw new Error('Home route missing from the registry.');

  return (
    <>
      {/* ---------------------------------------------------------------- HERO
          One job: start a request. Headline, one sentence, the form, and a
          line for people who would rather talk. Critical content is plain
          HTML; the 3D layer mounts behind it later and never blocks it. */}
      {/* No overflow-hidden on the section itself: the airport list is an
          absolute popover inside the form and extends below the hero by
          design. Only the background layers are clipped, in the wrapper. */}
      <section className="on-dark relative bg-[var(--color-midnight)] text-[var(--color-ink-inverse)]">
        <div className="absolute inset-0 overflow-hidden">
          <HeroImage />
          {/* Below lg the text spans the full width over the aircraft, so the
              scrim is even and strong enough for text anywhere on it. From lg
              the text sits left: dark there, clear on the right where the
              aircraft is. Measured: worst-case text contrast over the image
              at 390, 768, 1440 and 1920 px wide. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(11,23,38,0.74)_0%,rgba(11,23,38,0.8)_45%,rgba(11,23,38,0.92)_100%)] lg:bg-[linear-gradient(to_right,rgba(11,23,38,0.95)_0%,rgba(11,23,38,0.8)_42%,rgba(11,23,38,0.15)_100%)]"
          />
        </div>
        <Container width="wide">
          <div className="relative pb-10 pt-[clamp(2.5rem,1.5rem+4vw,4.5rem)]">
            <h1 className="max-w-[20ch] text-[length:var(--text-h1)] font-semibold leading-[1.05] tracking-[-0.02em]">
              Private Jet &amp; Helicopter Charter in India
            </h1>
            <p className="mt-4 max-w-[54ch] text-[length:var(--text-lead)] text-[var(--color-ink-inverse)]/85">
              Book My Charter arranges private jet and helicopter charter across India. Compare{' '}
              {PUBLISHED_AIRCRAFT.length} aircraft types, fly from any of {AIRPORT_COUNT} airports or an
              approved helipad, and see the nearest airport to any of{' '}
              {totals.pins.toLocaleString('en-IN')} pincodes.
              {DEL_BOM_KM !== null && DEL_BOM_JET
                ? ` Delhi to Mumbai is ${formatKm(DEL_BOM_KM)}, about ${DEL_BOM_JET} by jet.`
                : ''}{' '}
              Share your route, date and group size below for a quote.
            </p>

            {/* Below the desktop breakpoint the header has no service links,
                and the form fills the first screen — so the five services
                are repeated here as one row of chips, one tap each. */}
            <div className="-mx-[var(--spacing-gutter)] mt-6 overflow-x-auto xl:hidden">
              <ul className="flex w-max gap-2 px-[var(--spacing-gutter)]">
                <li>
                  <Link
                    href="/charter"
                    className="block whitespace-nowrap rounded-[var(--radius-pill)] border border-[var(--color-accent)] bg-[var(--color-accent)]/15 px-4 py-2 text-[length:var(--text-small)] font-semibold hover:border-white/50"
                  >
                    Charter near me
                  </Link>
                </li>
                {HOME_SERVICES.map((service) => (
                  <li key={service.href}>
                    <Link
                      href={service.href}
                      className="block whitespace-nowrap rounded-[var(--radius-pill)] border border-white/20 px-4 py-2 text-[length:var(--text-small)] font-medium hover:border-white/50"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <HeroBooking whatsappMessage={WHATSAPP_MESSAGE} />
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------ SERVICES
          The five services, one click each, directly under the hero and in
          the same order as the header. */}
      <Section ground="surface" width="wide" className="py-[clamp(2.5rem,1.5rem+3vw,4rem)]!">
        <h2 className="text-[length:var(--text-h2)] font-semibold leading-tight tracking-tight">
          Charter services
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {HOME_SERVICES.map((service, index) => (
            <li
              key={service.href}
              className={index === HOME_SERVICES.length - 1 ? 'col-span-2 sm:col-span-1' : ''}
            >
              <Link
                href={service.href}
                className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-hairline)] bg-[var(--color-surface)] transition-[border-color,box-shadow] duration-[var(--duration-fast)] hover:border-[var(--color-accent)] hover:shadow-[0_10px_30px_-12px_rgba(31,95,214,0.35)]"
              >
                <SiteImageFill
                  name={service.image}
                  sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                  className="aspect-[3/2] transition-transform duration-[var(--duration-base)] ease-[var(--ease-flight)] group-hover:scale-[1.03]"
                />
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <h3 className="text-[1.125rem] font-semibold leading-snug">{service.title}</h3>
                  <p className="mt-1.5 flex-1 text-[length:var(--text-small)] leading-relaxed text-[var(--color-ink-muted)]">
                    {service.summary}
                  </p>
                  <ArrowRight
                    className="mt-4 h-4 w-4 text-[var(--color-accent)] transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <nav aria-label="More charter services" className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {HOME_MORE_SERVICES.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex items-center rounded-[var(--radius-pill)] border border-[var(--color-hairline)] bg-[var(--color-ivory)] px-4 py-2 text-[length:var(--text-small)] font-medium transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent-strong)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Section>

      {/* ------------------------------------------------------ NEAR YOU
          Any pincode or area in India, or one tap on "use my location". */}
      <Section ground="midnight" width="wide" id="near-you">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_minmax(0,34rem)]">
          <div>
            <p className="text-[length:var(--text-micro)] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent-strong)]">
              Charter near you
            </p>
            <h2 className="mt-3 text-[length:var(--text-h2)] font-semibold leading-tight tracking-tight">
              Charter near me
            </h2>
            <p className="mt-4 max-w-[52ch] text-[var(--color-ink-inverse-muted)]">
              Every pincode and area in India has its own page: the nearest airports, how far they
              are, flying times to the big cities and a quote form.{' '}
              <span className="numeric">
                {totals.pins.toLocaleString('en-IN')} pincodes · {totals.districts} districts
              </span>
              .
            </p>
            <Link
              href="/charter"
              className="mt-5 inline-flex items-center gap-1.5 text-[length:var(--text-small)] font-semibold text-[var(--color-ink-inverse)] hover:underline"
            >
              Browse by state <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <AreaSearch label="Your pincode or area" />
        </div>
      </Section>

      {/* ------------------------------------------------------------ AIRCRAFT
          Choose by aircraft: seats, range and cruise speed for each group,
          computed from the fleet data — the spans across every type listed,
          so no figure appears here that is not on a type's own row. */}
      <Section
        ground="ivory"
        width="wide"
        className="overflow-hidden py-[clamp(3rem,2rem+4vw,5.5rem)]!"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[60ch]">
            <h2
              id="home-aircraft-heading"
              className="text-[length:var(--text-h2)] font-semibold leading-tight tracking-tight"
            >
              Charter aircraft
            </h2>
            <p className="mt-3 text-[var(--color-ink-muted)]">
              Three things decide the aircraft, in this order: where you land, how far you fly and
              how many people are travelling.
            </p>
          </div>
          <Link
            href="/aircraft"
            className="inline-flex items-center gap-1.5 text-[length:var(--text-small)] font-semibold text-[var(--color-accent-strong)] hover:underline"
          >
            All aircraft
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8">
          <FleetCarousel classes={fleetClasses()} headingId="home-aircraft-heading" />
        </div>
      </Section>

      {/* --------------------------------------------------------- HOW IT WORKS */}
      <Section ground="surface" width="wide" id="how-it-works">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[60ch]">
            <h2 className="text-[length:var(--text-h2)] font-semibold leading-tight tracking-tight">
              How to book a charter
            </h2>
            <p className="mt-3 text-[var(--color-ink-muted)]">
              Booking a private jet or helicopter takes five clear steps. Here is what happens after
              you send an enquiry.
            </p>
          </div>
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-1.5 text-[length:var(--text-small)] font-semibold text-[var(--color-accent-strong)] hover:underline"
          >
            How booking works
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {HOW_IT_WORKS.map((step) => (
            <li
              key={step.step}
              className="rounded-[var(--radius-card)] border border-[var(--color-hairline)] bg-[var(--color-ivory)] p-4 sm:p-5"
            >
              <span className="numeric inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent)] text-[length:var(--text-small)] font-semibold text-[var(--color-on-accent)]">
                {Number(step.step)}
              </span>
              <h3 className="mt-4 font-semibold leading-snug">{step.title}</h3>
              <p className="mt-2 text-[length:var(--text-small)] leading-relaxed text-[var(--color-ink-muted)]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* -------------------------------------------------------------- PRICING */}
      <Section ground="ivory" width="wide" id="pricing">
        <div className="max-w-[65ch]">
          <h2 className="text-[length:var(--text-h2)] font-semibold leading-tight tracking-tight">
            Private jet price in India
          </h2>
          {/* Answer-first: this paragraph is written to be quotable on its own. */}
          <p className="mt-5 text-[length:var(--text-lead)]">
            Private jet and helicopter charter cost in India depends on the aircraft type, flight
            hours, positioning, landing and parking, ground handling, crew, waiting time and taxes.
          </p>
          <p className="mt-4 text-[var(--color-ink-muted)]">
            We explain how a price is built instead of showing a headline figure. A
            &ldquo;from&rdquo; price that leaves out positioning and handling is not a real price.
            Here is every part of a charter quote. Any extra services you request are added on top.
          </p>
        </div>

        <dl className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {PRICING_FACTORS.map((item) => (
            <div key={item.factor}>
              <dt className="border-t border-[var(--color-hairline-strong)] pt-4 font-semibold">
                {item.factor}
              </dt>
              <dd className="mt-2 text-[length:var(--text-small)] text-[var(--color-ink-muted)]">
                {item.explanation}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-10">
          <Button href="/pricing" variant="secondary">
            See charter pricing
          </Button>
        </div>
      </Section>

      {/* ------------------------------------------------------------------ FAQ */}
      <Section ground="surface" width="default">
        <FaqSection heading="Private jet and helicopter charter FAQs" faqs={HOME_FAQS} />
      </Section>

      {/* ------------------------------------------------------------ FINAL CTA */}
      <Section ground="midnight" width="wide" className="py-[clamp(3rem,2rem+4vw,5.5rem)]!">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-[46ch]">
            <h2 className="text-[length:var(--text-h2)] font-semibold leading-tight tracking-tight">
              Book a private jet or helicopter
            </h2>
            <p className="mt-4 text-[var(--color-ink-inverse-muted)]">
              Your route, date and number of passengers is enough to start. You get aircraft options
              with the cost broken down, not one unexplained figure.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/request-a-charter">
              Request a Charter
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <a
              href={whatsappLink(WHATSAPP_MESSAGE)}
              data-track="whatsapp_click"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] border border-current/30 px-6 py-3.5 text-sm font-semibold hover:border-current"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </Section>

      <JsonLd
        json={graph([
          webPageSchema({ name: route.title, description: route.description, path: PATH }),
          breadcrumbSchema(PATH),
          faqSchema(HOME_FAQS, PATH),
          howToSchema({
            name: 'How to book a private jet or helicopter charter in India',
            description:
              'Booking a private jet or helicopter charter takes five steps, from sharing your route to flying.',
            steps: HOW_IT_WORKS,
            path: PATH,
          }),
        ])}
      />
    </>
  );
}
