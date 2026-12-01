import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { metadataForRoute } from '@/lib/metadata';
import { breadcrumbSchema, faqSchema, graph, webPageSchema } from '@/lib/schema';
import { getRoute } from '@/lib/routes';
import { whatsappLink } from '@/lib/site';
import { HOME_MORE_SERVICES, HOME_SERVICES, PRICING_FACTORS, THREE_STEPS } from '@/data/home';
import { CHARTER_ROUTES, routeHref } from '@/data/charter-routes';
import { classFits, formatKm, greatCircleKm } from '@/lib/route-math';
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
import { FlapBoard } from '@/components/home/FlapBoard';
import { WindowTilt } from '@/components/home/WindowTilt';
import { SiteImageFill } from '@/components/ui/SiteImageFill';
import { AreaSearch } from '@/components/areas/AreaSearch';

const PATH = '/' as const;

export const metadata: Metadata = metadataForRoute(PATH);

const SIGNATURE_SLUGS = ['delhi-to-mumbai', 'delhi-to-goa', 'delhi-to-udaipur', 'delhi-to-dehradun', 'mumbai-to-bengaluru', 'delhi-to-leh'];
const SIGNATURE_ROUTES = SIGNATURE_SLUGS.flatMap((slug) => {
  const r = CHARTER_ROUTES.find((x) => x.slug === slug);
  if (!r) return [];
  const km = greatCircleKm(r.from.icao, r.to.icao);
  const time = km === null ? null : (classFits(km).find((f) => f.id === 'midsize-jets')?.time ?? null);
  return [{ href: routeHref(r), from: r.from.city, to: r.to.city, km: km === null ? '' : formatKm(km), time }];
});

