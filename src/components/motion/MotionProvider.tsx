'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Sitewide motion, in one place:
 *  - Lenis smooth scrolling for wheel and trackpad (touch keeps native scroll).
 *  - Reveal-on-scroll for every section after the hero, with a short stagger
 *    for list items, so templates get the effect without per-page wiring.
 *
 * Everything is skipped under prefers-reduced-motion, and content is visible
 * by default: the hidden state only applies after this effect runs, so
 * crawlers and no-JS visitors see the full page.
 */
export function MotionProvider() {
  const pathname = usePathname();

  // Offline-ready repeat visits: register the service worker once the page
  // has loaded, in production only, so it never competes with first paint.
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;
    // Registered a few seconds after load, when the page is idle, so it
    // never adds work to the first visit's start-up.
    let timer: ReturnType<typeof setTimeout> | undefined;
    const register = () => {
      timer = setTimeout(() => {
        const go = () => void navigator.serviceWorker.register('/sw.js').catch(() => undefined);
        if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(go);
        else go();
      }, 6000);
    };
    if (document.readyState === 'complete') register();
    else window.addEventListener('load', register, { once: true });
    return () => {
      window.removeEventListener('load', register);
      if (timer) clearTimeout(timer);
    };
  }, []);

  // Smooth scroll: mounted once.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Touch screens scroll natively; smooth-wheel scrolling only helps a mouse
    // or trackpad, so phones never download or run it.
    if (window.matchMedia('(pointer: coarse)').matches) return;
    let destroyed = false;
    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
    let frame = 0;
    const start = () => import('lenis').then(({ default: Lenis }) => {
      if (destroyed) return;
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      const loop = (time: number) => {
        lenis?.raf(time);
        frame = requestAnimationFrame(loop);
      };
      frame = requestAnimationFrame(loop);
    });
    // Wait until the page is idle so it never competes with the first paint.
    const hasIdle = typeof window.requestIdleCallback === 'function';
    let idleId = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (hasIdle) idleId = window.requestIdleCallback(() => void start(), { timeout: 2500 });
    else timer = setTimeout(() => void start(), 1500);
    return () => {
      if (hasIdle) window.cancelIdleCallback(idleId);
      if (timer) clearTimeout(timer);
      destroyed = true;
      cancelAnimationFrame(frame);
      lenis?.destroy();
    };
  }, []);

  // Reveal: re-scanned on every route change.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const targets: HTMLElement[] = [];
    const sections = document.querySelectorAll<HTMLElement>('main > section, main > div > section');
    sections.forEach((section, index) => {
      if (index === 0) return; // the hero is already on screen
      const frame = section.firstElementChild as HTMLElement | null;
      const blocks = frame ? Array.from(frame.children) : [];
      blocks.forEach((block) => {
        const el = block as HTMLElement;
        if (el.closest('[data-no-reveal]')) return;
        const items = el.matches('ul, ol') ? Array.from(el.children) : [];
        if (items.length > 1 && items.length <= 24) {
          items.forEach((item, i) => {
            const li = item as HTMLElement;
            li.dataset.reveal = '';
            li.style.setProperty('--reveal-delay', `${Math.min(i, 8) * 70}ms`);
            targets.push(li);
          });
        } else {
          el.dataset.reveal = '';
          targets.push(el);
        }
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    // Anything already in view is revealed straight away, so a deep link or a
    // refresh mid-page never shows blank blocks.
    const viewport = window.innerHeight;
    targets.forEach((el) => {
      if (el.getBoundingClientRect().top < viewport) el.classList.add('is-revealed');
      else observer.observe(el);
    });
    document.documentElement.classList.add('reveal-ready');

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
