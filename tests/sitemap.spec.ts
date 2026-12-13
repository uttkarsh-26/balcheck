import { test, expect } from './fixtures';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { banks, categories } from '../src/data/banks';
import { isTrueTollFreeNumber } from '../src/lib/phone';
import { resolveLegacyRedirect } from '../src/lib/legacy-redirects.mjs';
import { isPathIndexable } from '../src/data/index-policy.mjs';
import { mergers } from '../src/data/mergers';
import { gotoDom, categorySlug } from './utils';

const VERTICAL_HUBS = [
  '/customer-care/',
  '/sms-banking/',
  '/net-banking/',
  '/mini-statement/',
  '/mobile-number-registration/',
  '/aadhaar-link/',
  '/atm-pin/',
  '/balance-enquiry/',
  '/toll-free-number/',
];

// Standalone hub + per-bank pages for the missed-call directory. Only banks
// whose balance number is a dedicated missed-call facility get a page — the
// same predicate the hub and src/pages/missed-call/[slug].astro apply.
const MISSED_CALL_HUB = '/missed-call/';
const MISSED_CALL_BANKS = banks.filter((bank) => bank.balanceMode === 'missed-call');

// The one vertical that does not build a page per bank: only a true 1800
// customer-care number earns a /toll-free-number/<slug>/ page, the other banks
// 301 to /customer-care/<slug>/ (src/lib/legacy-redirects.mjs).
const TOLL_FREE_HUB = '/toll-free-number/';
const TOLL_FREE_BANKS = banks.filter((bank) => isTrueTollFreeNumber(bank.customerCare));

const MERGED_BANKS_HUB = '/merged-banks/';

/**
 * Exact sitemap URL count derived from the current route families, data, and
 * single-source index policy (no magic numbers): homepage + how-it-works +
 * static pages + bank pages + banks index and category pages + each vertical's
 * hub and policy-indexable per-bank leaves + article pages + merged-banks hub
 * and per-merger pages + number-lookup.
 */
function expectedSitemapUrlCount(): number {
  const articleSlugs = readdirSync(
    join(process.cwd(), 'src', 'pages', 'article')
  )
    .filter((f) => f.endsWith('.astro'))
    .map((f) => f.replace(/\.astro$/, ''));

  const paths: string[] = [
    '/',
    '/how-it-works/',
    '/privacy/',
    '/about/',
    '/editorial-policy/',
    '/contact/',
    '/number-lookup/',
    '/banks/',
    ...categories.map((c) => `/banks/${categorySlug(c)}/`),
    ...banks.map((b) => `/bank/${b.slug}/`),
    MERGED_BANKS_HUB,
    ...mergers.map((m) => `/merged-banks/${m.oldSlug}/`),
    ...articleSlugs.map((slug) => `/article/${slug}/`),
    MISSED_CALL_HUB,
    ...MISSED_CALL_BANKS.map((b) => `/missed-call/${b.slug}/`),
  ];

  for (const hub of VERTICAL_HUBS) {
    paths.push(hub);
    const list = hub === TOLL_FREE_HUB ? TOLL_FREE_BANKS : banks;
    for (const bank of list) {
      paths.push(`${hub}${bank.slug}/`);
    }
  }

  return paths.filter((p) => isPathIndexable(p)).length;
}

