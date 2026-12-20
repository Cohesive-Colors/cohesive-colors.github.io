const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ['year', 365 * 24 * 3600_000],
  ['month', 30 * 24 * 3600_000],
  ['day', 24 * 3600_000],
  ['hour', 3600_000],
  ['minute', 60_000],
];

/**
 * Fixed "now" for ages in the feed: the date of the latest curated batch
 * (see scripts/generate-seed.mjs). Move it forward together with the next
 * batch, or new palettes would be dated after it and read "just now".
 */
export const FEED_REFERENCE = Date.parse('2026-12-19T09:00:00.000Z');

/**
 * "3 days", "6 hours" — the short, unit-only form ColorDrop uses under each
 * card. Rendered from a fixed reference so server and client agree and the
 * card never reflows after hydration.
 */
export function shortAge(iso: string, now: number = FEED_REFERENCE): string {
  const delta = Math.max(0, now - Date.parse(iso));
  for (const [unit, ms] of UNITS) {
    if (delta >= ms) {
      const value = Math.floor(delta / ms);
      return `${value} ${unit}${value === 1 ? '' : 's'}`;
    }
  }
  return 'just now';
}
