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
    expect(indexPolicy.criterion).toBe('clicks>=50 OR verified-guide');
    expect(contentFiles.length).toBe(843);
    expect(excluded.length).toBe(indexPolicy.totals.noindex);
    expect(excluded.length).toBe(630);
    expect(allowed.length).toBe(213);
    expect(sitemapLocs.length).toBe(213);
    expect(sitemapSet.size).toBe(sitemapLocs.length);
  });

  test('every verified bank-specific service-leaf guide remains indexable in dist and sitemap', () => {
    const sitemapSet = new Set(readSitemapLocs());
    const verifiedPaths: string[] = [];
    for (const family of GATED_SERVICE_FAMILIES) {
      for (const slug of indexPolicy.verifiedGuides[family] ?? []) {
        verifiedPaths.push(`/${family}/${slug}/`);
      }
    }

    expect(verifiedPaths).toContain('/mobile-number-registration/bihar-gramin/');
    expect(verifiedPaths).toContain('/mobile-number-registration/rajasthan-gramin/');
    expect(verifiedPaths).toContain('/mobile-number-registration/maharashtra-gramin/');
    expect(verifiedPaths).toContain('/mobile-number-registration/central-bank/');
    expect(verifiedPaths).toContain('/mobile-number-registration/mp-gramin/');
    expect(verifiedPaths).toContain('/mobile-number-registration/canara/');
    expect(verifiedPaths).toContain('/mobile-number-registration/chhattisgarh-rajya/');
    expect(verifiedPaths).toContain('/mobile-number-registration/ubi/');
    expect(verifiedPaths).toContain('/mobile-number-registration/jharkhand-gramin/');
    expect(verifiedPaths).toContain('/mini-statement/boi/');
    expect(verifiedPaths).toContain('/mini-statement/up-gramin/');
    expect(verifiedPaths).toContain('/atm-pin/rajasthan-gramin/');
    expect(verifiedPaths).toContain('/atm-pin/up-gramin/');
    expect(verifiedPaths).toContain('/atm-pin/bihar-gramin/');
    expect(verifiedPaths).toContain('/atm-pin/haryana-gramin/');
    expect(verifiedPaths).toContain('/balance-enquiry/baroda-up-gramin/');
    expect(verifiedPaths).toContain('/net-banking/bihar-gramin/');
    expect(verifiedPaths).toContain('/net-banking/mp-gramin/');
    expect(verifiedPaths).toContain('/aadhaar-link/bihar-gramin/');
    expect(verifiedPaths).toContain('/net-banking/boi/');
    expect(verifiedPaths).toContain('/net-banking/uttarakhand-gramin/');
    expect(verifiedPaths).toContain('/mobile-number-registration/bob/');
    expect(verifiedPaths).toContain('/mobile-number-registration/odisha-grameen/');
    expect(verifiedPaths).toContain('/mobile-number-registration/psb/');
    expect(verifiedPaths).toContain('/mobile-number-registration/baroda-up-gramin/');
    expect(verifiedPaths).toContain('/mobile-number-registration/sbi/');
    expect(verifiedPaths).toContain('/mobile-number-registration/assam-gramin/');
    expect(verifiedPaths).toContain('/atm-pin/iob/');
    expect(verifiedPaths).toContain('/atm-pin/jio-payments/');
    expect(verifiedPaths).toContain('/sms-banking/punjab-gramin/');
    expect(verifiedPaths).toContain('/mini-statement/andhra-pradesh-grameena/');
    expect(verifiedPaths).toContain('/atm-pin/assam-gramin/');
    expect(verifiedPaths).toContain('/aadhaar-link/up-gramin/');
    expect(verifiedPaths).toContain('/mini-statement/gujarat-gramin/');
    expect(verifiedPaths).toContain('/atm-pin/nainital/');
    expect(verifiedPaths).toContain('/mini-statement/jio-payments/');
    expect(verifiedPaths).toContain('/mobile-number-registration/pnb/');
    expect(verifiedPaths).toContain('/atm-pin/himachal-pradesh-gramin/');
    expect(verifiedPaths).toContain('/mobile-number-registration/gujarat-gramin/');
    expect(verifiedPaths).toContain('/atm-pin/gujarat-gramin/');
    expect(verifiedPaths).toContain('/mini-statement/karnataka-grameena/');
    expect(verifiedPaths).toContain('/mobile-number-registration/iob/');
    expect(verifiedPaths).toContain('/mobile-number-registration/haryana-gramin/');
    expect(verifiedPaths).toContain('/customer-care/rajasthan-gramin/');
    expect(verifiedPaths).toContain('/customer-care/up-gramin/');
    expect(verifiedPaths).toContain('/missed-call/boi/');
    expect(verifiedPaths).toContain('/balance-enquiry/bihar-gramin/');
    expect(verifiedPaths).toContain('/mobile-number-registration/jk-bank/');
    expect(verifiedPaths).toContain('/mobile-number-registration/uttarakhand-gramin/');
    expect(verifiedPaths).toContain('/atm-pin/jk-bank/');
    expect(verifiedPaths).toContain('/atm-pin/chhattisgarh-rajya/');
    expect(verifiedPaths).toContain('/atm-pin/uttarakhand-gramin/');
    expect(verifiedPaths).toContain('/net-banking/cosmos/');
    expect(verifiedPaths).toContain('/sms-banking/chhattisgarh-rajya/');
    expect(verifiedPaths).toContain('/mobile-number-registration/maharashtra/');
    expect(verifiedPaths).toContain('/atm-pin/mp-gramin/');
    expect(verifiedPaths).toContain('/mini-statement/baroda-up-gramin/');
    expect(verifiedPaths).toContain('/atm-pin/punjab-gramin/');
    expect(verifiedPaths).toContain('/aadhaar-link/maharashtra-gramin/');
    expect(verifiedPaths).toContain('/mobile-number-registration/ippb/');
    expect(verifiedPaths).toContain('/mobile-number-registration/idbi/');
    expect(verifiedPaths).toContain('/sms-banking/rajasthan-gramin/');
    expect(verifiedPaths).toContain('/balance-enquiry/mp-gramin/');
    expect(verifiedPaths).toContain('/sms-banking/mp-gramin/');
    expect(verifiedPaths).toContain('/customer-care/bihar-gramin/');
    expect(verifiedPaths).toContain('/mini-statement/bihar-gramin/');
    expect(verifiedPaths).toContain('/mini-statement/airtel-payments/');
    expect(verifiedPaths).toContain('/atm-pin/baroda-up-gramin/');
    expect(verifiedPaths).toContain('/atm-pin/maharashtra-gramin/');
    expect(verifiedPaths.length).toBe(84);

    // Zero generic fallback leaves remain in indexPolicy.keep (100% of indexed service leaves are verified guides)
    const unverifiedKept: string[] = [];
    for (const family of GATED_SERVICE_FAMILIES) {
      const verifiedSet = new Set(indexPolicy.verifiedGuides[family] ?? []);
      for (const slug of indexPolicy.keep[family] ?? []) {
        if (!verifiedSet.has(slug)) {
          unverifiedKept.push(`/${family}/${slug}/`);
        }
      }
    }
    expect(unverifiedKept, `Generic fallback leaves still kept in sitemap: ${unverifiedKept.join(', ')}`).toEqual([]);
    expect(verifiedPaths.length).toBe(indexPolicy.totals.keep);

    for (const path of verifiedPaths) {
      expect(isPathIndexable(path), `${path} verified guide must stay indexable`).toBe(true);
      expect(sitemapSet.has(`https://balcheck.in${path}`), `${path} must be in sitemap`).toBe(true);
      const rel = `${path.slice(1)}index.html`;
      const robots = extractRobots(readFileSync(join(distDir, rel), 'utf8'));
      expect(robots, `${path} robots`).toBe('index, follow');
    }
  });

  test('always-indexable families (hubs, /bank/*, /merged-banks/*, /article/*, /banks/*, static) never get noindexed', () => {
    const sitemapSet = new Set(readSitemapLocs());
    const alwaysIndexable = [
      '/',
      '/how-it-works/',
      '/about/',
      '/editorial-policy/',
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

test.describe('honest /atm-pin/ fallback (all 55 unverified leaves + verified intact)', () => {
  const VERIFIED_ATM_PIN_SLUGS = new Set([
    'psb',
    'odisha-grameen',
    'indian-bank',
    'rajasthan-gramin',
    'up-gramin',
    'bihar-gramin',
    'haryana-gramin',
    'iob',
    'jio-payments',
    'assam-gramin',
    'nainital',
    'himachal-pradesh-gramin',
    'gujarat-gramin',
    'jk-bank',
    'chhattisgarh-rajya',
    'uttarakhand-gramin',
    'mp-gramin',
    'punjab-gramin',
    'baroda-up-gramin',
    'maharashtra-gramin',
  ]);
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
    expect(fallbackSlugs.length).toBe(55);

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

test.describe('honest /aadhaar-link/ fallback (all 71 unverified leaves + verified intact)', () => {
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
    const fallbackSlugs = banks.map((b) => b.slug).filter((s) => s !== 'rajasthan-gramin' && s !== 'bihar-gramin' && s !== 'up-gramin' && s !== 'maharashtra-gramin');
    expect(fallbackSlugs.length).toBe(71);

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

test.describe('2026-12-10 template honesty regressions (dist + live)', () => {
  test('bihar-gramin /bank/ H1 omits unverified 24x7 and Balance Check claims and emits no HowTo', () => {
    const html = readFileSync(join(distDir, 'bank', 'bihar-gramin', 'index.html'), 'utf8');
    const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.trim();
    expect(h1).toBe('Bihar Gramin Bank Customer Care Number 1800-180-7777');
    expect(h1).not.toMatch(/24[x×]7|Balance Check/i);
    expect(html).not.toContain('"@type":"HowTo"');
  });

  test('Wave 12: suryoday and equitas are live-verified customer-care records with no /missed-call/ routes and honest helpline scope', () => {
    // Neither bank publishes a live missed-call balance number on .bank.in,
    // so both derive balanceMode='customer-care' and build no /missed-call/ route.
    expect(() => readFileSync(join(distDir, 'missed-call', 'suryoday', 'index.html'), 'utf8')).toThrow();
    expect(() => readFileSync(join(distDir, 'missed-call', 'equitas', 'index.html'), 'utf8')).toThrow();

    const suryodayBank = readFileSync(join(distDir, 'bank', 'suryoday', 'index.html'), 'utf8');
    expect(suryodayBank).toContain('1800-266-7711');
    expect(suryodayBank).toContain('https://suryoday.bank.in');
    expect(suryodayBank).not.toContain('suryodaybank.com');
    expect(suryodayBank).not.toContain('1800-266-6611');
    expect(suryodayBank).not.toContain('data-testid="unverified-record-notice"');

    const equitasBank = readFileSync(join(distDir, 'bank', 'equitas', 'index.html'), 'utf8');
    expect(equitasBank).toContain('1800-103-1222');
    expect(equitasBank).toContain('https://equitas.bank.in');
    expect(equitasBank).not.toContain('1800-303-1500');
    expect(equitasBank).not.toContain('data-testid="unverified-record-notice"');

    const equitasTollFree = readFileSync(join(distDir, 'toll-free-number', 'equitas', 'index.html'), 'utf8');
    expect(equitasTollFree).toContain('1800-103-1222');
    expect(equitasTollFree).toContain('data-testid="helpline-scope-guidance"');
    expect(equitasTollFree).not.toContain('card block');
  });

  test('boi mini-statement does not promote undocumented missedCallAlt while verified bob/kvb/canara guides stay intact', () => {
    const boiHtml = readFileSync(join(distDir, 'mini-statement', 'boi', 'index.html'), 'utf8');
    expect(boiHtml).toContain('<h1 class="text-h1 font-bold mb-1">BOI Mini Statement</h1>');
    expect(boiHtml).toContain('data-testid="unverified-alt-number-note"');
    expect(boiHtml).not.toContain('href="tel:9811255450"');
    expect(boiHtml).not.toContain('"@type":"HowTo"');
    expect(boiHtml).not.toContain('last 5 transactions');

    // Verified dedicated mini-statement guides stay intact
    const kvbHtml = readFileSync(join(distDir, 'mini-statement', 'kvb', 'index.html'), 'utf8');
    expect(kvbHtml).toContain('KVB Mini Statement Number');
    expect(kvbHtml).toContain('href="tel:09266292665"');
    expect(kvbHtml).toContain('last 3 transactions');
    expect(kvbHtml).toContain('"@type":"HowTo"');

    const bobHtml = readFileSync(join(distDir, 'mini-statement', 'bob', 'index.html'), 'utf8');
    expect(bobHtml).toContain('BoB Mini Statement Number');
    expect(bobHtml).toContain('href="tel:9966066621"');
    expect(bobHtml).toContain('"@type":"HowTo"');

    const canaraHtml = readFileSync(join(distDir, 'mini-statement', 'canara', 'index.html'), 'utf8');
    expect(canaraHtml).toContain('"@type":"HowTo"');
  });

  test('every generic /net-banking/<slug>/ fallback omits fabricated claims/HowTo while verified guides stay intact', () => {
    const VERIFIED_NET_BANKING_SLUGS = new Set(['odisha-grameen', 'bihar-gramin', 'mp-gramin', 'boi', 'uttarakhand-gramin', 'cosmos']);
    const FORBIDDEN_NET_BANKING_CLAIMS = [
      '128-bit',
      'New User Registration',
      '24×7 online banking',
      'NEFT, RTGS, IMPS',
      'NEFT/RTGS/IMPS',
      'bill payment',
      'FD/RD',
      'Loan application',
      'loan EMI',
      'क्रेडिट card payment',
      'Forgot Password',
    ];
    const fallbackSlugs = banks.map((b) => b.slug).filter((s) => !VERIFIED_NET_BANKING_SLUGS.has(s));
    expect(fallbackSlugs.length).toBe(69);

    const failures: string[] = [];
    for (const slug of fallbackSlugs) {
      const bank = banks.find((b) => b.slug === slug)!;
      const html = readFileSync(join(distDir, 'net-banking', slug, 'index.html'), 'utf8');
      for (const claim of FORBIDDEN_NET_BANKING_CLAIMS) {
        if (html.includes(claim)) {
          failures.push(`/net-banking/${slug}/ still contains forbidden claim: ${claim}`);
        }
      }
      if (html.includes('"@type":"HowTo"')) {
        failures.push(`/net-banking/${slug}/ emits fabricated HowTo schema`);
      }
      if (!html.includes('data-testid="net-banking-generic-guidance"')) {
        failures.push(`/net-banking/${slug}/ missing honest generic guidance block`);
      }
      if (!html.includes('data-testid="net-banking-safety-tips"')) {
        failures.push(`/net-banking/${slug}/ missing phishing/OTP safety block`);
      }
      if (!html.includes(`href="${bank.website}"`) || !html.includes(`href="tel:${bank.customerCare}"`)) {
        failures.push(`/net-banking/${slug}/ missing official website or customer care link`);
      }
    }
    expect(failures, failures.slice(0, 15).join('\n')).toEqual([]);

    // Odisha Grameen verified caution remains intact
    const odishaHtml = readFileSync(join(distDir, 'net-banking', 'odisha-grameen', 'index.html'), 'utf8');
    expect(odishaHtml).toContain('Card Services portal को retail net banking login न मानें');
    expect(odishaHtml).not.toContain('data-testid="net-banking-generic-guidance"');
  });

  test('every generic /mobile-number-registration/<slug>/ fallback omits fabricated steps/SLA/HowTo while verified guides stay intact', () => {
    const VERIFIED_MOBILE_REG_SLUGS = new Set([
      'up-gramin',
      'uco-bank',
      'indian-bank',
      'boi',
      'bihar-gramin',
      'rajasthan-gramin',
      'maharashtra-gramin',
      'central-bank',
      'mp-gramin',
      'canara',
      'chhattisgarh-rajya',
      'ubi',
      'jharkhand-gramin',
      'bob',
      'odisha-grameen',
      'psb',
      'baroda-up-gramin',
      'sbi',
      'assam-gramin',
      'pnb',
      'gujarat-gramin',
      'iob',
      'haryana-gramin',
      'jk-bank',
      'uttarakhand-gramin',
      'maharashtra',
      'ippb',
      'idbi',
    ]);
    const FORBIDDEN_MOBILE_REG_CLAIMS = [
      '24-48 घंटे',
      '48 घंटे',
      'Branch Visit (सबसे reliable',
      'KYC / Mobile Registration form मांगें',
      '"Mobile Registration" या "Other Services"',
      '"Mobile Registration" option select करें',
      'OTP आएगा — verify करें',
      'Aadhaar card और passbook की copy',
      'Aadhaar card (पहचान के लिए)',
      'PAN card',
      'हर deposit/withdrawal की SMS',
      'SMS आता है → service registration active है',
    ];
    const fallbackSlugs = banks.map((b) => b.slug).filter((s) => !VERIFIED_MOBILE_REG_SLUGS.has(s));
    expect(fallbackSlugs.length).toBe(47);

    const failures: string[] = [];
    for (const slug of fallbackSlugs) {
      const bank = banks.find((b) => b.slug === slug)!;
      const html = readFileSync(join(distDir, 'mobile-number-registration', slug, 'index.html'), 'utf8');
      for (const claim of FORBIDDEN_MOBILE_REG_CLAIMS) {
        if (html.includes(claim)) {
          failures.push(`/mobile-number-registration/${slug}/ still contains forbidden claim: ${claim}`);
        }
      }
      if (html.includes('"@type":"HowTo"')) {
        failures.push(`/mobile-number-registration/${slug}/ emits fabricated HowTo schema`);
      }
      if (!html.includes('data-testid="mobile-reg-generic-guidance"')) {
        failures.push(`/mobile-number-registration/${slug}/ missing honest generic guidance`);
      }
      if (!html.includes(`href="${bank.website}"`) || !html.includes(`href="tel:${bank.customerCare}"`)) {
        failures.push(`/mobile-number-registration/${slug}/ missing official website or customer care link`);
      }
    }
    expect(failures, failures.slice(0, 15).join('\n')).toEqual([]);

    // Verified guides remain intact with their curated HowTo schema
    for (const slug of VERIFIED_MOBILE_REG_SLUGS) {
      const html = readFileSync(join(distDir, 'mobile-number-registration', slug, 'index.html'), 'utf8');
      expect(html, `/mobile-number-registration/${slug}/ must keep its curated guide`).toContain(`data-testid="${slug}-registration-guide"`);
      expect(html, `/mobile-number-registration/${slug}/ must keep its curated HowTo schema`).toContain('"@type":"HowTo"');
    }
  });
});

test.describe('verified official-evidence upgrades (bihar-gramin & rajasthan-gramin)', () => {
  test('/mobile-number-registration/bihar-gramin/ publishes official BGB sources and blocks fabricated claims', async ({ page }) => {
    await gotoDom(page, '/mobile-number-registration/bihar-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('bihar-gramin-registration-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mobile-reg-generic-guidance')).toHaveCount(0);

    for (const href of [
      'https://bgb.bank.in/mobile-banking',
      'https://mbs.bgb.bank.in/',
      'https://bgb.bank.in/contact',
      'https://bgb.bank.in/amalgamation',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('18001807777');
    expect(bodyText).toContain('संबंधित शाखा');
    expect(bodyText).toContain('online या ATM');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    const howTo = findSchema(schemas, 'HowTo') as { step: { name: string; text: string }[] };
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(howTo?.step?.length).toBe(3);
    expect(faq?.mainEntity?.length).toBe(6);
    expect(findSchema(schemas, 'BreadcrumbList')).toBeTruthy();

    const combined = `${bodyText} ${JSON.stringify(schemas)} ${await page.locator('meta[name="description"]').getAttribute('content')}`;
    for (const forbidden of [
      '24-48 घंटे',
      '48 घंटे',
      '5-7 दिन',
      'यह सेवा मुफ़्त है',
      'बिल्कुल मुफ़्त',
      'KYC / Mobile Registration form मांगें',
      '"Mobile Registration" option select करें',
      'OTP आएगा — verify करें',
      'Aadhaar card और passbook की copy',
      'PAN card',
    ]) {
      expect(combined, `bihar-gramin mobile-reg must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/mobile-number-registration/rajasthan-gramin/ publishes official RGB sources and blocks fabricated claims', async ({ page }) => {
    await gotoDom(page, '/mobile-number-registration/rajasthan-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('rajasthan-gramin-registration-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mobile-reg-generic-guidance')).toHaveCount(0);

    for (const href of [
      'https://rgb.bank.in/Documents/FAQ_For_Customers_cbs.pdf',
      'https://rgb.bank.in/contact-us',
      'https://inb.rgb.bank.in/OnlineRGB/',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('+91 291 259 3100');
    expect(bodyText).toContain('87501-87504');
    expect(bodyText).toContain('SIM-binding');
    expect(bodyText).toContain('online या SMS');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    const howTo = findSchema(schemas, 'HowTo') as { step: { name: string; text: string }[] };
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(howTo?.step?.length).toBe(3);
    expect(faq?.mainEntity?.length).toBe(6);
    expect(findSchema(schemas, 'BreadcrumbList')).toBeTruthy();

    const combined = `${bodyText} ${JSON.stringify(schemas)} ${await page.locator('meta[name="description"]').getAttribute('content')}`;
    for (const forbidden of [
      '24-48 घंटे',
      '48 घंटे',
      '5-7 दिन',
      'यह सेवा मुफ़्त है',
      'बिल्कुल मुफ़्त',
      'KYC / Mobile Registration form मांगें',
      '"Mobile Registration" option select करें',
      'OTP आएगा — verify करें',
      'Aadhaar card और passbook की copy',
      'PAN card',
    ]) {
      expect(combined, `rajasthan-gramin mobile-reg must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/atm-pin/rajasthan-gramin/ cites official RGB sources, discloses missing Green PIN steps, and omits HowTo', async ({ page }) => {
    await gotoDom(page, '/atm-pin/rajasthan-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('atm-pin-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('atm-pin-generic-guidance')).toHaveCount(0);
    // Must not render an empty or invented step-by-step list
    await expect(page.getByTestId('atm-pin-guide-steps')).toHaveCount(0);

    for (const href of [
      'https://rgb.bank.in/atm',
      'https://rgb.bank.in/Documents/FAQ_For_Customers_cbs.pdf',
      'https://rgb.bank.in/contact-us',
      'https://rgb.bank.in/losscard',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`).first()).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('Easy PIN');
    expect(bodyText).toContain('10,000');
    expect(bodyText).toContain('20,000');
    expect(bodyText).toContain('27 अगस्त 2025');
    expect(bodyText).toContain('e-RMGB');
    expect(bodyText).toContain('e-BRKGB');
    expect(bodyText).toContain('1800-532-7444');
    expect(bodyText).toContain('1800-833-1004');
    expect(bodyText).toContain('1800-123-6230');
    expect(bodyText).toContain('चरण-दर-चरण प्रक्रिया प्रकाशित नहीं है');

    // No invented ATM/SMS/IVR/INB HowTo schema
    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(faq?.mainEntity?.length).toBe(4);
    expect(findSchema(schemas, 'BreadcrumbList')).toBeTruthy();

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toBeTruthy();
    expect(description!.length).toBeLessThanOrEqual(165);

    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of [
      'Green PIN ऑनलाइन',
      '4 तरीके हैं',
      'सबसे आसान तरीका net banking है',
      'Green PIN सेवा मुफ़्त है',
      'यह सेवा मुफ़्त है',
      'PIN generation मुफ़्त है',
      'Net banking में login करें',
      'call करके OTP लें',
      'OTP generation',
      '30 मिनट',
      '24-48 घंटे',
      '48 घंटे',
    ]) {
      expect(combined, `rajasthan-gramin atm-pin must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });
});

test.describe('verified official-evidence upgrades wave 2 (maharashtra-gramin, central-bank, boi mini-statement)', () => {
  test('/mobile-number-registration/maharashtra-gramin/ cites official MGB sources, omits 9549224443 as customer care, and blocks fabricated claims', async ({ page }) => {
    await gotoDom(page, '/mobile-number-registration/maharashtra-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('maharashtra-gramin-registration-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mobile-reg-generic-guidance')).toHaveCount(0);

    for (const href of [
      'https://mahagramin.bank.in/sms-alerts',
      'https://mahagramin.bank.in/mobile-banking',
      'https://mahagramin.bank.in/email-alerts',
      'https://mahagramin.bank.in/locate-us',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`)).toBeVisible();
    }

    // 9549224443 is loan-enquiry only on mahagramin.bank.in — must NEVER be rendered as callable customer care
    await expect(page.locator('a[href="tel:9549224443"]')).toHaveCount(0);
    const supportCard = page.getByTestId('mobile-reg-support-card');
    await expect(supportCard).toBeVisible();
    await expect(supportCard.locator('a[href="https://mahagramin.bank.in/locate-us"]')).toBeVisible();
    await expect(supportCard).toContainText('For any loan enquiry');

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('748');
    expect(bodyText).toContain('खाता खोलते समय');
    expect(bodyText).toContain('online, ATM या SMS');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    const howTo = findSchema(schemas, 'HowTo') as { step: { name: string; text: string }[] };
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(howTo?.step?.length).toBe(3);
    expect(faq?.mainEntity?.length).toBe(6);
    expect(findSchema(schemas, 'BreadcrumbList')).toBeTruthy();

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toBeTruthy();
    expect(description!.length).toBeLessThanOrEqual(165);

    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of [
      '24-48 घंटे',
      '48 घंटे',
      '5-7 दिन',
      'यह सेवा मुफ़्त है',
      'बिल्कुल मुफ़्त',
      'मुफ़्त है',
      'KYC / Mobile Registration form मांगें',
      '"Mobile Registration" option select करें',
      'OTP आएगा — verify करें',
      'Aadhaar card और passbook की copy',
      'PAN card',
      'सहायता के लिए Customer Care',
    ]) {
      expect(combined, `maharashtra-gramin mobile-reg must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/mobile-number-registration/central-bank/ cites official Central Bank sources and blocks fabricated claims', async ({ page }) => {
    await gotoDom(page, '/mobile-number-registration/central-bank/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('central-bank-registration-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mobile-reg-generic-guidance')).toHaveCount(0);

    for (const href of [
      'https://www.centralbank.bank.in/en/facilities-available',
      'https://centralbank.bank.in/sites/default/files/PUBLIC-NOTICE-18.03.2024.pdf',
      'https://www.centralbank.bank.in/en/customer_care',
      'https://www.centralbank.bank.in/en/missed-call-facility',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('mobile-reg-support-card');
    await expect(supportCard).toBeVisible();
    await expect(supportCard.locator('a[href="tel:1800-3030"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('Home Branch');
    expect(bodyText).toContain('ID / Address proof');
    expect(bodyText).toContain('Cent Mobile');
    expect(bodyText).toContain('auto-SMS');
    expect(bodyText).toContain('1800 3030');
    expect(bodyText).toContain('1800 203 1911');
    expect(bodyText).toContain('6364861866');
    expect(bodyText).toContain('95552 44442');
    expect(bodyText).toContain('95551 44441');
    expect(bodyText).toContain('ATM या online');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    const howTo = findSchema(schemas, 'HowTo') as { step: { name: string; text: string }[] };
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(howTo?.step?.length).toBe(3);
    expect(faq?.mainEntity?.length).toBe(6);
    expect(findSchema(schemas, 'BreadcrumbList')).toBeTruthy();

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toBeTruthy();
    expect(description!.length).toBeLessThanOrEqual(165);

    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of [
      '24-48 घंटे',
      '48 घंटे',
      '5-7 दिन',
      'यह सेवा मुफ़्त है',
      'बिल्कुल मुफ़्त',
      'KYC / Mobile Registration form मांगें',
      '"Mobile Registration" option select करें',
      'OTP आएगा — verify करें',
      'Aadhaar card और passbook की copy',
    ]) {
      expect(combined, `central-bank mobile-reg must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/mini-statement/boi/ publishes verified BOI official channels, discloses 404 missed-call/SMS limits, and blocks unverified codes', async ({ page }) => {
    await gotoDom(page, '/mini-statement/boi/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('verified-mini-statement-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mini-statement-evidence-limits')).toBeVisible();
    await expect(page.getByTestId('unverified-alt-number-note')).toBeVisible();

    const sourcesBox = page.getByTestId('mini-statement-official-sources');
    for (const href of [
      'https://bankofindia.bank.in/',
      'https://bankofindia.bank.in/boi-mobile-omni-neo-bank-app',
      'https://bankofindia.bank.in/documents/20121/1725409/BOI-Mobile-Banking-Pre-login-FAQs.pdf/4ab8481e-3127-149f-438d-f8a3bad18493?t=1670403462333',
      'https://bankofindia.bank.in/documents/20121/1725409/BOI-Mobile-Banking-Post-Login-FAQs.pdf/209b6e00-3da8-953f-5fb1-3fdeca40f013?t=1670403461472',
      'https://bankofindia.bank.in/customer-care',
      'https://uaibconnect.bankofindia.bank.in/omnineo',
      'https://www.bseindia.com/xml-data/corpfiling/AttachHis/09147b0a-b389-4f9b-a994-384a7df0fc1f.pdf',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    await expect(page.locator('a[href="tel:9811255450"]')).toHaveCount(0);
    await expect(page.locator('a[href="tel:1800-220-229"]').first()).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('BOI Mobile Omni Neo Bank App');
    expect(bodyText).toContain('mPASSBOOK');
    expect(bodyText).toContain('View User');
    expect(bodyText).toContain('+91 7997987601');
    expect(bodyText).toContain('1800 220 229');
    expect(bodyText).toContain('1800 103 1906');
    expect(bodyText).toContain('(022) - 40919191');
    expect(bodyText).toContain('/missed-call-facility');
    expect(bodyText).toContain('/sms-banking');
    expect(bodyText).toContain('404');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(faq?.mainEntity?.length).toBe(6);
    expect(findSchema(schemas, 'BreadcrumbList')).toBeTruthy();

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toBeTruthy();
    expect(description!.length).toBeLessThanOrEqual(165);

    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of [
      '9810558585',
      '8376006006',
      '09015135135',
      '09266135135',
      'last 5 transactions',
      '24-48 घंटे',
      '48 घंटे',
      '5-7 दिन',
      'यह सेवा मुफ़्त है',
      'बिल्कुल मुफ़्त',
      'ATM का “Mini Statement” option चुनें',
    ]) {
      expect(combined, `boi mini-statement must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });
});

test.describe('verified official-evidence upgrades wave 3 (top 6 fallback service leaves)', () => {
  test('/net-banking/bihar-gramin/ discloses no customer web portal, cites BGB mBanking App & official bgb.bank.in sources', async ({ page }) => {
    await gotoDom(page, '/net-banking/bihar-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('verified-net-banking-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('net-banking-generic-guidance')).toHaveCount(0);
    await expect(page.getByTestId('net-banking-evidence-limits')).toBeVisible();

    const sourcesBox = page.getByTestId('net-banking-official-sources');
    for (const href of [
      'https://bgb.bank.in/',
      'https://bgb.bank.in/mobile-banking',
      'https://bgb.bank.in/welcome/eservices/12',
      'https://bgb.bank.in/contact',
      'https://bgb.bank.in/rupay-debit-card',
      'https://mbs.bgb.bank.in/',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('net-banking-support-card');
    await expect(supportCard).toBeVisible();
    await expect(supportCard.locator('a[href="tel:1800-180-7777"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('BGB mBanking App');
    expect(bodyText).toContain('Employee Login');
    expect(bodyText).toContain('CUSTOMER_ID');
    expect(bodyText).toContain('18001807777');
    expect(bodyText).toContain('06243242109');
    expect(bodyText).toContain('1930');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(faq?.mainEntity?.length).toBe(5);
    expect(findSchema(schemas, 'BreadcrumbList')).toBeTruthy();

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toBeTruthy();
    expect(description!.length).toBeLessThanOrEqual(165);

    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of [
      '128-bit',
      'FD/RD',
      'RTGS',
      '24×7 online banking',
      '24-48 घंटे',
      '48 घंटे',
      'यह सेवा मुफ़्त है',
      'बिल्कुल मुफ़्त',
      'उपलब्ध सुविधाएं बैंक के अनुसार अलग होती हैं',
    ]) {
      expect(combined, `bihar-gramin net-banking must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/net-banking/mp-gramin/ cites official mpgbib.mpgb.bank.in retail portal, Retail e-Banking Form PDF & honest limits', async ({ page }) => {
    await gotoDom(page, '/net-banking/mp-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');
    await expect(page).toHaveTitle('MPGB Net Banking Login — Madhya Pradesh Gramin Bank Netbanking');

    const guide = page.getByTestId('verified-net-banking-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('net-banking-generic-guidance')).toHaveCount(0);
    await expect(page.getByTestId('net-banking-evidence-limits')).toBeVisible();

    const retailPortalUrl =
      'https://mpgbib.mpgb.bank.in/ret/AuthenticationController?FORMSGROUP_ID__=AuthenticationFG&__START_TRAN_FLAG__=Y&__FG_BUTTONS__=LOAD&ACTION.LOAD=Y&AuthenticationFG.LOGIN_FLAG=1&BANK_ID=MGB';
    const sourcesBox = page.getByTestId('net-banking-official-sources');
    for (const href of [
      'https://mpgb.bank.in/',
      retailPortalUrl,
      'https://mpgb.bank.in/downloads/Retail+e-Banking+Form.pdf',
      'https://mpgb.bank.in/contactus.php',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('net-banking-support-card');
    await expect(supportCard).toBeVisible();
    await expect(supportCard.locator('a[href="tel:1800-233-6295"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('mpgbib.mpgb.bank.in');
    expect(bodyText).toContain('Register with PAN/DOB');
    expect(bodyText).toContain('Know Your User ID');
    expect(bodyText).toContain('Enable Transaction Facility');
    expect(bodyText).toContain('Disable Internet Banking');
    expect(bodyText).toContain('1800 233 6295');
    expect(bodyText).toContain('0731-244 5333');
    expect(bodyText).toContain('1800 123 3313');
    expect(bodyText).toContain('helpline@mpgb.bank.in');
    expect(bodyText).toContain('1800 425 1112');
    expect(bodyText).toContain('8010968293');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(faq?.mainEntity?.length).toBe(5);
    expect(findSchema(schemas, 'BreadcrumbList')).toBeTruthy();

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toBeTruthy();
    expect(description).toContain('MPGB net banking login');
    expect(description).toContain('mpgb.bank.in');
    expect(description!.length).toBeLessThanOrEqual(155);

    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of [
      '128-bit',
      'FD/RD',
      '24×7 online banking',
      '24-48 घंटे',
      '48 घंटे',
      'यह सेवा मुफ़्त है',
      'बिल्कुल मुफ़्त',
      'उपलब्ध सुविधाएं बैंक के अनुसार अलग होती हैं',
    ]) {
      expect(combined, `mp-gramin net-banking must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/mobile-number-registration/mp-gramin/ cites official mpgb.bank.in & RBI sources and discloses no online/ATM flow', async ({ page }) => {
    await gotoDom(page, '/mobile-number-registration/mp-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('mp-gramin-registration-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mobile-reg-generic-guidance')).toHaveCount(0);

    for (const href of [
      'https://mpgb.bank.in/',
      'https://mpgb.bank.in/contactus.php',
      'https://mpgb.bank.in/branchlist.php',
      'https://mpgb.bank.in/sitemap.php',
      'https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=11040',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('mobile-reg-support-card');
    await expect(supportCard).toBeVisible();
    await expect(supportCard.locator('a[href="tel:1800-233-6295"]')).toBeVisible();
    await expect(supportCard.locator('a[href="https://mpgb.bank.in/branchlist.php"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('1800 233 6295');
    expect(bodyText).toContain('0731-244 5333');
    expect(bodyText).toContain('1800 123 3313');
    expect(bodyText).toContain('helpline@mpgb.bank.in');
    expect(bodyText).toContain('बेस शाखा');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    const howTo = findSchema(schemas, 'HowTo') as { step: { name: string; text: string }[] };
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(howTo?.step?.length).toBe(3);
    expect(faq?.mainEntity?.length).toBe(6);
    expect(findSchema(schemas, 'BreadcrumbList')).toBeTruthy();

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toBeTruthy();
    expect(description!.length).toBeLessThanOrEqual(165);

    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of [
      '24-48 घंटे',
      '48 घंटे',
      '5-7 दिन',
      'यह सेवा मुफ़्त है',
      'बिल्कुल मुफ़्त',
      'KYC / Mobile Registration form मांगें',
      '"Mobile Registration" option select करें',
      'OTP आएगा — verify करें',
      'Aadhaar card और passbook की copy',
      'PAN card',
    ]) {
      expect(combined, `mp-gramin mobile-reg must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/atm-pin/up-gramin/ cites official upgb.bank.in channels, discloses IVR & unpublished steps, and omits HowTo', async ({ page }) => {
    await gotoDom(page, '/atm-pin/up-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('atm-pin-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('atm-pin-generic-guidance')).toHaveCount(0);
    await expect(page.getByTestId('atm-pin-guide-steps')).toHaveCount(0);

    for (const href of [
      'https://upgb.bank.in/faq.php',
      'https://upgb.bank.in/Rupay-Card.php',
      'https://upgb.bank.in/mobile-banking.php',
      'https://upgb.bank.in/webdata/pdf/ATM%20Onboarding.pdf',
      'https://ibanking.upgb.bank.in/',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`).first()).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('Bank of Baroda');
    expect(bodyText).toContain('M-Tarang');
    expect(bodyText).toContain('1800-180-0225');
    expect(bodyText).toContain('1800-102-0304');
    expect(bodyText).toContain('1800-229-779');
    expect(bodyText).toContain('IVR');
    expect(bodyText).toContain('403');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(faq?.mainEntity?.length).toBe(4);
    expect(findSchema(schemas, 'BreadcrumbList')).toBeTruthy();

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toBeTruthy();
    expect(description!.length).toBeLessThanOrEqual(165);

    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of [
      'Green PIN ऑनलाइन',
      '4 तरीके हैं',
      'सबसे आसान तरीका net banking है',
      'Green PIN सेवा मुफ़्त है',
      'यह सेवा मुफ़्त है',
      'PIN generation मुफ़्त है',
      'Net banking में login करें',
      'call करके OTP लें',
      '30 मिनट',
      '24-48 घंटे',
    ]) {
      expect(combined, `up-gramin atm-pin must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/mini-statement/up-gramin/ cites official upgb.bank.in channels and discloses balance-only 9986454440 & no WhatsApp/SMS pull', async ({ page }) => {
    await gotoDom(page, '/mini-statement/up-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('verified-mini-statement-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mini-statement-evidence-limits')).toBeVisible();

    const sourcesBox = page.getByTestId('mini-statement-official-sources');
    for (const href of [
      'https://upgb.bank.in/internet-banking.php',
      'https://ibanking.upgb.bank.in/',
      'https://upgb.bank.in/mobile-banking.php',
      'https://upgb.bank.in/faq.php',
      'https://upgb.bank.in/Miss-Call-Facility.php',
      'https://upgb.bank.in/sms-alert.php',
      'https://upgb.bank.in/ATM.php',
      'https://upgb.bank.in/contact_upgb.php',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('ibanking.upgb.bank.in');
    expect(bodyText).toContain('M-Tarang');
    expect(bodyText).toContain('Passbook');
    expect(bodyText).toContain('9986454440');
    expect(bodyText).toContain('केवल Account Balance');
    expect(bodyText).toContain('WhatsApp Banking');
    expect(bodyText).toContain('1800-180-0225');
    expect(bodyText).toContain('1800-102-0304');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(faq?.mainEntity?.length).toBe(6);
    expect(findSchema(schemas, 'BreadcrumbList')).toBeTruthy();

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toBeTruthy();
    expect(description!.length).toBeLessThanOrEqual(165);

    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of [
      'last 5 transactions',
      '24-48 घंटे',
      '48 घंटे',
      '5-7 दिन',
      'यह सेवा मुफ़्त है',
      'बिल्कुल मुफ़्त',
      'ATM का “Mini Statement” option चुनें',
    ]) {
      expect(combined, `up-gramin mini-statement must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/mobile-number-registration/canara/ cites official Canara policies, NIL / Rs 50+GST fee, NF1069 & no online/ATM self-service', async ({ page }) => {
    await gotoDom(page, '/mobile-number-registration/canara/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('canara-registration-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mobile-reg-generic-guidance')).toHaveCount(0);

    for (const href of [
      'https://www.canarabank.bank.in/documents/d/guest/11-kyc-aml-cft-policy-2024-25',
      'https://www.canarabank.bank.in/documents/d/guest/debit-card-policy-2025_26',
      'https://www.canarabank.bank.in/documents/d/guest/faq-on-atm_1',
      'https://www.canarabank.bank.in/pages/non-credit-and-non-forex-service-charges',
      'https://www.canarabank.bank.in/pages/mobile-banking',
      'https://www.canarabank.bank.in/how-to-register-for-mobile-banking',
      'https://www.canarabank.bank.in/pages/nri-forms',
      'https://www.canarabank.bank.in/documents/d/guest/nri-request-letter1803024',
      'https://www.canarabank.bank.in/pages/contactus',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('mobile-reg-support-card');
    await expect(supportCard).toBeVisible();
    await expect(supportCard.locator('a[href="tel:18001030"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('3.2.8');
    expect(bodyText).toContain('3.2.9');
    expect(bodyText).toContain('9.2');
    expect(bodyText).toContain('NF1069');
    expect(bodyText).toContain('NIL');
    expect(bodyText).toContain('₹50 + GST');
    expect(bodyText).toContain('Canara ai1');
    expect(bodyText).toContain('Re-KYC');
    expect(bodyText).toContain('18001030');
    expect(bodyText).toContain('+91-080-22064232');
    expect(bodyText).toContain('+91-080-68212121');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    const howTo = findSchema(schemas, 'HowTo') as { step: { name: string; text: string }[] };
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(howTo?.step?.length).toBe(3);
    expect(faq?.mainEntity?.length).toBe(6);
    expect(findSchema(schemas, 'BreadcrumbList')).toBeTruthy();

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toBeTruthy();
    expect(description!.length).toBeLessThanOrEqual(165);

    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of [
      '24-48 घंटे',
      '48 घंटे',
      '5-7 दिन',
      'यह सेवा मुफ़्त है',
      'बिल्कुल मुफ़्त',
      'KYC / Mobile Registration form मांगें',
      '"Mobile Registration" option select करें',
      'OTP आएगा — verify करें',
      'Aadhaar card और passbook की copy',
      'PAN card',
    ]) {
      expect(combined, `canara mobile-reg must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });
});

test.describe('verified official-evidence upgrades wave 4 (next 6 highest-click fallback service leaves)', () => {
  test('/balance-enquiry/baroda-up-gramin/ documents UPGB 2025-05-01 amalgamation, active 9986454440, official upgb.bank.in sources & honest limits', async ({ page }) => {
    await gotoDom(page, '/balance-enquiry/baroda-up-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const notice = page.getByTestId('balance-enquiry-amalgamation-notice');
    await expect(notice).toBeVisible();
    const guide = page.getByTestId('verified-balance-enquiry-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('balance-enquiry-evidence-limits')).toBeVisible();

    const sourcesBox = page.getByTestId('balance-enquiry-official-sources');
    for (const href of [
      'https://upgb.bank.in/profile.php',
      'https://upgb.bank.in/Miss-Call-Facility.php',
      'https://upgb.bank.in/digital.php',
      'https://upgb.bank.in/contact_upgb.php',
      'https://ibanking.upgb.bank.in/',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('balance-enquiry-support-card');
    await expect(supportCard).toBeVisible();
    await expect(supportCard.locator('a[href="tel:1800-180-0225"]')).toBeVisible();
    await expect(page.locator('a[href="tel:9986454440"]').first()).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('CG-DL-E-07042025-262329');
    expect(bodyText).toContain('1 मई 2025');
    expect(bodyText).toContain('Uttar Pradesh Gramin Bank');
    expect(bodyText).toContain('Bank of Baroda');
    expect(bodyText).toContain('9986454440');
    expect(bodyText).toContain('CUST ID');
    expect(bodyText).toContain('M-Tarang');
    expect(bodyText).toContain('ibanking.upgb.bank.in');
    expect(bodyText).toContain('1800-180-0225');
    expect(bodyText).toContain('1800-102-0304');
    expect(bodyText).toContain('1800-229-779');
    expect(bodyText).toContain('+91 93239 90644');
    expect(bodyText).toContain('1800-180-7700');
    expect(bodyText).toContain('WhatsApp Banking');

    const schemas = await getJsonLdScripts(page);
    const howTo = findSchema(schemas, 'HowTo') as { step: { name: string; text: string }[] };
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(howTo?.step?.length).toBe(4);
    expect(faq?.mainEntity?.length).toBe(6);
    expect(findSchema(schemas, 'BreadcrumbList')).toBeTruthy();

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toBeTruthy();
    expect(description!.length).toBeLessThanOrEqual(165);

    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of [
      'ATM से — card डालकर balance check करें',
      'Passbook update — branch में passbook print कराएं',
      '2-3 ring',
      'कुछ ही सेकंड',
      'DND सेवा बंद करें',
    ]) {
      expect(combined, `baroda-up-gramin balance-enquiry must not contain "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/atm-pin/bihar-gramin/ cites Circular 18_2025_ACNTS (ATM NIL, Branch Rs 50), bgb.bank.in sources & omits HowTo', async ({ page }) => {
    await gotoDom(page, '/atm-pin/bihar-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('atm-pin-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('atm-pin-generic-guidance')).toHaveCount(0);
    await expect(page.getByTestId('atm-pin-guide-steps')).toHaveCount(0);

    for (const href of [
      'https://bgb.bank.in/welcome/aboutus/1',
      'https://bgb.bank.in/contact',
      'https://bgb.bank.in/rupay-debit-card',
      'https://bgb.bank.in/pmjdy-debit-card',
      'https://bgb.bank.in/mobile-banking',
      'https://bgb.bank.in/services-charge',
      'https://bgb.bank.in/public/assets/assets_web/images/225131027Digital%20Banking%20Charges.pdf',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`).first()).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('18_2025_ACNTS');
    expect(bodyText).toContain('Green Pin at ATMs: NIL');
    expect(bodyText).toContain('₹50/-');
    expect(bodyText).toContain('18001807777');
    expect(bodyText).toContain('BGB mBanking App');
    expect(bodyText).toContain('DBGB');
    expect(bodyText).toContain('UBGB');
    expect(bodyText).toContain('प्रकाशित नहीं');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(faq?.mainEntity?.length).toBe(4);
    expect(findSchema(schemas, 'BreadcrumbList')).toBeTruthy();

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toBeTruthy();
    expect(description!.length).toBeLessThanOrEqual(165);

    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of [
      'Green PIN ऑनलाइन',
      '4 तरीके हैं',
      'सबसे आसान तरीका net banking है',
      'Green PIN सेवा मुफ़्त है',
      'यह सेवा मुफ़्त है',
      'PIN generation मुफ़्त है',
      'Net banking में login करें',
      'call करके OTP लें',
      '24-48 घंटे',
    ]) {
      expect(combined, `bihar-gramin atm-pin must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/mobile-number-registration/chhattisgarh-rajya/ cites cgb.bank.in, Re-KYC Annexures, Rs 0.25 SMS charge & no online/ATM self-service', async ({ page }) => {
    await gotoDom(page, '/mobile-number-registration/chhattisgarh-rajya/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('chhattisgarh-rajya-registration-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mobile-reg-generic-guidance')).toHaveCount(0);

    for (const href of [
      'https://www.cgb.bank.in/',
      'https://www.cgb.bank.in/Home/Page/Download',
      'https://cgb.bank.in/Home/Page/IT',
      'https://www.cgb.bank.in/assets/sc.pdf',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('mobile-reg-support-card');
    await expect(supportCard).toBeVisible();
    await expect(supportCard.locator('a[href="tel:1800-233-2300"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('Re-KYC');
    expect(bodyText).toContain('Annexure 01');
    expect(bodyText).toContain('M-Tej');
    expect(bodyText).toContain('1800-233-2300');
    expect(bodyText).toContain('1800 123 6230');
    expect(bodyText).toContain('1800 833 1004');
    expect(bodyText).toContain('care@cgb.bank.in');
    expect(bodyText).toContain('9289221579');
    expect(bodyText).toContain('₹0.25');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    const howTo = findSchema(schemas, 'HowTo') as { step: { name: string; text: string }[] };
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(howTo?.step?.length).toBe(3);
    expect(faq?.mainEntity?.length).toBe(6);
    expect(findSchema(schemas, 'BreadcrumbList')).toBeTruthy();

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toBeTruthy();
    expect(description!.length).toBeLessThanOrEqual(165);

    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of [
      '24-48 घंटे',
      '48 घंटे',
      '5-7 दिन',
      'यह सेवा मुफ़्त है',
      'बिल्कुल मुफ़्त',
      'KYC / Mobile Registration form मांगें',
      '"Mobile Registration" option select करें',
      'OTP आएगा — verify करें',
      'Aadhaar card और passbook की copy',
      'PAN card',
    ]) {
      expect(combined, `chhattisgarh-rajya mobile-reg must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/mobile-number-registration/ubi/ cites SRF-1, Non-Home branches, Union ease rebrand, Rs 59 fee & Self-IVR exclusion', async ({ page }) => {
    await gotoDom(page, '/mobile-number-registration/ubi/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('ubi-registration-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mobile-reg-generic-guidance')).toHaveCount(0);

    for (const href of [
      'https://www.unionbankofindia.bank.in/en/common/services-available-at-non-home-branches',
      'https://www.unionbankofindia.bank.in/pdf/service%20request%20form%20(srf-1).pdf',
      'https://www.unionbankofindia.bank.in/pdf/service-charges-on-inland-services-other-than-advances-01apr2023.pdf',
      'https://www.unionbankofindia.bank.in/en/details/self-atm-pin-generation-through-ivr',
      'https://www.unionbankofindia.bank.in/en/listing/app-banking',
      'https://www.unionbankofindia.bank.in/en/details/union-ease',
      'https://www.unionbankofindia.bank.in/en/details/call-center-24x7',
      'https://ubicards.unionbankofindia.bank.in/access/securityMeasures!go.action',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('mobile-reg-support-card');
    await expect(supportCard).toBeVisible();
    await expect(supportCard.locator('a[href="tel:1800-2333"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('SRF-1');
    expect(bodyText).toContain('Section 2');
    expect(bodyText).toContain('नॉन-होम');
    expect(bodyText).toContain('Union ease');
    expect(bodyText).toContain('VYOM');
    expect(bodyText).toContain('11 नवंबर 2025');
    expect(bodyText).toContain('₹50.00');
    expect(bodyText).toContain('₹59.00');
    expect(bodyText).toContain('Self-IVR');
    expect(bodyText).toContain('1800 208 2244');
    expect(bodyText).toContain('1800 2222 43');
    expect(bodyText).toContain('080-61817110');
    expect(bodyText).toContain('9666606060');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    const howTo = findSchema(schemas, 'HowTo') as { step: { name: string; text: string }[] };
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(howTo?.step?.length).toBe(3);
    expect(faq?.mainEntity?.length).toBe(6);
    expect(findSchema(schemas, 'BreadcrumbList')).toBeTruthy();

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toBeTruthy();
    expect(description!.length).toBeLessThanOrEqual(165);

    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of [
      '24-48 घंटे',
      '48 घंटे',
      '5-7 दिन',
      'यह सेवा मुफ़्त है',
      'बिल्कुल मुफ़्त',
      'KYC / Mobile Registration form मांगें',
      '"Mobile Registration" option select करें',
      'OTP आएगा — verify करें',
      'Aadhaar card और passbook की copy',
      'PAN card',
    ]) {
      expect(combined, `ubi mobile-reg must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/atm-pin/haryana-gramin/ cites Circular 01/2023 DCPIN SMS + SHGB Mobile App flow, WhatsApp exclusion & official hgb.bank.in sources', async ({ page }) => {
    await gotoDom(page, '/atm-pin/haryana-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('atm-pin-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('atm-pin-generic-guidance')).toHaveCount(0);

    const steps = guide.getByTestId('atm-pin-guide-steps').locator('li');
    await expect(steps).toHaveCount(2);

    for (const href of [
      'https://hgb.bank.in/',
      'https://hgb.bank.in/e-services',
      'https://hgb.bank.in/e-services/sms-banking',
      'https://hgb.bank.in/e-services/mobile-banking',
      'https://hgb.bank.in/e-services/whatsapp-banking',
      'https://hgb.bank.in/Contact/',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`).first()).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('Circular 01/2023');
    expect(bodyText).toContain('DCPIN <space> DEBCARDNUMBER');
    expect(bodyText).toContain('+91-8750711119');
    expect(bodyText).toContain('SHGB Mobile Banking App');
    expect(bodyText).toContain('Circular 21/2024');
    expect(bodyText).toContain('PUNB0HGB001');
    expect(bodyText).toContain('1800 180 7777');
    expect(bodyText).toContain('404');
    expect(bodyText).toContain('प्रकाशित नहीं');

    const schemas = await getJsonLdScripts(page);
    const howTo = findSchema(schemas, 'HowTo') as { step: { name: string; text: string }[] };
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(howTo?.step?.length).toBe(2);
    expect(faq?.mainEntity?.length).toBe(4);
    expect(findSchema(schemas, 'BreadcrumbList')).toBeTruthy();

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toBeTruthy();
    expect(description!.length).toBeLessThanOrEqual(165);

    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of [
      'Green PIN ऑनलाइन',
      '4 तरीके हैं',
      'सबसे आसान तरीका net banking है',
      'Green PIN सेवा मुफ़्त है',
      'यह सेवा मुफ़्त है',
      'PIN generation मुफ़्त है',
      'Net banking में login करें',
      'call करके OTP लें',
      '24-48 घंटे',
    ]) {
      expect(combined, `haryana-gramin atm-pin must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/mobile-number-registration/jharkhand-gramin/ cites jrgbank.bank.in/faq home-branch rule, helplines & no online/ATM self-service', async ({ page }) => {
    await gotoDom(page, '/mobile-number-registration/jharkhand-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('jharkhand-gramin-registration-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mobile-reg-generic-guidance')).toHaveCount(0);

    for (const href of [
      'https://jrgbank.bank.in/index',
      'https://jrgbank.bank.in/faq',
      'https://jrgbank.bank.in/complaint_form',
      'https://jrgbank.bank.in/administrative_offices',
      'https://inb.jrgbank.bank.in/JRGBOnline/',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('mobile-reg-support-card');
    await expect(supportCard).toBeVisible();
    await expect(supportCard.locator('a[href="tel:18005327444"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('home branch');
    expect(bodyText).toContain('18005327444');
    expect(bodyText).toContain('18008331004');
    expect(bodyText).toContain('18001236230');
    expect(bodyText).toContain('inb.jrgbank.bank.in/JRGBOnline/');
    expect(bodyText).toContain('Jharkhand Rajya Mobile Banking');
    expect(bodyText).toContain('Ranchi');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    const howTo = findSchema(schemas, 'HowTo') as { step: { name: string; text: string }[] };
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(howTo?.step?.length).toBe(3);
    expect(faq?.mainEntity?.length).toBe(6);
    expect(findSchema(schemas, 'BreadcrumbList')).toBeTruthy();

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toBeTruthy();
    expect(description!.length).toBeLessThanOrEqual(165);

    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of [
      '24-48 घंटे',
      '48 घंटे',
      '5-7 दिन',
      'यह सेवा मुफ़्त है',
      'बिल्कुल मुफ़्त',
      'KYC / Mobile Registration form मांगें',
      '"Mobile Registration" option select करें',
      'OTP आएगा — verify करें',
      'Aadhaar card और passbook की copy',
      'PAN card',
    ]) {
      expect(combined, `jharkhand-gramin mobile-reg must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });
});

test.describe('verified official-evidence upgrades wave 5 (next 12 highest-click fallback service leaves)', () => {
  const MOBILE_FORBIDDEN = [
    '24-48 घंटे',
    '48 घंटे',
    '5-7 दिन',
    'यह सेवा मुफ़्त है',
    'बिल्कुल मुफ़्त',
    'KYC / Mobile Registration form मांगें',
    '"Mobile Registration" option select करें',
    'OTP आएगा — verify करें',
    'Aadhaar card और passbook की copy',
    'PAN card',
  ];

  test('/aadhaar-link/bihar-gramin/ cites bgb.bank.in 7,400+ BC network, branch, amalgamation & no online/SMS/ATM seeding', async ({ page }) => {
    await gotoDom(page, '/aadhaar-link/bihar-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    await expect(page.getByTestId('verified-aadhaar-link-guide')).toBeVisible();
    await expect(page.getByTestId('aadhaar-link-amalgamation-notice')).toBeVisible();
    await expect(page.getByTestId('aadhaar-link-evidence-limits')).toBeVisible();
    await expect(page.getByTestId('aadhaar-fallback-overview')).toHaveCount(0);

    const sourcesBox = page.getByTestId('aadhaar-link-official-sources');
    for (const href of [
      'https://bgb.bank.in/',
      'https://bgb.bank.in/business-correspondent',
      'https://bgb.bank.in/saving-deposit',
      'https://bgb.bank.in/pmjdy',
      'https://bgb.bank.in/mobile-banking',
      'https://bgb.bank.in/amalgamation',
      'https://bgb.bank.in/contact',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('aadhaar-link-support-card');
    await expect(supportCard).toBeVisible();
    await expect(supportCard.locator('a[href="tel:1800-180-7777"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('7,400');
    expect(bodyText).toContain('9 Corporate BCs');
    expect(bodyText).toContain('AEPS');
    expect(bodyText).toContain('2,104');
    expect(bodyText).toContain('18001807777');
    expect(bodyText).toContain('1930');
    expect(bodyText).toContain('BGB mBanking App');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(faq?.mainEntity?.length).toBe(6);
    expect(findSchema(schemas, 'BreadcrumbList')).toBeTruthy();

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toBeTruthy();
    expect(description!.length).toBeLessThanOrEqual(165);

    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of [
      'Aadhaar linking mandatory है',
      'Aadhaar link करने के 4 तरीके हैं',
      'सबसे आसान तरीका net banking है',
      'यह सेवा मुफ़्त है',
      '24-48 घंटे',
      '5-7 दिन',
    ]) {
      expect(combined, `bihar-gramin aadhaar-link must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/net-banking/boi/ cites Retail Omni Neo portal, Debit Card/branch activation, helplines & keeps GSC meta pin', async ({ page }) => {
    await gotoDom(page, '/net-banking/boi/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    await expect(page.getByTestId('verified-net-banking-guide')).toBeVisible();
    await expect(page.getByTestId('net-banking-generic-guidance')).toHaveCount(0);
    await expect(page.getByTestId('net-banking-evidence-limits')).toBeVisible();

    const sourcesBox = page.getByTestId('net-banking-official-sources');
    for (const href of [
      'https://bankofindia.bank.in',
      'https://uaibconnect.bankofindia.bank.in/omnineo',
      'https://uaibconnect.bankofindia.bank.in/omnineobiz',
      'https://bankofindia.bank.in/online-services-home',
      'https://boiweb.bankofindia.bank.in/internet-banking-global-page',
      'https://bankofindia.bank.in/internet-banking-demo-online-internet-banking-registration',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('net-banking-support-card');
    await expect(supportCard).toBeVisible();
    await expect(supportCard.locator('a[href="tel:1800-220-229"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('BOI Omni Neo');
    expect(bodyText).toContain('uaibconnect.bankofindia.bank.in/omnineo');
    expect(bodyText).toContain('uaibconnect.bankofindia.bank.in/omnineobiz');
    expect(bodyText).toContain('BOI Mobile Omni Neo Bank App');
    expect(bodyText).toContain('1800 220 229');
    expect(bodyText).toContain('1800 103 1906');
    expect(bodyText).toContain('StarConnect');
    expect(bodyText).toContain('Request Rejected');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(faq?.mainEntity?.length).toBe(5);
    expect(findSchema(schemas, 'BreadcrumbList')).toBeTruthy();

    const combined = `${bodyText} ${JSON.stringify(schemas)}`;
    for (const forbidden of ['128-bit', '24×7 online banking', 'Loan application', 'loan EMI']) {
      expect(combined, `boi net-banking must not contain "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/net-banking/uttarakhand-gramin/ cites inb.ukgb.bank.in/OnlineUTGB/ self-reg, UGB Mobile App & helplines', async ({ page }) => {
    await gotoDom(page, '/net-banking/uttarakhand-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    await expect(page.getByTestId('verified-net-banking-guide')).toBeVisible();
    await expect(page.getByTestId('net-banking-generic-guidance')).toHaveCount(0);
    await expect(page.getByTestId('net-banking-evidence-limits')).toBeVisible();

    const sourcesBox = page.getByTestId('net-banking-official-sources');
    for (const href of [
      'https://inb.ukgb.bank.in/OnlineUTGB/',
      'https://inb.ukgb.bank.in/OnlineUTGB/login',
      'https://inb.ukgb.bank.in/OnlineUTGB/loadUserRegistration',
      'https://ukgb.bank.in/services/internet-banking',
      'https://ukgb.bank.in/mobile-banking',
      'https://ukgb.bank.in/contact',
      'https://ukgb.bank.in/forms',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('net-banking-support-card');
    await expect(supportCard).toBeVisible();
    await expect(supportCard.locator('a[href="tel:1800-532-7444"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('inb.ukgb.bank.in/OnlineUTGB/');
    expect(bodyText).toContain('loadUserRegistration');
    expect(bodyText).toContain('CIF Number');
    expect(bodyText).toContain('Sole proprietors');
    expect(bodyText).toContain('UGB Mobile App');
    expect(bodyText).toContain('1800-532-7444');
    expect(bodyText).toContain('1800-833-1004');
    expect(bodyText).toContain('1800-123-6230');
    expect(bodyText).toContain('0135-2710660');
    expect(bodyText).toContain('info@ukgb.bank.in');
    expect(bodyText).toContain('प्रकाशित नहीं');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(faq?.mainEntity?.length).toBe(5);
    expect(findSchema(schemas, 'BreadcrumbList')).toBeTruthy();

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toBeTruthy();
    expect(description!.length).toBeLessThanOrEqual(165);
  });

  test('/mobile-number-registration/bob/ cites Home Branch form, 24h, zero fee, 1 number/account, NRI & bob World distinction', async ({ page }) => {
    await gotoDom(page, '/mobile-number-registration/bob/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('bob-registration-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mobile-reg-generic-guidance')).toHaveCount(0);

    for (const href of [
      'https://bankofbaroda.bank.in/banking-mantra/savings/articles/how-to-link-mobile-number-with-bank-account',
      'https://bobibanking.bankofbaroda.bank.in/',
      'https://bobworld.bankofbaroda.bank.in/',
      'https://bankofbaroda.bank.in/faqs/digital-banking',
      'https://bobibanking.bankofbaroda.bank.in/corp/L001/additionalfiles/FAQ.pdf',
      'https://bankofbaroda.bank.in/contact-us',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('mobile-reg-support-card');
    await expect(supportCard).toBeVisible();
    await expect(supportCard.locator('a[href="tel:1800-5000"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('Mobile Number Updation');
    expect(bodyText).toContain('bobibanking.bankofbaroda.bank.in');
    expect(bodyText).toContain('24 घंटे');
    expect(bodyText).toContain('zero charge');
    expect(bodyText).toContain('bob World');
    expect(bodyText).toContain('Gandhinagar');
    expect(bodyText).toContain('1800 5000');
    expect(bodyText).toContain('1800 5700');

    const schemas = await getJsonLdScripts(page);
    const howTo = findSchema(schemas, 'HowTo') as { step: { name: string; text: string }[] };
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(howTo?.step?.length).toBe(3);
    expect(faq?.mainEntity?.length).toBe(6);

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of MOBILE_FORBIDDEN) {
      expect(combined, `bob mobile-reg must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/mobile-number-registration/odisha-grameen/ cites branch-only /sms-alerts, 18002022505, Nodal 0674-2353008 & merger', async ({ page }) => {
    await gotoDom(page, '/mobile-number-registration/odisha-grameen/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('odisha-grameen-registration-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mobile-reg-generic-guidance')).toHaveCount(0);

    for (const href of [
      'https://odishabank.bank.in/sms-alerts',
      'https://odishabank.bank.in/head-office',
      'https://odishabank.bank.in/net-banking',
      'https://odishabank.bank.in/mobile-banking',
      'https://odishabank.bank.in/',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('mobile-reg-support-card');
    await expect(supportCard).toBeVisible();
    await expect(supportCard.locator('a[href="tel:1800-202-2505"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('18002022505');
    expect(bodyText).toContain('0674-2353008');
    expect(bodyText).toContain('0674-2916147');
    expect(bodyText).toContain('ebank.ogb.bank.in/RetailBanking/');
    expect(bodyText).toContain('Odisha Gramya Bank');
    expect(bodyText).toContain('Utkal Grameen Bank');
    expect(bodyText).toContain('Page Not Found');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    const howTo = findSchema(schemas, 'HowTo') as { step: { name: string; text: string }[] };
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(howTo?.step?.length).toBe(3);
    expect(faq?.mainEntity?.length).toBe(6);

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of MOBILE_FORBIDDEN) {
      expect(combined, `odisha-grameen mobile-reg must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/mobile-number-registration/psb/ cites branch CBS SMSREG, PSB UnIC & SMS Banking prerequisites & 1800-419-8300', async ({ page }) => {
    await gotoDom(page, '/mobile-number-registration/psb/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('psb-registration-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mobile-reg-generic-guidance')).toHaveCount(0);

    for (const href of [
      'https://punjabandsind.bank.in/system/uploads/document/2150_2025103012013676759.pdf',
      'https://punjabandsind.bank.in/content/sms-banking-how-to-use',
      'https://punjabandsind.bank.in/content/psb-unic-digital-banking',
      'https://punjabandsind.bank.in/content/retail-mobile-banking',
      'https://punjabandsind.bank.in/content/retail-internet-banking',
      'https://punjabandsind.bank.in/content/applicationforms',
      'https://punjabandsind.bank.in/content/customer-care',
      'https://punjabandsind.bank.in/',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('mobile-reg-support-card');
    await expect(supportCard).toBeVisible();
    await expect(supportCard.locator('a[href="tel:1800-419-8300"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('SMSREG');
    expect(bodyText).toContain('PSB UnIC');
    expect(bodyText).toContain('9773056161');
    expect(bodyText).toContain('8082656161');
    expect(bodyText).toContain('8828554038');
    expect(bodyText).toContain('1800-419-8300');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    const howTo = findSchema(schemas, 'HowTo') as { step: { name: string; text: string }[] };
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(howTo?.step?.length).toBe(3);
    expect(faq?.mainEntity?.length).toBe(6);

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of MOBILE_FORBIDDEN) {
      expect(combined, `psb mobile-reg must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/atm-pin/iob/ cites 4 official iob.bank.in channels (IOB ATM OTP, Mobile App, Net Banking, IVRS) & omits SMS claim', async ({ page }) => {
    await gotoDom(page, '/atm-pin/iob/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('atm-pin-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('atm-pin-generic-guidance')).toHaveCount(0);
    await expect(guide.getByTestId('atm-pin-guide-steps').locator('li')).toHaveCount(5);

    for (const href of [
      'https://www.iob.bank.in/en/Steps-to-Activate-E-Com-and-International-Transactions',
      'https://www.iob.bank.in/en/contact-centre-information',
      'https://www.iob.bank.in/en/debit-card',
      'https://www.iob.bank.in/en/contact-us',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`).first()).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('IOB Mobile Banking App');
    expect(bodyText).toContain('Set Green PIN');
    expect(bodyText).toContain('Sr. No. 40');
    expect(bodyText).toContain('Sr. No. 39');
    expect(bodyText).toContain('1800 890 4445');
    expect(bodyText).toContain('1800 425 4445');
    expect(bodyText).toContain('044-24371120');
    expect(bodyText).toContain('atmcard@iob.bank.in');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    const howTo = findSchema(schemas, 'HowTo') as { step: { name: string; text: string }[] };
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(howTo?.step?.length).toBe(5);
    expect(faq?.mainEntity?.length).toBe(4);
    expect(findSchema(schemas, 'BreadcrumbList')).toBeTruthy();

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of [
      'Green PIN ऑनलाइन',
      '4 तरीके हैं',
      'सबसे आसान तरीका net banking है',
      'Green PIN सेवा मुफ़्त है',
      'यह सेवा मुफ़्त है',
      'PIN generation मुफ़्त है',
    ]) {
      expect(combined, `iob atm-pin must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/mobile-number-registration/baroda-up-gramin/ documents UPGB 2025-05-01 amalgamation, active 1800-180-0225 / 0120-682-5325 & branch rule', async ({ page }) => {
    await gotoDom(page, '/mobile-number-registration/baroda-up-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('baroda-up-gramin-registration-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mobile-reg-generic-guidance')).toHaveCount(0);

    for (const href of [
      'https://upgb.bank.in/',
      'https://upgb.bank.in/AMALGAMATION.php',
      'https://upgb.bank.in/webdata/pdf/FAQ%20English-revised.pdf',
      'https://upgb.bank.in/webdata/pdf/ATM%20Onboarding.pdf',
      'https://upgb.bank.in/webdata/pdf/Mobile_Banking_2025.pdf',
      'https://upgb.bank.in/cms/complaint.php',
      'https://ibanking.upgb.bank.in/',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('mobile-reg-support-card');
    await expect(supportCard).toBeVisible();
    await expect(supportCard.locator('a[href="tel:1800-180-0225"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('CG-DL-E-07042025-262329');
    expect(bodyText).toContain('Uttar Pradesh Gramin Bank');
    expect(bodyText).toContain('1800-180-0225');
    expect(bodyText).toContain('0120-682-5325');
    expect(bodyText).toContain('1800-102-0304');
    expect(bodyText).toContain('1800-229-779');
    expect(bodyText).toContain('M-Tarang');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    const howTo = findSchema(schemas, 'HowTo') as { step: { name: string; text: string }[] };
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(howTo?.step?.length).toBe(3);
    expect(faq?.mainEntity?.length).toBe(6);

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of MOBILE_FORBIDDEN) {
      expect(combined, `baroda-up-gramin mobile-reg must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/mobile-number-registration/sbi/ cites OnlineSBI 3 modes (567676 4h, IRATA ATM, Contact Centre 3d), SBI ATM, Branch & YONO disclosure', async ({ page }) => {
    await gotoDom(page, '/mobile-number-registration/sbi/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('sbi-registration-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mobile-reg-generic-guidance')).toHaveCount(0);

    for (const href of [
      'https://retail.sbi.bank.in/retail/mobilenoupdateguidelines.htm',
      'https://sbi.bank.in/documents/136/1364568/MOBILE_NO_UPDATE.pdf',
      'https://retail.sbi.bank.in/sbijava/retail/html/retail_sms_alert_faq_0.html',
      'https://onlinesbi.sbi.bank.in/sbustaticweb/mobile/faq.html',
      'https://sbi.bank.in/web/customer-care/contact-centre',
      'https://sbi.bank.in/web/customer-care/contact-us',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('mobile-reg-support-card');
    await expect(supportCard).toBeVisible();
    await expect(supportCard.locator('a[href="tel:1800-11-2211"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('ACTIVATE <8 digit OTP value> <13 digit reference number>');
    expect(bodyText).toContain('567676');
    expect(bodyText).toContain('4 घंटे');
    expect(bodyText).toContain('IRATA');
    expect(bodyText).toContain('3 कार्य दिवस');
    expect(bodyText).toContain('Letter of Request');
    expect(bodyText).toContain('1800 1234');
    expect(bodyText).toContain('1800 2100');
    expect(bodyText).toContain('1800 11 2211');
    expect(bodyText).toContain('YONO');

    const schemas = await getJsonLdScripts(page);
    const howTo = findSchema(schemas, 'HowTo') as { step: { name: string; text: string }[] };
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(howTo?.step?.length).toBe(3);
    expect(faq?.mainEntity?.length).toBe(6);

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of MOBILE_FORBIDDEN) {
      expect(combined, `sbi mobile-reg must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/mobile-number-registration/assam-gramin/ cites agvb.bank.in registered-mobile services, 1800-180-7777 & branch-only disclosure', async ({ page }) => {
    await gotoDom(page, '/mobile-number-registration/assam-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('assam-gramin-registration-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mobile-reg-generic-guidance')).toHaveCount(0);

    for (const href of [
      'https://agvb.bank.in/',
      'https://agvb.bank.in/sub-content/banking-product/digital-and-online-banking/missed-call-banking',
      'https://agvb.bank.in/sub-content/banking-product/digital-and-online-banking/sms-banking',
      'https://agvb.bank.in/sub-content/banking-product/digital-and-online-banking/whatsapp-banking',
      'https://agvb.bank.in/sub-content/banking-product/digital-and-online-banking/mobile-banking',
      'https://agvb.bank.in/menu-content/get-content/services/e-kyc',
      'https://agvb.bank.in/menu-content/get-content/services/c-kyc',
      'https://agvb.bank.in/menu-content/get-content/others/grievance',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('mobile-reg-support-card');
    await expect(supportCard).toBeVisible();
    await expect(supportCard.locator('a[href="tel:1800-180-7777"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('1800-202-3006');
    expect(bodyText).toContain('9278365450');
    expect(bodyText).toContain('1800-180-7777');
    expect(bodyText).toContain('hoagb@agvb.bank.in');
    expect(bodyText).toContain('BAL <A/C>');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    const howTo = findSchema(schemas, 'HowTo') as { step: { name: string; text: string }[] };
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(howTo?.step?.length).toBe(3);
    expect(faq?.mainEntity?.length).toBe(6);

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of MOBILE_FORBIDDEN) {
      expect(combined, `assam-gramin mobile-reg must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/atm-pin/jio-payments/ cites Policy V2.1 Sec 3.1.5, Schedule of Charges Sep 2025 Nil, 1800 890 7070 & omits HowTo', async ({ page }) => {
    await gotoDom(page, '/atm-pin/jio-payments/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('atm-pin-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('atm-pin-generic-guidance')).toHaveCount(0);
    await expect(page.getByTestId('atm-pin-guide-steps')).toHaveCount(0);

    for (const href of [
      'https://www.jiopayments.bank.in/docs/key-policy/debit-card-issuance-policy-updated.pdf',
      'https://www.jiopayments.bank.in/docs/interest-rates-and-service-charges/new-schedule-of-charges-and-transaction-limits-01-sep-2025.pdf',
      'https://www.jiopayments.bank.in/cards/',
      'https://www.jiopayments.bank.in/faqs/',
      'https://www.jiopayments.bank.in/contact-us/',
      'https://www.jiopayments.bank.in/grievance-redressal/',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`).first()).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('V2.1');
    expect(bodyText).toContain('Section 3.1.5');
    expect(bodyText).toContain('JioFinance');
    expect(bodyText).toContain('MyJio App');
    expect(bodyText).toContain('Pin Generation - Mobile Banking: Nil');
    expect(bodyText).toContain('1800 890 7070');
    expect(bodyText).toContain('we.care@jiopayments.bank.in');
    expect(bodyText).toContain('प्रकाशित नहीं');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(faq?.mainEntity?.length).toBe(4);
    expect(findSchema(schemas, 'BreadcrumbList')).toBeTruthy();

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of [
      'Green PIN ऑनलाइन',
      '4 तरीके हैं',
      'सबसे आसान तरीका net banking है',
      'Green PIN सेवा मुफ़्त है',
      'यह सेवा मुफ़्त है',
      'PIN generation मुफ़्त है',
      'Net banking में login करें',
      'call करके OTP लें',
    ]) {
      expect(combined, `jio-payments atm-pin must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/sms-banking/punjab-gramin/ cites mbs.pgb.bank.in portal, discloses CrowdSec block & unverified SMS keywords/helpline', async ({ page }) => {
    await gotoDom(page, '/sms-banking/punjab-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    await expect(page.getByTestId('verified-sms-banking-guide')).toBeVisible();
    await expect(page.getByTestId('sms-banking-evidence-limits')).toBeVisible();

    const sourcesBox = page.getByTestId('sms-banking-official-sources');
    for (const href of ['https://mbs.pgb.bank.in/', 'https://pgb.bank.in']) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('mbs.pgb.bank.in');
    expect(bodyText).toContain('New Users');
    expect(bodyText).toContain('CrowdSec');
    expect(bodyText).toContain('HTTP 403');
    expect(bodyText).toContain('dedicated missed-call service verified नहीं है');
    expect(bodyText).toContain('18001807777');
    expect(bodyText).toContain('concerned branch');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(faq?.mainEntity?.length).toBe(5);
    expect(findSchema(schemas, 'BreadcrumbList')).toBeTruthy();

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(155);
  });
});

test.describe('verified official-evidence upgrades wave 6 (next 12 highest-click fallback service leaves)', () => {
  const MOBILE_FORBIDDEN = [
    '24-48 घंटे',
    '48 घंटे',
    '5-7 दिन',
    'यह सेवा मुफ़्त है',
    'बिल्कुल मुफ़्त',
    'KYC / Mobile Registration form मांगें',
    '"Mobile Registration" option select करें',
    'OTP आएगा — verify करें',
    'Aadhaar card और passbook की copy',
    'PAN card',
  ];

  const ATM_FORBIDDEN = [
    'Green PIN ऑनलाइन',
    '4 तरीके हैं',
    'सबसे आसान तरीका net banking है',
    'Green PIN सेवा मुफ़्त है',
    'यह सेवा मुफ़्त है',
    'PIN generation मुफ़्त है',
    'Net banking में login करें',
    'call करके OTP लें',
  ];

  test('/mini-statement/andhra-pradesh-grameena/ cites APGB Money 2.0, netbanking.apgb.bank.in, Micro ATM & balance-only 9090290912 / 9902988992', async ({ page }) => {
    await gotoDom(page, '/mini-statement/andhra-pradesh-grameena/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    await expect(page.getByTestId('verified-mini-statement-guide')).toBeVisible();
    await expect(page.getByTestId('mini-statement-evidence-limits')).toBeVisible();
    await expect(page.getByTestId('unverified-alt-number-note')).toContainText('9902988992');

    const sourcesBox = page.getByTestId('mini-statement-official-sources');
    for (const href of [
      'https://apgb.bank.in/',
      'https://apgb.bank.in/banking-products/technology-products',
      'https://apgb.bank.in/netbanking',
      'https://apgb.bank.in/public/uploads/document/FAQs_Amalgamation_ITDept.pdf',
      'https://apgb.bank.in/public/uploads/document/Customer-Advisory-Channels-English-version3.0-APGVB_APGB-101025.pdf',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('APGB Money 2.0');
    expect(bodyText).toContain('e-Passbook');
    expect(bodyText).toContain('netbanking.apgb.bank.in');
    expect(bodyText).toContain('Micro ATM');
    expect(bodyText).toContain('9090290912');
    expect(bodyText).toContain('9902988992');
    expect(bodyText).toContain('1800 425 6708');
    expect(bodyText).not.toContain('कौन सा method कब use करें?');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(faq?.mainEntity?.length).toBe(6);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
  });

  test('/atm-pin/assam-gramin/ cites AGVB Mobile Banking PIN Generation, NFS ATM PIN Change, 1800-180-7777 & omits SMS/IVR HowTo', async ({ page }) => {
    await gotoDom(page, '/atm-pin/assam-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('atm-pin-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('atm-pin-generic-guidance')).toHaveCount(0);
    await expect(page.getByTestId('atm-pin-guide-steps')).toHaveCount(0);

    for (const href of [
      'https://agvb.bank.in/sub-content/banking-product/digital-and-online-banking/mobile-banking',
      'https://agvb.bank.in/menu-content/get-content/services/atm',
      'https://mbs.agvb.bank.in/',
      'https://agvb.bank.in/sub-content/banking-product/digital-and-online-banking/sms-banking',
      'https://agvb.bank.in/menu-content/get-content/others/important-forms',
      'https://agvb.bank.in/',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`).first()).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('Debit Card Hotlist / PIN Generation / Set Limit');
    expect(bodyText).toContain('NFS');
    expect(bodyText).toContain('1800-180-7777');
    expect(bodyText).toContain('9278365450');
    expect(bodyText).toContain('प्रकाशित नहीं');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(faq?.mainEntity?.length).toBe(4);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of ATM_FORBIDDEN) {
      expect(combined, `assam-gramin atm-pin must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/aadhaar-link/up-gramin/ cites upgb.bank.in/base.php NPCI BASE, branch KYC forms, BC AEPS & no online/SMS/ATM seeding', async ({ page }) => {
    await gotoDom(page, '/aadhaar-link/up-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    await expect(page.getByTestId('verified-aadhaar-link-guide')).toBeVisible();
    await expect(page.getByTestId('aadhaar-link-evidence-limits')).toBeVisible();
    await expect(page.getByTestId('aadhaar-fallback-overview')).toHaveCount(0);

    const sourcesBox = page.getByTestId('aadhaar-link-official-sources');
    for (const href of [
      'https://upgb.bank.in/base.php',
      'https://upgb.bank.in/customer.php',
      'https://upgb.bank.in/AEPS.php',
      'https://upgb.bank.in/BHIM-AADHAAR-PAY.php',
      'https://upgb.bank.in/contact_upgb.php',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('aadhaar-link-support-card');
    await expect(supportCard).toBeVisible();
    await expect(supportCard.locator('a[href="tel:1800-180-0225"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('Bharat Aadhaar Seeding Enabler');
    expect(bodyText).toContain('to be enabled');
    expect(bodyText).toContain('Re-KYC');
    expect(bodyText).toContain('AEPS');
    expect(bodyText).toContain('BHIM Aadhaar Pay');
    expect(bodyText).toContain('1800-180-0225');
    expect(bodyText).toContain('1800-102-0304');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(faq?.mainEntity?.length).toBe(6);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
  });

  test('/mini-statement/gujarat-gramin/ cites GGB MConnect, GGB Connect ggbib.ggb.bank.in, balance-only 7829977711 & FAQ Q39 no WhatsApp', async ({ page }) => {
    await gotoDom(page, '/mini-statement/gujarat-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    await expect(page.getByTestId('verified-mini-statement-guide')).toBeVisible();
    await expect(page.getByTestId('mini-statement-evidence-limits')).toBeVisible();

    const sourcesBox = page.getByTestId('mini-statement-official-sources');
    for (const href of [
      'https://ggb.bank.in/',
      'https://www.ggb.bank.in/mconnect.php',
      'https://www.ggb.bank.in/e-banking.php',
      'https://ggbib.ggb.bank.in/',
      'https://www.ggb.bank.in/miss-call-facility.php',
      'https://www.ggb.bank.in/sms-alert.php',
      'https://www.ggb.bank.in/webdata/pdf/FAQ%20for%20Customers%2029-09-2025_Final.pdf',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('GGB MConnect');
    expect(bodyText).toContain('ggbib.ggb.bank.in');
    expect(bodyText).toContain('7829977711');
    expect(bodyText).toContain('WhatsApp Banking will not be available');
    expect(bodyText).toContain('07968271260');
    expect(bodyText).not.toContain('कौन सा method कब use करें?');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(faq?.mainEntity?.length).toBe(6);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
  });

  test('/atm-pin/nainital/ cites Sarvatra CardSafe 11-step Green PIN flow, 1800 180 4031 & omits ATM/SMS/IVR claim', async ({ page }) => {
    await gotoDom(page, '/atm-pin/nainital/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('atm-pin-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('atm-pin-generic-guidance')).toHaveCount(0);
    await expect(guide.getByTestId('atm-pin-guide-steps').locator('li')).toHaveCount(11);

    for (const href of [
      'https://nainitalbank.bank.in/en/debit-card',
      'https://www.nainitalbank.bank.in/',
      'https://nainitalbank.bank.in/en/pages/faq',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`).first()).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('Sarvatra CardSafe');
    expect(bodyText).toContain('1800 180 4031');
    expect(bodyText).toContain('05946 250152');
    expect(bodyText).toContain('atmhelpdesk@nainitalbank.co.in');
    expect(bodyText).toContain('NAINI NEO');
    expect(bodyText).toContain('प्रकाशित नहीं');

    const schemas = await getJsonLdScripts(page);
    const howTo = findSchema(schemas, 'HowTo') as { step: { name: string; text: string }[] };
    expect(howTo?.step?.length).toBe(11);
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(faq?.mainEntity?.length).toBe(4);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of ATM_FORBIDDEN) {
      expect(combined, `nainital atm-pin must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/mini-statement/jio-payments/ cites JioFinance/MyJio App, free email e-statement, Rs 75+GST physical & 1800 890 7070', async ({ page }) => {
    await gotoDom(page, '/mini-statement/jio-payments/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    await expect(page.getByTestId('verified-mini-statement-guide')).toBeVisible();
    await expect(page.getByTestId('mini-statement-evidence-limits')).toBeVisible();

    const sourcesBox = page.getByTestId('mini-statement-official-sources');
    for (const href of [
      'https://www.jiopayments.bank.in/',
      'https://www.jiopayments.bank.in/faqs/',
      'https://www.jiopayments.bank.in/contact-us/',
      'https://www.jiopayments.bank.in/docs/interest-rates-and-service-charges/service-charges-effective-from-1st-february-2026.pdf',
      'https://www.jiopayments.bank.in/docs/terms-and-conditions/jio-payments-bank-tncs/terms-conditions.pdf',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('JioFinance App');
    expect(bodyText).toContain('MyJio App');
    expect(bodyText).toContain('₹75.00');
    expect(bodyText).toContain('1800 890 7070');
    expect(bodyText).toContain('we.care@jiopayments.bank.in');
    expect(bodyText).toContain('Clause 3.6');
    expect(bodyText).not.toContain('कौन सा method कब use करें?');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(faq?.mainEntity?.length).toBe(6);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
  });

  test('/mobile-number-registration/pnb/ cites Customer Request Form Item 10, Q4 FY26 PNB One vs FAQ #17, IBS view-only & 1800 1800', async ({ page }) => {
    await gotoDom(page, '/mobile-number-registration/pnb/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('pnb-registration-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mobile-reg-generic-guidance')).toHaveCount(0);

    for (const href of [
      'https://www.pnb.bank.in/SMS-banking.html',
      'https://pnb.bank.in/Missed-Call.html',
      'https://pnb.bank.in/mobile-banking.html',
      'https://pnb.bank.in/retail-Internet-banking.html',
      'https://pnb.bank.in/pnb-cash-acceptor-cum-atm.html',
      'https://pnb.bank.in/contact-centre.html',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('mobile-reg-support-card');
    await expect(supportCard).toBeVisible();
    await expect(supportCard.locator('a[href="tel:1800-1800"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('Item 10');
    expect(bodyText).toContain('FAQ #17');
    expect(bodyText).toContain('PNB One');
    expect(bodyText).toContain('View registered Mobile Number');
    expect(bodyText).toContain('1800 1800');
    expect(bodyText).toContain('1800 2021');
    expect(bodyText).toContain('120-2490000');

    const schemas = await getJsonLdScripts(page);
    const howTo = findSchema(schemas, 'HowTo') as { step: { name: string; text: string }[] };
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(howTo?.step?.length).toBe(3);
    expect(faq?.mainEntity?.length).toBe(6);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of MOBILE_FORBIDDEN) {
      expect(combined, `pnb mobile-reg must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/atm-pin/himachal-pradesh-gramin/ cites ibanking.hpgb.bank.in pre-login Generate Debit Card PIN, 1800-180-7777 & omits HowTo', async ({ page }) => {
    await gotoDom(page, '/atm-pin/himachal-pradesh-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('atm-pin-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('atm-pin-generic-guidance')).toHaveCount(0);
    await expect(page.getByTestId('atm-pin-guide-steps')).toHaveCount(0);

    for (const href of [
      'https://ibanking.hpgb.bank.in/',
      'https://www.hpgb.bank.in/',
      'http://hpgb.bank.in/assets/uploads/Non-Credit_Service_Charges.pdf',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`).first()).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('Generate Debit Card PIN (existing card holders only)');
    expect(bodyText).toContain('ibanking.hpgb.bank.in');
    expect(bodyText).toContain('1800-180-7777');
    expect(bodyText).toContain('DCPIN');
    expect(bodyText).toContain('प्रकाशित नहीं');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(faq?.mainEntity?.length).toBe(4);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of ATM_FORBIDDEN) {
      expect(combined, `himachal-pradesh-gramin atm-pin must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/mobile-number-registration/gujarat-gramin/ cites base-branch rule, MULTIPURPOSE APPLICATION FORM.pdf & 07968271260', async ({ page }) => {
    await gotoDom(page, '/mobile-number-registration/gujarat-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('gujarat-gramin-registration-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mobile-reg-generic-guidance')).toHaveCount(0);

    for (const href of [
      'https://www.ggb.bank.in/miss-call-facility.php',
      'https://www.ggb.bank.in/sms-alert.php',
      'https://www.ggb.bank.in/mconnect.php',
      'https://www.ggb.bank.in/e-banking.php',
      'https://www.ggb.bank.in/download-form.php',
      'https://www.ggb.bank.in/webdata/pdf/MULTIPURPOSE%20APPLICATION%20FORM.pdf',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('mobile-reg-support-card');
    await expect(supportCard).toBeVisible();
    await expect(supportCard.locator('a[href="tel:07968271260"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('बेस शाखा');
    expect(bodyText).toContain('MULTIPURPOSE APPLICATION FORM.pdf');
    expect(bodyText).toContain('07968271260');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    const howTo = findSchema(schemas, 'HowTo') as { step: { name: string; text: string }[] };
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(howTo?.step?.length).toBe(3);
    expect(faq?.mainEntity?.length).toBe(6);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of MOBILE_FORBIDDEN) {
      expect(combined, `gujarat-gramin mobile-reg must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/atm-pin/gujarat-gramin/ cites Amalgamation FAQ Q22b/Q23 BOB ATM/MB/IB reset, 1800229779, 7397288242 & omits HowTo', async ({ page }) => {
    await gotoDom(page, '/atm-pin/gujarat-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('atm-pin-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('atm-pin-generic-guidance')).toHaveCount(0);
    await expect(page.getByTestId('atm-pin-guide-steps')).toHaveCount(0);

    for (const href of [
      'https://www.ggb.bank.in/webdata/pdf/FAQ%20for%20Customers%2029-09-2025_Final.pdf',
      'https://www.ggb.bank.in/rupay-card.php',
      'https://www.ggb.bank.in/download-form.php',
      'https://www.ggb.bank.in/webdata/pdf/ATM%20CARD%20REQUEST%20FORM%20GGB.pdf',
      'https://www.ggb.bank.in/webdata/pdf/MULTIPURPOSE%20APPLICATION%20FORM.pdf',
      'https://ggb.bank.in/',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`).first()).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('Q22b');
    expect(bodyText).toContain('Q23');
    expect(bodyText).toContain('BOB ATM');
    expect(bodyText).toContain('1800229779');
    expect(bodyText).toContain('BLOCK ALL');
    expect(bodyText).toContain('7397288242');
    expect(bodyText).toContain('07968271260');
    expect(bodyText).toContain('प्रकाशित नहीं');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(faq?.mainEntity?.length).toBe(4);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of ATM_FORBIDDEN) {
      expect(combined, `gujarat-gramin atm-pin must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });

  test('/mini-statement/karnataka-grameena/ cites KGB Connect, 24x7 IVR, DiGi KAGB 10 txns, BC Nil & balance-only 9015800700', async ({ page }) => {
    await gotoDom(page, '/mini-statement/karnataka-grameena/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    await expect(page.getByTestId('verified-mini-statement-guide')).toBeVisible();
    await expect(page.getByTestId('mini-statement-evidence-limits')).toBeVisible();

    const sourcesBox = page.getByTestId('mini-statement-official-sources');
    for (const href of [
      'https://karnatakagb.bank.in/tech-products/mobile-banking',
      'https://karnatakagb.bank.in/ebanking-services/call-centre',
      'https://karnatakagb.bank.in/tech-products/internet-banking',
      'https://karnatakagb.bank.in/tech-products/selfie-account',
      'https://karnatakagb.bank.in/public/download-files/service-charges-2026.pdf',
      'https://karnatakagb.bank.in/ebanking-services/balance-enquiry',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('KGB Connect');
    expect(bodyText).toContain('1800 103 8210');
    expect(bodyText).toContain('1800 102 5250');
    expect(bodyText).toContain('DiGi KAGB');
    expect(bodyText).toContain('10');
    expect(bodyText).toContain('₹6 + GST');
    expect(bodyText).toContain('9015800700');
    expect(bodyText).not.toContain('कौन सा method कब use करें?');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(faq?.mainEntity?.length).toBe(6);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
  });

  test('/mobile-number-registration/iob/ cites Customer Request Form Item 10 (2 working days), IVRS Sr 14/15 & no ATM/IB/App flow', async ({ page }) => {
    await gotoDom(page, '/mobile-number-registration/iob/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('iob-registration-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mobile-reg-generic-guidance')).toHaveCount(0);

    for (const href of [
      'https://www.iob.bank.in/documents/d/guest/customer-request-form',
      'https://www.iob.bank.in/en/contact-centre-information',
      'https://netbanking.iob.bank.in/ibanking/login.do',
      'https://www.iob.bank.in/en/faq-on-upi',
      'https://www.iob.bank.in/en/ATMs-And-PBKs',
      'https://www.iob.bank.in/en/faq-on-internet-banking',
      'https://www.iob.bank.in/en/IOB-Mobile-Banking',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('mobile-reg-support-card');
    await expect(supportCard).toBeVisible();
    await expect(supportCard.locator('a[href="tel:1800-425-4445"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('Item 10');
    expect(bodyText).toContain('2 working days');
    expect(bodyText).toContain('Sr. No. 14');
    expect(bodyText).toContain('Sr. No. 15');
    expect(bodyText).toContain('1800 890 4445');
    expect(bodyText).toContain('1800 425 4445');
    expect(bodyText).toContain('IOB CONNECT');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    const howTo = findSchema(schemas, 'HowTo') as { step: { name: string; text: string }[] };
    const faq = findSchema(schemas, 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(howTo?.step?.length).toBe(3);
    expect(faq?.mainEntity?.length).toBe(6);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of MOBILE_FORBIDDEN) {
      expect(combined, `iob mobile-reg must not claim "${forbidden}"`).not.toContain(forbidden);
    }
  });
});

test.describe('Wave 7 verified official-evidence upgrades (14 remaining fallback leaves)', () => {
  const MOBILE_FORBIDDEN = [
    '24-48 घंटे',
    '48 घंटे',
    'Branch Visit (सबसे reliable',
    'KYC / Mobile Registration form मांगें',
    '"Mobile Registration" या "Other Services"',
    'OTP आएगा — verify करें',
    'Aadhaar card और passbook की copy',
    'SMS आता है → service registration active है',
  ];

  const ATM_FORBIDDEN = [
    'Green PIN ऑनलाइन',
    '4 तरीके हैं',
    'सबसे आसान तरीका net banking है',
    'Green PIN सेवा मुफ़्त है',
    'यह सेवा मुफ़्त है',
    'PIN generation मुफ़्त है',
    'Net banking, ATM, SMS या customer care से Green PIN generate करें',
  ];

  test('/mobile-number-registration/haryana-gramin/ cites hgb.bank.in KYC branch visit, +91-8750711119 & Rohtak Nodal Officer', async ({ page }) => {
    await gotoDom(page, '/mobile-number-registration/haryana-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('haryana-gramin-registration-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mobile-reg-generic-guidance')).toHaveCount(0);

    for (const href of [
      'https://hgb.bank.in/e-services/sms-banking',
      'https://hgb.bank.in/e-services/whatsapp-banking',
      'https://hgb.bank.in/e-services/mobile-banking',
      'https://hgb.bank.in/contact',
      'https://hgb.bank.in/grievance',
      'https://hgb.bank.in/',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('mobile-reg-support-card');
    await expect(supportCard).toBeVisible();
    await expect(supportCard.locator('a[href="tel:1800-180-7777"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('+91-8750711119');
    expect(bodyText).toContain('01/2023');
    expect(bodyText).toContain('21/2024');
    expect(bodyText).toContain('Sameer Chaudhary');
    expect(bodyText).toContain('hgbcomplaints@hgb.bank.in');
    expect(bodyText).toContain('1800 180 7777');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    expect((findSchema(schemas, 'HowTo') as { step?: unknown[] })?.step?.length).toBe(3);
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(5);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of MOBILE_FORBIDDEN) {
      expect(combined).not.toContain(forbidden);
    }
  });

  test('/customer-care/rajasthan-gramin/ cites rgb.bank.in ATM toll-free, 1800-229-779, complaintBox & Nodal Officers', async ({ page }) => {
    await gotoDom(page, '/customer-care/rajasthan-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    await expect(page.getByTestId('customer-care-quick-answer')).toBeVisible();
    const guide = page.getByTestId('verified-customer-care-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('helpline-scope-guidance')).toHaveCount(0);
    await expect(page.getByTestId('customer-care-evidence-limits')).toBeVisible();

    const sourcesBox = page.getByTestId('customer-care-official-sources');
    for (const href of [
      'https://rgb.bank.in/',
      'https://rgb.bank.in/contact-us',
      'https://rgb.bank.in/nodalofficer',
      'https://rgb.bank.in/complaintBox',
      'https://rgb.bank.in/losscard',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('1800-532-7444');
    expect(bodyText).toContain('1800-833-1004');
    expect(bodyText).toContain('1800-123-6230');
    expect(bodyText).toContain('1800-229-779');
    expect(bodyText).toContain('8750187504');
    expect(bodyText).toContain('Sanjeev Kumar');
    expect(bodyText).toContain('gm_vigilance@rmgb.in');
    expect(bodyText).toContain('Abhimanyu Charan');
    expect(bodyText).toContain('cco@rmgb.in');
    expect(bodyText).toContain('Sujaya U Shetty');
    expect(bodyText).toContain('acvo.subsidiary@sbi.co.in');
    expect(bodyText).toContain('Tulsi Tower');
    expect(bodyText).toContain('प्रकाशित नहीं हैं');

    const schemas = await getJsonLdScripts(page);
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(5);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
  });

  test('/customer-care/up-gramin/ cites upgb.bank.in helplines, ATM block, 3-tier CMS escalation & ORBIO 14448', async ({ page }) => {
    await gotoDom(page, '/customer-care/up-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    await expect(page.getByTestId('customer-care-quick-answer')).toBeVisible();
    await expect(page.getByTestId('verified-customer-care-guide')).toBeVisible();
    await expect(page.getByTestId('helpline-scope-guidance')).toHaveCount(0);
    await expect(page.getByTestId('customer-care-evidence-limits')).toBeVisible();

    const sourcesBox = page.getByTestId('customer-care-official-sources');
    for (const href of [
      'https://upgb.bank.in/Important-Contact-Numbers.php',
      'https://upgb.bank.in/cms/complaint.php',
      'https://upgb.bank.in/cms/register-complaint.php',
      'https://upgb.bank.in/contact_upgb.php',
      'https://upgb.bank.in/',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('1800-180-0225');
    expect(bodyText).toContain('1800-102-0304');
    expect(bodyText).toContain('0120-682-5325');
    expect(bodyText).toContain('1800-229-779');
    expect(bodyText).toContain('09323990644');
    expect(bodyText).toContain('9986454440');
    expect(bodyText).toContain('Complaints.HO@upgb.bank.in');
    expect(bodyText).toContain('Cybercell.HO@upgb.bank.in');
    expect(bodyText).toContain('PNO.HO@upgb.bank.in');
    expect(bodyText).toContain('14448');
    expect(bodyText).toContain('Available during Banking hours');

    const schemas = await getJsonLdScripts(page);
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(5);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
  });

  test('/missed-call/boi/ discloses 404 on live bankofindia.bank.in, clarifies CKYC-only 7799022129/7798922219 & cites Omni Neo', async ({ page }) => {
    await gotoDom(page, '/missed-call/boi/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    await expect(page.getByTestId('missed-call-status-disclosure')).toBeVisible();
    await expect(page.getByTestId('missed-call-ckyc-clarification')).toBeVisible();
    await expect(page.getByTestId('verified-missed-call-guide')).toBeVisible();
    await expect(page.getByTestId('missed-call-evidence-limits')).toBeVisible();
    await expect(page.getByTestId('missed-call-support-card')).toBeVisible();

    const sourcesBox = page.getByTestId('missed-call-official-sources');
    for (const href of [
      'https://bankofindia.bank.in/',
      'https://bankofindia.bank.in/customer-care',
      'https://uaibconnect.bankofindia.bank.in/omnineo',
      'https://bankofindia.bank.in/online-services-home',
      'https://bankofindia.bank.in/boi-mobile-omni-neo-bank-app',
      'https://bankofindia.bank.in/mobile-banking-faqs',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('HTTP 404');
    expect(bodyText).toContain('7799022129');
    expect(bodyText).toContain('7798922219');
    expect(bodyText).toContain('CKYC');
    expect(bodyText).toContain('BOI Mobile Omni Neo Bank App');
    expect(bodyText).toContain('uaibconnect.bankofindia.bank.in/omnineo');
    expect(bodyText).toContain('1800 220 229');
    expect(bodyText).toContain('1800 103 1906');
    expect(bodyText).toContain('(022) - 40919191');
    expect(bodyText).toContain('1800 425 1112');
    expect(bodyText).toContain('BOI.Callcentre@bankofindia.bank.in');
    // Zero generic missed-call fallback blocks
    expect(bodyText).not.toContain('यह नंबर क्या-क्या नहीं करता');
    expect(bodyText).not.toContain('कौन-कौन से बैंक मिस्ड कॉल सेवा देते हैं?');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(5);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
  });

  test('/balance-enquiry/bihar-gramin/ cites bgb.bank.in BGB mBanking App, ATMs/Branches, 18001807777 & discloses no missed-call', async ({ page }) => {
    await gotoDom(page, '/balance-enquiry/bihar-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    await expect(page.getByTestId('verified-balance-enquiry-guide')).toBeVisible();
    await expect(page.getByTestId('balance-enquiry-evidence-limits')).toBeVisible();
    await expect(page.getByTestId('balance-enquiry-support-card')).toBeVisible();

    const sourcesBox = page.getByTestId('balance-enquiry-official-sources');
    for (const href of [
      'https://bgb.bank.in/welcome/eservices/12',
      'https://bgb.bank.in/mobile-banking',
      'https://bgb.bank.in/welcome/contact',
      'https://bgb.bank.in/',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('BGB mBanking App');
    expect(bodyText).toContain('CUSTOMER_ID');
    expect(bodyText).toContain('18001807777');
    expect(bodyText).toContain('TOLL FREE NO');
    expect(bodyText).toContain('प्रकाशित नहीं है');
    expect(bodyText).not.toContain('बैलेंस चेक के अन्य तरीके');

    const schemas = await getJsonLdScripts(page);
    expect((findSchema(schemas, 'HowTo') as { step?: unknown[] })?.step?.length).toBe(3);
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(4);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
  });

  test('/mobile-number-registration/jk-bank/ cites jkb.bank.in branch visit, mPay Delight+ Email-only limit & 1800 890 2122', async ({ page }) => {
    await gotoDom(page, '/mobile-number-registration/jk-bank/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('jk-bank-registration-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mobile-reg-generic-guidance')).toHaveCount(0);

    for (const href of [
      'https://www.jkb.bank.in/internet-banking',
      'https://jkb.bank.in/transactions/services/debit-cards',
      'https://jkb.bank.in/mobile-banking',
      'https://jkb.bank.in/contactUs',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('mobile-reg-support-card');
    await expect(supportCard.locator('a[href="tel:1800-890-2122"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('mPay Delight+');
    expect(bodyText).toContain('Email Update');
    expect(bodyText).toContain('1800 890 2122');
    expect(bodyText).toContain('jkbcustomercare@jkbmail.com');
    expect(bodyText).toContain('+91-194-2713333');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    expect((findSchema(schemas, 'HowTo') as { step?: unknown[] })?.step?.length).toBe(3);
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(5);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of MOBILE_FORBIDDEN) {
      expect(combined).not.toContain(forbidden);
    }
  });

  test('/mobile-number-registration/uttarakhand-gramin/ cites ukgb.bank.in forms, 0135-2710660, 9212005002 & discloses no self-service', async ({ page }) => {
    await gotoDom(page, '/mobile-number-registration/uttarakhand-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('uttarakhand-gramin-registration-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mobile-reg-generic-guidance')).toHaveCount(0);

    for (const href of [
      'https://ukgb.bank.in/forms',
      'https://ukgb.bank.in/contact',
      'https://ukgb.bank.in/services/missed-call-alerts',
      'https://ukgb.bank.in/services/sms-alerts',
      'https://ukgb.bank.in/mobile-banking',
      'https://ukgb.bank.in/services/internet-banking',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('KYC-FORM');
    expect(bodyText).toContain('RE-KYC-FORM');
    expect(bodyText).toContain('0135-2710660');
    expect(bodyText).toContain('info@ukgb.bank.in');
    expect(bodyText).toContain('9212005002');
    expect(bodyText).toContain('1800-532-7444');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    expect((findSchema(schemas, 'HowTo') as { step?: unknown[] })?.step?.length).toBe(3);
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(5);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of MOBILE_FORBIDDEN) {
      expect(combined).not.toContain(forbidden);
    }
  });

  test('/atm-pin/jk-bank/ cites jkb.bank.in 2-step ATM Green PIN, mPay Delight+ TPIN flow & excludes IB/IVR', async ({ page }) => {
    await gotoDom(page, '/atm-pin/jk-bank/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('atm-pin-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('atm-pin-generic-guidance')).toHaveCount(0);
    await expect(guide.getByTestId('atm-pin-guide-steps').locator('li')).toHaveCount(2);

    for (const href of [
      'https://jkb.bank.in/transactions/services/debit-cards',
      'https://jkb.bank.in/mobile-banking',
      'https://jkb.bank.in/contactUs',
      'https://www.jkbank.com/pdfs/policy/IVR_Functionality.pdf',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`).first()).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('Generate OTP');
    expect(bodyText).toContain('Validate OTP');
    expect(bodyText).toContain('mPay Delight+');
    expect(bodyText).toContain('Set/Reset PIN');
    expect(bodyText).toContain('TPIN');
    expect(bodyText).toContain('1800 890 2122');
    expect(bodyText).toContain('1800-890-2922');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    expect((findSchema(schemas, 'HowTo') as { step?: unknown[] })?.step?.length).toBe(2);
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(4);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of ATM_FORBIDDEN) {
      expect(combined).not.toContain(forbidden);
    }
  });

  test('/atm-pin/chhattisgarh-rajya/ cites cgb.bank.in M-Tej & IB Green PIN, 1800-233-2300 & omits HowTo', async ({ page }) => {
    await gotoDom(page, '/atm-pin/chhattisgarh-rajya/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('atm-pin-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('atm-pin-generic-guidance')).toHaveCount(0);
    await expect(page.getByTestId('atm-pin-guide-steps')).toHaveCount(0);

    for (const href of [
      'https://cgb.bank.in/Home/Page/IT',
      'https://cgb.bank.in/Home/Page/Download',
      'https://cgb.bank.in/',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`).first()).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('M-Tej');
    expect(bodyText).toContain('Green PIN Generation');
    expect(bodyText).toContain('1800-233-2300');
    expect(bodyText).toContain('1800 123 6230');
    expect(bodyText).toContain('care@cgb.bank.in');
    expect(bodyText).toContain('प्रकाशित नहीं');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(4);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of ATM_FORBIDDEN) {
      expect(combined).not.toContain(forbidden);
    }
  });

  test('/atm-pin/uttarakhand-gramin/ cites ukgb.bank.in RuPay card, UGB App, Annual Report FY25-26 & omits HowTo', async ({ page }) => {
    await gotoDom(page, '/atm-pin/uttarakhand-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('atm-pin-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('atm-pin-generic-guidance')).toHaveCount(0);
    await expect(page.getByTestId('atm-pin-guide-steps')).toHaveCount(0);

    for (const href of [
      'https://ukgb.bank.in/personal/cards/rupay-debit-card',
      'https://ukgb.bank.in/',
      'https://ukgb.bank.in/mobile-banking',
      'https://ukgb.bank.in/services/internet-banking',
      'https://ukgb.bank.in/contact',
      'https://ukgb.bank.in/docs/AnnualReportFY25-26_UttarakhandGraminBank1-61-90.pdf',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`).first()).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('UGB Mobile App');
    expect(bodyText).toContain('inb.ukgb.bank.in/OnlineUTGB/');
    expect(bodyText).toContain('Annual Report FY25-26');
    expect(bodyText).toContain('1800-532-7444');
    expect(bodyText).toContain('0135-2710660');
    expect(bodyText).toContain('info@ukgb.bank.in');
    expect(bodyText).toContain('प्रकाशित नहीं हैं');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(4);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of ATM_FORBIDDEN) {
      expect(combined).not.toContain(forbidden);
    }
  });

  test('/net-banking/cosmos/ cites CosmoNet online.cosmos.bank.in, Form Center, Launching soon Self Onboarding & 1800 233 0234', async ({ page }) => {
    await gotoDom(page, '/net-banking/cosmos/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    await expect(page.getByTestId('verified-net-banking-guide')).toBeVisible();
    await expect(page.getByTestId('net-banking-generic-guidance')).toHaveCount(0);
    await expect(page.getByTestId('net-banking-evidence-limits')).toBeVisible();

    const sourcesBox = page.getByTestId('net-banking-official-sources');
    for (const href of [
      'https://cosmos.bank.in/',
      'https://www.cosmos.bank.in/product-services-details?id=6',
      'https://www.cosmos.bank.in/product-services-details?id=7',
      'https://www.cosmos.bank.in/product-services-details?id=30',
      'https://www.cosmos.bank.in/form-center',
      'https://www.cosmos.bank.in/contact-us',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('CosmoNet');
    expect(bodyText).toContain('online.cosmos.bank.in/RetailCorporate/#/login/retailcorporate');
    expect(bodyText).toContain('ebanking Services Final Approval Form');
    expect(bodyText).toContain('Launching soon');
    expect(bodyText).toContain('1800 233 0234');
    expect(bodyText).toContain('+91-20-67086708');
    expect(bodyText).toContain('ibhelp@cosmosbank.in');
    expect(bodyText).toContain('1800-233-3583');

    const schemas = await getJsonLdScripts(page);
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(5);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(155);
  });

  test('/sms-banking/chhattisgarh-rajya/ cites cgb.bank.in Push SMS Policy §4.5.1, M-Tej, 9289221579 & discloses no pull keywords', async ({ page }) => {
    await gotoDom(page, '/sms-banking/chhattisgarh-rajya/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    await expect(page.getByTestId('sms-banking-quick-answer')).toBeVisible();
    await expect(page.getByTestId('verified-sms-banking-guide')).toBeVisible();
    await expect(page.getByTestId('sms-banking-evidence-limits')).toBeVisible();

    const sourcesBox = page.getByTestId('sms-banking-official-sources');
    for (const href of [
      'https://cgb.bank.in/',
      'https://cgb.bank.in/Home/Page/IT',
      'https://cgb.bank.in/Home/Page/Privacy-Policy',
      'https://cgb.bank.in/assets/csp.pdf',
      'https://cgb.bank.in/assets/AB2324.pdf',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('§4.5.1');
    expect(bodyText).toContain('push SMS alerts');
    expect(bodyText).toContain('M-Tej');
    expect(bodyText).toContain('9289221579');
    expect(bodyText).toContain('1800-233-2300');
    expect(bodyText).toContain('care@cgb.bank.in');
    expect(bodyText).toContain('registered mobile');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(5);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
  });

  test('/mobile-number-registration/maharashtra/ cites BoM Customer Request Form Item 10 (2 working days), Zen Lyfe/Mahamobile Plus & 1800-233-4526', async ({ page }) => {
    await gotoDom(page, '/mobile-number-registration/maharashtra/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('maharashtra-registration-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mobile-reg-generic-guidance')).toHaveCount(0);

    for (const href of [
      'https://bankofmaharashtra.bank.in/writereaddata/documentlibrary/f67abcd8-6314-4b8f-a0af-7147293075fa.pdf',
      'https://bankofmaharashtra.bank.in/zen-lyfe',
      'https://bankofmaharashtra.bank.in/mahabankcares-covid-19',
      'https://bankofmaharashtra.bank.in/internet-banking',
      'https://bankofmaharashtra.bank.in/smsalert/sms_alert.aspx',
      'https://bankofmaharashtra.bank.in/toll-free-numbers',
      'https://bankofmaharashtra.bank.in/contact-us',
      'https://bankofmaharashtra.bank.in/',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('mobile-reg-support-card');
    await expect(supportCard.locator('a[href="tel:1800-233-4526"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('Item 10');
    expect(bodyText).toContain('2 working days');
    expect(bodyText).toContain('Zen Lyfe');
    expect(bodyText).toContain('Mahamobile Plus');
    expect(bodyText).toContain('Mahaconnect');
    expect(bodyText).toContain('1800-233-4526');
    expect(bodyText).toContain('1800-102-2636');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    expect((findSchema(schemas, 'HowTo') as { step?: unknown[] })?.step?.length).toBe(3);
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(5);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of MOBILE_FORBIDDEN) {
      expect(combined).not.toContain(forbidden);
    }
  });

  test('/atm-pin/mp-gramin/ cites mpgb.bank.in cards.php, MPGB_ATM.pdf, 1800 233 6295, 1800 425 1112 & omits HowTo', async ({ page }) => {
    await gotoDom(page, '/atm-pin/mp-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('atm-pin-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('atm-pin-generic-guidance')).toHaveCount(0);
    await expect(page.getByTestId('atm-pin-guide-steps')).toHaveCount(0);

    for (const href of [
      'https://mpgb.bank.in/cards.php',
      'https://mpgb.bank.in/',
      'https://mpgb.bank.in/contactus.php',
      'https://mpgb.bank.in/index.php?amg=1',
      'https://mpgb.bank.in/downloads/MPGB_ATM.pdf',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`).first()).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('1800 233 6295');
    expect(bodyText).toContain('(0731) 244 5333');
    expect(bodyText).toContain('1800 123 3313');
    expect(bodyText).toContain('1800 425 1112');
    expect(bodyText).toContain('helpline@mpgb.bank.in');
    expect(bodyText).toContain('प्रकाशित नहीं हैं');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(4);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of ATM_FORBIDDEN) {
      expect(combined).not.toContain(forbidden);
    }
  });
});

test.describe('verified official-evidence upgrades wave 8 — grand finale (final 13 leaves -> 0 generic fallbacks)', () => {
  const MOBILE_FORBIDDEN = [
    '24-48 घंटे',
    '48 घंटे',
    'Branch Visit (सबसे reliable',
    'KYC / Mobile Registration form मांगें',
    '"Mobile Registration" या "Other Services"',
    'OTP आएगा — verify करें',
    'Aadhaar card और passbook की copy',
  ];
  const ATM_FORBIDDEN = [
    'Green PIN ऑनलाइन',
    '4 तरीके हैं',
    'सबसे आसान तरीका net banking है',
    'Green PIN सेवा मुफ़्त है',
    'यह सेवा मुफ़्त है',
    'PIN generation मुफ़्त है',
    'Net banking, ATM, SMS या customer care से Green PIN generate करें',
  ];

  test('/mini-statement/baroda-up-gramin/ documents UPGB 2025-05-01 amalgamation, ibanking.upgb.bank.in, M-Tarang & balance-only 9986454440', async ({ page }) => {
    await gotoDom(page, '/mini-statement/baroda-up-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    await expect(page.getByTestId('verified-mini-statement-guide')).toBeVisible();
    await expect(page.getByTestId('mini-statement-evidence-limits')).toBeVisible();
    await expect(page.locator('h2', { hasText: 'Official Mini Statement Methods' })).toHaveCount(0);

    const sourcesBox = page.getByTestId('mini-statement-official-sources');
    for (const href of [
      'https://upgb.bank.in/',
      'https://ibanking.upgb.bank.in/',
      'https://upgb.bank.in/internet-banking.php',
      'https://upgb.bank.in/mobile-banking.php',
      'https://upgb.bank.in/Miss-Call-Facility.php',
      'https://upgb.bank.in/debit-card.php',
      'https://upgb.bank.in/contact_upgb.php',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('CG-DL-E-07042025-262329');
    expect(bodyText).toContain('ibanking.upgb.bank.in');
    expect(bodyText).toContain('UPGB M-Tarang');
    expect(bodyText).toContain('9986454440');
    expect(bodyText).toContain('1800-180-0225');
    expect(bodyText).toContain('1800-102-0304');
    expect(bodyText).toContain('WhatsApp Banking');
    expect(bodyText).toContain('dedicated mini-statement missed-call number verified नहीं है');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(5);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
  });

  test('/atm-pin/punjab-gramin/ cites pgb.bank.in & mbs.pgb.bank.in 2-step SMS/PNB ATM/App Green PIN (72h OTP) & 1800-180-7777', async ({ page }) => {
    await gotoDom(page, '/atm-pin/punjab-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('atm-pin-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('atm-pin-generic-guidance')).toHaveCount(0);
    await expect(guide.getByTestId('atm-pin-guide-steps').locator('li')).toHaveCount(2);

    for (const href of [
      'https://pgb.bank.in/e-services/green-pin',
      'https://mbs.pgb.bank.in/',
      'https://pgb.bank.in/greenpin/',
      'https://pgb.bank.in/e-services/sms-banking',
      'https://pgb.bank.in/support',
      'https://pgb.bank.in/customer-care/',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`).first()).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('DCPIN');
    expect(bodyText).toContain('8512011115');
    expect(bodyText).toContain('72 घंटे');
    expect(bodyText).toContain('PNB ATM');
    expect(bodyText).toContain('mbs.pgb.bank.in');
    expect(bodyText).toContain('1800-180-7777');
    expect(bodyText).toContain('01822-230237');
    expect(bodyText).toContain('CrowdSec');

    const schemas = await getJsonLdScripts(page);
    expect((findSchema(schemas, 'HowTo') as { step?: unknown[] })?.step?.length).toBe(2);
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(4);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of ATM_FORBIDDEN) {
      expect(combined).not.toContain(forbidden);
    }
  });

  test('/aadhaar-link/maharashtra-gramin/ cites mahagramin.bank.in/dbt, S.O. 1631(E), UIDAI status portal & 0240-2590050', async ({ page }) => {
    await gotoDom(page, '/aadhaar-link/maharashtra-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    await expect(page.getByTestId('aadhaar-link-quick-answer')).toBeVisible();
    await expect(page.getByTestId('aadhaar-link-amalgamation-notice')).toBeVisible();
    await expect(page.getByTestId('verified-aadhaar-link-guide')).toBeVisible();
    await expect(page.getByTestId('aadhaar-link-evidence-limits')).toBeVisible();
    await expect(page.getByTestId('aadhaar-fallback-overview')).toHaveCount(0);

    const sourcesBox = page.getByTestId('aadhaar-link-official-sources');
    for (const href of [
      'https://www.mahagramin.bank.in/dbt',
      'https://www.mahagramin.bank.in/',
      'https://www.mahagramin.bank.in/contact',
      'https://www.mahagramin.bank.in/head-office',
      'https://www.mahagramin.bank.in/writereaddata/doclibrary/06980aa0-582b-48e1-9dcc-ed1d8ffd2d91.pdf',
      'https://myaadhaar.uidai.gov.in/bank-seeding-status/en',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('aadhaar-link-support-card');
    await expect(supportCard.locator('a[href="tel:0240-2590050"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('S.O. 1631(E)');
    expect(bodyText).toContain('APBS');
    expect(bodyText).toContain('0240-2590050');
    expect(bodyText).toContain('crm@mahagramin.bank.in');
    expect(bodyText).toContain('myaadhaar.uidai.gov.in/bank-seeding-status/en');
    expect(bodyText).toContain('प्रकाशित नहीं हैं');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(6);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
  });

  test('/mobile-number-registration/ippb/ cites ippbonline.bank.in branches, 1.36L+ Post Offices, Doorstep T&C §4.23, CELC ₹75 & 155299', async ({ page }) => {
    await gotoDom(page, '/mobile-number-registration/ippb/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('ippb-registration-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mobile-reg-generic-guidance')).toHaveCount(0);

    for (const href of [
      'https://ippbonline.bank.in/',
      'https://ippbonline.bank.in/web/ippb/doorstep-banking',
      'https://ippbonline.bank.in/web/ippb/tnc/mb',
      'https://ippbonline.bank.in/web/ippb/celc-service',
      'https://ippbonline.bank.in/web/ippb/phone-banking1',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('mobile-reg-support-card');
    await expect(supportCard.locator('a[href="tel:155299"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('1,36,000+');
    expect(bodyText).toContain('Doorstep Banking');
    expect(bodyText).toContain('§4.23');
    expect(bodyText).toContain('CELC');
    expect(bodyText).toContain('₹75');
    expect(bodyText).toContain('155299');
    expect(bodyText).toContain('033-22029000');
    expect(bodyText).toContain('1800-425-8900');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    expect((findSchema(schemas, 'HowTo') as { step?: unknown[] })?.step?.length).toBe(3);
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(5);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of MOBILE_FORBIDDEN) {
      expect(combined).not.toContain(forbidden);
    }
  });

  test('/mobile-number-registration/idbi/ cites idbi.bank.in Miscellaneous Request Form, NRI Insta Online, MBREG 9560853000 scope & 1800-209-4324', async ({ page }) => {
    await gotoDom(page, '/mobile-number-registration/idbi/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('idbi-registration-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('mobile-reg-generic-guidance')).toHaveCount(0);

    for (const href of [
      'https://www.idbi.bank.in/how-do-i.aspx',
      'https://www.idbi.bank.in/idbi-bank-mobile-banking-faq.aspx',
      'https://www.idbi.bank.in/credit-card-faq.aspx',
      'https://www.idbi.bank.in/pdf/Insta-Request-Internet.pdf',
      'https://www.idbi.bank.in/pdf/Mobile-banking-manual.pdf',
      'https://www.idbi.bank.in/idbi-bank-customer-care-services.aspx',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('mobile-reg-support-card');
    await expect(supportCard.locator('a[href="tel:1800-209-4324"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('Miscellaneous Request Form');
    expect(bodyText).toContain('nri.idbibank.co.in/instaonline/nricustomer');
    expect(bodyText).toContain('MBREG');
    expect(bodyText).toContain('9560853000');
    expect(bodyText).toContain('1800-209-4324');
    expect(bodyText).toContain('1800-22-1070');
    expect(bodyText).toContain('Email ID');
    expect(bodyText).toContain('1800-209-4321');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    expect((findSchema(schemas, 'HowTo') as { step?: unknown[] })?.step?.length).toBe(3);
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(5);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of MOBILE_FORBIDDEN) {
      expect(combined).not.toContain(forbidden);
    }
  });

  test('/sms-banking/rajasthan-gramin/ cites rgb.bank.in ONRF->9257044793, ₹15+GST/quarter, clarifies 8750187504 is WhatsApp & discloses no pull keywords', async ({ page }) => {
    await gotoDom(page, '/sms-banking/rajasthan-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    await expect(page.getByTestId('sms-banking-quick-answer')).toBeVisible();
    await expect(page.getByTestId('verified-sms-banking-guide')).toBeVisible();
    await expect(page.getByTestId('sms-banking-evidence-limits')).toBeVisible();

    const sourcesBox = page.getByTestId('sms-banking-official-sources');
    for (const href of [
      'https://rgb.bank.in/',
      'https://rgb.bank.in/Documents/servicecharges.pdf',
      'https://rgb.bank.in/mobile-solutions',
      'https://rgb.bank.in/internet-banking',
      'https://rgb.bank.in/atm',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('ONRF');
    expect(bodyText).toContain('9257044793');
    expect(bodyText).toContain('8750187504');
    expect(bodyText).toContain('WhatsApp Banking');
    expect(bodyText).toContain('₹15/- + GST');
    expect(bodyText).toContain('registered mobile');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(5);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
  });

  test('/balance-enquiry/mp-gramin/ cites mpgb.bank.in 8010968293, mpgbib.mpgb.bank.in, Citizen Charter & helplines 1800 233 6295 / 1800 123 3313', async ({ page }) => {
    await gotoDom(page, '/balance-enquiry/mp-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    await expect(page.getByTestId('verified-balance-enquiry-guide')).toBeVisible();
    await expect(page.getByTestId('balance-enquiry-evidence-limits')).toBeVisible();

    const sourcesBox = page.getByTestId('balance-enquiry-official-sources');
    for (const href of [
      'https://mpgb.bank.in/',
      'https://mpgb.bank.in/index.php',
      'https://mpgb.bank.in/inner-pages/activate_deaf_acc.pdf',
      'https://mpgbib.mpgb.bank.in/',
      'https://mpgb.bank.in/downloads/Retail%20e-Banking%20Form.pdf',
      'https://mpgb.bank.in/downloads/Citizen_Charter_File_30-05-2026.pdf',
      'https://mpgb.bank.in/cards.php',
      'https://mpgb.bank.in/contactus.php',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const supportCard = page.getByTestId('balance-enquiry-support-card');
    await expect(supportCard.locator('a[href="tel:1800-233-6295"]')).toBeVisible();

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('8010968293');
    expect(bodyText).toContain('mpgbib.mpgb.bank.in');
    expect(bodyText).toContain('1800 233 6295');
    expect(bodyText).toContain('1800 123 3313');
    expect(bodyText).toContain('Passbook');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    expect((findSchema(schemas, 'HowTo') as { step?: unknown[] })?.step?.length).toBe(4);
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(4);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
  });

  test('/sms-banking/mp-gramin/ discloses no dedicated SMS banking page/keywords while citing 8010968293, mpgbib.mpgb.bank.in & 1800 233 6295', async ({ page }) => {
    await gotoDom(page, '/sms-banking/mp-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    await expect(page.getByTestId('sms-banking-quick-answer')).toBeVisible();
    await expect(page.getByTestId('verified-sms-banking-guide')).toBeVisible();
    await expect(page.getByTestId('sms-banking-evidence-limits')).toBeVisible();

    const sourcesBox = page.getByTestId('sms-banking-official-sources');
    for (const href of [
      'https://mpgb.bank.in/index.php',
      'https://mpgb.bank.in/inner-pages/activate_deaf_acc.pdf',
      'https://mpgb.bank.in/downloads/Citizen_Charter_File_30-05-2026.pdf',
      'https://mpgbib.mpgb.bank.in/',
      'https://mpgb.bank.in/contactus.php',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('8010968293');
    expect(bodyText).toContain('mpgbib.mpgb.bank.in');
    expect(bodyText).toContain('1800 233 6295');
    expect(bodyText).toContain('1800 123 3313');
    expect(bodyText).toContain('registered mobile');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(5);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(155);
    expect(description).toContain('8010968293');
    expect(description).toContain('missed call');
  });

  test('/customer-care/bihar-gramin/ cites bgb.bank.in 18001807777, /complain, Complaints@bgb.bank.in & 2-level -> RBI Ombudsman escalation', async ({ page }) => {
    await gotoDom(page, '/customer-care/bihar-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    await expect(page.getByTestId('customer-care-quick-answer')).toBeVisible();
    await expect(page.getByTestId('verified-customer-care-guide')).toBeVisible();
    await expect(page.getByTestId('customer-care-evidence-limits')).toBeVisible();
    await expect(page.getByTestId('helpline-scope-guidance')).toHaveCount(0);

    const sourcesBox = page.getByTestId('customer-care-official-sources');
    for (const href of [
      'https://bgb.bank.in/contact',
      'https://bgb.bank.in/complain',
      'https://bgb.bank.in/complaint-status',
      'https://bgb.bank.in/public/uploads/all/179006409139.1032227366IMG_8085.png',
      'https://cms.rbi.org.in',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('18001807777');
    expect(bodyText).toContain('Complaints@bgb.bank.in');
    expect(bodyText).toContain('bgb.bank.in/complain');
    expect(bodyText).toContain('bgb.bank.in/complaint-status');
    expect(bodyText).toContain('7 दिनों');
    expect(bodyText).toContain('cms.rbi.org.in');
    expect(bodyText).toContain('Patna-800030');
    expect(bodyText).toContain('प्रकाशित नहीं');

    const schemas = await getJsonLdScripts(page);
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(5);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
  });

  test('/mini-statement/bihar-gramin/ cites bgb.bank.in BGB mBanking App, RuPay/PMJDY ATM (incl. PNB ATMs) & Passbook; discloses no missed-call/SMS', async ({ page }) => {
    await gotoDom(page, '/mini-statement/bihar-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    await expect(page.getByTestId('verified-mini-statement-guide')).toBeVisible();
    await expect(page.getByTestId('mini-statement-evidence-limits')).toBeVisible();
    await expect(page.locator('h2', { hasText: 'Official Mini Statement Methods' })).toHaveCount(0);

    const sourcesBox = page.getByTestId('mini-statement-official-sources');
    for (const href of [
      'https://bgb.bank.in/mobile-banking',
      'https://bgb.bank.in/rupay-debit-card',
      'https://bgb.bank.in/pmjdy-debit-card',
      'https://bgb.bank.in/saving-deposit',
      'https://bgb.bank.in/contact',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('BGB mBanking App');
    expect(bodyText).toContain('CUSTOMER_ID');
    expect(bodyText).toContain('PNB ATMs');
    expect(bodyText).toContain('Passbook');
    expect(bodyText).toContain('18001807777');
    expect(bodyText).toContain('dedicated mini-statement missed-call number verified नहीं है');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(5);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
  });

  test('/mini-statement/airtel-payments/ cites airtelpayments.bank.in Thanks App, *400#, AePS BC, ATM/mATM ₹9+GST, 9971199711 & 1800-23400', async ({ page }) => {
    await gotoDom(page, '/mini-statement/airtel-payments/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    await expect(page.getByTestId('verified-mini-statement-guide')).toBeVisible();
    await expect(page.getByTestId('mini-statement-evidence-limits')).toBeVisible();
    await expect(page.locator('h2', { hasText: 'Official Mini Statement Methods' })).toHaveCount(0);

    const sourcesBox = page.getByTestId('mini-statement-official-sources');
    for (const href of [
      'https://www.airtelpayments.bank.in/static/mobile-banking-policy',
      'https://www.airtelpayments.bank.in/static/terms-conditions/transit-card',
      'https://www.airtelpayments.bank.in/frequently-asked-questions/aeps',
      'https://www.airtelpayments.bank.in/frequently-asked-questions/savings-account',
      'https://www.airtelpayments.bank.in/frequently-asked-questions/customer-care',
      'https://www.airtel.in/bank/bankoffers/apb_faq/questions.html',
    ]) {
      await expect(sourcesBox.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('Airtel Thanks App');
    expect(bodyText).toContain('*400#');
    expect(bodyText).toContain('AePS');
    expect(bodyText).toContain('₹9 + GST');
    expect(bodyText).toContain('9971199711');
    expect(bodyText).toContain('1800-23400');
    expect(bodyText).toContain('8800688006');
    expect(bodyText).toContain('1800-103-4400');
    expect(bodyText).toContain('dedicated mini-statement missed-call number verified नहीं है');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(5);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
  });

  test('/atm-pin/baroda-up-gramin/ documents UPGB amalgamation, upgb.bank.in/faq.php Q12 channels, 1800-180-0225 & omits HowTo', async ({ page }) => {
    await gotoDom(page, '/atm-pin/baroda-up-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('atm-pin-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('atm-pin-generic-guidance')).toHaveCount(0);
    await expect(page.getByTestId('atm-pin-guide-steps')).toHaveCount(0);
    await expect(page.getByTestId('atm-pin-context-note')).toBeVisible();

    for (const href of [
      'https://upgb.bank.in/faq.php',
      'https://upgb.bank.in/debit-card.php',
      'https://upgb.bank.in/mobile-banking.php',
      'https://upgb.bank.in/',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`).first()).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('CG-DL-E-07042025-262329');
    expect(bodyText).toContain('BARB0BUPGBX');
    expect(bodyText).toContain('UPGB M-Tarang');
    expect(bodyText).toContain('1800-180-0225');
    expect(bodyText).toContain('1800-102-0304');
    expect(bodyText).toContain('1800-180-7700');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(4);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of ATM_FORBIDDEN) {
      expect(combined).not.toContain(forbidden);
    }
  });

  test('/atm-pin/maharashtra-gramin/ cites mahagramin.bank.in/rupay-debit-cards, RuPay ATM/Branch rule, hotlist 18005327444 & omits HowTo', async ({ page }) => {
    await gotoDom(page, '/atm-pin/maharashtra-gramin/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');

    const guide = page.getByTestId('atm-pin-guide');
    await expect(guide).toBeVisible();
    await expect(page.getByTestId('atm-pin-generic-guidance')).toHaveCount(0);
    await expect(page.getByTestId('atm-pin-guide-steps')).toHaveCount(0);

    for (const href of [
      'https://www.mahagramin.bank.in/rupay-debit-cards',
      'https://www.mahagramin.bank.in/',
    ]) {
      await expect(guide.locator(`a[href="${href}"]`).first()).toBeVisible();
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('RuPay');
    expect(bodyText).toContain('18005327444');
    expect(bodyText).toContain('18008331004');
    expect(bodyText).toContain('18001236230');
    expect(bodyText).toContain('0240-2590050');
    expect(bodyText).toContain('crm@mahagramin.bank.in');
    expect(bodyText).toContain('9549224443');
    expect(bodyText).toContain('प्रकाशित नहीं है');

    const schemas = await getJsonLdScripts(page);
    expect(findSchema(schemas, 'HowTo')).toBeFalsy();
    expect((findSchema(schemas, 'FAQPage') as { mainEntity?: unknown[] })?.mainEntity?.length).toBe(4);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(165);
    const combined = `${bodyText} ${JSON.stringify(schemas)} ${description}`;
    for (const forbidden of ATM_FORBIDDEN) {
      expect(combined).not.toContain(forbidden);
    }
  });
});