test.describe('sitemap', () => {
  test('sitemap index lists the main sitemap', async ({ request }) => {
    const response = await request.get('/sitemap-index.xml');
    expect(response.status()).toBe(200);

    const content = await response.text();
    expect(content).toContain('<sitemapindex');
    expect(content).toContain('/sitemap-0.xml');

    const sitemapRes = await request.get('/sitemap-0.xml');
    expect(sitemapRes.status()).toBe(200);
    const sitemapText = await sitemapRes.text();
    expect(sitemapText).toContain('<?xml');
    expect(sitemapText).toContain('<urlset');
  });

  test('sitemap contains bank and category URLs', async ({ request }) => {
    const response = await request.get('/sitemap-0.xml');
    const text = await response.text();

    for (const bank of banks) {
      expect(text).toContain(`https://balcheck.in/bank/${bank.slug}/`);
    }

    for (const category of categories) {
      expect(text).toContain(`https://balcheck.in/banks/${categorySlug(category)}/`);
    }

    expect(text).toContain('https://balcheck.in/how-it-works/');
    expect(text).toContain('https://balcheck.in/');
  });

  test('sitemap contains vertical hub URLs', async ({ request }) => {
    const response = await request.get('/sitemap-0.xml');
    const text = await response.text();

    for (const hub of VERTICAL_HUBS) {
      expect(text, `sitemap should contain ${hub}`).toContain(`https://balcheck.in${hub}`);
    }
  });

  test('sitemap contains merged-banks hub and every merger detail URL', async ({ request }) => {
    const response = await request.get('/sitemap-0.xml');
    const text = await response.text();

    expect(text).toContain(`https://balcheck.in${MERGED_BANKS_HUB}`);
    for (const m of mergers) {
      expect(text).toContain(`https://balcheck.in/merged-banks/${m.oldSlug}/`);
    }
  });

  test('sitemap contains the missed-call hub and policy-indexable missed-call bank pages', async ({ request }) => {
    const response = await request.get('/sitemap-0.xml');
    expect(response.status()).toBe(200);
    const text = await response.text();
    expect(text).toContain(`https://balcheck.in${MISSED_CALL_HUB}`);

    for (const bank of MISSED_CALL_BANKS) {
      const path = `/missed-call/${bank.slug}/`;
      if (isPathIndexable(path)) {
        expect(text, `${path} qualifies under index-policy and must be in sitemap`)
          .toContain(`https://balcheck.in${path}`);
      } else {
        expect(text, `${path} is noindexed under index-policy and must not be in sitemap`)
          .not.toContain(`https://balcheck.in${path}`);
      }
    }

    // Banks whose balance number is their customer-care/IVR line have no page
    // here — submitting a 404 would be worse than omitting it.
    const ivrOnlySlugs = banks
      .filter((bank) => bank.balanceMode !== 'missed-call')
      .map((bank) => bank.slug);
    for (const slug of ivrOnlySlugs) {
      expect(text, `${slug} has no dedicated missed-call number, so no page exists to submit`)
        .not.toContain(`https://balcheck.in/missed-call/${slug}/`);
    }
  });

  test('sitemap URL count matches the exact route inventory derived from current data', async ({ request }) => {
    const response = await request.get('/sitemap-0.xml');
    expect(response.status()).toBe(200);
    const text = await response.text();
    const locCount = (text.match(/<loc>/g) ?? []).length;
    expect(locCount).toBe(expectedSitemapUrlCount());
  });

  test('sitemap omits retired toll-free URLs and no longer builds them', async ({ request }) => {
    const response = await request.get('/sitemap-0.xml');
    const text = await response.text();

    const retiredSlugs = banks
      .filter((bank) => !isTrueTollFreeNumber(bank.customerCare))
      .map((bank) => bank.slug);

    for (const slug of retiredSlugs) {
      expect(text, `${slug} has no true 1800 number, so its legacy toll-free URL must not be submitted`)
        .not.toContain(`https://balcheck.in/toll-free-number/${slug}/`);
      // The route is retired, not merely un-submitted: nothing is built there.
      const page = await request.get(`/toll-free-number/${slug}/`);
      expect(page.status(), `${slug} legacy toll-free URL must not be built`).toBe(404);
      // …and the worker folds it onto the canonical customer-care page.
      expect(resolveLegacyRedirect(`/toll-free-number/${slug}/`))
        .toBe(`/customer-care/${slug}/`);
    }
  });

  test('sitemap lists policy-indexable true toll-free bank pages and omits noindexed ones', async ({ request }) => {
    const response = await request.get('/sitemap-0.xml');
    const text = await response.text();

    for (const bank of TOLL_FREE_BANKS) {
      const path = `/toll-free-number/${bank.slug}/`;
      if (isPathIndexable(path)) {
        expect(text, `${path} qualifies under index-policy and must be in sitemap`)
          .toContain(`https://balcheck.in${path}`);
      } else {
        expect(text, `${path} is noindexed under index-policy and must not be in sitemap`)
          .not.toContain(`https://balcheck.in${path}`);
      }
    }
  });

  test('sitemap honors index-policy for sampled balance-enquiry and toll-free-number pages', async ({ request }) => {
    const response = await request.get('/sitemap-0.xml');
    const text = await response.text();

    const sampleSlugs = ['sbi', 'hdfc', 'icici', 'pnb', 'boi', 'canara', 'psb', 'baroda-up-gramin'];

    for (const slug of sampleSlugs) {
      for (const family of ['balance-enquiry', 'toll-free-number'] as const) {
        const path = `/${family}/${slug}/`;
        if (isPathIndexable(path)) {
          expect(text, `${path} should be in sitemap`).toContain(`https://balcheck.in${path}`);
        } else {
          expect(text, `${path} should be excluded from sitemap`).not.toContain(`https://balcheck.in${path}`);
        }
      }
    }
  });

  test('bank pages have cross-links to new verticals', async ({ page }) => {
    await gotoDom(page, '/bank/sbi/');
    const balanceEnquiryLink = page.locator(`a[href="/balance-enquiry/sbi/"]`);
    const tollFreeLink = page.locator(`a[href="/toll-free-number/sbi/"]`);
    await expect(balanceEnquiryLink).toBeVisible();
    await expect(tollFreeLink).toBeVisible();
  });

  test('sampled pages return 200', async ({ request }) => {
    const samples = [
      '/',
      '/how-it-works/',
      '/banks/public-sector/',
      '/banks/private-sector/',
      '/bank/sbi/',
      '/bank/hdfc/',
      '/bank/icici/',
      '/balance-enquiry/',
      '/toll-free-number/',
      '/balance-enquiry/sbi/',
      '/toll-free-number/sbi/',
    ];

    for (const path of samples) {
      const res = await request.get(path);
      expect(res.status(), `${path} should return 200`).toBe(200);
    }
  });
});
