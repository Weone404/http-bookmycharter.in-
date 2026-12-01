'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Check, MessageCircle, Phone, ShieldCheck, TriangleAlert } from 'lucide-react';
import type { CharterRequestErrors, SubmissionState } from '@/types/charter-request';
import { CONTACT, whatsappLink } from '@/lib/site';
import { track } from '@/lib/analytics';
import { useAirports } from '@/lib/use-airports';
import { AirportField } from './AirportField';
import { PassengerField } from './PassengerField';
import { DateField } from './DateField';
import { TimeField } from './TimeField';

/**
 * The full charter request.
 *
 * Stage one is prefilled from the home-page form via the query string, so
 * nothing already typed is asked for twice. Everything beyond the essentials
 * sits behind a disclosure, because a wall of optional fields at first contact
 * loses more requests than it qualifies.
 *
 * Submission posts to /api/charter-request, which validates server-side and
 * delivers through the configured adapter. **It never reports success unless
 * the server confirmed delivery.** When no destination is configured the API
 * answers 503 and this form says so plainly and offers the phone and WhatsApp
 * routes that do work — a form that claims "request received" and drops the
 * enquiry is worse than one that is honestly switched off, because the person
 * waits for a call that is never coming.
 */
const LABEL =
  'block text-[length:var(--text-micro)] uppercase tracking-[0.14em] text-[var(--color-ink-muted)]';
const FIELD =
  'mt-2 w-full rounded-[var(--radius-control)] border border-[var(--color-ink)]/20 bg-white px-3.5 py-3 focus:border-[var(--color-accent-strong)] focus:outline-none';
const FIELD_ERROR = 'border-[#b3261e]';
const PRIMARY =
  'inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-accent)] px-7 py-3.5 text-[length:var(--text-small)] font-semibold tracking-[0.02em] text-[var(--color-on-accent)] transition-colors hover:bg-[var(--color-accent-strong)] disabled:opacity-60';
const BACK =
  'inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--color-hairline-strong)] px-5 py-3.5 text-[length:var(--text-small)] font-medium hover:border-[var(--color-accent)]';

interface ApiResponse {
  ok: boolean;
  reference?: string;
  error?: string;
  errors?: CharterRequestErrors;
  unavailable?: boolean;
  duplicate?: boolean;
}

