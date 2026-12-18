'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * "On this page" for long guides: a soft ivory highlight with a gilt edge glides
 * to the section being read. A long list never runs off the screen: it takes the
 * height left in the side rail and scrolls on its own (globals.css .rail-*),
 * following the reader so the highlighted section always stays in view.
 * Only the list scrolls, never the page; motion respects reduced-motion.
 */
export function OnThisPage({
  items,
  heading = 'On this page',
}: {
  items: readonly (readonly [string, string])[];
  heading?: string;
}) {
  const [active, setActive] = useState(items[0]?.[0]);
  const [pill, setPill] = useState<{ top: number; height: number } | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const lock = useRef(0);

  useEffect(() => {
    const els = items.map(([id]) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    if (!els.length) return undefined;
    let raf = 0;
    const measure = () => {
      raf = 0;
      if (Date.now() < lock.current) return;
      const line = window.innerHeight * 0.3;
      let cur = els[0]!.id;
      for (const el of els) if (el.getBoundingClientRect().top - line <= 0) cur = el.id;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = els[els.length - 1]!.id;
      setActive(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [items]);

  // Fade hints at the list's edges when there is more to scroll to.
  useEffect(() => {
    const el = list.current;
    if (!el) return undefined;
    const edges = () => {
      const more = el.scrollHeight - el.clientHeight > 2;
      el.dataset.above = String(more && el.scrollTop > 2);
      el.dataset.below = String(more && el.scrollTop + el.clientHeight < el.scrollHeight - 2);
    };
    edges();
    el.addEventListener('scroll', edges, { passive: true });
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(edges) : null;
    ro?.observe(el);
    return () => {
      el.removeEventListener('scroll', edges);
      ro?.disconnect();
    };
  }, [items]);

  useEffect(() => {
    const el = list.current;
    const a = el?.querySelector<HTMLAnchorElement>(`a[href="#${CSS.escape(active ?? '')}"]`);
    if (!el || !a) return;
    setPill({ top: a.offsetTop, height: a.offsetHeight });
    if (el.scrollHeight - el.clientHeight > 2) {
      const pad = 20;
      if (a.offsetTop - pad < el.scrollTop || a.offsetTop + a.offsetHeight + pad > el.scrollTop + el.clientHeight) {
        const top = Math.max(0, Math.min(a.offsetTop - el.clientHeight / 3, el.scrollHeight - el.clientHeight));
        const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollTo({ top, behavior: smooth ? 'smooth' : 'auto' });
      }
    }
  }, [active]);

  if (items.length < 2) return null;
  return (
    <nav aria-label={heading} className="rail-toc rounded-[var(--radius-card)] border border-[var(--color-hairline)] bg-[var(--color-surface)] p-5 text-[var(--color-ink)] sm:p-7">
      <h2 className="text-[length:var(--text-micro)] uppercase tracking-[0.16em] text-[var(--color-accent-strong)]">{heading}</h2>
      <div ref={list} className="rail-toc-list mt-4">
        {pill ? (
          <span
            aria-hidden="true"
            className="rail-toc-pill"
            style={{ transform: `translateY(${pill.top}px)`, height: pill.height }}
          />
        ) : null}
        {items.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? 'location' : undefined}
            onClick={() => {
              setActive(id);
              lock.current = Date.now() + 900;
            }}
            className="rail-toc-link"
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
