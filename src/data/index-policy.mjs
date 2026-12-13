// Single-source index eligibility policy for BalCheck.in service-leaf families.
//
// AUTO-GENERATED from finalized Search Console demand — do not hand-edit.
// Generator: ~/.hermes/workspace/balcheck-index-prune/generate_policy.py
// Input: /home/uttkarsh/.hermes/workspace/balcheck-index-prune/gsc-90d-20261210.json
//
// Source: GSC finalized 90-day window for sc-domain:balcheck.in, 2026-09-09..2026-12-07.
// Generated: 2026-12-13
// Scope: service leaves ONLY across the 10 service route families.
// Criterion: keep indexable when clicks >= 50 OR URL is a verified bank-specific guide (84 service-leaf guides).
//
// Counts: 638 service-leaf URLs noindexed of 722 in the repo inventory (84 kept).
// Per family (inventory/keep/noindex): atm-pin=75/20/55, toll-free-number=63/0/63, missed-call=59/2/57, balance-enquiry=75/4/71, customer-care=75/3/72, mini-statement=75/12/63, sms-banking=75/5/70, net-banking=75/6/69, aadhaar-link=75/4/71, mobile-number-registration=75/28/47.
// 90d retention (site total): 90.95% clicks (44059/48443), 80.84% impressions (2809557/3475607).
// 90d retention (service leaves only): 87.14% clicks (29702/34086), 58.29% impressions (930818/1596868).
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
  criterion: 'clicks>=50 OR verified-guide',
  scopedFamilies: GATED_SERVICE_FAMILIES,
  totals: { inventory: 722, keep: 84, noindex: 638 },
  counts: {
    'atm-pin': { inventory: 75, keep: 20, noindex: 55 },
    'toll-free-number': { inventory: 63, keep: 0, noindex: 63 },
    'missed-call': { inventory: 59, keep: 2, noindex: 57 },
    'balance-enquiry': { inventory: 75, keep: 4, noindex: 71 },
    'customer-care': { inventory: 75, keep: 3, noindex: 72 },
    'mini-statement': { inventory: 75, keep: 12, noindex: 63 },
    'sms-banking': { inventory: 75, keep: 5, noindex: 70 },
    'net-banking': { inventory: 75, keep: 6, noindex: 69 },
    'aadhaar-link': { inventory: 75, keep: 4, noindex: 71 },
    'mobile-number-registration': { inventory: 75, keep: 28, noindex: 47 },
  },
  verifiedGuides: {
    'atm-pin': [
      'assam-gramin', 'baroda-up-gramin', 'bihar-gramin', 'chhattisgarh-rajya', 'gujarat-gramin',
      'haryana-gramin', 'himachal-pradesh-gramin', 'indian-bank', 'iob', 'jio-payments',
      'jk-bank', 'maharashtra-gramin', 'mp-gramin', 'nainital', 'odisha-grameen', 'psb',
      'punjab-gramin', 'rajasthan-gramin', 'up-gramin', 'uttarakhand-gramin'
    ],
    'toll-free-number': [],
    'missed-call': [
      'boi', 'ippb'
    ],
    'balance-enquiry': [
      'baroda-up-gramin', 'bihar-gramin', 'mp-gramin', 'up-gramin'
    ],
    'customer-care': [
      'bihar-gramin', 'rajasthan-gramin', 'up-gramin'
    ],
    'mini-statement': [
      'airtel-payments', 'andhra-pradesh-grameena', 'baroda-up-gramin', 'bihar-gramin', 'bob',
      'boi', 'canara', 'gujarat-gramin', 'jio-payments', 'karnataka-grameena', 'kvb',
      'up-gramin'
    ],
    'sms-banking': [
      'canara', 'chhattisgarh-rajya', 'mp-gramin', 'punjab-gramin', 'rajasthan-gramin'
    ],
    'net-banking': [
      'bihar-gramin', 'boi', 'cosmos', 'mp-gramin', 'odisha-grameen', 'uttarakhand-gramin'
    ],
    'aadhaar-link': [
      'bihar-gramin', 'maharashtra-gramin', 'rajasthan-gramin', 'up-gramin'
    ],
    'mobile-number-registration': [
      'assam-gramin', 'baroda-up-gramin', 'bihar-gramin', 'bob', 'boi', 'canara', 'central-bank',
      'chhattisgarh-rajya', 'gujarat-gramin', 'haryana-gramin', 'idbi', 'indian-bank', 'iob',
      'ippb', 'jharkhand-gramin', 'jk-bank', 'maharashtra', 'maharashtra-gramin', 'mp-gramin',
      'odisha-grameen', 'pnb', 'psb', 'rajasthan-gramin', 'sbi', 'ubi', 'uco-bank', 'up-gramin',
      'uttarakhand-gramin'
    ],
  },
  keep: {
    'atm-pin': [
      'assam-gramin', 'baroda-up-gramin', 'bihar-gramin', 'chhattisgarh-rajya', 'gujarat-gramin',
      'haryana-gramin', 'himachal-pradesh-gramin', 'indian-bank', 'iob', 'jio-payments',
      'jk-bank', 'maharashtra-gramin', 'mp-gramin', 'nainital', 'odisha-grameen', 'psb',
      'punjab-gramin', 'rajasthan-gramin', 'up-gramin', 'uttarakhand-gramin'
    ],
    'toll-free-number': [],
    'missed-call': [
      'boi', 'ippb'
    ],
    'balance-enquiry': [
      'baroda-up-gramin', 'bihar-gramin', 'mp-gramin', 'up-gramin'
    ],
    'customer-care': [
      'bihar-gramin', 'rajasthan-gramin', 'up-gramin'
    ],
    'mini-statement': [
      'airtel-payments', 'andhra-pradesh-grameena', 'baroda-up-gramin', 'bihar-gramin', 'bob',
      'boi', 'canara', 'gujarat-gramin', 'jio-payments', 'karnataka-grameena', 'kvb',
      'up-gramin'
    ],
    'sms-banking': [
      'canara', 'chhattisgarh-rajya', 'mp-gramin', 'punjab-gramin', 'rajasthan-gramin'
    ],
    'net-banking': [
      'bihar-gramin', 'boi', 'cosmos', 'mp-gramin', 'odisha-grameen', 'uttarakhand-gramin'
    ],
    'aadhaar-link': [
      'bihar-gramin', 'maharashtra-gramin', 'rajasthan-gramin', 'up-gramin'
    ],
    'mobile-number-registration': [
      'assam-gramin', 'baroda-up-gramin', 'bihar-gramin', 'bob', 'boi', 'canara', 'central-bank',
      'chhattisgarh-rajya', 'gujarat-gramin', 'haryana-gramin', 'idbi', 'indian-bank', 'iob',
      'ippb', 'jharkhand-gramin', 'jk-bank', 'maharashtra', 'maharashtra-gramin', 'mp-gramin',
      'odisha-grameen', 'pnb', 'psb', 'rajasthan-gramin', 'sbi', 'ubi', 'uco-bank', 'up-gramin',
      'uttarakhand-gramin'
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
 * Gated service leaves return true iff their slug is in the GSC demand /
 * verified-guide allowlist.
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
