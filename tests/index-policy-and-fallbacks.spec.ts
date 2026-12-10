import { test, expect } from './fixtures';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { banks } from '../src/data/banks';
import {
  GATED_SERVICE_FAMILIES,
  indexPolicy,
  isPathIndexable,
  isServiceLeafPath,
} from '../src/data/index-policy.mjs';
import { findSchema, getJsonLdScripts, gotoDom } from './utils';

const distDir = join(fileURLToPath(new URL('..', import.meta.url)), 'dist');

function walkHtml(dir: string, prefix = ''): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const rel = prefix ? `${prefix}/${entry}` : entry;
    if (statSync(full).isDirectory()) out.push(...walkHtml(full, rel));
    else if (entry.endsWith('.html')) out.push(rel);
  }
  return out;
}

function extractRobots(html: string): string | null {
  const m = html.match(/<meta[^>]+name=["']robots["'][^>]*>/i);
  if (!m) return null;
  const content = m[0].match(/content=["']([^"']+)["']/i);
  return content ? content[1] : null;
}

function readSitemapLocs(): string[] {
  const xml = readFileSync(join(distDir, 'sitemap-0.xml'), 'utf8');
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
}

function relToPath(rel: string): string {
  if (rel === 'index.html') return '/';
  return `/${rel.replace(/\/index\.html$/, '')}/`;
}

test.describe('single-source service-leaf index policy (dist + sitemap)', () => {
  test('every built page matches index-policy in both rendered robots meta and sitemap-0.xml', () => {
    const htmlFiles = walkHtml(distDir);
    const contentFiles = htmlFiles.filter((f) => f !== '404.html');
    const sitemapLocs = readSitemapLocs();
    const sitemapSet = new Set(sitemapLocs);

    expect(htmlFiles).toContain('404.html');
    expect(extractRobots(readFileSync(join(distDir, '404.html'), 'utf8'))).toBe('noindex, follow');

    const excluded: string[] = [];
    const allowed: string[] = [];
    const mismatches: string[] = [];

    for (const rel of contentFiles) {
      const path = relToPath(rel);
      const url = `https://balcheck.in${path}`;
      const html = readFileSync(join(distDir, rel), 'utf8');
      const robots = extractRobots(html);
      const shouldIndex = isPathIndexable(path);

      if (shouldIndex) {
        allowed.push(path);
        if (robots !== 'index, follow') {
          mismatches.push(`${path}: expected robots="index, follow", got ${JSON.stringify(robots)}`);
        }
        if (!sitemapSet.has(url)) {
          mismatches.push(`${path}: allowed by index-policy but missing from sitemap-0.xml`);
        }
      } else {
        excluded.push(path);
        if (robots !== 'noindex, follow') {
          mismatches.push(`${path}: expected robots="noindex, follow", got ${JSON.stringify(robots)}`);
        }
        if (sitemapSet.has(url)) {
          mismatches.push(`${path}: excluded by index-policy but present in sitemap-0.xml`);
        }
        if (!isServiceLeafPath(path)) {
          mismatches.push(`${path}: non-service-leaf path was unexpectedly excluded`);
        }
      }
    }

    expect(mismatches, mismatches.slice(0, 15).join('\n')).toEqual([]);
    expect(contentFiles.length).toBe(850);
    expect(excluded.length).toBe(indexPolicy.totals.noindex);
    expect(excluded.length).toBe(264);
    expect(allowed.length).toBe(586);
    expect(sitemapLocs.length).toBe(586);
    expect(sitemapSet.size).toBe(sitemapLocs.length);
  });

  test('always-indexable families (hubs, /bank/*, /merged-banks/*, /article/*, /banks/*, static) never get noindexed', () => {
    const sitemapSet = new Set(readSitemapLocs());
    const alwaysIndexable = [
      '/',
      '/how-it-works/',
      '/about/',
      '/contact/',
      '/privacy/',
      '/number-lookup/',
      '/banks/',
      '/merged-banks/',
      ...GATED_SERVICE_FAMILIES.map((f) => `/${f}/`),
      ...banks.map((b) => `/bank/${b.slug}/`),
    ];

    for (const path of alwaysIndexable) {
      expect(isPathIndexable(path), `${path} must stay indexable`).toBe(true);
      expect(sitemapSet.has(`https://balcheck.in${path}`), `${path} must be in sitemap`).toBe(true);
      const rel = path === '/' ? 'index.html' : `${path.slice(1)}index.html`;
      const robots = extractRobots(readFileSync(join(distDir, rel), 'utf8'));
      expect(robots, `${path} robots`).toBe('index, follow');
    }
  });

  test('noindexed service leaves remain 200 OK for users with robots="noindex, follow"', async ({ request }) => {
    const samples = [
      '/toll-free-number/sbi/',
      '/atm-pin/icici/',
      '/aadhaar-link/deutsche/',
      '/customer-care/hsbc/',
    ];

    for (const path of samples) {
      expect(isPathIndexable(path), `${path} should be excluded in policy`).toBe(false);
      const res = await request.get(path);
      expect(res.status(), `${path} must stay 200 OK`).toBe(200);
      const html = await res.text();
      expect(extractRobots(html), `${path} robots`).toBe('noindex, follow');
    }
  });
});

test.describe('honest /atm-pin/ fallback (all 72 unverified leaves + verified intact)', () => {
  const VERIFIED_ATM_PIN_SLUGS = new Set(['psb', 'odisha-grameen', 'indian-bank']);
  const FORBIDDEN_ATM_PIN_CLAIMS = [
    'Green PIN ऑनलाइन',
    '4 तरीके हैं',
    'सबसे आसान तरीका net banking है',
    'Green PIN सेवा मुफ़्त है',
    'यह सेवा मुफ़्त है',
    'PIN generation मुफ़्त है',
    'Net banking, ATM, SMS या customer care से Green PIN generate करें',
    'call करके OTP लें',
    'call करके OTP लेकर',
    'Net banking में login करें',
  ];

  test('every unverified /atm-pin/<slug>/ in dist omits unsupported claims and fabricated HowTo', () => {
    const fallbackSlugs = banks.map((b) => b.slug).filter((s) => !VERIFIED_ATM_PIN_SLUGS.has(s));
    expect(fallbackSlugs.length).toBe(72);

    const failures: string[] = [];
    for (const slug of fallbackSlugs) {
      const html = readFileSync(join(distDir, 'atm-pin', slug, 'index.html'), 'utf8');
      for (const claim of FORBIDDEN_ATM_PIN_CLAIMS) {
        if (html.includes(claim)) {
          failures.push(`/atm-pin/${slug}/ still contains forbidden claim: ${claim}`);
        }
      }
      if (html.includes('"@type":"HowTo"')) {
        failures.push(`/atm-pin/${slug}/ emits fabricated HowTo schema`);
      }
      if (!html.includes('"@type":"FAQPage"')) {
        failures.push(`/atm-pin/${slug}/ missing FAQPage schema`);
      }
      if (!html.includes('PIN/OTP')) {
        failures.push(`/atm-pin/${slug}/ missing PIN/OTP safety guidance`);
      }
    }
    expect(failures, failures.slice(0, 15).join('\n')).toEqual([]);
  });

  test('live fallback /atm-pin/sbi/ and /atm-pin/icici/ render honest guidance, official links, and no HowTo', async ({ page }) => {
    for (const slug of ['sbi', 'icici']) {
      const bank = banks.find((b) => b.slug === slug)!;
      await gotoDom(page, `/atm-pin/${slug}/`);
      await expect(page.getByTestId('atm-pin-generic-guidance')).toBeVisible();
      await expect(page.getByTestId('atm-pin-fallback-safety')).toBeVisible();
      await expect(page.locator(`a[href="${bank.website}"]`).first()).toBeVisible();
      await expect(page.locator(`a[href="tel:${bank.customerCare}"]`).first()).toBeVisible();

      const schemas = await getJsonLdScripts(page);
      expect(findSchema(schemas, 'HowTo')).toBeFalsy();
      const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
      expect(faq?.mainEntity?.length).toBe(5);

      const combined = `${await page.locator('main').innerText()} ${JSON.stringify(schemas)} ${await page.locator('meta[name="description"]').getAttribute('content')}`;
      for (const claim of FORBIDDEN_ATM_PIN_CLAIMS) {
        expect(combined, `/atm-pin/${slug}/ must omit "${claim}"`).not.toContain(claim);
      }
    }
  });
});

test.describe('honest /aadhaar-link/ fallback (all 74 unverified leaves + verified intact)', () => {
  const FORBIDDEN_AADHAAR_CLAIMS = [
    'RBI के अनुसार सभी bank accounts को Aadhaar से link करना ज़रूरी है',
    'Aadhaar linking mandatory है',
    'Aadhaar link करने के 4 तरीके हैं',
    'सबसे आसान तरीका net banking है',
    'यह सेवा मुफ़्त है',
    '24-48 घंटे',
    '5-7 कार्य दिवस',
    '5-7 दिन',
    'SMS में confirmation आती है',
    'My Profile',
    'Service Requests',
    'Net banking, SMS, ATM या branch जाकर आधार लिंक करें',
  ];

  test('every unverified /aadhaar-link/<slug>/ in dist omits universal mandatory/timeline/channel claims and distinguishes CBS/KYC vs NPCI/DBT', () => {
    const fallbackSlugs = banks.map((b) => b.slug).filter((s) => s !== 'rajasthan-gramin');
    expect(fallbackSlugs.length).toBe(74);

    const failures: string[] = [];
    for (const slug of fallbackSlugs) {
      const html = readFileSync(join(distDir, 'aadhaar-link', slug, 'index.html'), 'utf8');
      for (const claim of FORBIDDEN_AADHAAR_CLAIMS) {
        if (html.includes(claim)) {
          failures.push(`/aadhaar-link/${slug}/ still contains forbidden claim: ${claim}`);
        }
      }
      if (html.includes('"@type":"HowTo"')) {
        failures.push(`/aadhaar-link/${slug}/ emits fabricated HowTo schema`);
      }
      if (!html.includes('CBS/KYC') || !html.includes('NPCI') || !html.includes('APBS')) {
        failures.push(`/aadhaar-link/${slug}/ missing CBS/KYC vs NPCI APBS/DBT distinction`);
      }
      if (!html.includes('स्वैच्छिक') || !html.includes('धारा 7')) {
        failures.push(`/aadhaar-link/${slug}/ missing voluntary general KYC vs Section 7 DBT framing`);
      }
      if (!html.includes('myaadhaar.uidai.gov.in')) {
        failures.push(`/aadhaar-link/${slug}/ missing UIDAI myAadhaar verification pointer`);
      }
    }
    expect(failures, failures.slice(0, 15).join('\n')).toEqual([]);
  });

  test('live fallback /aadhaar-link/sbi/ and /aadhaar-link/hdfc/ render honest distinctions and no HowTo', async ({ page }) => {
    for (const slug of ['sbi', 'hdfc']) {
      const bank = banks.find((b) => b.slug === slug)!;
      await gotoDom(page, `/aadhaar-link/${slug}/`);
      await expect(page.getByTestId('aadhaar-fallback-overview')).toBeVisible();
      await expect(page.getByTestId('aadhaar-fallback-distinctions')).toBeVisible();
      await expect(page.getByTestId('aadhaar-fallback-verify')).toBeVisible();
      await expect(page.locator(`a[href="${bank.website}"]`).first()).toBeVisible();
      await expect(page.locator(`a[href="tel:${bank.customerCare}"]`).first()).toBeVisible();

      const schemas = await getJsonLdScripts(page);
      expect(findSchema(schemas, 'HowTo')).toBeFalsy();
      const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
      expect(faq?.mainEntity?.length).toBe(5);

      const combined = `${await page.locator('main').innerText()} ${JSON.stringify(schemas)} ${await page.locator('meta[name="description"]').getAttribute('content')}`;
      for (const claim of FORBIDDEN_AADHAAR_CLAIMS) {
        expect(combined, `/aadhaar-link/${slug}/ must omit "${claim}"`).not.toContain(claim);
      }
    }
  });
});
