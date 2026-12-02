import { inline } from './inline';

/**
 * Markdown tables, drawn as spec cards rather than a grid of cells.
 *
 * The shape of the table picks the layout:
 *
 * - **Versus** (first header cell empty: `| | Jet | Helicopter |`): one card,
 *   the options as a dark header band, each attribute as a row with the
 *   options side by side.
 * - **Ledger** (one attribute: `| Route | Distance |`): numbered rows; when
 *   the values are distances or ranges, each gets a bar on a shared scale.
 * - **Cards** (several attributes: `| Jet class | Seats | Range | Fits |`):
 *   one card per row, short figures set large, long text set as a note, and
 *   any kilometre range drawn as a segment on a shared scale.
 *
 * Bars only ever show figures already in the text, so nothing is implied
 * that the words do not say.
 */
const cells = (row: string) =>
  row
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((c) => c.trim());

/** "about 3,300–5,400 km" → [3300, 5400]; "about 815 km" → [0, 815]. */
function span(value: string): [number, number] | null {
  if (!/km\b/i.test(value)) return null;
  const nums = (value.match(/\d[\d,]*/g) ?? []).map((n) => Number(n.replace(/,/g, '')));
  if (nums.length === 0 || nums.some(Number.isNaN)) return null;
  return nums.length >= 2 ? [nums[0] ?? 0, nums[1] ?? 0] : [0, nums[0] ?? 0];
}

/** A short figure ("5–9", "about 1,930 km") is set large; prose is not. */
const isFigure = (v: string) => /\d/.test(v) && v.length <= 22;

/** Drop a trailing "(our fleet data)" from a label; the note sits under the card set. */
function cleanLabel(label: string): { text: string; fleet: boolean } {
  const fleet = /our fleet data/i.test(label);
  return { text: label.replace(/\s*\((?:seats from )?our fleet data\)/i, '').trim(), fleet };
}

function Bar({ from, to, max }: { from: number; to: number; max: number }) {
  const left = max ? (from / max) * 100 : 0;
  const width = max ? Math.max(((to - from) / max) * 100, 2) : 0;
  return (
    <span aria-hidden="true" className="spec-bar mt-3 block h-[5px] overflow-hidden rounded-full bg-[var(--color-ivory-dim)]">
      <span
        className="block h-full rounded-full bg-gradient-to-r from-[var(--color-ink)] to-[var(--color-gilt)]"
        style={{ marginLeft: `${left}%`, width: `${width}%` }}
      />
    </span>
  );
}

const LABEL = 'block text-[0.6875rem] font-medium tracking-[0.14em] text-[var(--color-ink-muted)] uppercase';

