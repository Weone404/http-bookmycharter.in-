import type { CSSProperties } from 'react';
import { Noto_Sans_Devanagari, Noto_Serif_Devanagari } from 'next/font/google';

// Devanagari faces, loaded only on Hindi pages: the Latin display and body
// fonts have no Devanagari glyphs, and a matched pair keeps the editorial feel.
const hiSerif = Noto_Serif_Devanagari({
  subsets: ['devanagari'],
  weight: ['500', '600'],
  display: 'swap',
});
const hiSans = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '600'],
  display: 'swap',
});

/** Put on the wrapper of any Hindi page (together with lang="hi"). */
export const HINDI_FONT_STYLE = {
  '--font-display': `${hiSerif.style.fontFamily}, var(--font-cormorant), serif`,
  '--font-sans': `${hiSans.style.fontFamily}, var(--font-manrope), sans-serif`,
  fontFamily: 'var(--font-sans)',
} as CSSProperties;
