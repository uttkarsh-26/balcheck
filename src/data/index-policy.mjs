// Single-source index eligibility policy for BalCheck.in service-leaf families.
//
// AUTO-GENERATED from finalized Search Console demand — do not hand-edit.
// Generator: ~/.hermes/workspace/balcheck-index-prune/generate_policy.py
// Input: /home/uttkarsh/.hermes/cache/scratch/balcheck-spam-diagnostic-20261210.json
//
// Source: GSC finalized 90-day window for sc-domain:balcheck.in, 2026-09-09..2026-12-07.
// Generated: 2026-12-10
// Scope: service leaves ONLY across the 10 service route families.
// Criterion: keep indexable when clicks >= 3 OR impressions >= 500 across the window.
//
// Counts: 264 service-leaf URLs noindexed of 722 in the repo inventory (458 kept).
// Per family (inventory/keep/noindex): atm-pin=75/69/6, toll-free-number=63/6/57, missed-call=59/27/32, balance-enquiry=75/51/24, customer-care=75/24/51, mini-statement=75/48/27, sms-banking=75/52/23, net-banking=75/64/11, aadhaar-link=75/51/24, mobile-number-registration=75/66/9.
// 90d retention (service_leaves_only): 99.74% clicks (48190/48318), 98.90% impressions (3422643/3460682).
//
// Always indexable (unaffected by this gate):
//   - Homepage (/)
//   - Bank records (/bank/*), merged-bank history (/merged-banks/*), articles (/article/*),
//     category directory (/banks/*)
//   - All 10 service hub index pages (/atm-pin/, /toll-free-number/, /missed-call/,
//     /balance-enquiry/, /customer-care/, /mini-statement/, /sms-banking/,
//     /net-banking/, /aadhaar-link/, /mobile-number-registration/)
//   - Utility/static pages (/how-it-works/, /about/, /contact/, /privacy/, /disclaimer/, /number-lookup/)
//
// Noindexed leaves stay 200 OK for users (never deleted or blanket-redirected);
// Layout.astro emits <meta name="robots" content="noindex, follow"> and
// astro.config.mjs excludes them from @astrojs/sitemap using this same module.

export const GATED_SERVICE_FAMILIES = Object.freeze([
  'atm-pin',
  'toll-free-number',
  'missed-call',
  'balance-enquiry',
  'customer-care',
  'mini-statement',
  'sms-banking',
  'net-banking',
  'aadhaar-link',
  'mobile-number-registration',
]);

