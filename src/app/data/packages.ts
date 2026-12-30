/**
 * Single source of truth for package cards + reservation form.
 * Flip `ctaMode` / `showPricing` / `showAvailability` to change site-wide display.
 * Update per-package `price`, `spotsRemaining`, and `expectedSelloutDate` as inventory changes.
 */

export type PackageCtaMode = 'inquire' | 'reserve';

export type EventPackage = {
  id: string;
  name: string;
  nights: string;
  desc: string;
  includes: string[];
  /** Price per couple (USD) */
  price: number;
  earlyBird2027?: number;
  spotsRemaining: number;
  /** ISO date (YYYY-MM-DD) used for “expected sellout” display */
  expectedSelloutDate: string;
  /** When sold out, keep a CTA for the following year (e.g. “Reserve for 2027”) */
  nextYearCta?: string;
  nextYearPrice?: number;
};

/** Site-wide package display toggles */
export const packageDisplaySettings = {
  /** 'reserve' → “Reserve”; 'inquire' → “Inquire for Pricing” */
  ctaMode: 'reserve' as PackageCtaMode,
  showPricing: true,
  showAvailability: true,
};

const sharedIncludes = [
  'Stay on Necker Island or Branson Beach Estate on Moskito Island (5 nights, Nov 27 – Dec 2, 2027)',
  'Enjoy meals, events and parties, including the End of the World party, on Necker Island',
];

const campIncludes = [
  'Daily morning and afternoon tennis and padel clinics led by top teaching professionals',
  'Instruction and drills for all playing levels',
  'Spectator access to the Necker Cup Pro-Am',
];

export const packages: EventPackage[] = [
  {
    id: 'player_necker',
    name: 'Pro-Am: Player — Necker Island',
    nights: '5 Nights / couple',
    desc: 'Stay on Necker Island for 5 nights (November 27 – December 2, 2027). Enjoy meals, events and parties, including the End of the World party, on Necker Island. One 2-person playing team spot to play in the Necker Cup.',
    includes: [...sharedIncludes, 'One 2-person playing team spot to play in the Necker Cup'],
    price: 109750,
    nextYearPrice: 119975,
    earlyBird2027: 109750,
    spotsRemaining: 0,
    expectedSelloutDate: '2026-09-15',
    nextYearCta: 'Reserve for 2027',
  },
  {
    id: 'spectator_necker',
    name: 'Camp Package — Necker Island',
    nights: '5 Nights / couple',
    desc: 'Stay on Necker Island for five nights (November 27 – December 2, 2027). Join daily morning and afternoon tennis or padel clinics led by top teaching professionals, watch the Pro-Am, and enjoy meals, events and parties on Necker Island, including the End of the World party.',
    includes: ['Five nights on Necker Island', sharedIncludes[1], ...campIncludes],
    price: 89000,
    earlyBird2027: 78750,
    spotsRemaining: 1,
    expectedSelloutDate: '2026-10-15',
  },
  {
    id: 'spectator_moskito',
    name: 'Camp Package — Branson Estate, Moskito',
    nights: '5 Nights / couple',
    desc: 'Stay at the Branson Estate on Moskito Island for five nights (November 27 – December 2, 2027). Join daily morning and afternoon tennis or padel clinics led by top teaching professionals, watch the Pro-Am, and enjoy meals, events and parties on Necker Island, including the End of the World party.',
    includes: ['Five nights at the Branson Estate on Moskito Island', sharedIncludes[1], ...campIncludes],
    price: 67250,
    spotsRemaining: 8,
    expectedSelloutDate: '2026-10-31',
  },
  {
    id: 'spectator_saba_bitter_end',
    name: 'Spectator Package — Saba or Bitter End',
    nights: '5 Nights / couple',
    desc: 'Stay at Saba Rock or Bitter End for five nights, November 27 – December 2, 2027, and watch the Necker Cup Pro-Am as a spectator. Camp clinics are exclusive to Necker and Moskito guests. Our team will confirm your lodging with you.',
    includes: ['Five nights at Saba or Bitter End', 'Necker Cup Pro-Am spectator access'],
    price: 45000,
    spotsRemaining: 1,
    expectedSelloutDate: '2027-11-27',
  },
];

// The offer requires a signed agreement and deposit before Jan 15 (BVI time).
// This only identifies a promotional inquiry. The team still confirms bookings.
export const EARLY_BIRD_2027 = 'EARLYBIRD2027';

export function earlyBirdAvailable(code: string, now = Date.now()): boolean {
  return code === EARLY_BIRD_2027 && now < Date.parse('2027-01-15T00:00:00-04:00');
}

export function getPromoCodeFromUrl(): string {
  const params = new URLSearchParams(window.location.search);
  const code = params.get('promo')?.trim().toUpperCase() ?? '';
  if (code === EARLY_BIRD_2027 && !earlyBirdAvailable(code)) return '';
  return /^[A-Z0-9_-]{1,40}$/.test(code) ? code : '';
}

export function formatPackagePrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatSelloutDate(isoDate: string): string {
  const date = new Date(`${isoDate}T12:00:00`);
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export function getPackageCtaLabel(): string {
  return packageDisplaySettings.ctaMode === 'reserve' ? 'Reserve' : 'Inquire for Pricing';
}

export function getPackageById(id: string | null | undefined): EventPackage | undefined {
  if (!id) return undefined;
  return packages.find((pkg) => pkg.id === id);
}

export function isPackageSoldOut(pkg: EventPackage): boolean {
  return pkg.spotsRemaining <= 0;
}