export function SpecTable({ lines }: { lines: readonly string[] }) {
  const [headLine, , ...rowLines] = lines;
  const head = cells(headLine ?? '');
  const rows = rowLines.map(cells);
  const fleetNote = head.some((h) => /our fleet data/i.test(h));
  const note = fleetNote ? (
    <p className="mt-3 text-[length:var(--text-micro)] text-[var(--color-ink-muted)]">
      Seats and ranges are typical for the type, from our fleet data. Real range is lower with passengers, bags and reserves.
    </p>
  ) : null;

  // ------------------------------------------------------------- versus
  if (head[0] === '') {
    const options = head.slice(1);
    const cols = options.length;
    return (
      <figure className="spec-versus overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-hairline)] bg-[var(--color-surface)] shadow-[0_24px_48px_-36px_rgba(18,23,30,0.45)]">
        <div
          className="grid bg-[var(--color-midnight)] text-[var(--color-ink-inverse)]"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
        >
          {options.map((o, i) => (
            <div key={o} className={`relative px-4 py-4 sm:px-6 ${i > 0 ? 'border-l border-white/10' : ''}`}>
              <span className="block text-[0.625rem] tracking-[0.18em] text-[var(--color-gilt)] uppercase">
                Option {String.fromCharCode(65 + i)}
              </span>
              <span className="mt-1 block font-[family-name:var(--font-display)] text-[1.375rem] leading-tight sm:text-[1.625rem]">
                {o}
              </span>
            </div>
          ))}
        </div>
        <dl>
          {rows.map((r) => {
            const label = cleanLabel(r[0] ?? '');
            return (
              <div key={r[0]} className="border-t border-[var(--color-hairline)] first:border-t-0">
                <dt className="px-4 pt-3.5 sm:px-6">
                  <span className={LABEL}>{label.text}</span>
                </dt>
                <div className="grid" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
                  {r.slice(1).map((v, i) => (
                    <dd
                      key={`${i}-${v}`}
                      className={`px-4 pt-1.5 pb-3.5 sm:px-6 ${i > 0 ? 'border-l border-[var(--color-hairline)]' : ''} ${
                        isFigure(v) ? 'numeric text-[1.0625rem] font-semibold' : 'text-[length:var(--text-small)] leading-snug'
                      }`}
                    >
                      {inline(v)}
                    </dd>
                  ))}
                </div>
              </div>
            );
          })}
        </dl>
        {note ? <figcaption className="border-t border-[var(--color-hairline)] px-4 pb-3 sm:px-6">{note}</figcaption> : null}
      </figure>
    );
  }

  const spans = head.map((_, c) => rows.map((r) => span(r[c] ?? '')));
  const maxOf = (c: number) => Math.max(0, ...(spans[c] ?? []).map((s) => (s ? s[1] : 0)));

  // ------------------------------------------------------------- ledger
  if (head.length === 2) {
    const max = maxOf(1);
    const numeric = max > 0;
    return (
      <figure>
        <figcaption className="flex items-baseline justify-between gap-4 border-b border-[var(--color-ink)]/20 pb-2.5">
          <span className={LABEL}>{cleanLabel(head[0] ?? '').text}</span>
          <span className={LABEL}>{cleanLabel(head[1] ?? '').text}</span>
        </figcaption>
        <ol>
          {rows.map((r, i) => {
            const s = spans[1]?.[i];
            return (
              <li key={r[0]} className="flex gap-4 border-b border-[var(--color-hairline)] py-3.5">
                <span className="numeric w-6 shrink-0 pt-0.5 text-[length:var(--text-micro)] font-semibold text-[var(--color-gilt)]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0 flex-1">
                  {numeric ? (
                    <>
                      <span className="flex items-baseline justify-between gap-4">
                        <span className="font-medium">{inline(r[0] ?? '')}</span>
                        <span className="numeric shrink-0 font-semibold">{inline(r[1] ?? '')}</span>
                      </span>
                      {s ? <Bar from={s[0]} to={s[1]} max={max} /> : null}
                    </>
                  ) : (
                    <>
                      <span className="block font-[family-name:var(--font-display)] text-[1.25rem] leading-snug">{inline(r[0] ?? '')}</span>
                      <span className="mt-1 block text-[length:var(--text-small)] text-[var(--color-ink-muted)]">{inline(r[1] ?? '')}</span>
                    </>
                  )}
                </span>
              </li>
            );
          })}
        </ol>
        {note}
      </figure>
    );
  }

  // -------------------------------------------------------------- cards
  const attrs = head.slice(1).map((h, k) => ({ ...cleanLabel(h), col: k + 1, max: maxOf(k + 1) }));
  return (
    <figure>
      <ul className="spec-cards no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0">
        {rows.map((r, i) => {
          const figures = attrs.filter((a) => isFigure(r[a.col] ?? ''));
          const notes = attrs.filter((a) => !isFigure(r[a.col] ?? ''));
          return (
            <li
              key={r[0]}
              className="flex w-[82%] shrink-0 snap-start flex-col rounded-[var(--radius-card)] border border-[var(--color-hairline)] bg-[var(--color-surface)] p-5 shadow-[0_20px_40px_-34px_rgba(18,23,30,0.5)] transition-[border-color,transform] duration-[var(--duration-base)] hover:-translate-y-0.5 hover:border-[var(--color-hairline-strong)] sm:w-auto"
            >
              <span className="flex items-start justify-between gap-3">
                <span className="font-[family-name:var(--font-display)] text-[1.5rem] leading-tight">{inline(r[0] ?? '')}</span>
                <span className="numeric pt-1 text-[length:var(--text-micro)] font-semibold text-[var(--color-gilt)]">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </span>
              {figures.length ? (
                <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
                  {figures.map((a) => {
                    const s = spans[a.col]?.[i];
                    return (
                      <div key={a.col} className={s ? 'col-span-2' : ''}>
                        <dd className="numeric text-[1.25rem] leading-none font-semibold">{inline((r[a.col] ?? '').replace(/^about /, ''))}</dd>
                        <dt className={`${LABEL} mt-1.5`}>{a.text}</dt>
                        {s ? <Bar from={s[0]} to={s[1]} max={a.max} /> : null}
                      </div>
                    );
                  })}
                </dl>
              ) : null}
              {notes.length ? (
                <dl className={`space-y-3 ${figures.length ? 'mt-4 border-t border-[var(--color-hairline)] pt-4' : 'mt-3'}`}>
                  {notes.map((a) => (
                    <div key={a.col}>
                      <dt className={LABEL}>{a.text}</dt>
                      <dd className="mt-1 text-[length:var(--text-small)] leading-snug">{inline(r[a.col] ?? '')}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </li>
          );
        })}
      </ul>
      {rows.length > 1 ? (
        <p aria-hidden="true" className="mt-1 text-[length:var(--text-micro)] text-[var(--color-ink-muted)] sm:hidden">
          Swipe to compare {rows.length} options →
        </p>
      ) : null}
      {note}
    </figure>
  );
}
