'use client';

import { useMemo, useState } from 'react';
import { CALL_DAY } from '@/data/quote-options';

/**
 * Optional "book a call" picker: a strip of the next two weeks and the
 * half-hour slots of the chosen day, all in India time whatever the visitor's
 * own clock says. Slots already past today, or less than 30 minutes away, are
 * shown but not offered.
 *
 * The value is `YYYY-MM-DDTHH:MM` (IST), or '' when nothing is chosen.
 */
interface Day {
  readonly iso: string;
  readonly weekday: string;
  readonly day: string;
  readonly month: string;
}

const PARTS = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

function istNow(): { iso: string; minutes: number } {
  const p = Object.fromEntries(PARTS.formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { iso: `${p.year}-${p.month}-${p.day}`, minutes: Number(p.hour) * 60 + Number(p.minute) };
}

function slotsOfDay(): string[] {
  const out: string[] = [];
  const [lastH, lastM] = CALL_DAY.lastSlot.split(':').map(Number) as [number, number];
  for (let m = CALL_DAY.firstHour * 60; m <= lastH * 60 + lastM; m += 30) {
    out.push(`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`);
  }
  return out;
}
const SLOTS = slotsOfDay();
const toMinutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));

function label(t: string): string {
  const h = Number(t.slice(0, 2));
  const m = t.slice(3, 5);
  return `${h % 12 || 12}:${m} ${h < 12 ? 'am' : 'pm'}`;
}

const GROUPS = [
  { name: 'Morning', from: 0, to: 12 * 60 },
  { name: 'Afternoon', from: 12 * 60, to: 16 * 60 },
  { name: 'Evening', from: 16 * 60, to: 24 * 60 },
] as const;

export function CallScheduler({
  value,
  onChange,
}: {
  readonly value: string;
  readonly onChange: (value: string) => void;
}) {
  const now = useMemo(istNow, []);
  const lastStart = toMinutes(CALL_DAY.lastSlot) - 30;
  const days = useMemo<Day[]>(() => {
    const start = new Date(`${now.iso}T12:00:00+05:30`);
    // Too late for any slot today: start the strip tomorrow.
    const skip = now.minutes > lastStart ? 1 : 0;
    const fmt = (opts: Intl.DateTimeFormatOptions, d: Date) =>
      new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', ...opts }).format(d);
    return Array.from({ length: CALL_DAY.days }, (_, i) => {
      const d = new Date(start.getTime() + (i + skip) * 86_400_000);
      const iso = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(d);
      return {
        iso,
        weekday: i + skip === 0 ? 'Today' : i + skip === 1 ? 'Tomorrow' : fmt({ weekday: 'short' }, d),
        day: fmt({ day: 'numeric' }, d),
        month: fmt({ month: 'short' }, d),
      };
    });
  }, [now, lastStart]);

  const [day, setDay] = useState(() => value.slice(0, 10) || days[0]?.iso || '');
  const chosenTime = value.slice(0, 10) === day ? value.slice(11, 16) : '';
  const open = (t: string) => day !== now.iso || toMinutes(t) >= now.minutes + 30;

  return (
    <div className="call-scheduler rounded-[var(--radius-card)] border border-[var(--color-hairline)] bg-[var(--color-surface)] p-4 sm:p-5">
      <p className="flex items-baseline justify-between gap-3">
        <span className="font-[family-name:var(--font-display)] text-[1.375rem] leading-none">Pick a time</span>
        <span className="text-[length:var(--text-micro)] tracking-[0.12em] text-[var(--color-ink-muted)] uppercase">
          India time
        </span>
      </p>

      <div
        role="radiogroup"
        aria-label="Day"
        className="no-scrollbar -mx-4 mt-4 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 pb-1 sm:-mx-5 sm:px-5"
      >
        {days.map((d) => {
          const on = d.iso === day;
          return (
            <button
              key={d.iso}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => {
                setDay(d.iso);
                if (value) onChange('');
              }}
              className={`flex w-[4.25rem] shrink-0 snap-start flex-col items-center rounded-[14px] border px-1 py-2.5 transition-[background-color,border-color,color] duration-[var(--duration-fast)] ${
                on
                  ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-ivory)]'
                  : 'border-[var(--color-hairline)] bg-[var(--color-ivory)] text-[var(--color-ink)] hover:border-[var(--color-hairline-strong)]'
              }`}
            >
              <span className={`text-[0.6875rem] tracking-[0.06em] uppercase ${on ? 'text-[var(--color-gilt)]' : 'text-[var(--color-ink-muted)]'}`}>
                {d.weekday === 'Tomorrow' ? 'Tmrw' : d.weekday}
              </span>
              <span className="numeric mt-1 text-[1.25rem] leading-none font-semibold">{d.day}</span>
              <span className={`mt-1 text-[0.6875rem] ${on ? 'text-[var(--color-ivory)]/75' : 'text-[var(--color-ink-muted)]'}`}>{d.month}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 space-y-4">
        {GROUPS.map((g) => {
          // Past slots today are left out rather than struck through.
          const slots = SLOTS.filter((t) => toMinutes(t) >= g.from && toMinutes(t) < g.to && open(t));
          if (slots.length === 0) return null;
          return (
            <div key={g.name}>
              <p className="text-[length:var(--text-micro)] tracking-[0.12em] text-[var(--color-ink-muted)] uppercase">
                {g.name}
              </p>
              <div role="radiogroup" aria-label={`${g.name} times`} className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {slots.map((t) => {
                  const on = chosenTime === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => onChange(`${day}T${t}`)}
                      className={`numeric rounded-[var(--radius-pill)] border py-2 text-[length:var(--text-small)] transition-[background-color,border-color,color] duration-[var(--duration-fast)] ${
                        on
                          ? 'border-[var(--color-accent)] bg-[var(--color-accent)] font-semibold text-[var(--color-on-accent)]'
                          : 'border-[var(--color-hairline)] text-[var(--color-ink)] hover:border-[var(--color-accent)]'
                      }`}
                    >
                      {label(t)}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** "Thu 4 Dec, 11:30 am" for the summary line. */
export function callLabel(value: string): string {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) return '';
  const d = new Date(`${value.slice(0, 10)}T12:00:00+05:30`);
  const day = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(d);
  return `${day}, ${label(value.slice(11, 16))}`;
}
