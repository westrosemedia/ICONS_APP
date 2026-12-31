/**
 * 1 Million Club settings.
 * The Guarantee application is the Sprout Studio form on /guarantee.
 * APPLY_URL stays blank. TERMS_URL is the terms page.
 * /guarantee stays noindex.
 */

export const APPLY_URL = "";
export const TERMS_URL = "/guarantee/terms";
export const MEMBER_COUNT = 2;
export const GOAL = 1000;
export const SHOW_UP_NEXT = true;

/** Portraits for /guarantee. Native Cursor originals. Do not upscale.
 * The query string bypasses the old 683px files cached as immutable. */
export const GUARANTEE_HERO = {
  src: "/guarantee/guarantee-hero.jpg?v=cursor-original",
  width: 5464,
  height: 8192,
} as const;

export const GUARANTEE_PORTRAITS = [
  { src: "/guarantee/guarantee-01.jpg?v=cursor-original", width: 5464, height: 8192 },
  { src: "/guarantee/guarantee-02.jpg?v=cursor-original", width: 5464, height: 8192 },
  { src: "/guarantee/guarantee-04.jpg?v=cursor-original", width: 4514, height: 6771 },
] as const;

/** Proof screenshots for /guarantee and the club leaderboard. No captions. */
export const CLUB_PROOF = [
  { src: "/club-proof/proof-01.jpg", alt: "", width: 1002, height: 2048 },
  { src: "/club-proof/proof-02.jpg", alt: "", width: 1206, height: 1973 },
  { src: "/club-proof/proof-03.jpg", alt: "", width: 1206, height: 2012 },
  { src: "/club-proof/proof-04.jpg", alt: "", width: 1206, height: 2014 },
  { src: "/club-proof/proof-05.jpg", alt: "", width: 1186, height: 2048 },
] as const;

export const GUARANTEE_PROOF = [
  ...CLUB_PROOF,
  { src: "/icon/icon-proof-01.jpg", alt: "", width: 1206, height: 1425 },
  { src: "/icon/icon-proof-02.jpg", alt: "", width: 1206, height: 1375 },
  { src: "/icon/icon-proof-03.jpg", alt: "", width: 1206, height: 852 },
  { src: "/icon/icon-proof-04.jpg", alt: "", width: 1148, height: 399 },
  { src: "/icon/icon-proof-05.jpg", alt: "", width: 1206, height: 849 },
] as const;

export function filledUrl(url: string): boolean {
  return url.trim().length > 0;
}

/** The guarantee offer is public only after TERMS_URL is filled. */
export function guaranteeOfferReady(): boolean {
  return filledUrl(TERMS_URL);
}

export function formatClubCount(value: number): string {
  return value.toLocaleString("en-US");
}
