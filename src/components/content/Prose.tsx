import type { ReactNode } from 'react';

/**
 * Inline `[text](url)` links. Internal paths stay on the site; anything else
 * opens a new tab and is marked external.
 */
function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text))) {
    if (match.index > last) out.push(text.slice(last, match.index));
    if (match[3]) {
      out.push(<strong key={match.index}>{match[3]}</strong>);
    } else {
      const href = match[2] ?? '';
      const external = /^https?:/.test(href);
      out.push(
        <a
          key={match.index}
          href={href}
          {...(external ? { target: '_blank', rel: 'noopener' } : {})}
          className="font-medium text-[var(--color-accent)] underline decoration-[var(--color-hairline-strong)] underline-offset-4 hover:decoration-[var(--color-accent)]"
        >
          {match[1]}
        </a>,
      );
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const cells = (row: string) =>
  row
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((c) => c.trim());

/**
 * Body text at a readable measure, from a small markdown subset:
 * `## ` and `### ` headings (question-style, so each answer can be quoted on
 * its own), `- ` lists, `1. ` steps, `| a | b |` tables, `[text](url)` links
 * and `**bold**`. One block per array entry; lines inside a block are joined
 * with `\n`.
 */
export function Prose({
  paragraphs,
  className = '',
}: {
  paragraphs: readonly string[];
  className?: string;
}) {
  return (
    <div className={`max-w-[68ch] space-y-5 ${className}`}>
      {paragraphs.map((block, index) => {
        const key = `${index}-${block.slice(0, 24)}`;
        if (block.startsWith('## ')) {
          return (
            <h2 key={key} className="pt-6 text-[length:var(--text-h2)] leading-tight first:pt-0">
              {block.slice(3)}
            </h2>
          );
        }
        if (block.startsWith('### ')) {
          return (
            <h3 key={key} className="pt-3 text-[length:var(--text-h3)] font-semibold tracking-tight">
              {block.slice(4)}
            </h3>
          );
        }
        const lines = block.split('\n');
        if (lines.every((l) => l.startsWith('- '))) {
          return (
            <ul key={key} className="space-y-2.5">
              {lines.map((l) => (
                <li key={l} className="flex gap-3.5">
                  <span aria-hidden="true" className="mt-[0.75em] h-px w-4 shrink-0 bg-[var(--color-gilt)]" />
                  <span>{inline(l.slice(2))}</span>
                </li>
              ))}
            </ul>
          );
        }
        if (lines.every((l) => /^\d+\. /.test(l))) {
          return (
            <ol key={key} className="space-y-2.5">
              {lines.map((l, i) => (
                <li key={l} className="flex gap-3.5">
                  <span className="numeric w-5 shrink-0 font-semibold text-[var(--color-gilt)]">{i + 1}</span>
                  <span>{inline(l.replace(/^\d+\. /, ''))}</span>
                </li>
              ))}
            </ol>
          );
        }
        if (lines.length > 2 && lines.every((l) => l.trim().startsWith('|'))) {
          const [head, , ...rows] = lines;
          const heads = cells(head ?? '');
          return (
            <div key={key}>
              <table className="prose-table w-full border-collapse text-left text-[length:var(--text-small)]">
                <thead>
                  <tr className="border-b border-[var(--color-ink)]/25">
                    {heads.map((c) => (
                      <th key={c} scope="col" className="py-2.5 pr-4 font-semibold">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r} className="border-b border-[var(--color-hairline)] align-top">
                      {cells(r).map((c, i) => (
                        <td
                          key={`${i}-${c}`}
                          data-label={heads[i] ?? ''}
                          className={`py-2.5 pr-4 ${i === 0 ? 'font-medium' : 'text-[var(--color-ink-muted)]'}`}
                        >
                          {inline(c)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        return <p key={key}>{inline(block)}</p>;
      })}
    </div>
  );
}

/** A titled list of short points. Used for audiences, timing and caveats. */
export function PointList({
  heading,
  points,
  id,
  level = 2,
}: {
  heading: string;
  points: readonly string[];
  id?: string;
  /** 3 when the list sits under its own section heading. */
  level?: 2 | 3;
}) {
  if (points.length === 0) return null;
  const Tag = level === 3 ? 'h3' : 'h2';
  return (
    <div id={id}>
      <Tag className="text-[length:var(--text-h3)] font-semibold tracking-tight">{heading}</Tag>
      <ul className="mt-5 max-w-[68ch] space-y-3">
        {points.map((point) => (
          <li key={point} className="flex gap-3.5">
            <span aria-hidden="true" className="mt-[0.7em] h-px w-4 shrink-0 bg-[var(--color-accent)]" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
