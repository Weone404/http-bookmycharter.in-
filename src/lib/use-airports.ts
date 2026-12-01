'use client';

import { useEffect, useState } from 'react';
import type * as AirportSearch from './airport-search';

type AirportIndex = typeof AirportSearch;

let loaded: AirportIndex | null = null;
let pending: Promise<AirportIndex> | null = null;
const listeners = new Set<(index: AirportIndex) => void>();

/**
 * The airport list is about 90 KB of JavaScript. It is only needed once
 * someone types into a From or To field, so it loads after the page has
 * painted (when the browser is idle) or the moment a field is focused,
 * whichever comes first. It never competes with the hero image on a phone.
 */
export function loadAirports(): Promise<AirportIndex> {
  pending ??= import('./airport-search').then((m) => {
    loaded = m;
    listeners.forEach((notify) => notify(m));
    return m;
  });
  return pending;
}

/** The airport index once it has loaded, else null (on the server and at first paint). */
export function useAirports(): AirportIndex | null {
  const [index, setIndex] = useState<AirportIndex | null>(null);
  useEffect(() => {
    if (loaded) {
      setIndex(loaded);
      return;
    }
    listeners.add(setIndex);
    const hasIdle = typeof window.requestIdleCallback === 'function';
    const start = () => void loadAirports();
    const idleId = hasIdle ? window.requestIdleCallback(start, { timeout: 4000 }) : 0;
    const timer = hasIdle ? undefined : setTimeout(start, 2500);
    return () => {
      listeners.delete(setIndex);
      if (hasIdle) window.cancelIdleCallback(idleId);
      if (timer) clearTimeout(timer);
    };
  }, []);
  return index;
}

/** Synchronous access for event handlers that run after loading. */
export function airportsIfLoaded(): AirportIndex | null {
  return loaded;
}