export const indexPolicy = {
  measuredWindow: { start: '2026-09-09', end: '2026-12-07' },
  criterion: 'clicks>=3 OR impressions>=500',
  scopedFamilies: GATED_SERVICE_FAMILIES,
  totals: { inventory: 722, keep: 458, noindex: 264 },
  counts: {
    'atm-pin': { inventory: 75, keep: 69, noindex: 6 },
    'toll-free-number': { inventory: 63, keep: 6, noindex: 57 },
    'missed-call': { inventory: 59, keep: 27, noindex: 32 },
    'balance-enquiry': { inventory: 75, keep: 51, noindex: 24 },
    'customer-care': { inventory: 75, keep: 24, noindex: 51 },
    'mini-statement': { inventory: 75, keep: 48, noindex: 27 },
    'sms-banking': { inventory: 75, keep: 52, noindex: 23 },
    'net-banking': { inventory: 75, keep: 64, noindex: 11 },
    'aadhaar-link': { inventory: 75, keep: 51, noindex: 24 },
    'mobile-number-registration': { inventory: 75, keep: 66, noindex: 9 },
  },
  keep: {
    'atm-pin': [
      'airtel-payments', 'andhra-pradesh-grameena', 'arunachal-pradesh-rural', 'assam-gramin',
      'au-sfb', 'axis', 'bandhan', 'baroda-up-gramin', 'bihar-gramin', 'bob', 'boi', 'canara',
      'capital-sfb', 'chhattisgarh-rajya', 'cosmos', 'csb', 'cub', 'dbs', 'dhanlaxmi', 'equitas',
      'esaf', 'federal', 'gujarat-gramin', 'haryana-gramin', 'hdfc', 'himachal-pradesh-gramin',
      'hsbc', 'idbi', 'idfc-first', 'indian-bank', 'indusind', 'iob', 'ippb', 'jana',
      'jharkhand-gramin', 'jio-payments', 'jk-bank', 'karnataka-bank', 'karnataka-grameena',
      'kerala-grameena', 'kotak', 'kvb', 'maharashtra', 'maharashtra-gramin', 'mizoram-rural',
      'mp-gramin', 'nainital', 'ne-sfb', 'odisha-grameen', 'pnb', 'psb', 'puduvai-bharathiar',
      'punjab-gramin', 'rajasthan-gramin', 'rbl', 'saraswat', 'sbi', 'sib', 'suryoday',
      'tamil-nadu-grama', 'telangana-grameena', 'tmb', 'ubi', 'uco-bank', 'ujjivan', 'up-gramin',
      'utkarsh-sfb', 'uttarakhand-gramin', 'yes-bank'
    ],
    'toll-free-number': [
      'baroda-up-gramin', 'bob', 'jana', 'jio-payments', 'suryoday', 'utkarsh-sfb'
    ],
    'missed-call': [
      'airtel-payments', 'axis', 'bob', 'boi', 'canara', 'central-bank', 'cosmos', 'esaf',
      'federal', 'haryana-gramin', 'icici', 'ippb', 'jio-payments', 'karnataka-grameena',
      'kotak', 'kvb', 'maharashtra', 'mp-gramin', 'pnb', 'saraswat', 'sbi', 'suryoday', 'tmb',
      'ubi', 'uco-bank', 'uttarakhand-gramin', 'yes-bank'
    ],
    'balance-enquiry': [
      'airtel-payments', 'andhra-pradesh-grameena', 'assam-gramin', 'baroda-rajasthan',
      'baroda-up-gramin', 'bihar-gramin', 'bob', 'boi', 'canara', 'central-bank', 'cosmos',
      'equitas', 'esaf', 'federal', 'gujarat-gramin', 'haryana-gramin', 'icici', 'idbi',
      'indian-bank', 'indusind', 'iob', 'ippb', 'jana', 'jharkhand-gramin', 'jio-payments',
      'jk-bank', 'karnataka-grameena', 'kerala-grameena', 'kotak', 'kvb', 'maharashtra-gramin',
      'mp-gramin', 'nainital', 'ne-sfb', 'odisha-grameen', 'pnb', 'psb', 'punjab-gramin', 'rbl',
      'saraswat', 'sbi', 'sib', 'suryoday', 'tamil-nadu-grama', 'ubi', 'uco-bank', 'ujjivan',
      'up-gramin', 'utkarsh-sfb', 'uttarakhand-gramin', 'yes-bank'
    ],
    'customer-care': [
      'andhra-pradesh-grameena', 'baroda-rajasthan', 'baroda-up-gramin', 'bihar-gramin', 'bob',
      'boi', 'canara', 'central-bank', 'chhattisgarh-rajya', 'gujarat-gramin', 'haryana-gramin',
      'himachal-pradesh-gramin', 'idbi', 'indian-bank', 'ippb', 'jharkhand-gramin', 'mp-gramin',
      'nainital', 'ne-sfb', 'odisha-grameen', 'pnb', 'rajasthan-gramin', 'up-gramin', 'yes-bank'
    ],
    'mini-statement': [
      'airtel-payments', 'andhra-pradesh-grameena', 'assam-gramin', 'bandhan',
      'baroda-up-gramin', 'bihar-gramin', 'bob', 'boi', 'capital-sfb', 'central-bank',
      'chhattisgarh-rajya', 'cosmos', 'cub', 'dbs', 'equitas', 'esaf', 'gujarat-gramin',
      'haryana-gramin', 'himachal-pradesh-gramin', 'idfc-first', 'indian-bank', 'indusind',
      'ippb', 'jana', 'jharkhand-gramin', 'jio-payments', 'jk-bank', 'karnataka-grameena',
      'kerala-grameena', 'kotak', 'kvb', 'maharashtra-gramin', 'mp-gramin', 'odisha-grameen',
      'psb', 'puduvai-bharathiar', 'punjab-gramin', 'sbi', 'suryoday', 'tamil-nadu-grama',
      'telangana-grameena', 'tmb', 'ubi', 'ujjivan', 'up-gramin', 'utkarsh-sfb',
      'uttarakhand-gramin', 'yes-bank'
    ],
    'sms-banking': [
      'airtel-payments', 'andhra-pradesh-grameena', 'assam-gramin', 'axis', 'baroda-rajasthan',
      'baroda-up-gramin', 'bihar-gramin', 'bob', 'boi', 'canara', 'central-bank',
      'chhattisgarh-rajya', 'cosmos', 'dbs', 'esaf', 'federal', 'gujarat-gramin',
      'haryana-gramin', 'hdfc', 'himachal-pradesh-gramin', 'icici', 'idbi', 'idfc-first',
      'indian-bank', 'iob', 'ippb', 'jana', 'jharkhand-gramin', 'jio-payments', 'jk-bank',
      'karnataka-grameena', 'kerala-grameena', 'kvb', 'maharashtra', 'maharashtra-gramin',
      'mp-gramin', 'nainital', 'odisha-grameen', 'pnb', 'psb', 'puduvai-bharathiar',
      'punjab-gramin', 'rajasthan-gramin', 'sbi', 'suryoday', 'telangana-grameena', 'ubi',
      'uco-bank', 'up-gramin', 'utkarsh-sfb', 'uttarakhand-gramin', 'yes-bank'
    ],
    'net-banking': [
      'airtel-payments', 'arunachal-pradesh-rural', 'assam-gramin', 'axis', 'baroda-up-gramin',
      'bihar-gramin', 'bob', 'boi', 'canara', 'capital-sfb', 'central-bank',
      'chhattisgarh-rajya', 'cosmos', 'cub', 'dbs', 'dcb', 'dhanlaxmi', 'equitas', 'esaf',
      'federal', 'gujarat-gramin', 'haryana-gramin', 'hdfc', 'himachal-pradesh-gramin', 'hsbc',
      'icici', 'idbi', 'idfc-first', 'indian-bank', 'indusind', 'iob', 'ippb', 'jana',
      'jharkhand-gramin', 'jio-payments', 'jk-bank', 'karnataka-bank', 'karnataka-grameena',
      'kerala-grameena', 'kotak', 'kvb', 'maharashtra', 'maharashtra-gramin', 'mp-gramin',
      'nainital', 'ne-sfb', 'odisha-grameen', 'pnb', 'psb', 'punjab-gramin', 'rbl', 'saraswat',
      'sbi', 'sib', 'standard-chartered', 'tamil-nadu-grama', 'telangana-grameena', 'tmb', 'ubi',
      'uco-bank', 'ujjivan', 'up-gramin', 'uttarakhand-gramin', 'yes-bank'
    ],
    'aadhaar-link': [
      'airtel-payments', 'andhra-pradesh-grameena', 'assam-gramin', 'au-sfb', 'bandhan',
      'baroda-up-gramin', 'bihar-gramin', 'bob', 'boi', 'canara', 'central-bank',
      'chhattisgarh-rajya', 'cosmos', 'cub', 'esaf', 'gujarat-gramin', 'haryana-gramin', 'hdfc',
      'himachal-pradesh-gramin', 'hsbc', 'idbi', 'idfc-first', 'indusind', 'iob', 'ippb', 'jana',
      'jharkhand-gramin', 'jio-payments', 'karnataka-grameena', 'kvb', 'maharashtra',
      'maharashtra-gramin', 'mizoram-rural', 'mp-gramin', 'nainital', 'odisha-grameen', 'psb',
      'punjab-gramin', 'rajasthan-gramin', 'saraswat', 'sbi', 'sib', 'suryoday',
      'tamil-nadu-grama', 'ubi', 'uco-bank', 'ujjivan', 'up-gramin', 'utkarsh-sfb',
      'uttarakhand-gramin', 'yes-bank'
    ],
    'mobile-number-registration': [
      'airtel-payments', 'andhra-pradesh-grameena', 'assam-gramin', 'bandhan',
      'baroda-rajasthan', 'baroda-up-gramin', 'bihar-gramin', 'bob', 'boi', 'canara',
      'capital-sfb', 'central-bank', 'chhattisgarh-rajya', 'cosmos', 'csb', 'cub', 'dcb',
      'dhanlaxmi', 'equitas', 'esaf', 'federal', 'gujarat-gramin', 'haryana-gramin', 'hdfc',
      'himachal-pradesh-gramin', 'icici', 'idbi', 'indian-bank', 'indusind', 'iob', 'ippb',
      'jana', 'jharkhand-gramin', 'jio-payments', 'jk-bank', 'karnataka-bank',
      'karnataka-grameena', 'kerala-grameena', 'kotak', 'kvb', 'maharashtra',
      'maharashtra-gramin', 'mizoram-rural', 'mp-gramin', 'nainital', 'ne-sfb', 'odisha-grameen',
      'pnb', 'psb', 'punjab-gramin', 'rajasthan-gramin', 'rbl', 'saraswat', 'sbi', 'sib',
      'suryoday', 'tamil-nadu-grama', 'telangana-grameena', 'tmb', 'ubi', 'uco-bank', 'ujjivan',
      'up-gramin', 'utkarsh-sfb', 'uttarakhand-gramin', 'yes-bank'
    ],
  },
};

