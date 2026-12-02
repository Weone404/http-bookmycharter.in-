import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import type { Path } from '@/types/common';
import { pageMetadata } from '@/lib/metadata';
import { breadcrumbSchema, faqSchema, graph, webPageSchema } from '@/lib/schema';
import type { Faq } from '@/types/faq';
import {
  FIXED_MINUTES,
  HELICOPTER_MAX_KM,
  RANGE_MARGIN,
  ROUTING_FACTOR,
  formatDuration,
  formatKm,
  greatCircleKm,
  kmToNm,
} from '@/lib/route-math';
import { CHARTER_ROUTES, routeHref } from '@/data/charter-routes';
import { FaqSection } from '@/components/content/FaqSection';
import { AIRCRAFT_SPEC_SOURCE } from '@/data/aircraft.generated';
import { AIRCRAFT, aircraftBySlug, formatRange, type ResolvedAircraft } from '@/data/aircraft';
import {
  CLASS_META_BY_ID,
  FLEET_CLASS_META,
  KTS_TO_KMH,
  NM_TO_KM,
  classOf,
  formatSpan,
  inKm,
  listItems,
} from '@/data/fleet-classes';
import { JsonLd } from '@/components/seo/JsonLd';
import { Section } from '@/components/ui/Section';
import { PageIntro } from '@/components/content/PageIntro';
import { HeroActions } from '@/components/booking/HeroActions';
import { heroImageForCategory } from '@/lib/page-images';
import { TYPE_IMAGES } from '@/data/type-images.generated';
import { PointList, Prose } from '@/components/content/Prose';
import { RelatedLinks } from '@/components/content/RelatedLinks';
import { AircraftList } from '@/components/aircraft/AircraftList';
import { AircraftPhoto } from '@/components/aircraft/AircraftPhoto';

/**
 * One page per aircraft type, for every type on the sheet.
 *
 * UX first: the hero carries the three numbers people choose by (seats,
 * range, speed, with km beside nm) and the quote button. Then the full
 * specification and who the type suits, then the other types in the same
 * class, then the written narrative where one exists.
 *
 * Types without a curated write-up are built only from the specification
 * sheet and its own description line. Nothing is inferred beyond arithmetic
 * (nm to km).
 */
export function generateStaticParams() {
  return AIRCRAFT.map((a) => ({ slug: a.slug }));
}

export const dynamicParams = false;

const CATEGORY_HUB: Record<string, { label: string; href: Path }> = {
  helicopter: { label: 'Helicopters', href: '/aircraft/helicopters' },
  'private-jet': { label: 'Private jets', href: '/aircraft/private-jets' },
  turboprop: { label: 'Turboprops', href: '/aircraft/turboprops' },
  'executive-airliner': { label: 'Aircraft', href: '/aircraft' },
  'group-charter': { label: 'Aircraft', href: '/aircraft' },
};

function summaryFor(aircraft: ResolvedAircraft): string {
  if (aircraft.curated) return aircraft.curated.summary;
  const meta = CLASS_META_BY_ID.get(classOf(aircraft));
  const seats = formatSpan(aircraft.specs.passengers);
  const range = inKm(aircraft.specs.rangeNm, NM_TO_KM, 'km');
  const kind = meta ? meta.singular.toLowerCase() : 'aircraft';
  const facts = [seats ? `${seats} passengers` : null, range ? `a range of about ${range}` : null]
    .filter(Boolean)
    .join(' and ');
  return `The ${aircraft.name} is a ${kind} for charter in India${facts ? `, with ${facts}` : ''}. ${
    aircraft.sourceDescription ?? ''
  }`.trim();
}

/**
 * Our route pages this type can fly nonstop, under the same planning rule the
 * route pages state: flown distance is the straight line plus 10%, a type fits
 * if 80% of its upper typical range covers it, and flying time is flown
 * distance over typical cruise plus fixed taxi, climb and descent minutes.
 */