function FieldError({ message, id }: { message: string | undefined; id: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-[length:var(--text-small)] text-[#b3261e]">
      {message}
    </p>
  );
}

const STEPS = ['Your trip', 'How we reach you', 'Your details'] as const;

const CALLBACK_WINDOWS = [
  { value: 'asap', label: 'As soon as possible' },
  { value: 'morning', label: 'Morning, 9 am – 12 pm' },
  { value: 'afternoon', label: 'Afternoon, 12 – 4 pm' },
  { value: 'evening', label: 'Evening, 4 – 8 pm' },
] as const;

/** Reads the trip fields currently in the form, for the WhatsApp hand-off. */
function tripSummary(form: HTMLFormElement | null): string {
  if (!form) return 'Hello, I would like to request a charter.';
  const read = (name: string) => {
    // By name only: namedItem() also matches ids, and the date picker's
    // button shares the field's id while its hidden input carries the value.
    const field = form.querySelector<HTMLInputElement>(`[name="${name}"]`);
    return field ? field.value.trim() : '';
  };
  const lines = ['Hello, I would like a charter quote.'];
  const from = read('from');
  const to = read('to');
  if (from || to) lines.push(`Route: ${from || '?'} to ${to || '?'}`);
  const date = read('date');
  if (date) lines.push(`Date: ${date}${read('time') ? `, around ${read('time')}` : ''}`);
  const pax = read('passengers');
  if (pax) lines.push(`Passengers: ${pax}`);
  return lines.join('\n');
}

export function CharterRequestForm() {
  const [step, setStep] = useState(0);
  const airportCount = useAirports()?.AIRPORT_COUNT;
  const [contactPref, setContactPref] = useState<'call' | 'whatsapp'>('call');
  const [waMessage, setWaMessage] = useState('Hello, I would like to request a charter.');
  const [showDetails, setShowDetails] = useState(false);
  const [prefill, setPrefill] = useState<{
    from: string;
    to: string;
    passengers: number;
    date: string;
    time: string;
  } | null>(null);
  // Tracked so the time list can disable slots already gone today, and so the
  // return date cannot be set before the departure.
  const [departure, setDeparture] = useState('');
  // Helicopter changes what From and To accept: any place, not only airports.
  const [aircraftPref, setAircraftPref] = useState('');
  const [state, setState] = useState<SubmissionState>({ status: 'idle' });
  const [errors, setErrors] = useState<CharterRequestErrors>({});
  const [unavailable, setUnavailable] = useState(false);
  const started = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    track('charter_form_viewed', { path: '/request-a-charter' });
  }, []);

  /**
   * Prefill from the query string after hydration.
   *
   * Read from `window.location` rather than `useSearchParams`, deliberately.
   * `useSearchParams` forces the component behind a Suspense boundary and the
   * server then renders only the fallback — a grep of the built HTML found
   * zero labels, zero inputs and zero required attributes on this page. The
   * primary conversion path had no server-rendered markup at all.
   *
   * Reading it here keeps the page statically prerendered AND keeps the whole
   * form in the HTML, while still carrying across what was typed on the home
   * page. The inputs are uncontrolled, so this sets their value once.
   */
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const query = new URLSearchParams(window.location.search);

    // The airport and passenger fields hold their own React state, so writing
    // to the DOM node would be overwritten on the next render. They take the
    // prefill as a prop and are keyed on it, which remounts them once with the
    // carried-over value — the honest way to seed a controlled component,
    // rather than reaching past React into the input it owns.
    setPrefill({
      from: query.get('from') ?? '',
      to: query.get('to') ?? '',
      passengers: Number.parseInt(query.get('passengers') ?? '', 10) || 2,
      date: query.get('date') ?? '',
      time: query.get('time') ?? '',
    });
    setDeparture(query.get('date') ?? '');

    // Aircraft and purpose are plain selects, so they are seeded directly —
    // and only with a value the select actually offers.
    for (const [param, field] of [
      ['aircraft', 'aircraftPreference'],
      ['purpose', 'purpose'],
    ] as const) {
      const value = query.get(param);
      const select = form.elements.namedItem(field);
      if (
        value &&
        select instanceof HTMLSelectElement &&
        [...select.options].some((option) => option.value === value)
      ) {
        select.value = value;
        if (field === 'aircraftPreference') setAircraftPref(value);
      }
    }
  }, []);

  /** Fired once, on the first real interaction rather than on mount. */
  const onFirstInput = useCallback(() => {
    if (started.current) return;
    started.current = true;
    track('charter_form_started', { path: '/request-a-charter' });
  }, []);

  const toggleDetails = useCallback(() => {
    setShowDetails((open) => {
      if (!open) track('charter_form_details_opened');
      return !open;
    });
  }, []);

  const topRef = useRef<HTMLDivElement>(null);
  function goTo(next: number) {
    setStep(next);
    setWaMessage(tripSummary(formRef.current));
    track('charter_form_step', { value: next + 1 });
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }

  /** Step 1 needs a route and a date before moving on; the rest can wait. */
  function nextFromTrip() {
    const form = formRef.current;
    if (!form) return;
    const value = (name: string) => {
      const field = form.querySelector<HTMLInputElement>(`[name="${name}"]`);
      return field ? field.value.trim() : '';
    };
    const found: CharterRequestErrors = {};
    if (value('from').length < 2) found.from = 'Tell us where the flight starts.';
    if (value('to').length < 2) found.to = 'Tell us where the flight is going.';
    if (!value('date')) found.departureDate = 'Choose a departure date.';
    setErrors(found);
    if (Object.keys(found).length === 0) goTo(1);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state.status === 'submitting') return;
    // Enter on an earlier step moves forward instead of submitting.
    if (step === 0) return nextFromTrip();
    if (step === 1) return goTo(2);

    const data = new FormData(event.currentTarget);
    const payload = {
      from: data.get('from'),
      to: data.get('to'),
      departureDate: data.get('date'),
      departureTime: data.get('time') || undefined,
      passengers: data.get('passengers'),
      name: data.get('name'),
      phone: data.get('phone'),
      email: data.get('email'),
      tripType: data.get('tripType') || undefined,
      returnDate: data.get('returnDate') || undefined,
      aircraftPreference: data.get('aircraftPreference') || undefined,
      purpose: data.get('purpose') || undefined,
      flexibleDates: data.get('flexibleDates') === 'on',
      additionalRequirements: data.get('additionalRequirements') || undefined,
      contactPreference: data.get('contactPreference') || undefined,
      callbackWindow: data.get('callbackWindow') || undefined,
      website: data.get('website'),
      sourcePath: '/request-a-charter',
    };

    setErrors({});
    setUnavailable(false);
    setState({ status: 'submitting' });

    try {
      const response = await fetch('/api/charter-request', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as ApiResponse;

      if (result.ok && result.reference) {
        setState({ status: 'success', reference: result.reference });
        track('charter_request_submitted', { path: '/request-a-charter' });
        return;
      }

      if (result.errors) {
        setErrors(result.errors);
        const tripFields = ['from', 'to', 'departureDate', 'departureTime', 'passengers', 'returnDate'];
        if (Object.keys(result.errors).some((key) => tripFields.includes(key))) setStep(0);
      }
      if (result.unavailable) {
        setUnavailable(true);
        track('charter_request_unavailable');
      } else {
        track('charter_request_failed', { reason: String(response.status) });
      }

      setState({
        status: 'error',
        message: result.error ?? 'Something went wrong. Please call or message us.',
        // A 422 is the person's to fix; a 503 or 502 is not.
        retryable: response.status === 422 || response.status === 429,
      });
    } catch {
      track('charter_request_failed', { reason: 'network' });
      setState({
        status: 'error',
        message: 'We could not reach the server. Please check your connection, or call us.',
        retryable: true,
      });
    }
  }

  // Move focus to the outcome so a screen reader and a keyboard user both
  // land on the result rather than back at the top of the form.
  useEffect(() => {
    if (state.status === 'success' || state.status === 'error') {
      resultRef.current?.focus();
    }
  }, [state.status]);

  if (state.status === 'success') {
    return (
      <div
        ref={resultRef}
        tabIndex={-1}
        className="max-w-[46rem] rounded-[var(--radius-card)] border border-[var(--color-accent-strong)]/30 bg-white p-7"
      >
        <Check className="h-6 w-6 text-[var(--color-accent-strong)]" aria-hidden="true" />
        <h2 className="mt-4 text-[length:var(--text-h3)] font-semibold tracking-tight">
          Request received
        </h2>
        <p className="mt-3 text-[var(--color-ink-muted)]">
          Your reference is{' '}
          <span className="numeric font-medium text-[var(--color-ink)]">{state.reference}</span>. Our
          charter desk is reviewing your trip and will be in touch the way you asked, with aircraft
          that fit and a quote built for your route.
        </p>
        <p className="mt-4 text-[length:var(--text-small)] text-[var(--color-ink-muted)]">
          If your plans are time-critical, call{' '}
          <a href={`tel:${CONTACT.phone}`} data-track="call_click" className="numeric font-medium">
            {CONTACT.phoneDisplay}
          </a>{' '}
          and quote that reference.
        </p>
      </div>
    );
  }

  const busy = state.status === 'submitting';

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      onInput={onFirstInput}
      className="max-w-[46rem]"
      noValidate
    >
      <div ref={topRef} className="scroll-mt-28">
        <ol className="mb-8 grid grid-cols-3 gap-2" aria-label="Request progress">
          {STEPS.map((label, i) => (
            <li key={label} aria-current={i === step ? 'step' : undefined}>
              <span
                className={`block h-[3px] rounded-full transition-colors duration-[var(--duration-base)] ${i <= step ? 'bg-[var(--color-accent)]' : 'bg-[var(--color-hairline-strong)]'}`}
              />
              <span
                className={`mt-2.5 block text-[length:var(--text-micro)] uppercase tracking-[0.14em] ${i === step ? 'font-semibold text-[var(--color-ink)]' : 'text-[var(--color-ink-muted)]'}`}
              >
                <span className="numeric">{i + 1}</span> · {label}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div hidden={step !== 0}>
      <fieldset className="border-0 p-0" disabled={busy}>
        <legend className="sr-only">Trip</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <AirportField
              key={`from-${prefill?.from ?? ''}`}
              id="from"
              name="from"
              label="From"
              placeholder="City, airport or code"
              tone="light"
              mode={aircraftPref === 'helicopter' ? 'helicopter' : 'any'}
              defaultValue={prefill?.from ?? ''}
            />
            <FieldError id="err-from" message={errors.from} />
          </div>
          <div>
            <AirportField
              key={`to-${prefill?.to ?? ''}`}
              id="to"
              name="to"
              label="To"
              placeholder="City, airport or code"
              tone="light"
              mode={aircraftPref === 'helicopter' ? 'helicopter' : 'any'}
              defaultValue={prefill?.to ?? ''}
            />
            <FieldError id="err-to" message={errors.to} />
          </div>
          <DateField
            key={`date-${prefill?.date ?? ''}`}
            id="date"
            name="date"
            label="Departure date"
            tone="light"
            defaultValue={prefill?.date ?? ''}
            error={errors.departureDate}
            onChange={setDeparture}
          />
          <TimeField
            key={`time-${prefill?.time ?? ''}`}
            id="time"
            name="time"
            label="Departure time (optional)"
            tone="light"
            defaultValue={prefill?.time ?? ''}
            date={departure}
            error={errors.departureTime}
          />
          <div>
            <PassengerField
              key={`pax-${prefill?.passengers ?? 2}`}
              id="passengers"
              name="passengers"
              tone="light"
              defaultValue={prefill?.passengers ?? 2}
            />
            <FieldError id="err-pax" message={errors.passengers} />
          </div>
          <p className="text-[length:var(--text-micro)] text-[var(--color-ink-muted)] sm:col-span-2">
            {airportCount ? `${airportCount} ` : ''}operational Indian aerodromes are listed. Helipads and private airstrips
            can be typed in directly.
          </p>
        </div>
      </fieldset>

      <button
        type="button"
        onClick={toggleDetails}
        aria-expanded={showDetails}
        aria-controls="trip-details"
        className="mt-6 text-[length:var(--text-small)] font-medium text-[var(--color-accent-strong)] underline underline-offset-4"
      >
        {showDetails ? 'Hide trip details' : 'Add trip details (optional)'}
      </button>

      <fieldset
        id="trip-details"
        hidden={!showDetails}
        className="mt-6 border-0 p-0"
        disabled={busy}
      >
        <legend className="sr-only">Trip details</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="tripType" className={LABEL}>
              Trip type
            </label>
            <select id="tripType" name="tripType" className={FIELD} defaultValue="one-way">
              <option value="one-way">One way</option>
              <option value="round-trip">Round trip</option>
              <option value="multi-city">Multi-city</option>
            </select>
          </div>
          <div>
            <DateField
              id="returnDate"
              name="returnDate"
              label="Return date"
              placeholder="No return"
              tone="light"
              {...(departure ? { min: departure } : {})}
              error={errors.returnDate}
            />
          </div>
          <div>
            <label htmlFor="aircraftPreference" className={LABEL}>
              Aircraft preference
            </label>
            <select
              id="aircraftPreference"
              name="aircraftPreference"
              className={FIELD}
              defaultValue=""
              onChange={(event) => setAircraftPref(event.target.value)}
            >
              <option value="">No preference</option>
              <option value="private-jet">Private jet</option>
              <option value="helicopter">Helicopter</option>
              <option value="turboprop">Turboprop</option>
              <option value="group-charter">Group aircraft</option>
            </select>
          </div>
          <div>
            <label htmlFor="purpose" className={LABEL}>
              Purpose
            </label>
            <select id="purpose" name="purpose" className={FIELD} defaultValue="">
              <option value="">Not specified</option>
              <option value="corporate">Corporate</option>
              <option value="leisure">Leisure</option>
              <option value="wedding">Wedding</option>
              <option value="medical">Medical</option>
              <option value="film-and-aerial">Film or aerial work</option>
              <option value="pilgrimage">Pilgrimage</option>
              <option value="event">Event</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <label className="mt-5 flex items-center gap-3 text-[length:var(--text-small)]">
          <input type="checkbox" name="flexibleDates" className="h-4 w-4" />
          My dates are flexible — show me empty-leg options too
        </label>

        <div className="mt-5">
          <label htmlFor="additionalRequirements" className={LABEL}>
            Anything else we should know
          </label>
          <textarea
            id="additionalRequirements"
            name="additionalRequirements"
            rows={4}
            maxLength={1200}
            className={FIELD}
            placeholder="Baggage, timing constraints, accessibility, catering, ground transfers"
          />
        </div>
      </fieldset>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button type="button" onClick={nextFromTrip} className={PRIMARY}>
          Continue <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <span className="text-[length:var(--text-small)] text-[var(--color-ink-muted)]">Step 1 of 3 · about a minute in all</span>
      </div>
      </div>

      <div hidden={step !== 1}>
        <fieldset className="border-0 p-0" disabled={busy}>
          <legend className="font-[family-name:var(--font-display)] text-[length:var(--text-h2)]">How should we reach you?</legend>
          <p className="mt-2 text-[var(--color-ink-muted)]">Our charter desk reviews your trip first, then gets in touch with options and your quote.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {([
              { value: 'call', title: 'Call me back', body: 'At a time that suits you.', Icon: Phone },
              { value: 'whatsapp', title: 'WhatsApp me', body: 'Options and quote by message.', Icon: MessageCircle },
            ] as const).map(({ value, title, body, Icon }) => (
              <label
                key={value}
                className={`flex cursor-pointer items-start gap-4 rounded-[var(--radius-card)] border p-5 transition-colors ${contactPref === value ? 'border-[var(--color-accent)] bg-[var(--color-sky-wash)]' : 'border-[var(--color-hairline-strong)] bg-white hover:border-[var(--color-accent)]'}`}
              >
                <input
                  type="radio"
                  name="contactPreference"
                  value={value}
                  checked={contactPref === value}
                  onChange={() => setContactPref(value)}
                  className="sr-only"
                />
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                <span>
                  <span className="block font-semibold">{title}</span>
                  <span className="mt-1 block text-[length:var(--text-small)] text-[var(--color-ink-muted)]">{body}</span>
                </span>
              </label>
            ))}
          </div>
          <div hidden={contactPref !== 'call'} className="mt-5 max-w-[22rem]">
            <label htmlFor="callbackWindow" className={LABEL}>
              Best time to call (IST)
            </label>
            <select id="callbackWindow" name="callbackWindow" className={FIELD} defaultValue="asap">
              {CALLBACK_WINDOWS.map((w) => (
                <option key={w.value} value={w.value}>
                  {w.label}
                </option>
              ))}
            </select>
          </div>
        </fieldset>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button type="button" onClick={() => goTo(0)} className={BACK}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
          </button>
          <button type="button" onClick={() => goTo(2)} className={PRIMARY}>
            Continue <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <p className="mt-6 text-[length:var(--text-small)] text-[var(--color-ink-muted)]">
          In a hurry?{' '}
          <a
            href={whatsappLink(waMessage)}
            data-track="whatsapp_click"
            target="_blank"
            rel="noopener"
            className="font-semibold text-[var(--color-accent)] underline underline-offset-4"
          >
            Send these trip details on WhatsApp now
          </a>
        </p>
      </div>

      <div hidden={step !== 2}>
      <fieldset className="border-0 p-0" disabled={busy}>
        <legend className="font-[family-name:var(--font-display)] text-[length:var(--text-h2)]">Where should we send your quote?</legend>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          <div>
            <label htmlFor="name" className={LABEL}>
              Name
            </label>
            <input
              id="name"
              name="name"
              required
              autoComplete="name"
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? 'err-name' : undefined}
              className={`${FIELD} ${errors.name ? FIELD_ERROR : ''}`}
            />
            <FieldError id="err-name" message={errors.name} />
          </div>
          <div>
            <label htmlFor="phone" className={LABEL}>
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={errors.phone ? 'err-phone' : undefined}
              className={`${FIELD} ${errors.phone ? FIELD_ERROR : ''}`}
            />
            <FieldError id="err-phone" message={errors.phone} />
          </div>
          <div>
            <label htmlFor="email" className={LABEL}>
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? 'err-email' : undefined}
              className={`${FIELD} ${errors.email ? FIELD_ERROR : ''}`}
            />
            <FieldError id="err-email" message={errors.email} />
          </div>
        </div>
      </fieldset>

      {/* Honeypot. Hidden from people, irresistible to bots. Not `display:none`
          — some bots skip those — and excluded from the tab order. */}
      <div
        aria-hidden="true"
        className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
      >
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button type="button" onClick={() => goTo(1)} className={BACK} disabled={busy}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
        </button>
        <button type="submit" disabled={busy} className={PRIMARY}>
          {busy ? 'Sending…' : 'Get my free quote'}
          {busy ? null : <ArrowRight className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>
      <p className="mt-5 flex items-center gap-2 text-[length:var(--text-small)] text-[var(--color-ink-muted)]">
        <ShieldCheck className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
        Free quote, no payment to enquire. Your details are used only to reply to this request.
      </p>
      </div>

      <div ref={resultRef} tabIndex={-1} aria-live="polite" className="mt-5 outline-none">
        {state.status === 'error' ? (
          <div className="max-w-[44rem] border-l-2 border-[#b3261e] pl-4">
            <p className="flex items-start gap-2.5 text-[length:var(--text-small)]">
              <TriangleAlert
                className="mt-0.5 h-4 w-4 shrink-0 text-[#b3261e]"
                aria-hidden="true"
              />
              <span>{state.message}</span>
            </p>
            {unavailable ? (
              <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[length:var(--text-small)]">
                <a
                  href={`tel:${CONTACT.phone}`}
                  data-track="call_click"
                  className="inline-flex items-center gap-2 font-medium"
                >
                  <Phone className="h-4 w-4 text-[var(--color-accent-strong)]" aria-hidden="true" />
                  <span className="numeric">{CONTACT.phoneDisplay}</span>
                </a>
                <a
                  href={whatsappLink('Hello, I would like to request a charter.')}
                  data-track="whatsapp_click"
                  className="font-medium underline underline-offset-4"
                >
                  Send the details on WhatsApp
                </a>
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </form>
  );
}
