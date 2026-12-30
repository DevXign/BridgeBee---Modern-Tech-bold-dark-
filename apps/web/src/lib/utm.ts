'use client';

import type { UtmPayload } from '@bridgebee/shared';

const STORAGE_KEY = 'bb_utm_data';
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;

export function captureUtmFromWindow(): void {
  if (typeof window === 'undefined') return;
  try {
    const params = new URLSearchParams(window.location.search);
    const incoming: Partial<UtmPayload> = {};
    let hasUtm = false;

    for (const key of UTM_KEYS) {
      const val = params.get(key);
      if (val) {
        incoming[key] = val.slice(0, 120);
        hasUtm = true;
      }
    }

    const existing = getStoredUtm();
    if (hasUtm || !existing?.landingPage) {
      const merged: UtmPayload = {
        ...existing,
        ...incoming,
        landingPage: existing?.landingPage || window.location.pathname,
        referrer: existing?.referrer || (document.referrer ? document.referrer.slice(0, 280) : undefined),
      };
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    }
  } catch {
    // ignore storage errors
  }
}

export function getStoredUtm(): UtmPayload | undefined {
  if (typeof window === 'undefined') return undefined;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    return JSON.parse(raw) as UtmPayload;
  } catch {
    return undefined;
  }
}
