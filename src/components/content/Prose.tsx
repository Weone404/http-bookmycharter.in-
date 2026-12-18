import { inline } from './inline';
import { SpecTable } from './SpecTable';
import { headingId } from '@/lib/heading-id';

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
            <h2
              key={key}
              id={headingId(block.slice(3).trim())}
              className="scroll-mt-28 pt-6 text-[length:var(--text-h2)] leading-tight first:pt-0"
            >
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
          return <SpecTable key={key} lines={lines} />;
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