function nonstopRoutes(aircraft: ResolvedAircraft) {
  const range = aircraft.specs.rangeNm;
  const cruise = aircraft.specs.cruiseKts;
  if (!range || !cruise) return [];
  return CHARTER_ROUTES.flatMap((r) => {
    const km = greatCircleKm(r.from.icao, r.to.icao);
    if (km === null) return [];
    if (aircraft.category === 'helicopter' && km > HELICOPTER_MAX_KM) return [];
    const nm = kmToNm(km) * ROUTING_FACTOR;
    if (range.max * RANGE_MARGIN < nm) return [];
    const quick = formatDuration(nm / cruise.max + FIXED_MINUTES / 60);
    const slow = formatDuration(nm / cruise.min + FIXED_MINUTES / 60);
    return [
      {
        label: `${r.from.city} to ${r.to.city}`,
        href: routeHref(r),
        km,
        time: quick === slow ? quick : `${quick} – ${slow}`,
      },
    ];
  }).sort((a, b) => a.km - b.km);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const aircraft = aircraftBySlug(slug);
  if (!aircraft) return {};
  // Built only from the spec figures we hold; falls back to the summary when either is missing.
  const seats = formatRange(aircraft.specs.passengers);
  const range = formatRange(aircraft.specs.rangeNm, 'nm');
  return pageMetadata({
    title: `${aircraft.name} Charter in India`,
    description:
      seats && range
        ? `Charter the ${aircraft.name} in India: ${seats} seats and ${range} range, typical for the type. See what it suits best and when to pick another aircraft.`
        : summaryFor(aircraft).slice(0, 155),
    path: aircraft.href,
  });
}

