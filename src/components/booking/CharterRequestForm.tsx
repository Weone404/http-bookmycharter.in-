'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  Check,
  MessageCircle,
  Pencil,
  Phone,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
} from 'lucide-react';
import type { CharterRequestErrors, SubmissionState } from '@/types/charter-request';
import { CONTACT, whatsappLink } from '@/lib/site';
import { track } from '@/lib/analytics';
import { SITE_IMAGES } from '@/data/site-images.generated';
import {
  CLASS_LABEL,
  CRAFTS,
  HELICOPTER_PURPOSES,
  LOCAL_FLIGHT,
  PLANE_PURPOSES,
  PURPOSE_LABEL,
  UNSURE_CLASS,
  type CraftId,
} from '@/data/quote-options';
import { AirportField } from './AirportField';
import { PassengerField } from './PassengerField';
import { DateField } from './DateField';
import { TimeField } from './TimeField';
import { CallScheduler, callLabel } from './CallScheduler';

/**
 * The charter request, in three short screens.
 *
 *   1. What to fly: three picture cards; picking a size moves on by itself.
 *   2. The trip, shaped by that choice: airports for jets and turboprops, any
 *      area, pincode or address for a helicopter, and the purpose as chips.
 *   3. How to reach you: name and mobile, call or WhatsApp, and an optional
 *      booked call time.
 *
 * Choices made on one screen are carried as a summary line on the next, so
 * the person sees their request taking shape. Trip answers are kept on the
 * device (never contact details), so a visitor who leaves can pick up where
 * they stopped.
 *
 * It never reports success unless the server confirmed delivery. When no
 * destination is configured the API answers 503 and the form says so and
 * offers the phone and WhatsApp routes that do work.
 */
const LABEL =
  'block text-[length:var(--text-micro)] uppercase tracking-[0.14em] text-[var(--color-ink-muted)]';
const FIELD =
  'mt-2 w-full rounded-[var(--radius-control)] border border-[var(--color-hairline-strong)] bg-[var(--color-surface)] px-3.5 py-3 text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/70 transition-colors focus:border-[var(--color-accent-strong)] focus:outline-none';
const FIELD_ERROR = 'border-[#b3261e]';
const PRIMARY =
  'inline-flex flex-1 items-center justify-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-accent)] px-7 py-3.5 text-[length:var(--text-small)] font-semibold tracking-[0.02em] text-[var(--color-on-accent)] shadow-[0_10px_24px_-14px_rgba(18,23,30,0.6)] transition-[background-color,transform] duration-[var(--duration-fast)] hover:bg-[var(--color-accent-strong)] active:scale-[0.98] disabled:opacity-60 sm:flex-none';
const BACK =
  'inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] border border-[var(--color-hairline-strong)] px-5 py-3.5 text-[length:var(--text-small)] font-medium transition-colors hover:border-[var(--color-accent)]';
const HEADING = 'font-[family-name:var(--font-display)] text-[length:var(--text-h2)] leading-[1.08] tracking-[-0.01em]';
const SUB = 'mt-2 text-[var(--color-ink-muted)]';
const CHIP_BASE =
  'rounded-[var(--radius-pill)] border px-4 py-2.5 text-[length:var(--text-small)] transition-[background-color,border-color,color] duration-[var(--duration-fast)]';
const chip = (on: boolean) =>
  `${CHIP_BASE} ${
    on
      ? 'border-[var(--color-ink)] bg-[var(--color-ink)] font-medium text-[var(--color-ivory)]'
      : 'border-[var(--color-hairline-strong)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--color-ink)]/60'
  }`;
/** Sticky on phones so the next step is always one thumb away. */
const ACTIONS =
  'quote-actions sticky bottom-0 z-20 -mx-5 mt-8 flex items-center gap-3 border-t border-[var(--color-hairline)] bg-[var(--color-ivory)]/92 px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none';

const STEPS = ['Aircraft', 'Trip', 'Contact'] as const;
const DRAFT_KEY = 'bmc-quote-draft-v2';

type TripMode = 'one-way' | 'round-trip' | 'local';
type Contact = 'call' | 'whatsapp';

interface ApiResponse {
  ok: boolean;
  reference?: string;
  error?: string;
  errors?: CharterRequestErrors;
  unavailable?: boolean;
  duplicate?: boolean;
}

interface Prefill {
  from: string;
  to: string;
  passengers: number;
  date: string;
  time: string;
  returnDate: string;
  pickupAddress: string;
}

