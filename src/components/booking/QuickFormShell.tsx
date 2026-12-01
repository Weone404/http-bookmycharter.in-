import { ArrowRight, CalendarDays, Clock, MapPin, Users } from 'lucide-react';
import type { QuotePreset } from './QuickCharterForm';

/**
 * The quote form as plain HTML: same layout, same fields, no JavaScript.
 *
 * It paints with the page, so a phone shows the headline and a working form
 * straight away, and it submits to /request-a-charter with a normal GET if the
 * interactive form has not loaded yet. LazyQuickForm swaps in the full form
 * (airport search, calendar, passenger stepper) once the page is idle or the
 * moment someone touches it, carrying over anything already typed.
 */
const LABEL = 'block text-[length:var(--text-micro)] tracking-[0.14em] uppercase text-[var(--color-ink-inverse-muted)]';
const FIELD =
  'w-full bg-transparent border-b border-white/25 py-3 pr-2 pl-6 text-[var(--color-ink-inverse)] placeholder:text-[var(--color-ink-inverse-muted)] focus:border-[var(--color-accent)] focus:outline-none';
const ICON = 'pointer-events-none absolute top-1/2 left-0 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-inverse-muted)]';

const CHOICES = [
  { value: '', label: 'Any' },
  { value: 'private-jet', label: 'Jet' },
  { value: 'helicopter', label: 'Helicopter' },
  { value: 'turboprop', label: 'Turboprop' },
] as const;

export function QuickFormShell({ preset }: { preset?: QuotePreset }) {
  const chosen = preset?.aircraft ?? '';
  return (
    <form
      action="/request-a-charter"
      method="get"
      data-quote-shell
      className="grid gap-x-6 gap-y-5 sm:grid-cols-2 xl:grid-cols-[1.15fr_1.15fr_0.8fr_0.6fr_0.75fr_auto] xl:items-end"
      aria-label="Start a charter request"
    >
      {preset?.purpose ? <input type="hidden" name="purpose" value={preset.purpose} /> : null}
      <fieldset className="sm:col-span-2 xl:col-span-6">
        <legend className="sr-only">Aircraft</legend>
        <div className="flex gap-1 rounded-[var(--radius-pill)] border border-white/15 bg-white/5 p-1 sm:inline-flex">
          {CHOICES.map((choice) => (
            <label
              key={choice.value || 'any'}
              className="flex-auto cursor-pointer whitespace-nowrap rounded-[var(--radius-pill)] px-2.5 py-2 text-center text-[0.8125rem] font-medium text-[var(--color-ink-inverse-muted)] has-checked:bg-[var(--color-accent)] has-checked:text-[var(--color-on-accent)] sm:flex-none sm:px-4 sm:text-[length:var(--text-small)]"
            >
              <input
                type="radio"
                name="aircraft"
                value={choice.value}
                defaultChecked={chosen === choice.value}
                className="sr-only"
              />
              {choice.label}
            </label>
          ))}
        </div>
      </fieldset>

      {(['from', 'to'] as const).map((key) => (
        <div key={key}>
          <label htmlFor={`shell-${key}`} className={LABEL}>
            {key === 'from' ? 'From' : 'To'}
          </label>
          <div className="relative">
            <MapPin className={ICON} aria-hidden="true" />
            <input
              id={`shell-${key}`}
              name={key}
              autoComplete="off"
              defaultValue={preset?.[key] ?? ''}
              placeholder="City, airport, pincode or area"
              className={FIELD}
            />
          </div>
        </div>
      ))}

      <div>
        <label htmlFor="shell-date" className={LABEL}>
          Departure
        </label>
        <div className="relative">
          <CalendarDays className={ICON} aria-hidden="true" />
          <input id="shell-date" name="date" type="date" className={`${FIELD} [color-scheme:dark]`} />
        </div>
      </div>

      <div>
        <span className={LABEL}>Time</span>
        <div className="relative">
          <Clock className={ICON} aria-hidden="true" />
          <span className={`${FIELD} block text-[var(--color-ink-inverse-muted)]`}>Flexible</span>
        </div>
      </div>

      <div>
        <label htmlFor="shell-passengers" className={LABEL}>
          Passengers
        </label>
        <div className="relative">
          <Users className={ICON} aria-hidden="true" />
          <input
            id="shell-passengers"
            name="passengers"
            type="number"
            min={1}
            max={400}
            defaultValue={2}
            className={`${FIELD} no-spinner numeric`}
          />
        </div>
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-accent)] px-7 py-3.5 text-[length:var(--text-small)] font-semibold tracking-[0.02em] text-[var(--color-on-accent)] hover:bg-[var(--color-accent-strong)] sm:col-span-2 xl:col-span-1"
      >
        Continue
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>

      <p className="text-[length:var(--text-micro)] text-[var(--color-ink-inverse-muted)] sm:col-span-2 xl:col-span-6">
        Indian airports are listed. A helipad or private airstrip can be typed in directly, and we will confirm the landing point with you.
      </p>
    </form>
  );
}