export default async function AircraftDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const aircraft = aircraftBySlug(slug);
  if (!aircraft) notFound();

  const curated = aircraft.curated;
  const classId = classOf(aircraft);
  const meta = CLASS_META_BY_ID.get(classId);
  const hub = CATEGORY_HUB[aircraft.category] ?? { label: 'Aircraft', href: '/aircraft' as Path };
  const siblings = AIRCRAFT.filter((a) => a.slug !== aircraft.slug && classOf(a) === classId);
  const summary = summaryFor(aircraft);
  const quote = meta?.quote;

  const seats = formatSpan(aircraft.specs.passengers);
  const range = formatSpan(aircraft.specs.rangeNm, 'nm');
  const rangeKm = inKm(aircraft.specs.rangeNm, NM_TO_KM, 'km');
  const speed = formatSpan(aircraft.specs.cruiseKts, 'kts');
  const speedKmh = inKm(aircraft.specs.cruiseKts, KTS_TO_KMH, 'km/h');
  const crew = formatRange(aircraft.specs.crew);

  const specs: { label: string; value: string | null }[] = [
    { label: 'Class', value: meta?.singular ?? null },
    { label: 'Passengers', value: seats },
    { label: 'Range', value: range && rangeKm ? `${range} (about ${rangeKm})` : range },
    { label: 'Cruise speed', value: speed && speedKmh ? `${speed} (about ${speedKmh})` : speed },
    { label: 'Flight crew', value: crew },
    { label: 'Baggage', value: aircraft.specs.baggageNote },
  ];

  // Plain-language facts for types without a curated "best for" list:
  // restatements of the sheet, nothing more.
  const simpleFacts = [
    seats ? `Carries ${seats} passengers in a typical layout` : null,
    rangeKm ? `Flies up to about ${rangeKm} without a fuel stop, in typical conditions` : null,
    speedKmh ? `Cruises at about ${speedKmh}` : null,
    crew ? `Flown by ${crew} ${crew === '1' ? 'pilot' : 'pilots'}` : null,
    meta ? meta.description : null,
  ].filter((fact): fact is string => fact !== null);

  const routes = nonstopRoutes(aircraft);
  // Spread across the distances: shortest, longest and a few between.
  const shown =
    routes.length <= 6
      ? routes
      : [0, 0.2, 0.4, 0.6, 0.8, 1].map((q) => routes[Math.round(q * (routes.length - 1))]!)
          .filter((r, idx, all) => all.indexOf(r) === idx);
  const longest = routes[routes.length - 1];
  const noun = meta ? meta.singular.toLowerCase() : 'aircraft';
  const faqs: Faq[] = [
    ...(seats
      ? [{
          question: `How many passengers does the ${aircraft.name} carry?`,
          answer: `The ${aircraft.name} usually carries ${seats} passengers in a typical charter layout. The exact number depends on how the individual aircraft is fitted, so the charter desk confirms it for the aircraft quoted.`,
        }]
      : []),
    ...(rangeKm
      ? [{
          question: `How far can the ${aircraft.name} fly without stopping?`,
          answer: `Its typical range is about ${rangeKm}${range ? ` (${range})` : ''} in ideal conditions. With passengers, baggage, reserves and winds the practical distance is shorter${
            longest
              ? routes.length === CHARTER_ROUTES.length
                ? '; that still covers every route on our site nonstop under our planning rule'
                : `; of the routes on our site, the longest it fits nonstop under our planning rule is ${longest.label}, about ${formatKm(longest.km)}`
              : ''
          }.`,
        }]
      : []),
    ...(speedKmh
      ? [{
          question: `How fast is the ${aircraft.name}?`,
          answer: `The ${aircraft.name} cruises at about ${speedKmh}${speed ? ` (${speed})` : ''}. Door-to-door time also depends on taxi, climb, descent and the route flown, which is why our flying times add fixed minutes for those.`,
        }]
      : []),
    {
      question: `Can I charter the ${aircraft.name} in India?`,
      answer: `Yes, when one is available for your date. Charter in India is flown by DGCA-permitted operators, and availability depends on where their aircraft are based. Ask for the ${aircraft.name}, or let the desk suggest another ${noun} that fits your route and group.`,
    },
  ];

  return (
    <>
      <Section ground="ivory" width="wide" className="pb-0">
        <PageIntro
          path={aircraft.href}
          dynamic={{ path: aircraft.href, label: aircraft.name, parent: hub.href }}
          eyebrow={[meta?.singular, curated?.manufacturer].filter(Boolean).join(' · ')}
          title={aircraft.name}
          summary={summary}
          image={heroImageForCategory(aircraft.category)}
          {...(TYPE_IMAGES[aircraft.slug] ? { picture: TYPE_IMAGES[aircraft.slug] } : {})}
          action={
            <>
              <dl className="mt-7 grid max-w-2xl grid-cols-3 gap-2 sm:gap-3">
                {[
                  { label: 'Seats', value: seats, sub: 'passengers' },
                  { label: 'Range', value: range, sub: rangeKm },
                  { label: 'Speed', value: speed, sub: speedKmh },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[var(--radius-control)] border border-white/15 bg-white/10 px-3 py-3 backdrop-blur-sm sm:px-4"
                  >
                    <dt className="text-[length:var(--text-micro)] uppercase tracking-[0.12em] text-[var(--color-ink-inverse-muted)]">
                      {stat.label}
                    </dt>
                    <dd className="numeric mt-1 text-[length:var(--text-small)] font-semibold sm:text-base">
                      {stat.value ?? '—'}
                    </dd>
                    {stat.value && stat.sub ? (
                      <dd className="numeric text-[length:var(--text-micro)] text-[var(--color-ink-inverse-muted)]">
                        {stat.sub}
                      </dd>
                    ) : null}
                  </div>
                ))}
              </dl>
              <HeroActions
                href={quote ? `/request-a-charter?aircraft=${quote}` : '/request-a-charter'}
                label={`Get a ${aircraft.name} quote`}
              />
            </>
          }
        />
        {/* Renders nothing until a credited Commons photo of this exact type is confirmed. */}
        <AircraftPhoto
          slug={aircraft.slug}
          name={aircraft.name}
          sizes="(min-width: 1280px) 72rem, 100vw"
          className="mt-10 max-w-5xl"
        />
      </Section>

      <Section ground="midnight" width="wide">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-[length:var(--text-h3)] font-semibold tracking-tight">
              {aircraft.name} specifications (typical)
            </h2>
            <dl className="mt-5 divide-y divide-white/10 border-t border-white/10">
              {/* A specification we do not have is omitted entirely. There is no
                  placeholder value and no inferred figure. */}
              {specs
                .filter((spec) => spec.value !== null)
                .map((spec) => (
                  <div
                    key={spec.label}
                    className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between sm:gap-6"
                  >
                    <dt className="text-[var(--color-ink-inverse-muted)]">{spec.label}</dt>
                    <dd className="numeric font-medium sm:text-right">{spec.value}</dd>
                  </div>
                ))}
            </dl>
            <p className="mt-5 text-[length:var(--text-small)] text-[var(--color-ink-inverse-muted)]">
              Typical for the type, not for one specific aircraft. Figures vary with variant,
              options, weight, altitude and temperature. Source: our aircraft specification sheet ({AIRCRAFT_SPEC_SOURCE.dated}).
            </p>
          </div>

          <div className="space-y-10">
            {curated ? (
              <>
                <PointList heading={`What is the ${aircraft.name} best for?`} points={curated.idealFor} />
                {curated.limitations ? (
                  <PointList
                    heading={`When is another aircraft a better choice?`}
                    points={curated.limitations}
                  />
                ) : null}
              </>
            ) : (
              <>
                <PointList heading={`What is the ${aircraft.name} like?`} points={simpleFacts} />
                {aircraft.sourceDescription ? (
                  <div>
                    <h2 className="text-[length:var(--text-h3)] font-semibold tracking-tight">
                      {aircraft.name} overview
                    </h2>
                    <p className="mt-4 text-[var(--color-ink-inverse-muted)]">
                      {aircraft.sourceDescription}
                    </p>
                  </div>
                ) : null}
              </>
            )}
          </div>
        </div>
      </Section>

      {siblings.length > 0 && meta ? (
        <Section ground="ivory" width="wide">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[length:var(--text-h2)] font-semibold leading-tight tracking-tight">
              Other {meta.label.toLowerCase()} for charter
            </h2>
            <Link
              href={meta.listHref}
              className="inline-flex items-center gap-1.5 text-[length:var(--text-small)] font-semibold text-[var(--color-accent-strong)] hover:underline"
            >
              View all {meta.label.toLowerCase()}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-6">
            <AircraftList
              items={listItems(siblings)}
              classes={FLEET_CLASS_META.map(({ id, label }) => ({ id, label }))}
            />
          </div>
        </Section>
      ) : null}

      {curated?.narrative && curated.narrative.length > 0 ? (
        <Section ground="surface" width="default">
          <h2 className="text-[length:var(--text-h2)] font-semibold leading-tight tracking-tight">
            About the {aircraft.name}
          </h2>
          <div className="mt-6">
            <Prose paragraphs={curated.narrative} />
          </div>
        </Section>
      ) : null}

      {shown.length > 0 ? (
        <Section ground="surface" width="wide">
          <h2 className="text-[length:var(--text-h2)] font-semibold leading-tight tracking-tight">
            Which routes can the {aircraft.name} fly nonstop?
          </h2>
          <p className="mt-4 max-w-[65ch] text-[var(--color-ink-muted)]">
            Of the {CHARTER_ROUTES.length} routes on our site, the {aircraft.name} fits{' '}
            <span className="numeric font-semibold text-[var(--color-ink)]">{routes.length}</span> nonstop
            under our planning rule
            {longest && routes.length < CHARTER_ROUTES.length ? <>, up to {longest.label} at about {formatKm(longest.km)}</> : null}. A sample, shortest to
            longest; times are estimates, not schedules.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((r) => (
              <li key={r.href}>
                <Link
                  href={r.href}
                  className="group flex h-full flex-col rounded-[var(--radius-card)] border border-[var(--color-hairline)] bg-[var(--color-ivory)] p-5 transition-colors hover:border-[var(--color-accent)]"
                >
                  <span className="font-semibold group-hover:text-[var(--color-accent-strong)]">{r.label}</span>
                  <span className="numeric mt-2 text-[length:var(--text-small)] text-[var(--color-ink-muted)]">
                    {formatKm(r.km)} · about {r.time}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section ground="ivory" width="default">
        <FaqSection heading={`${aircraft.name} charter questions`} faqs={faqs} />
      </Section>

      <Section ground="ivory" width="wide" className="pt-0">
        <RelatedLinks
          links={[
            { label: hub.label, href: hub.href, description: 'All types in this category' },
            {
              label: 'Charter Pricing',
              href: '/pricing',
              description: 'What drives the cost of a trip',
            },
            {
              label: 'How It Works',
              href: '/how-it-works',
              description: 'From enquiry to departure',
            },
            {
              label: 'Request a Charter',
              href: '/request-a-charter',
              description: 'Route, date, passengers',
            },
          ]}
        />
      </Section>

      <JsonLd
        json={graph([
          webPageSchema({
            name: `${aircraft.name} Charter in India`,
            description: summary,
            path: aircraft.href,
          }),
          breadcrumbSchema(aircraft.href, {
            path: aircraft.href,
            label: aircraft.name,
            parent: hub.href,
          }),
          faqSchema(faqs, aircraft.href),
        ])}
      />
    </>
  );
}
