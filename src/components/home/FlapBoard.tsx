import type React from 'react';
/**
 * A split-flap departure board line, settling letter by letter like the
 * boards at an airport. Pure CSS; decorative (the headline carries the words
 * for screen readers and search engines). Phones only.
 */
export function FlapBoard({ text }: { text: string }) {
  return (
    <div className="flap-board" aria-hidden="true">
      {Array.from(text).map((ch, i) => (
        <span key={i} className="flap" style={{ '--i': i } as React.CSSProperties}>
          {ch === ' ' ? ' ' : ch}
        </span>
      ))}
    </div>
  );
}