const WHATSAPP_MESSAGE = 'Hello, I would like to enquire about a charter.';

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
      <section className="hero-home on-dark relative bg-[var(--color-midnight)] text-[var(--color-ink-inverse)]">
        {/* Phones: the first screen is a private-jet cabin, with the sky seen
            through a window seat (shade lifts on load, view follows tilt, light
            follows the visitor's local time). Tablets and desktops: the same
            photograph full-bleed behind the text, as before. One image either
            way; the window is styling, not a second download. */}
        <div className="hero-media md:absolute md:inset-0 md:overflow-hidden">
          <FlapBoard text="DEL → ANYWHERE" />
          <div className="hero-window md:absolute md:inset-0">
            <HeroImage />
            <span aria-hidden="true" className="window-tint" />
            <span aria-hidden="true" className="window-glare" />
            <span aria-hidden="true" className="window-shade" />
          </div>
          <div
            aria-hidden="true"
            className="hero-scrim pointer-events-none absolute inset-0 hidden md:block bg-[linear-gradient(to_bottom,rgba(18,23,30,0.74)_0%,rgba(18,23,30,0.8)_45%,rgba(18,23,30,0.92)_100%)] lg:bg-[linear-gradient(to_right,rgba(18,23,30,0.95)_0%,rgba(18,23,30,0.8)_42%,rgba(18,23,30,0.15)_100%)]"
          />
        </div>
        <WindowTilt />
        <Container width="wide">
          <div className="relative pb-10 pt-[clamp(2.5rem,1.5rem+4vw,4.5rem)]">
            <p className="eyebrow">Private aviation across India</p>
            <h1 className="mt-5 max-w-[16ch] text-[length:var(--text-display)] leading-[0.98]">
              Private jet &amp; helicopter charter in India, <em className="italic text-[var(--color-accent)]">arranged around you</em>
            </h1>
            <p className="mt-6 max-w-[46ch] text-[length:var(--text-lead)] leading-relaxed text-[var(--color-ink-inverse)]/85">
              Tell us where you&rsquo;re going and when. Our charter desk finds the aircraft that fits,
              coordinates the airports and landing arrangements, and calls you back with options.
            </p>
            <p className="mt-4 text-[length:var(--text-small)] tracking-wide text-[var(--color-ink-inverse-muted)]">
              Free quote &middot; No payment to enquire &middot; Jets, helicopters and turboprops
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

      {/* ----------------------------------------------------------- MANIFESTO */}
      <Section ground="ivory" width="wide">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <p className="eyebrow">Book My Charter</p>
            <h2 className="mt-5 max-w-[18ch] text-[length:var(--text-display)] leading-[1]">
              Private aviation, <em className="italic text-[var(--color-sky)]">without the noise.</em>
            </h2>
          </div>
          <div className="max-w-[44ch] lg:pb-3">
            <p className="text-[length:var(--text-lead)] leading-relaxed">
              No queues, no fixed timetable and no hunting for the right aircraft. You tell us the
              trip; we arrange the jet or helicopter around it.
            </p>
            <p className="mt-4 text-[var(--color-ink-muted)]">
              One charter desk handles the details, from the aircraft and the airports to the
              landing arrangements, and stays your point of contact until you land.
            </p>
          </div>
        </div>
        <hr className="gilt-rule mt-[clamp(3rem,2rem+3vw,5rem)]" />
      </Section>

      {/* ------------------------------------------------------------ SERVICES
          One feature tile and four supporting tiles, each a full photograph
          with the words laid over it. Same five services, same order as the
          header, one click each. */}
      <Section ground="ivory" width="wide" className="pt-0!">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Charter services</p>
            <h2 className="mt-4 text-[length:var(--text-h1)]">Where would you like to go?</h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-[length:var(--text-small)] font-semibold text-[var(--color-accent)] hover:underline"
          >
            All services <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-4 md:grid-rows-2">
          {HOME_SERVICES.map((service, index) => (
            <li
              key={service.href}
              className={index === 0 ? 'md:col-span-2 md:row-span-2' : 'md:col-span-1'}
            >
              <Link
                href={service.href}
                className={`group relative flex h-full overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-midnight)] text-[var(--color-ink-inverse)] ${index === 0 ? 'min-h-[26rem] md:min-h-[34rem]' : 'min-h-[16.5rem]'}`}
              >
                <SiteImageFill
                  name={service.image}
                  sizes={index === 0 ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 25vw, 100vw'}
                  className="absolute! inset-0 h-full w-full transition-transform duration-[1.6s] ease-[var(--ease-flight)] group-hover:scale-[1.06]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(to_top,rgba(18,23,30,0.88)_0%,rgba(18,23,30,0.35)_45%,rgba(18,23,30,0)_75%)]"
                />
                <span className="relative mt-auto flex w-full items-end justify-between gap-4 p-5 sm:p-7">
                  <span>
                    <span className={`block font-[family-name:var(--font-display)] leading-[1.05] ${index === 0 ? 'text-[length:var(--text-h1)]' : 'text-[length:var(--text-h3)]'}`}>
                      {service.title}
                    </span>
                    <span className="mt-2 block max-w-[38ch] text-[length:var(--text-small)] leading-relaxed text-[var(--color-ink-inverse)]/80">
                      {service.summary}
                    </span>
                  </span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/30 transition-colors duration-[var(--duration-base)] group-hover:border-[var(--color-gilt)] group-hover:bg-[var(--color-gilt)] group-hover:text-[var(--color-midnight)]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <nav aria-label="More charter services" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {HOME_MORE_SERVICES.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex items-center rounded-[var(--radius-pill)] border border-[var(--color-hairline-strong)] px-4 py-2 text-[length:var(--text-small)] font-medium transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-accent)] hover:bg-[var(--color-surface)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Section>

      {/* ---------------------------------------------------------- THREE STEPS */}
      <Section ground="surface" width="wide" id="how-it-works">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          <div className="max-w-[40ch]">
            <p className="eyebrow">How it works</p>
            <h2 className="mt-4 text-[length:var(--text-h1)]">Your trip, handled in three steps</h2>
            <p className="mt-5 text-[var(--color-ink-muted)]">
              It takes about a minute to send, and there&rsquo;s nothing to pay to ask. Your quote is
              built for your exact route and date, so our desk talks you through it rather than
              quoting a number that doesn&rsquo;t fit your trip.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/request-a-charter">
                Start your request <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/how-it-works" variant="secondary">
                How booking works
              </Button>
            </div>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-hairline)] bg-[var(--color-hairline)]">
            {THREE_STEPS.map((step, i) => (
              <li key={step.title} className="flex items-start gap-5 bg-[var(--color-surface)] p-6 sm:gap-8 sm:p-8">
                <span className="font-[family-name:var(--font-display)] w-12 shrink-0 text-[2.25rem] leading-none text-[var(--color-gilt)] sm:w-16 sm:text-[3rem]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-[1.2rem] font-semibold">{step.title}</h3>
                  <p className="mt-2 text-[var(--color-ink-muted)]">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* ------------------------------------------------------------ AIRCRAFT */}
      <Section
        ground="ivory"
        width="wide"
        className="overflow-hidden"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[56ch]">
            <p className="eyebrow">The aircraft</p>
            <h2 id="home-aircraft-heading" className="mt-4 text-[length:var(--text-h1)]">
              Charter aircraft, chosen for the trip
            </h2>
            <p className="mt-4 text-[var(--color-ink-muted)]">
              Three things decide the aircraft, in this order: where you land, how far you fly and
              how many people are travelling. Our desk matches all three for you.
            </p>
          </div>
          <Link
            href="/aircraft"
            className="inline-flex items-center gap-1.5 text-[length:var(--text-small)] font-semibold text-[var(--color-accent)] hover:underline"
          >
            Explore the showroom <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-10" data-no-reveal>
          <FleetCarousel classes={fleetClasses()} headingId="home-aircraft-heading" />
        </div>
      </Section>

      {/* -------------------------------------------------------------- ROUTES */}
      <Section ground="surface" width="wide">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[56ch]">
            <p className="eyebrow">Signature routes</p>
            <h2 className="mt-4 text-[length:var(--text-h1)]">Popular private charter routes</h2>
            <p className="mt-4 text-[var(--color-ink-muted)]">
              Flying times are estimates for a midsize jet, worked out from the straight-line
              distance between the airports plus taxi and climb.
            </p>
          </div>
          <Link
            href="/routes"
            className="inline-flex items-center gap-1.5 text-[length:var(--text-small)] font-semibold text-[var(--color-accent)] hover:underline"
          >
            All routes <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-10 border-t border-[var(--color-hairline-strong)]">
          {SIGNATURE_ROUTES.map((r) => (
            <li key={r.href} className="border-b border-[var(--color-hairline-strong)]">
              <Link
                href={r.href}
                className="group grid grid-cols-[1fr_auto] items-center gap-4 py-5 transition-colors sm:grid-cols-[1fr_8rem_13rem_auto] sm:py-6"
              >
                <span className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] transition-transform duration-[var(--duration-base)] ease-[var(--ease-flight)] group-hover:translate-x-2">
                  {r.from} <span className="text-[var(--color-gilt)]">&rarr;</span> {r.to}
                </span>
                <span className="numeric hidden text-[var(--color-ink-muted)] sm:block">{r.km}</span>
                <span className="numeric hidden text-[var(--color-ink-muted)] sm:block">{r.time ?? ''}</span>
                <ArrowUpRight className="h-5 w-5 text-[var(--color-accent)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* ------------------------------------------------------ NEAR YOU */}
      <Section ground="midnight" width="wide" id="near-you">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_minmax(0,34rem)]">
          <div>
            <p className="eyebrow">Charter near you</p>
            <h2 className="mt-4 text-[length:var(--text-h1)]">Charter near me</h2>
            <p className="mt-4 max-w-[52ch] text-[var(--color-ink-inverse-muted)]">
              Enter your pincode or area to see the nearest airports and helipads, how far they
              are and how long the flight to major cities takes.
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

      {/* -------------------------------------------------------------- PRICING
          Answers the price question honestly without a headline figure: what
          builds a quote, and that the desk prices the actual trip. */}
      <Section ground="ivory" width="wide" id="pricing">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
          <div className="max-w-[44ch]">
            <p className="eyebrow">Your quote</p>
            <h2 className="mt-4 text-[length:var(--text-h1)]">Private jet price in India</h2>
            <p className="mt-5 text-[length:var(--text-lead)] leading-relaxed">
              A private jet or helicopter charter in India is priced per trip, not per seat. The
              aircraft, flying hours, positioning, airport charges, crew, waiting time and taxes
              all shape it.
            </p>
            <p className="mt-4 text-[var(--color-ink-muted)]">
              Because two trips are rarely alike, our charter desk prices your exact route and
              date, then walks you through every line of the quote.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/request-a-charter">Get your quote</Button>
              <Button href="/pricing" variant="secondary">What shapes the price</Button>
            </div>
          </div>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {PRICING_FACTORS.map((item) => (
              <div key={item.factor}>
                <dt className="border-t border-[var(--color-gilt)]/50 pt-4 font-semibold">{item.factor}</dt>
                <dd className="mt-2 text-[length:var(--text-small)] leading-relaxed text-[var(--color-ink-muted)]">
                  {item.explanation}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* ------------------------------------------------------------------ FAQ */}
      <Section ground="surface" width="default">
        <FaqSection heading="Private jet and helicopter charter FAQs" faqs={HOME_FAQS} />
      </Section>

      {/* ------------------------------------------------------------ FINAL CTA */}
      <section className="on-dark relative isolate overflow-hidden bg-[var(--color-midnight)] text-[var(--color-ink-inverse)]">
        <SiteImageFill name="band-request" sizes="100vw" className="absolute! inset-0 -z-10 h-full w-full opacity-45" />
        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(18,23,30,0.94)_0%,rgba(18,23,30,0.7)_55%,rgba(18,23,30,0.4)_100%)]" />
        <Container width="wide">
          <div className="py-[clamp(5rem,3rem+7vw,10rem)]">
            <p className="eyebrow">The charter desk</p>
            <h2 className="mt-5 max-w-[16ch] text-[length:var(--text-display)] leading-[1]">
              Speak to someone who <em className="italic text-[var(--color-gilt)]">arranges this every day.</em>
            </h2>
            <p className="mt-6 max-w-[48ch] text-[length:var(--text-lead)] text-[var(--color-ink-inverse-muted)]">
              Share your route, date and group size. We&rsquo;ll come back with aircraft options and
              a quote built for your trip.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/request-a-charter">
                Request a charter <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <a
                href={whatsappLink(WHATSAPP_MESSAGE)}
                data-track="whatsapp_click"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] border border-current/30 px-6 py-3.5 text-sm font-semibold transition-colors hover:border-[var(--color-gilt)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>
            <p className="mt-5 text-[length:var(--text-small)] text-[var(--color-ink-inverse-muted)]">
              Free quote &middot; No payment to enquire
            </p>
          </div>
        </Container>
      </section>

      <JsonLd
        json={graph([
          webPageSchema({ name: route.title, description: route.description, path: PATH }),
          breadcrumbSchema(PATH),
          faqSchema(HOME_FAQS, PATH),
        ])}
      />
    </>
  );
}