const EMPTY_PREFILL: Prefill = {
  from: '',
  to: '',
  passengers: 2,
  date: '',
  time: '',
  returnDate: '',
  pickupAddress: '',
};

/** The query string and the CRM still speak in the older aircraft values. */
const CRAFT_OF: Record<string, CraftId> = {
  'private-jet': 'jet',
  jet: 'jet',
  'group-charter': 'jet',
  'executive-airliner': 'jet',
  helicopter: 'helicopter',
  turboprop: 'aircraft',
  aircraft: 'aircraft',
};

function FieldError({ message, id }: { message: string | undefined; id: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-[length:var(--text-small)] text-[#b3261e]">
      {message}
    </p>
  );
}

function readField(form: HTMLFormElement | null, name: string): string {
  // By name only: namedItem() also matches ids, and the date picker's button
  // shares the field's id while its hidden input carries the value.
  const field = form?.querySelector<HTMLInputElement>(`[name="${name}"]`);
  return field ? field.value.trim() : '';
}

export function CharterRequestForm() {
  const [step, setStep] = useState(0);
  const [craftId, setCraftId] = useState<CraftId | ''>('');
  const [craftClass, setCraftClass] = useState('');
  const [presetPreference, setPresetPreference] = useState('');
  const [purpose, setPurpose] = useState('');
  const [purposeOther, setPurposeOther] = useState('');
  const [tripMode, setTripMode] = useState<TripMode>('one-way');
  const [departure, setDeparture] = useState('');
  const [passengers, setPassengers] = useState(2);
  const [contact, setContact] = useState<Contact>('call');
  const [callMode, setCallMode] = useState<'soon' | 'book'>('soon');
  const [callAt, setCallAt] = useState('');
  const [prefill, setPrefill] = useState<Prefill>(EMPTY_PREFILL);
  const [seed, setSeed] = useState(0);
  const [state, setState] = useState<SubmissionState>({ status: 'idle' });
  const [errors, setErrors] = useState<CharterRequestErrors>({});
  const [unavailable, setUnavailable] = useState(false);
  const [waMessage, setWaMessage] = useState('Hello, I would like a charter quote.');
  const started = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const advanceTimer = useRef<number | undefined>(undefined);

  const craft = CRAFTS.find((c) => c.id === craftId);
  const helicopter = craftId === 'helicopter';
  const purposes = helicopter ? HELICOPTER_PURPOSES : PLANE_PURPOSES;
  const seatsMax = craft?.classes.find((c) => c.id === craftClass)?.seatsMax;

  useEffect(() => {
    track('charter_form_viewed', { path: '/request-a-charter' });
    return () => window.clearTimeout(advanceTimer.current);
  }, []);

  /**
   * Seed from the query string (a hero or page preset), else from a saved
   * draft. Read from `window.location` rather than `useSearchParams` so the
   * page stays statically rendered with the whole form in its HTML.
   */
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    let draft: Record<string, unknown> = {};
    try {
      draft = JSON.parse(window.localStorage.getItem(DRAFT_KEY) ?? '{}') as Record<string, unknown>;
    } catch {
      draft = {};
    }
    const fromQuery = ['from', 'to', 'date', 'aircraft', 'purpose'].some((k) => query.get(k));
    const src = (key: string, draftKey = key): string => {
      const q = query.get(key);
      if (fromQuery) return q ?? '';
      const d = draft[draftKey];
      return typeof d === 'string' ? d : '';
    };

    const aircraft = src('aircraft', 'craft');
    const nextCraft = CRAFT_OF[aircraft] ?? '';
    if (nextCraft) setCraftId(nextCraft);
    if (aircraft === 'group-charter') setPresetPreference('group-charter');
    if (!fromQuery && typeof draft.craftClass === 'string') setCraftClass(draft.craftClass);
    const p = src('purpose');
    if (p && PURPOSE_LABEL[p]) setPurpose(p);
    if (!fromQuery && typeof draft.purposeOther === 'string') setPurposeOther(draft.purposeOther);
    if (!fromQuery && (draft.tripMode === 'round-trip' || draft.tripMode === 'local')) {
      setTripMode(draft.tripMode);
    }

    const pax = Number.parseInt(src('passengers'), 10);
    const next: Prefill = {
      from: src('from'),
      to: src('to') === LOCAL_FLIGHT ? '' : src('to'),
      passengers: pax > 0 && pax < 500 ? pax : 2,
      date: src('date'),
      time: src('time'),
      returnDate: fromQuery ? '' : src('returnDate', 'returnDate'),
      pickupAddress: fromQuery ? '' : src('pickupAddress', 'pickupAddress'),
    };
    setPrefill(next);
    setPassengers(next.passengers);
    setDeparture(next.date);
    setSeed((n) => n + 1);
    // A returning visitor with a finished first screen goes straight to the trip.
    if (!fromQuery && nextCraft && typeof draft.craftClass === 'string' && draft.craftClass) setStep(1);
  }, []);

  /** Trip answers only. Name, phone and email never touch storage. */
  const saveDraft = useCallback(() => {
    const form = formRef.current;
    if (!form) return;
    try {
      window.localStorage.setItem(
        DRAFT_KEY,
        JSON.stringify({
          craft: craftId,
          craftClass,
          purpose,
          purposeOther,
          tripMode,
          from: readField(form, 'from'),
          to: readField(form, 'to'),
          date: readField(form, 'date'),
          time: readField(form, 'time'),
          returnDate: readField(form, 'returnDate'),
          passengers: readField(form, 'passengers'),
          pickupAddress: readField(form, 'pickupAddress'),
        }),
      );
    } catch {
      // Private mode or a full disk: the draft is a convenience, not a need.
    }
  }, [craftId, craftClass, purpose, purposeOther, tripMode]);

  useEffect(() => {
    if (seed > 0) saveDraft();
  }, [saveDraft, seed, step]);

  const onFirstInput = useCallback(() => {
    if (!started.current) {
      started.current = true;
      track('charter_form_started', { path: '/request-a-charter' });
    }
    saveDraft();
  }, [saveDraft]);

  function summaryMessage(): string {
    const form = formRef.current;
    const lines = ['Hello, I would like a charter quote.'];
    if (craftClass) lines.push(`Aircraft: ${CLASS_LABEL[craftClass] ?? craft?.label ?? ''}`);
    else if (craft) lines.push(`Aircraft: ${craft.label}`);
    const from = readField(form, 'from');
    const to = tripMode === 'local' ? LOCAL_FLIGHT : readField(form, 'to');
    if (from || to) lines.push(`${helicopter ? 'Pick-up' : 'From'}: ${from || '?'} → ${to || '?'}`);
    const date = readField(form, 'date');
    if (date) lines.push(`Date: ${date}${readField(form, 'time') ? `, around ${readField(form, 'time')}` : ''}`);
    lines.push(`Passengers: ${passengers}`);
    if (purpose) lines.push(`Purpose: ${PURPOSE_LABEL[purpose] ?? purpose}${purposeOther ? ` (${purposeOther})` : ''}`);
    return lines.join('\n');
  }

  function goTo(next: number) {
    window.clearTimeout(advanceTimer.current);
    setStep(next);
    setWaMessage(summaryMessage());
    track('charter_form_step', { value: next + 1 });
    requestAnimationFrame(() => {
      const top = topRef.current;
      if (!top) return;
      // Only scroll when the top of the form has gone off screen.
      if (top.getBoundingClientRect().top < 0) top.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function chooseCraft(id: CraftId) {
    if (id !== craftId) {
      setCraftClass('');
      setPresetPreference('');
      // A purpose only one kind of aircraft offers does not carry across.
      const list = id === 'helicopter' ? HELICOPTER_PURPOSES : PLANE_PURPOSES;
      if (purpose && !list.some((p) => p.id === purpose)) setPurpose('');
      if (id !== 'helicopter' && tripMode === 'local') setTripMode('one-way');
    }
    setCraftId(id);
    onFirstInput();
  }

  function chooseClass(id: string) {
    setCraftClass(id);
    onFirstInput();
    // A short beat so the tick registers before the screen moves on.
    window.clearTimeout(advanceTimer.current);
    advanceTimer.current = window.setTimeout(() => goTo(1), 380);
  }

  function nextFromTrip() {
    const form = formRef.current;
    const found: CharterRequestErrors = {};
    if (readField(form, 'from').length < 2) {
      found.from = helicopter ? 'Tell us where to pick you up.' : 'Tell us where the flight starts.';
    }
    if (tripMode !== 'local' && readField(form, 'to').length < 2) {
      found.to = helicopter ? 'Tell us where you are going, or choose Local flight.' : 'Tell us where you are flying to.';
    }
    if (!readField(form, 'date')) found.departureDate = 'Choose a date.';
    setErrors(found);
    if (Object.keys(found).length === 0) goTo(2);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state.status === 'submitting') return;
    if (step === 0) return craftClass ? goTo(1) : undefined;
    if (step === 1) return nextFromTrip();

    const data = new FormData(event.currentTarget);
    const rawPhone = String(data.get('phone') ?? '').trim();
    const digits = rawPhone.replace(/\D/g, '');
    const phone = !rawPhone.startsWith('+') && digits.length === 10 ? `+91 ${digits}` : rawPhone;

    const found: CharterRequestErrors = {};
    if (String(data.get('name') ?? '').trim().length < 2) found.name = 'Tell us who to ask for.';
    if (digits.length < 7) found.phone = 'Give a mobile number we can reach.';
    if (Object.keys(found).length) {
      setErrors(found);
      return;
    }

    const payload = {
      from: data.get('from'),
      to: tripMode === 'local' ? LOCAL_FLIGHT : data.get('to'),
      departureDate: data.get('date'),
      departureTime: data.get('time') || undefined,
      passengers: data.get('passengers'),
      name: data.get('name'),
      phone,
      email: data.get('email') ?? '',
      tripType: tripMode === 'round-trip' ? 'round-trip' : 'one-way',
      returnDate: tripMode === 'round-trip' ? data.get('returnDate') || undefined : undefined,
      aircraftPreference: presetPreference || craft?.preference || undefined,
      aircraftClass: craftClass || undefined,
      purpose: purpose || undefined,
      purposeOther: purposeOther || undefined,
      pickupAddress: helicopter ? data.get('pickupAddress') || undefined : undefined,
      additionalRequirements: data.get('additionalRequirements') || undefined,
      contactPreference: contact,
      callbackWindow: 'asap',
      scheduledCall: contact === 'call' && callMode === 'book' && callAt ? callAt : undefined,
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
        try {
          window.localStorage.removeItem(DRAFT_KEY);
        } catch {
          // Nothing to clear.
        }
        return;
      }

      if (result.errors) {
        setErrors(result.errors);
        const tripFields = ['from', 'to', 'departureDate', 'departureTime', 'passengers', 'returnDate'];
        if (Object.keys(result.errors).some((key) => tripFields.includes(key))) setStep(1);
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

  useEffect(() => {
    if (state.status === 'success' || state.status === 'error') resultRef.current?.focus();
  }, [state.status]);

  if (state.status === 'success') {
    const booked = contact === 'call' && callMode === 'book' && callAt ? callLabel(callAt) : '';
    return (
      <div
        ref={resultRef}
        tabIndex={-1}
        className="quote-step-in max-w-[44rem] overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-hairline)] bg-[var(--color-surface)] outline-none"
      >
        <div className="bg-[var(--color-midnight)] px-7 py-8 text-[var(--color-ink-inverse)]">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-gilt)]/60 text-[var(--color-gilt)]">
            <Check className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="mt-5 font-[family-name:var(--font-display)] text-[length:var(--text-h2)] leading-[1.05]">
            Your request is with our charter desk
          </h2>
          <p className="mt-3 text-[var(--color-ink-inverse-muted)]">
            Reference <span className="numeric font-semibold text-[var(--color-ink-inverse)]">{state.reference}</span>
          </p>
        </div>
        <div className="px-7 py-7">
          <p className="text-[var(--color-ink-muted)]">
            {contact === 'whatsapp'
              ? 'We will message you on WhatsApp with aircraft that fit your trip and a quote built for your route.'
              : booked
                ? `We will call you on ${booked} (India time) with aircraft that fit your trip and a quote built for your route.`
                : 'We will call you back with aircraft that fit your trip and a quote built for your route.'}
          </p>
          <p className="mt-5 text-[length:var(--text-small)] text-[var(--color-ink-muted)]">
            Time-critical? Call{' '}
            <a href={`tel:${CONTACT.phone}`} data-track="call_click" className="numeric font-semibold text-[var(--color-ink)]">
              {CONTACT.phoneDisplay}
            </a>{' '}
            and quote your reference.
          </p>
        </div>
      </div>
    );
  }

  const busy = state.status === 'submitting';
  const chosenLine = [
    craftClass ? CLASS_LABEL[craftClass] : craft?.label,
    purpose ? PURPOSE_LABEL[purpose] : '',
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <form ref={formRef} onSubmit={onSubmit} onInput={onFirstInput} className="max-w-[44rem]" noValidate>
      <div ref={topRef} className="scroll-mt-28">
        <ol className="grid grid-cols-3 gap-2" aria-label="Request progress">
          {STEPS.map((label, i) => (
            <li key={label} aria-current={i === step ? 'step' : undefined}>
              <span className="block h-[2px] overflow-hidden rounded-full bg-[var(--color-hairline-strong)]">
                <span
                  className="block h-full origin-left bg-[var(--color-ink)] transition-transform duration-[var(--duration-base)] ease-[var(--ease-flight)]"
                  style={{ transform: `scaleX(${i < step ? 1 : i === step ? 0.5 : 0})` }}
                />
              </span>
              <span
                className={`mt-2.5 flex items-center gap-1.5 text-[length:var(--text-micro)] tracking-[0.14em] uppercase ${
                  i === step ? 'font-semibold text-[var(--color-ink)]' : 'text-[var(--color-ink-muted)]'
                }`}
              >
                {i < step ? (
                  <Check className="h-3 w-3 text-[var(--color-gilt)]" aria-hidden="true" />
                ) : (
                  <span className="numeric">{i + 1}</span>
                )}
                {label}
              </span>
            </li>
          ))}
        </ol>

        {step > 0 && chosenLine ? (
          <div className="quote-step-in mt-6 flex items-center justify-between gap-3 rounded-[var(--radius-pill)] border border-[var(--color-hairline)] bg-[var(--color-surface)] py-1.5 pr-1.5 pl-4">
            <span className="flex min-w-0 items-center gap-2 text-[length:var(--text-small)]">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[var(--color-gilt)]" aria-hidden="true" />
              <span className="truncate font-medium">{chosenLine}</span>
            </span>
            <button
              type="button"
              onClick={() => goTo(0)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-[var(--radius-pill)] px-3 py-1.5 text-[length:var(--text-micro)] font-semibold tracking-[0.08em] text-[var(--color-accent)] uppercase hover:bg-[var(--color-ivory)]"
            >
              <Pencil className="h-3 w-3" aria-hidden="true" /> Change
            </button>
          </div>
        ) : null}
      </div>

      {/* ------------------------------------------------ 1 · aircraft */}
      <div hidden={step !== 0} className={step === 0 ? 'quote-step-in mt-8' : ''}>
        <h2 className={HEADING}>How would you like to fly?</h2>
        <p className={SUB}>Pick one. Not sure of the size? Our desk will match the right aircraft.</p>

        <div role="radiogroup" aria-label="Aircraft" className="mt-7 grid gap-3 sm:grid-cols-3 sm:gap-4">
          {CRAFTS.map((c) => {
            const on = craftId === c.id;
            const image = SITE_IMAGES[c.image];
            return (
              <button
                key={c.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => chooseCraft(c.id)}
                className={`group relative flex items-stretch overflow-hidden rounded-[var(--radius-card)] border bg-[var(--color-surface)] text-left transition-[border-color,box-shadow,opacity,transform] duration-[var(--duration-base)] ease-[var(--ease-flight)] sm:flex-col ${
                  on
                    ? 'border-[var(--color-ink)] shadow-[0_18px_40px_-24px_rgba(18,23,30,0.55)]'
                    : `border-[var(--color-hairline)] hover:-translate-y-0.5 hover:border-[var(--color-hairline-strong)] ${craftId ? 'opacity-70 hover:opacity-100' : ''}`
                }`}
              >
                <span className="relative block w-[6.5rem] shrink-0 overflow-hidden bg-[var(--color-ivory-dim)] sm:aspect-[4/3] sm:w-full">
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 15rem, 6.5rem"
                    className="object-cover transition-transform duration-[var(--duration-slow)] ease-[var(--ease-flight)] group-hover:scale-[1.04]"
                  />
                </span>
                <span className="flex min-w-0 flex-1 flex-col justify-center px-4 py-4 sm:px-5 sm:py-4.5">
                  <span className="font-[family-name:var(--font-display)] text-[1.5rem] leading-none">{c.label}</span>
                  <span className="mt-1.5 text-[length:var(--text-small)] leading-snug text-[var(--color-ink-muted)]">
                    {c.line}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-full border transition-[background-color,border-color,transform] duration-[var(--duration-fast)] ${
                    on
                      ? 'scale-100 border-[var(--color-gilt)] bg-[var(--color-gilt)] text-white'
                      : 'scale-90 border-white/80 bg-white/40 text-transparent backdrop-blur-sm'
                  }`}
                >
                  <Check className="h-3.5 w-3.5" />
                </span>
              </button>
            );
          })}
        </div>

        {craft ? (
          <div key={craft.id} className="quote-step-in mt-7">
            <p className={LABEL}>Which size suits you?</p>
            <div role="radiogroup" aria-label="Size" className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {craft.classes.map((c) => {
                const on = craftClass === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => chooseClass(c.id)}
                    className={`flex items-center justify-between gap-3 rounded-[14px] border px-4 py-3.5 text-left transition-[background-color,border-color] duration-[var(--duration-fast)] ${
                      on
                        ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-ivory)]'
                        : 'border-[var(--color-hairline-strong)] bg-[var(--color-surface)] hover:border-[var(--color-ink)]/60'
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block font-semibold">{c.label}</span>
                      <span className={`mt-0.5 block text-[length:var(--text-micro)] ${on ? 'text-[var(--color-ivory)]/70' : 'text-[var(--color-ink-muted)]'}`}>
                        {c.hint}
                      </span>
                    </span>
                    {on ? <Check className="h-4 w-4 shrink-0 text-[var(--color-gilt)]" aria-hidden="true" /> : null}
                  </button>
                );
              })}
              <button
                type="button"
                role="radio"
                aria-checked={craftClass === UNSURE_CLASS}
                onClick={() => chooseClass(UNSURE_CLASS)}
                className={`flex items-center justify-between gap-3 rounded-[14px] border border-dashed px-4 py-3.5 text-left transition-colors sm:col-span-2 ${
                  craftClass === UNSURE_CLASS
                    ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-ivory)]'
                    : 'border-[var(--color-hairline-strong)] hover:border-[var(--color-ink)]/60'
                }`}
              >
                <span>
                  <span className="block font-semibold">Not sure? We&rsquo;ll choose for you</span>
                  <span className={`mt-0.5 block text-[length:var(--text-micro)] ${craftClass === UNSURE_CLASS ? 'text-[var(--color-ivory)]/70' : 'text-[var(--color-ink-muted)]'}`}>
                    Our desk picks the best fit for your route and group
                  </span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}

        {craftClass ? (
          <div className={ACTIONS}>
            <button type="button" onClick={() => goTo(1)} className={PRIMARY}>
              Continue <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>

      {/* ------------------------------------------------ 2 · trip */}
      <div hidden={step !== 1} className={step === 1 ? 'quote-step-in mt-8' : ''}>
        <fieldset className="border-0 p-0" disabled={busy}>
          <legend className={HEADING}>{helicopter ? 'Where should we pick you up?' : 'Where are you flying?'}</legend>
          <p className={SUB}>
            {helicopter
              ? 'Any area, pincode, venue or helipad. We check the landing site before we quote.'
              : 'Jets and turboprops fly between airports. Type a city, airport or code.'}
          </p>

          <div role="radiogroup" aria-label="Trip type" className="mt-6 flex flex-wrap gap-2">
            {(
              [
                ['one-way', 'One way'],
                ['round-trip', 'Return'],
                ...(helicopter ? ([['local', 'Local flight']] as const) : []),
              ] as const
            ).map(([value, text]) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={tripMode === value}
                onClick={() => setTripMode(value)}
                className={chip(tripMode === value)}
              >
                {text}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className={tripMode === 'local' ? 'sm:col-span-2' : ''}>
              <AirportField
                key={`from-${seed}`}
                id="from"
                name="from"
                label={helicopter ? 'Pick-up area' : 'From'}
                placeholder="City, airport or code"
                tone="light"
                mode={helicopter ? 'helicopter' : 'any'}
                defaultValue={prefill.from}
              />
              <FieldError id="err-from" message={errors.from} />
            </div>
            {tripMode === 'local' ? null : (
              <div>
                <AirportField
                  key={`to-${seed}`}
                  id="to"
                  name="to"
                  label={helicopter ? 'Drop-off' : 'To'}
                  placeholder="City, airport or code"
                  tone="light"
                  mode={helicopter ? 'helicopter' : 'any'}
                  defaultValue={prefill.to}
                />
                <FieldError id="err-to" message={errors.to} />
              </div>
            )}
            {tripMode === 'local' ? (
              <p className="-mt-2 text-[length:var(--text-micro)] text-[var(--color-ink-muted)] sm:col-span-2">
                Flower showers, joyrides and aerial shoots take off and land at the same place.
              </p>
            ) : null}

            {helicopter ? (
              <div className="sm:col-span-2">
                <label htmlFor="pickupAddress" className={LABEL}>
                  Exact address, venue or helipad <span className="tracking-normal normal-case">(optional)</span>
                </label>
                <input
                  id="pickupAddress"
                  name="pickupAddress"
                  key={`addr-${seed}`}
                  defaultValue={prefill.pickupAddress}
                  autoComplete="street-address"
                  maxLength={200}
                  placeholder="e.g. Farmhouse name, road, landmark"
                  className={FIELD}
                />
              </div>
            ) : null}

            <DateField
              key={`date-${seed}`}
              id="date"
              name="date"
              label={tripMode === 'round-trip' ? 'Going on' : 'Date'}
              tone="light"
              defaultValue={prefill.date}
              error={errors.departureDate}
              onChange={setDeparture}
            />
            <TimeField
              key={`time-${seed}`}
              id="time"
              name="time"
              label="Time (optional)"
              tone="light"
              defaultValue={prefill.time}
              date={departure}
              error={errors.departureTime}
            />
            {tripMode === 'round-trip' ? (
              <DateField
                key={`ret-${seed}`}
                id="returnDate"
                name="returnDate"
                label="Coming back on"
                placeholder="Select date"
                tone="light"
                defaultValue={prefill.returnDate}
                {...(departure ? { min: departure } : {})}
                error={errors.returnDate}
              />
            ) : null}
            <div>
              <PassengerField
                key={`pax-${seed}`}
                id="passengers"
                name="passengers"
                tone="light"
                defaultValue={prefill.passengers}
                onChange={setPassengers}
              />
              {seatsMax && passengers > seatsMax ? (
                <p className="mt-2 text-[length:var(--text-micro)] text-[var(--color-ink-muted)]">
                  More than this size usually seats. We will suggest a larger aircraft or a second one.
                </p>
              ) : null}
              <FieldError id="err-pax" message={errors.passengers} />
            </div>
          </div>

          <div className="mt-8">
            <p className={LABEL}>
              What&rsquo;s the occasion? <span className="tracking-normal normal-case">(optional)</span>
            </p>
            <div role="radiogroup" aria-label="Purpose" className="mt-3 flex flex-wrap gap-2">
              {purposes.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  role="radio"
                  aria-checked={purpose === p.id}
                  onClick={() => {
                    setPurpose(purpose === p.id ? '' : p.id);
                    onFirstInput();
                  }}
                  className={chip(purpose === p.id)}
                >
                  {p.label}
                </button>
              ))}
            </div>
            {purpose === 'other' ? (
              <input
                aria-label="Tell us the occasion"
                value={purposeOther}
                onChange={(e) => setPurposeOther(e.target.value)}
                maxLength={120}
                placeholder="Tell us in a few words (optional)"
                className={`${FIELD} quote-step-in`}
              />
            ) : null}
          </div>
        </fieldset>

        <div className={ACTIONS}>
          <button type="button" onClick={() => goTo(0)} className={BACK} aria-label="Back to aircraft">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Back</span>
          </button>
          <button type="button" onClick={nextFromTrip} className={PRIMARY}>
            Continue <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="hidden text-[length:var(--text-small)] text-[var(--color-ink-muted)] md:inline">One more step</span>
        </div>
      </div>

      {/* ------------------------------------------------ 3 · contact */}
      <div hidden={step !== 2} className={step === 2 ? 'quote-step-in mt-8' : ''}>
        <fieldset className="border-0 p-0" disabled={busy}>
          <legend className={HEADING}>Where should we send your options?</legend>
          <p className={SUB}>A real person on our charter desk replies. Nothing to pay to ask.</p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={LABEL}>
                Your name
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
                Mobile
              </label>
              <div
                className={`mt-2 flex items-center rounded-[var(--radius-control)] border bg-[var(--color-surface)] transition-colors focus-within:border-[var(--color-accent-strong)] ${
                  errors.phone ? FIELD_ERROR : 'border-[var(--color-hairline-strong)]'
                }`}
              >
                <span className="numeric border-r border-[var(--color-hairline)] py-3 pr-3 pl-3.5 text-[var(--color-ink-muted)]">+91</span>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  required
                  autoComplete="tel-national"
                  placeholder="98765 43210"
                  aria-invalid={errors.phone ? true : undefined}
                  aria-describedby={errors.phone ? 'err-phone' : undefined}
                  className="numeric w-full min-w-0 bg-transparent px-3 py-3 placeholder:text-[var(--color-ink-muted)]/60 focus:outline-none"
                />
              </div>
              <FieldError id="err-phone" message={errors.phone} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="email" className={LABEL}>
                Email <span className="tracking-normal normal-case">(optional, for a written quote)</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? 'err-email' : undefined}
                className={`${FIELD} ${errors.email ? FIELD_ERROR : ''}`}
              />
              <FieldError id="err-email" message={errors.email} />
            </div>
          </div>

          <p className={`${LABEL} mt-8`}>How should we reach you?</p>
          <div role="radiogroup" aria-label="Contact preference" className="mt-3 grid grid-cols-2 gap-3">
            {(
              [
                { value: 'call', title: 'Call me', body: 'Talk it through', Icon: Phone },
                { value: 'whatsapp', title: 'WhatsApp', body: 'Options by message', Icon: MessageCircle },
              ] as const
            ).map(({ value, title, body, Icon }) => {
              const on = contact === value;
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setContact(value)}
                  className={`flex items-center gap-3 rounded-[14px] border p-4 text-left transition-[background-color,border-color] duration-[var(--duration-fast)] ${
                    on
                      ? 'border-[var(--color-ink)] bg-[var(--color-surface)] shadow-[inset_0_0_0_1px_var(--color-ink)]'
                      : 'border-[var(--color-hairline-strong)] bg-[var(--color-surface)] hover:border-[var(--color-ink)]/60'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                      on ? 'bg-[var(--color-ink)] text-[var(--color-gilt)]' : 'bg-[var(--color-ivory)] text-[var(--color-accent)]'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold">{title}</span>
                    <span className="block text-[length:var(--text-micro)] text-[var(--color-ink-muted)]">{body}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {contact === 'call' ? (
            <div className="quote-step-in mt-4">
              <div role="radiogroup" aria-label="When to call" className="flex flex-wrap gap-2">
                <button
                  type="button"
                  role="radio"
                  aria-checked={callMode === 'soon'}
                  onClick={() => setCallMode('soon')}
                  className={chip(callMode === 'soon')}
                >
                  As soon as possible
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={callMode === 'book'}
                  onClick={() => setCallMode('book')}
                  className={`${chip(callMode === 'book')} inline-flex items-center gap-2`}
                >
                  <CalendarClock className="h-4 w-4" aria-hidden="true" />
                  {callAt && callMode === 'book' ? callLabel(callAt) : 'Schedule a call'}
                </button>
              </div>
              {callMode === 'book' ? (
                <div className="quote-step-in mt-4">
                  <CallScheduler value={callAt} onChange={setCallAt} />
                  <p className="mt-2 text-[length:var(--text-micro)] text-[var(--color-ink-muted)]">
                    Optional. Leave it blank and we call as soon as we can.
                  </p>
                </div>
              ) : null}
            </div>
          ) : null}
        </fieldset>

        {/* Honeypot. Hidden from people, irresistible to bots. */}
        <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <div className={ACTIONS}>
          <button type="button" onClick={() => goTo(1)} className={BACK} disabled={busy} aria-label="Back to trip">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Back</span>
          </button>
          <button type="submit" disabled={busy} className={PRIMARY}>
            {busy ? 'Sending…' : 'Get my free quote'}
            {busy ? null : <ArrowRight className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
        <p className="mt-5 flex items-start gap-2 text-[length:var(--text-small)] text-[var(--color-ink-muted)]">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-gilt)]" aria-hidden="true" />
          Free quote, no payment to enquire. Your details are used only to reply to this request.
        </p>
        <p className="mt-3 text-[length:var(--text-small)] text-[var(--color-ink-muted)]">
          Prefer to chat now?{' '}
          <a
            href={whatsappLink(waMessage)}
            data-track="whatsapp_click"
            target="_blank"
            rel="noopener"
            className="font-semibold text-[var(--color-accent)] underline underline-offset-4"
          >
            Send this trip on WhatsApp
          </a>
        </p>
      </div>

      <div ref={resultRef} tabIndex={-1} aria-live="polite" className="mt-5 outline-none">
        {state.status === 'error' ? (
          <div className="max-w-[44rem] border-l-2 border-[#b3261e] pl-4">
            <p className="flex items-start gap-2.5 text-[length:var(--text-small)]">
              <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#b3261e]" aria-hidden="true" />
              <span>{state.message}</span>
            </p>
            {unavailable ? (
              <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[length:var(--text-small)]">
                <a href={`tel:${CONTACT.phone}`} data-track="call_click" className="inline-flex items-center gap-2 font-medium">
                  <Phone className="h-4 w-4 text-[var(--color-accent-strong)]" aria-hidden="true" />
                  <span className="numeric">{CONTACT.phoneDisplay}</span>
                </a>
                <a href={whatsappLink(waMessage)} data-track="whatsapp_click" className="font-medium underline underline-offset-4">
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
