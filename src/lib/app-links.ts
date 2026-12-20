/**
 * Store links for the native apps, in one place so every banner, the footer,
 * the plugins page and the web manifest point at the same listing.
 *
 * Pure strings only: this file may be imported from anywhere, including code
 * that also runs in the Android app or the browser extension.
 */
export const ANDROID_PACKAGE = 'com.cohesivecolors.app';

export const PLAY_STORE_URL = `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE}`;

/**
 * The listing URL with a Play install referrer, so installs can be traced back
 * to the placement that sent them (Play Console > Acquisition reports).
 * `placement` becomes utm_content: home, palette, footer, smart-bar, qr...
 */
export function playStoreUrl(placement: string): string {
  const referrer = [
    'utm_source=cohesive-colors.com',
    'utm_medium=website',
    `utm_content=${placement}`,
  ].join('&');
  return `${PLAY_STORE_URL}&referrer=${encodeURIComponent(referrer)}`;
}
