import type { ReactNode } from 'react';

/**
 * Inline `[text](url)` links. Internal paths stay on the site; anything else
 * opens a new tab and is marked external.
 */
export function inline(text: string): ReactNode[] {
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
      // Only web addresses and on-site paths become links (CRM-written posts render through here too).
      if (!/^(https?:\/\/|\/(?!\/)|#)/.test(href)) {
        out.push(match[1] ?? '');
        last = match.index + match[0].length;
        continue;
      }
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

