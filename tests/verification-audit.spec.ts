import { test, expect } from './fixtures';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { banks } from '../src/data/banks';

/**
 * Regression test for the 2026-07-20 verification audit.
 *
 * The top-20 bank pages by GSC impressions were audited against official
 * bank websites and 3+ independent aggregators. This test ensures:
 *   1. All audited banks have provenance fields (verificationSource, lastVerified)
 *   2. The Axis Bank correction (8422992272 → 18004195959) is not reverted
 *   3. All audited banks have valid HTTPS official-source URLs
 *   4. Verified records have supporting provenance
 */

const AUDITED_SLUGS = [
  'boi', 'psb', 'baroda-up-gramin', 'canara', 'punjab-gramin',
  'bandhan', 'sbi', 'indusind', 'axis', 'kvb',
  'baroda-rajasthan', 'idfc-first', 'rbl', 'icici', 'maharashtra',
  'cosmos', 'pnb', 'utkarsh-sfb', 'yes-bank', 'airtel-payments',
] as const;

// Expected numbers for the audited set — these must not change without a
// documented correction in the audit receipt (docs/audits/bank-verification-2026-07-20.md).
const EXPECTED_NUMBERS: Record<string, string> = {
  boi: '9811255430',
  psb: '7039035156',
  'baroda-up-gramin': '9986454440',
  canara: '8886610360',
  'punjab-gramin': '18001807777',
  bandhan: '9223008666',
  sbi: '09223766666',
  indusind: '18002741000',
  axis: '18004195959', // CORRECTED 2026-07-20 from 8422992272
  kvb: '09266292666',
  'baroda-rajasthan': '8880094411',
  'idfc-first': '18002700720',
  rbl: '18004190610',
  icici: '9594612612',
  maharashtra: '9833335555',
  cosmos: '9029013793',
  pnb: '9264092640',
  'utkarsh-sfb': '18001239878',
  'yes-bank': '9223920000',
  'airtel-payments': '8800688006',
};

