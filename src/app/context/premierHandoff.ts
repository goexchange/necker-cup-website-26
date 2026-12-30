import { getPackageById } from '@/app/data/packages';

// No user-controlled destination. Local previews run both sites on loopback.
export const usePremier = import.meta.env.VITE_NECKER_INTAKE === 'enabled';
const base =
  import.meta.env.MODE === 'fixture' && location.hostname === '127.0.0.1'
    ? 'http://127.0.0.1:5186'
    : 'https://premierlive.com';
const keys = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'utm_id',
  'ref',
  'promo',
];
const cacheKey = 'nc.2027.attribution';
export function campaign(search: URLSearchParams) {
  const result = new URLSearchParams();
  let prior = new URLSearchParams();
  try {
    prior = new URLSearchParams(sessionStorage.getItem(cacheKey) || '');
  } catch {
    /* private browsing */
  }
  const newVisit =
    search.has('reserve') ||
    search.has('utm_source') ||
    search.has('utm_campaign') ||
    search.has('promo');
  for (const key of keys) {
    const raw = search.get(key) ?? (newVisit ? null : prior.get(key));
    if (raw && (key === 'promo' ? /^[\w-]{1,40}$/ : /^[a-z0-9 ._-]{1,100}$/i).test(raw))
      result.set(key, raw);
  }
  return result;
}
export function rememberCampaign(search: URLSearchParams) {
  if (!usePremier) return;
  try {
    sessionStorage.setItem(cacheKey, campaign(search).toString());
  } catch {
    /* links still work */
  }
}
export function premierLink(id?: string | null, type = 'inquiry') {
  const query = new URLSearchParams(location.search);
  const params = campaign(query);
  params.set('origin', 'neckercup');
  params.set(
    'page',
    query.get('page') === 'early-bird'
      ? 'early-bird'
      : location.pathname.slice(1).split('/')[0] || 'home',
  );
  params.set('requestType', type);
  if (type !== 'sponsorship') {
    const pkg = getPackageById(id);
    if (pkg) params.set('package', pkg.id);
    else if (!id && params.get('promo')?.toUpperCase() === 'MOSKITO10')
      params.set('package', 'spectator_moskito');
  }
  const linker = query.get('_gl');
  if (linker && /^[\w.*~-]{1,2048}$/.test(linker)) params.set('_gl', linker);
  return base + '/necker-cup/2027/request?' + params;
}
