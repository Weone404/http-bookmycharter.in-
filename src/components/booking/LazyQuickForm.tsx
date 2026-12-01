'use client';

import { useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';
import type { Cruise, QuotePreset } from './QuickCharterForm';

type FormProps = { preset?: QuotePreset; cruise?: Cruise };

/**
 * Shows the plain-HTML form first and loads the interactive one later.
 *
 * The interactive form (airport search, calendar, time list, passenger
 * stepper) is the heaviest script on a charter page. Loading it after the
 * page has painted keeps the first screen fast on a phone. It loads when the
 * browser is idle, or at once on the first touch, click or keypress inside
 * the form; whatever was typed in the plain form is carried across, and focus
 * returns to the field that was touched.
 */
export function LazyQuickForm({
  preset,
  cruise,
  children,
}: {
  preset?: QuotePreset;
  cruise?: Cruise;
  children: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [Form, setForm] = useState<ComponentType<FormProps> | null>(null);
  const [carried, setCarried] = useState<QuotePreset | undefined>(preset);
  const focusId = useRef<string | null>(null);

  useEffect(() => {
    let done = false;
    const upgrade = (event?: Event) => {
      if (done) return;
      done = true;
      const shell = box.current?.querySelector<HTMLFormElement>('[data-quote-shell]');
      if (shell) {
        const data = new FormData(shell);
        const from = String(data.get('from') ?? '').trim();
        const to = String(data.get('to') ?? '').trim();
        const aircraft = String(data.get('aircraft') ?? '') as QuotePreset['aircraft'] | '';
        setCarried({
          ...preset,
          ...(from ? { from } : {}),
          ...(to ? { to } : {}),
          ...(aircraft ? { aircraft } : {}),
        });
      }
      // The field to return to: the one touched, or the one already focused
      // if the visitor got there before the page finished loading.
      const active = document.activeElement as HTMLElement | null;
      const target = (event?.target as HTMLElement | null) ?? (box.current?.contains(active) ? active : null);
      focusId.current = target?.id?.startsWith('shell-') ? target.id.replace(/^shell-/, '') : null;
      void import('./QuickCharterForm').then((m) => setForm(() => m.QuickCharterForm));
    };

    const el = box.current;
    // Sending the request tears the boarding-pass stub away (phones).
    const onSubmit = () => el?.closest('.boarding-pass')?.classList.add('is-torn');
    el?.addEventListener('submit', onSubmit, true);
    const onInteract = (event: Event) => upgrade(event);
    el?.addEventListener('pointerdown', onInteract, { once: true });
    el?.addEventListener('focusin', onInteract, { once: true });

    const hasIdle = typeof window.requestIdleCallback === 'function';
    const schedule = () => {
      if (hasIdle) window.requestIdleCallback(() => upgrade(), { timeout: 5000 });
      else setTimeout(() => upgrade(), 3000);
    };
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });

    return () => {
      done = true;
      el?.removeEventListener('submit', onSubmit, true);
      el?.removeEventListener('pointerdown', onInteract);
      el?.removeEventListener('focusin', onInteract);
      window.removeEventListener('load', schedule);
    };
  }, [preset]);

  // Put the cursor back where the visitor was, in the real field.
  useEffect(() => {
    if (!Form || !focusId.current) return;
    const id = focusId.current;
    const timer = setTimeout(() => box.current?.querySelector<HTMLElement>(`#${id}`)?.focus(), 60);
    return () => clearTimeout(timer);
  }, [Form]);

  return (
    <div ref={box}>
      {Form ? (
        <Form {...(cruise ? { cruise } : {})} {...(carried ? { preset: carried } : {})} />
      ) : (
        children
      )}
    </div>
  );
}