const KEEP_SETS = Object.fromEntries(
  GATED_SERVICE_FAMILIES.map((family) => [family, new Set(indexPolicy.keep[family] ?? [])]),
);

/**
 * Normalize an absolute URL or pathname into a canonical slash-bounded pathname
 * (e.g. 'https://balcheck.in/atm-pin/sbi?x=1' -> '/atm-pin/sbi/', '/' -> '/').
 */
export function normalizePath(urlOrPath) {
  const raw = String(urlOrPath ?? '').trim();
  if (!raw) return '/';
  let pathname = raw;
  if (/^https?:\/\//i.test(raw)) {
    pathname = new URL(raw).pathname;
  } else {
    pathname = raw.split('?', 1)[0].split('#', 1)[0];
  }
  const trimmed = pathname.replace(/^\/+|\/+$/g, '');
  return trimmed === '' ? '/' : `/${trimmed}/`;
}

/**
 * Parse a URL or pathname into { family, slug } when it is a leaf under one of
 * the 10 gated service families; returns null for hubs and all other routes.
 */
export function isServiceLeafPath(urlOrPath) {
  const pathname = normalizePath(urlOrPath);
  const segments = pathname.slice(1, -1).split('/').filter(Boolean);
  if (segments.length !== 2) return null;
  const [family, slug] = segments;
  if (!Object.prototype.hasOwnProperty.call(KEEP_SETS, family)) return null;
  return { family, slug };
}

/**
 * Single path-based source of truth for both Layout.astro (robots meta) and
 * astro.config.mjs (@astrojs/sitemap filter).
 *
 * Non-gated routes (hubs, /bank/*, /merged-banks/*, /article/*, /banks/*,
 * homepage, static/utility pages) always return true.
 * Gated service leaves return true iff their slug is in the GSC demand allowlist.
 */
export function isPathIndexable(urlOrPath) {
  const leaf = isServiceLeafPath(urlOrPath);
  if (!leaf) return true;
  return KEEP_SETS[leaf.family].has(leaf.slug);
}

/** Direct (family, slug) check mirroring the house index-policy helper. */
export function isIndexable(family, slug) {
  const set = KEEP_SETS[family];
  return Boolean(set && set.has(slug));
}

/** Robots directive for a URL/pathname, honouring an explicit noindex override (e.g. 404). */
export function robotsForPath(urlOrPath, explicitNoindex = false) {
  return explicitNoindex || !isPathIndexable(urlOrPath) ? 'noindex, follow' : 'index, follow';
}
