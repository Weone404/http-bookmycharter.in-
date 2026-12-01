'use client';

import { useEffect } from 'react';

/**
 * Makes the mobile cabin window feel real: tilt the phone and the view
 * outside shifts, as it does from a window seat. Where motion sensors need a
 * permission prompt (iOS) or are absent, the view drifts with scroll instead.
 * Off for reduced motion and above the phone breakpoint. About 1 KB.
 */
export function WindowTilt() {
  useEffect(() => {
    if (!window.matchMedia('(max-width: 767.98px)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = document.querySelector<HTMLElement>('.hero-window');
    if (!el) return;

    let frame = 0;
    let tx = 0;
    let ty = 0;
    const apply = () => {
      frame = 0;
      el.style.setProperty('--tx', `${tx.toFixed(1)}px`);
      el.style.setProperty('--ty', `${ty.toFixed(1)}px`);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));

    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      tx = clamp(-e.gamma * 0.4, 16);
      ty = clamp(-(e.beta - 45) * 0.3, 14);
      queue();
    };
    const onScroll = () => {
      ty = clamp(window.scrollY * 0.06, 14);
      queue();
    };

    const needsPermission =
      typeof DeviceOrientationEvent !== 'undefined' &&
      typeof (DeviceOrientationEvent as unknown as { requestPermission?: unknown }).requestPermission ===
        'function';
    const useTilt = typeof DeviceOrientationEvent !== 'undefined' && !needsPermission;

    if (useTilt) window.addEventListener('deviceorientation', onTilt, { passive: true });
    else window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('deviceorientation', onTilt);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);
  return null;
}