test.describe('2026-07-20 verification audit regression', () => {
  const auditedBanks = banks.filter(b => AUDITED_SLUGS.includes(b.slug as typeof AUDITED_SLUGS[number]));

  test('all 20 audited banks are present in the dataset', () => {
    expect(auditedBanks.length).toBe(20);
    const foundSlugs = new Set(auditedBanks.map(b => b.slug));
    for (const slug of AUDITED_SLUGS) {
      expect(foundSlugs.has(slug), `Missing audited bank: ${slug}`).toBe(true);
    }
  });

  test('all audited banks have verificationSource and lastVerified', () => {
    for (const bank of auditedBanks) {
      expect(bank.verificationSource, `${bank.slug} missing verificationSource`).toBeTruthy();
      expect(bank.lastVerified, `${bank.slug} missing lastVerified`).toBeTruthy();
      // lastVerified must be a valid ISO date
      expect(bank.lastVerified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  test('all audited banks have valid HTTPS official-source URLs', () => {
    for (const bank of auditedBanks) {
      expect(bank.website, `${bank.slug} missing website`).toBeTruthy();
      expect(bank.website.startsWith('https://'), `${bank.slug} website not HTTPS: ${bank.website}`).toBe(true);
    }
  });

  test('verified records have supporting provenance', () => {
    for (const bank of auditedBanks) {
      if (bank.verified) {
        expect(bank.verificationSource, `${bank.slug} is verified but has no verificationSource`).toBeTruthy();
        expect(bank.lastVerified, `${bank.slug} is verified but has no lastVerified`).toBeTruthy();
      }
    }
  });

  test('expected numbers match the audited values (no silent regressions)', () => {
    for (const bank of auditedBanks) {
      const expected = EXPECTED_NUMBERS[bank.slug];
      if (expected) {
        expect(bank.missedCall, `${bank.slug} missedCall changed from audited value`).toBe(expected);
      }
    }
  });

  test('Axis Bank correction is not reverted (8422992272 must not reappear)', () => {
    const axis = banks.find(b => b.slug === 'axis');
    expect(axis).toBeDefined();
    expect(axis!.missedCall).toBe('18004195959');
    expect(axis!.missedCall).not.toBe('8422992272');
    // The old wrong number must not appear anywhere in the axis record
    expect(axis!.notes).not.toContain('8422992272');
    expect(axis!.notes).toContain('axis.bank.in');
  });

  test('Punjab & Sind Bank uses the current official customer-care number', () => {
    const psb = banks.find(b => b.slug === 'psb');
    expect(psb).toBeDefined();
    expect(psb!.customerCare).toBe('1800-419-8300');
    expect(psb!.website).toBe('https://punjabandsind.bank.in');
    expect(psb!.verificationSource).toContain('https://punjabandsind.bank.in/');
  });

  test('Punjab Gramin Bank points to its current official .bank.in domain', () => {
    const pgb = banks.find(b => b.slug === 'punjab-gramin');
    expect(pgb).toBeDefined();
    expect(pgb!.website).toBe('https://pgb.bank.in');
    expect(pgb!.verificationSource).toContain('pgb.bank.in');
  });

  test('Wave 11: baroda-rajasthan replaces hijacked brkgb.com with rgb.bank.in and 4 flagship banks cite live .bank.in sources', () => {
    const brkgb = banks.find(b => b.slug === 'baroda-rajasthan')!;
    expect(brkgb.website).toBe('https://www.rgb.bank.in');
    expect(brkgb.verificationSource).toContain('https://www.rgb.bank.in/contact-us');
    expect(brkgb.verificationSource).toContain('https://rgb.bank.in/amalgamation');
    for (const bank of banks) {
      expect(`${bank.website} ${bank.notes ?? ''} ${bank.verificationSource ?? ''}`.toLowerCase()).not.toContain('brkgb.com');
    }

    const sbi = banks.find(b => b.slug === 'sbi')!;
    expect(sbi.website).toBe('https://sbi.bank.in');
    expect(sbi.verificationSource).toContain('https://sbi.bank.in/web/personal-banking/information-services/kyc-guidelines/sbi-quick-missed-call-banking');
    expect(sbi.verificationSource).toContain('https://sbi.bank.in/web/customer-care/contact-us');
    expect(sbi.verificationSource).not.toContain('aggregator-corroborated');

    const icici = banks.find(b => b.slug === 'icici')!;
    expect(icici.website).toBe('https://www.icici.bank.in');
    expect(icici.verificationSource).toContain('https://www.icici.bank.in/personal-banking/ways-to-bank/mobile-banking/sms-banking');
    expect(icici.verificationSource).toContain('https://www.icici.bank.in/customer-care');

    const yes = banks.find(b => b.slug === 'yes-bank')!;
    expect(yes.website).toBe('https://www.yes.bank.in');
    expect(yes.verificationSource).toContain('https://www.yes.bank.in/sites/yesbank/contact-us');
    expect(yes.verificationSource).toContain('https://www.yes.bank.in/digital-banking/whatsapp-banking');

    const bandhan = banks.find(b => b.slug === 'bandhan')!;
    expect(bandhan.website).toBe('https://bandhan.bank.in');
    expect(bandhan.verificationSource).toContain('https://bandhan.bank.in/personal/mobile-banking/bandhan-bank-sms-banking');
    expect(bandhan.verificationSource).toContain('https://bandhan.bank.in/contact');
  });
});

/**
 * 2026-09-18 full-dataset number audit regression gate.
 *
 * Receipt: docs/audits/bank-number-authenticity-2026-09-18.md (79-bank verdict table;
 * 4 of its NO_SUPPORT records — apgb, kvgb, pragathi-krishna, fincare — were later retired
 * into /merged-banks/, leaving the 75-bank registry below).
 * Re-runnable checker: scripts/audit-number-authenticity.mjs (checks 1-4 are re-implemented
 * here as hard assertions so the data cannot drift from the report without CI failing).
 *
 *   1. every verified:true record carries non-empty verificationSource + lastVerified
 *   2. no cross-bank digit-identical missedCall/customerCare outside the §3 sponsor-line allowlist
 *   3. every stored number passes the shape rules of audit check 1
 *   4. FIX-P3-1 old → new expected numbers for idfc-first and hsbc, plus the rendered pages
 */

const digitsOf = (value: string | undefined) => String(value ?? '').replace(/\D/g, '');

/** Canonical equality form — same rule as scripts/audit-number-authenticity.mjs. */
const canonOf = (value: string | undefined) => {
  let d = digitsOf(value).replace(/^0+/, '');
  if (d.length > 10 && d.startsWith('91')) d = d.slice(2);
  return d;
};

/** Shape table copied verbatim from scripts/audit-number-authenticity.mjs (check 1). */
const NUMBER_SHAPES: { name: string; re: RegExp }[] = [
  { name: 'mobile10', re: /^[6-9]\d{9}$/ },
  { name: 'mobile11-0prefix', re: /^0[6-9]\d{9}$/ },
  { name: 'tollfree-1800', re: /^1800\d{4,9}$/ },
  { name: 'tollfree-1860', re: /^1860\d{4,9}$/ },
  { name: 'tollfree-180x', re: /^180\d{7,9}$/ },
  { name: 'landline-std', re: /^0\d{2,4}\d{6,8}$/ },
  { name: 'short-code', re: /^(?:18\d{2,4}|155\d{3})$/ },
];

/**
 * Cross-bank digit-identical numbers that the audit confirms are real shared
 * sponsor lines, not copy-paste errors — §3.3 `9986454440` (baroda-up-gramin,
 * up-gramin), §3.4 `18001807777` (punjab-gramin, himachal-pradesh-gramin,
 * bihar-gramin, haryana-gramin), §3.5 `18005327444` (jharkhand-gramin,
 * uttarakhand-gramin, rajasthan-gramin). §3.2 `9015800700` and `18001025250`
 * were shared only because kvgb/pragathi-krishna carried their successor's
 * published helpline; those defunct records moved to /merged-banks/, so the
 * digits are now single-holder and the entries are retired. `18001088222` is
 * deliberately absent: FIX-P3-1 removed that duplicate from both idfc-first
 * and hsbc, so it must never reappear here.
 */
const SHARED_NUMBER_ALLOWLIST = ['9986454440', '18001807777', '18005327444'];

/**
 * As of Wave 12 (2026-12-14), all 12 previously unconfirmed records from the
 * 2026-09-18 audit (arunachal-pradesh-rural, dbs, deutsche, equitas, esaf,
 * ippb, jio-payments, mizoram-rural, saraswat, standard-chartered, suryoday,
 * tamil-nadu-grama) were live-verified against their official .bank.in domains,
 * bringing the directory to 75/75 (100%) verified with zero no-evidence receipts.
 */
const UNCONFIRMED_NO_EVIDENCE: string[] = [];

/** Receipt wording that marks a record as "checked, nothing found". */
const NO_EVIDENCE_RECEIPT_MARKERS = [
  'Official re-check 2026-09-26',
  'no on-page, index or third-party evidence captured',
  'site unreachable to automation',
];

/** FIX-P3-1 — old → new, verified live on 2026-09-18. */
const FIX_P3_1_EXPECTED: Record<string, { field: 'missedCall' | 'customerCare'; was: string; now: string }[]> = {
  // live https://www.idfcfirst.bank.in/customer-care renders "1800 10 888" with href tel:180010888
  'idfc-first': [{ field: 'customerCare', was: '1800-108-8222', now: '1800-10-888' }],
  // live https://www.hsbc.bank.in/help/contact/ carries 1800 266 3456 / 1800 267 3456 only
  hsbc: [
    { field: 'missedCall', was: '18001088222', now: '1800-267-3456' },
    { field: 'customerCare', was: '1800-108-8222', now: '1800-267-3456' },
  ],
};

test.describe('2026-09-18 number audit regression gate', () => {
  test('every verified record carries verificationSource + lastVerified', () => {
    const missing = banks
      .filter(bank => bank.verified)
      .filter(bank => !bank.verificationSource?.trim() || !bank.lastVerified?.trim())
      .map(bank => bank.slug);
    expect(missing, `verified records missing provenance: ${missing.join(', ')}`).toEqual([]);
    for (const bank of banks) {
      if (!bank.lastVerified) continue;
      expect(bank.lastVerified, `${bank.slug} lastVerified is not an ISO date`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  test('Wave 12: all 75/75 records are verified with zero no-evidence receipts', () => {
    // A receipt is not a verification: no record may carry a failed-audit marker.
    const marked = banks
      .filter(bank => NO_EVIDENCE_RECEIPT_MARKERS.some(m => bank.verificationSource?.includes(m)))
      .map(bank => bank.slug)
      .sort();
    expect(marked, 'no-evidence receipt markers must be absent after Wave 12 live verification').toEqual(UNCONFIRMED_NO_EVIDENCE);

    const verifiedSlugs = banks.filter(b => b.verified).map(b => b.slug).sort();
    expect(verifiedSlugs.length, 'expected 75/75 verified banks after Wave 12').toBe(75);
    expect(verifiedSlugs.length).toBe(banks.length);
  });

  test('Wave 12: all 14 live-verified .bank.in banks carry corrected numbers, domains and balanceModes', () => {
    const expectedWave12: Record<string, {
      missedCall: string;
      customerCare: string;
      website: string;
      balanceMode: 'missed-call' | 'customer-care';
      sourceFragment: string;
    }> = {
      dbs: { missedCall: '1860-210-3456', customerCare: '1860-210-3456', website: 'https://www.dbs.bank.in', balanceMode: 'customer-care', sourceFragment: 'dbs.bank.in/digibank/in/dbs-contact-us.page' },
      equitas: { missedCall: '1800-103-1222', customerCare: '1800-103-1222', website: 'https://equitas.bank.in', balanceMode: 'customer-care', sourceFragment: 'equitas.bank.in/head-office/' },
      suryoday: { missedCall: '1800-266-7711', customerCare: '1800-266-7711', website: 'https://suryoday.bank.in', balanceMode: 'customer-care', sourceFragment: 'suryoday.bank.in/contact-us/' },
      esaf: { missedCall: '8592866639', customerCare: '1800-103-3723', website: 'https://www.esaf.bank.in', balanceMode: 'missed-call', sourceFragment: 'esaf.bank.in/customer-service/' },
      ippb: { missedCall: '7799022509', customerCare: '155299', website: 'https://ippbonline.bank.in', balanceMode: 'missed-call', sourceFragment: 'ippbonline.bank.in/en/web/ippb/missed-call-banking' },
      'jio-payments': { missedCall: '18008907070', customerCare: '1800-890-7070', website: 'https://www.jiopayments.bank.in', balanceMode: 'customer-care', sourceFragment: 'jiopayments.bank.in/contact-us/' },
      boi: { missedCall: '9811255430', customerCare: '1800-220-229', website: 'https://bankofindia.bank.in', balanceMode: 'missed-call', sourceFragment: 'bankofindia.bank.in/customer-care' },
      'standard-chartered': { missedCall: '080-49248444', customerCare: '080-49248444', website: 'https://www.sc.bank.in', balanceMode: 'customer-care', sourceFragment: 'sc.bank.in/bank-with-us/phone-banking/' },
      deutsche: { missedCall: '1800-123-6601', customerCare: '1800-123-6601', website: 'https://www.deutsche.bank.in', balanceMode: 'customer-care', sourceFragment: 'deutsche.bank.in/en/connect-with-us/phone-banking.html' },
      saraswat: { missedCall: '9022211100', customerCare: '1800-266-5555', website: 'https://www.saraswat.bank.in', balanceMode: 'missed-call', sourceFragment: 'saraswat.bank.in/content.aspx?id=Missed-Call-Service' },
      'arunachal-pradesh-rural': { missedCall: '0360-2246090', customerCare: '0360-2246090', website: 'https://www.aprb.bank.in', balanceMode: 'customer-care', sourceFragment: 'aprb.bank.in/contact' },
      'mizoram-rural': { missedCall: '9289902970', customerCare: '0389-2333024', website: 'https://mrb.bank.in', balanceMode: 'missed-call', sourceFragment: 'mrb.bank.in/misscall' },
      'tamil-nadu-grama': { missedCall: '9289202222', customerCare: '0427-2522900', website: 'https://tngb.bank.in', balanceMode: 'missed-call', sourceFragment: 'tngb.bank.in/services/other/misscallsms' },
      idbi: { missedCall: '1800-209-4324', customerCare: '1800-209-4324', website: 'https://www.idbi.bank.in', balanceMode: 'customer-care', sourceFragment: 'idbi.bank.in/contact-us.aspx' },
    };

    for (const [slug, spec] of Object.entries(expectedWave12)) {
      const bank = banks.find(b => b.slug === slug);
      expect(bank, `missing Wave 12 bank: ${slug}`).toBeDefined();
      expect(bank!.verified, `${slug} must be verified:true`).toBe(true);
      expect(bank!.lastVerified, `${slug} lastVerified`).toBe('2026-12-14');
      expect(bank!.missedCall, `${slug}.missedCall`).toBe(spec.missedCall);
      expect(bank!.customerCare, `${slug}.customerCare`).toBe(spec.customerCare);
      expect(bank!.website, `${slug}.website`).toBe(spec.website);
      expect(bank!.balanceMode, `${slug}.balanceMode`).toBe(spec.balanceMode);
      expect(bank!.verificationSource, `${slug}.verificationSource`).toContain(spec.sourceFragment);
    }

    // Wrong / conflicting numbers retired in Wave 12 must not reappear in any bank number field.
    const retiredDigits = [
      '18002586161', // HDFC Bank number wrongly stored on saraswat
      '18002094321', // off-by-1 wrong IDBI CC
      '18008431122', // disabled legacy IDBI missed-call
      '18002666611', // wrong Suryoday CC
      '18004258900', // absent IPPB CC
      '18008891000', // Jio Telecom helpline wrongly stored on jio-payments
      '18004193401', // absent DBS CC
      '18002094555', // DBS Treasures line wrongly stored as missed-call
      '18003031500', // absent Equitas CC
      '18001220040', // absent StanChart CC
      '18001024532', // absent Deutsche CC
      '180030000620', // absent APRB missed-call
      '03602230051', // absent APRB CC
    ];
    for (const bank of banks) {
      for (const field of ['missedCall', 'missedCallAlt', 'customerCare'] as const) {
        const d = digitsOf(bank[field]);
        expect(retiredDigits, `${bank.slug}.${field} still carries retired number ${d}`).not.toContain(d);
      }
      expect(bank.website.toLowerCase(), `${bank.slug} still uses 404 suryodaybank.com`).not.toContain('suryodaybank.com');
    }
  });

  test('no cross-bank duplicate numbers outside the §3 sponsor-line allowlist', () => {
    const byValue = new Map<string, Set<string>>();
    for (const bank of banks) {
      for (const field of ['missedCall', 'customerCare'] as const) {
        const value = bank[field];
        if (!value) continue;
        const key = canonOf(value);
        if (!byValue.has(key)) byValue.set(key, new Set());
        byValue.get(key)!.add(bank.slug);
      }
    }
    const offenders = [...byValue.entries()]
      .filter(([value, slugs]) => slugs.size > 1 && !SHARED_NUMBER_ALLOWLIST.includes(value))
      .map(([value, slugs]) => `${value} shared by ${[...slugs].sort().join(', ')}`);
    expect(offenders, `duplicate numbers need an audit receipt: ${offenders.join(' | ')}`).toEqual([]);
  });

  test('every stored number passes the audit check-1 shape rules', () => {
    const unrecognized: string[] = [];
    for (const bank of banks) {
      for (const field of ['missedCall', 'missedCallAlt', 'customerCare'] as const) {
        const raw = bank[field];
        if (!raw) continue;
        const d = digitsOf(raw);
        if (!NUMBER_SHAPES.some(shape => shape.re.test(d))) {
          unrecognized.push(`${bank.slug}.${field}='${raw}' (${d.length} digits)`);
        }
      }
    }
    expect(unrecognized, `unrecognized number shapes: ${unrecognized.join(' | ')}`).toEqual([]);
  });

  test('FIX-P3-1 old → new numbers are applied and the old duplicate is gone', () => {
    for (const [slug, changes] of Object.entries(FIX_P3_1_EXPECTED)) {
      const bank = banks.find(b => b.slug === slug);
      expect(bank, `missing record ${slug}`).toBeDefined();
      for (const change of changes) {
        expect(bank![change.field], `${slug}.${change.field} regression`).toBe(change.now);
        expect(digitsOf(bank![change.field]), `${slug}.${change.field} digits`).toBe(digitsOf(change.now));
      }
      // The withdrawn value must not survive anywhere in the record.
      for (const change of changes) {
        for (const field of ['missedCall', 'missedCallAlt', 'customerCare'] as const) {
          expect(bank![field], `${slug}.${field} still carries the withdrawn ${change.was}`).not.toBe(change.was);
        }
      }
    }

    // 18001088222 was stored twice (idfc-first customerCare + hsbc both fields) — it is now
    // on neither record, so no record may hold it in any field.
    const NUMBER_FIELDS = ['missedCall', 'missedCallAlt', 'customerCare'] as const;
    const holders = banks
      .filter(bank => NUMBER_FIELDS.some(f => digitsOf(bank[f]) === '18001088222'))
      .map(bank => bank.slug);
    expect(holders, `18001088222 must not be stored anywhere: ${holders.join(', ')}`).toEqual([]);

    // HSBC publishes no missed-call facility: both fields must normalize identically so
    // balanceMode derives to 'customer-care' and no /missed-call/hsbc/ page is generated.
    const hsbc = banks.find(b => b.slug === 'hsbc')!;
    expect(hsbc.balanceMode).toBe('customer-care');
    expect(hsbc.notes).toContain('1800-266-3456');
    expect(hsbc.notes).toContain('1800-267-3456');
    expect(hsbc.verificationSource).toContain('https://www.hsbc.bank.in/help/contact/');

    const idfc = banks.find(b => b.slug === 'idfc-first')!;
    expect(idfc.verificationSource).toContain('https://www.idfcfirst.bank.in/customer-care');
  });

  test('FIX-P3-1 numbers are rendered with matching tap-to-call hrefs in dist/', () => {
    const rendered: Record<string, { page: string; digits: string[] }> = {
      'idfc-first': { page: join('bank', 'idfc-first', 'index.html'), digits: ['180010888'] },
      hsbc: { page: join('bank', 'hsbc', 'index.html'), digits: ['18002673456'] },
    };
    for (const [slug, spec] of Object.entries(rendered)) {
      const file = join(process.cwd(), 'dist', spec.page);
      expect(existsSync(file), `dist/${spec.page} missing — run npm run build`).toBe(true);
      const html = readFileSync(file, 'utf8');
      const bare = digitsOf(html);
      for (const d of spec.digits) {
        expect(bare, `${slug} page does not render ${d}`).toContain(d);
      }
      // tap-to-call targets must be the stored numbers
      for (const bank of banks.filter(b => b.slug === slug)) {
        for (const field of ['missedCall', 'customerCare'] as const) {
          const d = digitsOf(bank[field]);
          expect(d.length, `${slug}.${field} is empty`).toBeGreaterThan(0);
          expect(bare, `${slug} page does not render ${field} ${d}`).toContain(d);
        }
      }
    }

    // HSBC's removed duplicate must not be linkable, and no missed-call page may exist for it.
    const hsbcHtml = digitsOf(readFileSync(join(process.cwd(), 'dist', 'bank', 'hsbc', 'index.html'), 'utf8'));
    expect(hsbcHtml).toContain('18002673456');
    expect(existsSync(join(process.cwd(), 'dist', 'missed-call', 'hsbc', 'index.html'))).toBe(false);
  });
});
