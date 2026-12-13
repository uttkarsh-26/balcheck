import { test, expect } from './fixtures';
import { ATM_PIN_GUIDES, getAtmPinGuide } from '../src/data/atm-pin-guides';
import { banks } from '../src/data/banks';

/**
 * Data-layer contract for the two-page ATM-PIN pilot.
 *
 * The audited defect: `/atm-pin/[slug]/` rendered ONE generic 5-step procedure
 * plus an unconditional "free" fee claim and a four-channel list for all 75
 * banks, with no per-bank source. The pilot replaces that on the two approved
 * pages only (odisha-grameen, psb) with a typed, source-cited guide; every
 * other bank keeps the generic template as its deterministic fallback.
 */
const STEP_BY_STEP_SLUGS = ['odisha-grameen', 'psb'] as const;
const GUIDE_SLUGS = [
  'assam-gramin',
  'baroda-up-gramin',
  'bihar-gramin',
  'chhattisgarh-rajya',
  'gujarat-gramin',
  'haryana-gramin',
  'himachal-pradesh-gramin',
  'iob',
  'jio-payments',
  'jk-bank',
  'maharashtra-gramin',
  'mp-gramin',
  'nainital',
  'odisha-grameen',
  'psb',
  'punjab-gramin',
  'rajasthan-gramin',
  'up-gramin',
  'uttarakhand-gramin',
] as const;

/** Claims the audited template made that no cited source supports. */
const UNSUPPORTED_CLAIMS = [
  'मुफ़्त है', // unconditional fee claim
  'Net banking, ATM, SMS', // the four-channel list
  '4 तरीके', // the four-channel count
  'सबसे आसान तरीका', // "net banking is easiest"
  'यह सेवा मुफ़्त', // "this service is free"
] as const;

test('the ATM-PIN registry covers exactly the verified banks', () => {
  expect(Object.keys(ATM_PIN_GUIDES).sort()).toEqual([...GUIDE_SLUGS].sort());
  for (const slug of GUIDE_SLUGS) {
    expect(banks.find((bank) => bank.slug === slug), `${slug} must exist in banks.ts`).toBeTruthy();
  }
});

test('every guide cites an official https source read on a stated ISO date', () => {
  for (const slug of GUIDE_SLUGS) {
    const guide = getAtmPinGuide(slug)!;
    expect(guide, `${slug} guide`).toBeTruthy();
    expect(guide.sourceUrl.startsWith('https://'), `${slug} sourceUrl`).toBe(true);
    expect(guide.checkedOn, `${slug} checkedOn`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(guide.sourceLabel.trim().length, `${slug} sourceLabel`).toBeGreaterThan(10);
    expect(guide.officialEntry.url.startsWith('https://'), `${slug} entry url`).toBe(true);
    expect(guide.officialEntry.label.trim().length, `${slug} entry label`).toBeGreaterThan(5);
    expect(guide.channel.trim().length, `${slug} channel`).toBeGreaterThan(5);
    expect(guide.summary.trim().length, `${slug} summary`).toBeGreaterThan(40);
    expect(guide.metaDescription.trim().length, `${slug} metaDescription`).toBeGreaterThan(40);
  }
});

test('step-by-step pilot guides have contiguous, ordered, substantial steps while evidence-limit guides keep steps empty', () => {
  for (const slug of STEP_BY_STEP_SLUGS) {
    const guide = getAtmPinGuide(slug)!;
    expect(guide.steps.length, `${slug} step count`).toBeGreaterThanOrEqual(7);
    guide.steps.forEach((step, index) => {
      expect(step.label.trim().length, `${slug} step ${index + 1} label`).toBeGreaterThan(2);
      expect(step.detail.trim().length, `${slug} step ${index + 1} detail`).toBeGreaterThan(20);
    });
    expect(new Set(guide.steps.map((step) => step.label)).size, `${slug} duplicate labels`).toBe(
      guide.steps.length,
    );
  }

  // rajasthan-gramin and up-gramin publish no accessible screen-by-screen Green PIN steps;
  // steps must stay empty so no invented HowTo is emitted.
  const rgb = getAtmPinGuide('rajasthan-gramin')!;
  expect(rgb.steps).toEqual([]);
  expect(rgb.additionalSources?.map((s) => s.url)).toEqual([
    'https://rgb.bank.in/Documents/FAQ_For_Customers_cbs.pdf',
    'https://rgb.bank.in/contact-us',
    'https://rgb.bank.in/losscard',
  ]);

  const upgb = getAtmPinGuide('up-gramin')!;
  expect(upgb.steps).toEqual([]);
  expect(upgb.additionalSources?.map((s) => s.url)).toEqual([
    'https://upgb.bank.in/Rupay-Card.php',
    'https://upgb.bank.in/mobile-banking.php',
    'https://upgb.bank.in/webdata/pdf/ATM%20Onboarding.pdf',
    'https://ibanking.upgb.bank.in/',
  ]);

  const bgb = getAtmPinGuide('bihar-gramin')!;
  expect(bgb.steps).toEqual([]);
  expect(bgb.additionalSources?.map((s) => s.url)).toEqual([
    'https://bgb.bank.in/public/assets/assets_web/images/225131027Digital%20Banking%20Charges.pdf',
    'https://bgb.bank.in/rupay-debit-card',
    'https://bgb.bank.in/pmjdy-debit-card',
    'https://bgb.bank.in/mobile-banking',
    'https://bgb.bank.in/welcome/aboutus/1',
    'https://bgb.bank.in/contact',
  ]);

  // haryana-gramin publishes a verified 2-step SMS + Mobile App Green PIN flow (Circular 01/2023).
  const hgb = getAtmPinGuide('haryana-gramin')!;
  expect(hgb.steps).toHaveLength(2);
  expect(hgb.steps[0].detail).toContain('DCPIN <space> DEBCARDNUMBER');
  expect(hgb.steps[0].detail).toContain('+91-8750711119');
  expect(hgb.steps[1].detail).toContain('SHGB Mobile Banking App');
  expect(hgb.additionalSources?.map((s) => s.url)).toEqual([
    'https://hgb.bank.in/',
    'https://hgb.bank.in/e-services',
    'https://hgb.bank.in/e-services/mobile-banking',
    'https://hgb.bank.in/e-services/whatsapp-banking',
    'https://hgb.bank.in/Contact/',
  ]);

  // iob publishes a verified 5-step IOB ATM OTP Green PIN flow (plus Mobile App, Net Banking & IVRS).
  const iob = getAtmPinGuide('iob')!;
  expect(iob.steps).toHaveLength(5);
  expect(iob.steps[0].detail).toContain('IOB');
  expect(iob.steps[3].detail).toContain('OTP');
  expect(iob.steps[4].detail).toContain('4-अंकीय');
  expect(iob.additionalSources?.map((s) => s.url)).toEqual([
    'https://www.iob.bank.in/en/contact-centre-information',
    'https://www.iob.bank.in/en/debit-card',
    'https://www.iob.bank.in/en/contact-us',
  ]);

  // jio-payments policy lists channels & Nil fee but publishes no step-by-step app UI clicks or IVR prompts;
  // steps must stay empty so no invented HowTo is emitted.
  const jio = getAtmPinGuide('jio-payments')!;
  expect(jio.steps).toEqual([]);
  expect(jio.additionalSources?.map((s) => s.url)).toEqual([
    'https://www.jiopayments.bank.in/docs/interest-rates-and-service-charges/new-schedule-of-charges-and-transaction-limits-01-sep-2025.pdf',
    'https://www.jiopayments.bank.in/cards/',
    'https://www.jiopayments.bank.in/faqs/',
    'https://www.jiopayments.bank.in/contact-us/',
    'https://www.jiopayments.bank.in/grievance-redressal/',
  ]);

  // Wave 6 ATM PIN guides: nainital publishes an 11-step Sarvatra CardSafe flow;
  // assam-gramin, himachal-pradesh-gramin and gujarat-gramin keep steps empty.
  const nainital = getAtmPinGuide('nainital')!;
  expect(nainital.steps).toHaveLength(11);
  expect(nainital.steps[0].detail).toContain('Sarvatra CardSafe');
  expect(nainital.steps[5].detail).toContain('Set PIN');
  expect(nainital.steps[7].detail).toContain('Generate OTP');
  expect(nainital.additionalSources?.map((s) => s.url)).toEqual([
    'https://www.nainitalbank.bank.in/',
    'https://nainitalbank.bank.in/en/pages/faq',
  ]);

  const agvb = getAtmPinGuide('assam-gramin')!;
  expect(agvb.steps).toEqual([]);
  expect(agvb.additionalSources?.map((s) => s.url)).toEqual([
    'https://agvb.bank.in/menu-content/get-content/services/atm',
    'https://mbs.agvb.bank.in/',
    'https://agvb.bank.in/sub-content/banking-product/digital-and-online-banking/sms-banking',
    'https://agvb.bank.in/menu-content/get-content/others/important-forms',
    'https://agvb.bank.in/',
  ]);

  const hpgb = getAtmPinGuide('himachal-pradesh-gramin')!;
  expect(hpgb.steps).toEqual([]);
  expect(hpgb.additionalSources?.map((s) => s.url)).toEqual([
    'https://ibanking.hpgb.bank.in/',
    'https://www.hpgb.bank.in/',
    'http://hpgb.bank.in/assets/uploads/Non-Credit_Service_Charges.pdf',
  ]);

  const ggb = getAtmPinGuide('gujarat-gramin')!;
  expect(ggb.steps).toEqual([]);
  expect(ggb.additionalSources?.map((s) => s.url)).toEqual([
    'https://www.ggb.bank.in/rupay-card.php',
    'https://www.ggb.bank.in/download-form.php',
    'https://www.ggb.bank.in/webdata/pdf/ATM%20CARD%20REQUEST%20FORM%20GGB.pdf',
    'https://www.ggb.bank.in/webdata/pdf/MULTIPURPOSE%20APPLICATION%20FORM.pdf',
    'https://ggb.bank.in/',
  ]);

  // Wave 7 ATM PIN guides: jk-bank publishes a verified 2-step ATM OTP flow (plus mPay Delight+ App);
  // chhattisgarh-rajya, uttarakhand-gramin and mp-gramin keep steps empty.
  const jkb = getAtmPinGuide('jk-bank')!;
  expect(jkb.steps).toHaveLength(2);
  expect(jkb.steps[0].detail).toContain('Generate OTP');
  expect(jkb.steps[1].detail).toContain('Validate OTP');
  expect(jkb.additionalSources?.map((s) => s.url)).toEqual([
    'https://jkb.bank.in/mobile-banking',
    'https://jkb.bank.in/contactUs',
    'https://www.jkbank.com/pdfs/policy/IVR_Functionality.pdf',
  ]);

  const crgb = getAtmPinGuide('chhattisgarh-rajya')!;
  expect(crgb.steps).toEqual([]);
  expect(crgb.additionalSources?.map((s) => s.url)).toEqual([
    'https://cgb.bank.in/Home/Page/Download',
    'https://cgb.bank.in/',
  ]);

  const ukgb = getAtmPinGuide('uttarakhand-gramin')!;
  expect(ukgb.steps).toEqual([]);
  expect(ukgb.additionalSources?.map((s) => s.url)).toEqual([
    'https://ukgb.bank.in/',
    'https://ukgb.bank.in/mobile-banking',
    'https://ukgb.bank.in/services/internet-banking',
    'https://ukgb.bank.in/contact',
    'https://ukgb.bank.in/docs/AnnualReportFY25-26_UttarakhandGraminBank1-61-90.pdf',
  ]);

  const mpgb = getAtmPinGuide('mp-gramin')!;
  expect(mpgb.steps).toEqual([]);
  expect(mpgb.additionalSources?.map((s) => s.url)).toEqual([
    'https://mpgb.bank.in/',
    'https://mpgb.bank.in/contactus.php',
    'https://mpgb.bank.in/index.php?amg=1',
    'https://mpgb.bank.in/downloads/MPGB_ATM.pdf',
  ]);

  // Wave 8 ATM PIN guides: punjab-gramin publishes a verified 2-step SMS/PNB ATM + PNB ATM/PGB App flow;
  // baroda-up-gramin and maharashtra-gramin keep steps empty.
  const pgb = getAtmPinGuide('punjab-gramin')!;
  expect(pgb.steps).toHaveLength(2);
  expect(pgb.steps[0].detail).toContain('DCPIN');
  expect(pgb.steps[0].detail).toContain('8512011115');
  expect(pgb.steps[1].detail).toContain('mbs.pgb.bank.in');
  expect(pgb.additionalSources?.map((s) => s.url)).toEqual([
    'https://mbs.pgb.bank.in/',
    'https://pgb.bank.in/greenpin/',
    'https://pgb.bank.in/e-services/sms-banking',
    'https://pgb.bank.in/support',
    'https://pgb.bank.in/customer-care/',
  ]);

  const bupgb = getAtmPinGuide('baroda-up-gramin')!;
  expect(bupgb.steps).toEqual([]);
  expect(bupgb.contextNote?.text).toContain('CG-DL-E-07042025-262329');
  expect(bupgb.additionalSources?.map((s) => s.url)).toEqual([
    'https://upgb.bank.in/debit-card.php',
    'https://upgb.bank.in/mobile-banking.php',
    'https://upgb.bank.in/',
  ]);

  const mgb = getAtmPinGuide('maharashtra-gramin')!;
  expect(mgb.steps).toEqual([]);
  expect(mgb.additionalSources?.map((s) => s.url)).toEqual([
    'https://www.mahagramin.bank.in/',
  ]);
});

test('the PSB guide keeps the documented nine-step ATM flow in source order', () => {
  const steps = getAtmPinGuide('psb')!.steps;
  expect(steps).toHaveLength(9);
  expect(steps[1].detail).toContain('OTP generation');
  expect(steps[2].detail).toContain('आधे घंटे');
  expect(steps[3].detail).toContain('दोबारा');
  expect(steps[4].detail).toContain('OTP validation');
  expect(steps[7].detail).toContain('4 अंक');
});

test('no guide repeats the unsupported four-channel, free or easiest-channel claims', () => {
  for (const slug of GUIDE_SLUGS) {
    const guide = getAtmPinGuide(slug)!;
    const haystack = JSON.stringify(guide);
    for (const phrase of UNSUPPORTED_CLAIMS) {
      expect(haystack, `${slug} must not claim "${phrase}"`).not.toContain(phrase);
    }
  }
});

test('guides declare what the cited source does not document', () => {
  for (const slug of GUIDE_SLUGS) {
    const guide = getAtmPinGuide(slug)!;
    expect(guide.undocumented.length, `${slug} undocumented lines`).toBeGreaterThan(0);
    for (const line of guide.undocumented) {
      expect(line.trim().length, `${slug} undocumented line`).toBeGreaterThan(20);
    }
  }
});

test('prerequisites, troubleshooting and FAQs are present and non-empty', () => {
  for (const slug of GUIDE_SLUGS) {
    const guide = getAtmPinGuide(slug)!;
    expect(guide.prerequisites.length, `${slug} prerequisites`).toBeGreaterThan(0);
    for (const line of guide.prerequisites) {
      expect(line.trim().length, `${slug} prerequisite`).toBeGreaterThan(15);
    }
    expect(guide.troubleshooting.length, `${slug} troubleshooting`).toBeGreaterThan(0);
    for (const item of guide.troubleshooting) {
      expect(item.q.trim().length, `${slug} troubleshooting question`).toBeGreaterThan(5);
      expect(item.a.trim().length, `${slug} troubleshooting answer`).toBeGreaterThan(20);
    }
    expect(guide.faqs.length, `${slug} faqs`).toBeGreaterThanOrEqual(4);
    for (const faq of guide.faqs) {
      expect(faq.q.trim().length, `${slug} faq question`).toBeGreaterThan(5);
      expect(faq.a.trim().length, `${slug} faq answer`).toBeGreaterThan(40);
    }
  }
});

test('the Odisha Grameen guide names the pre-merger bank with an official merger source', () => {
  const guide = getAtmPinGuide('odisha-grameen')!;
  expect(guide.contextNote, 'odisha-grameen context note').toBeTruthy();
  expect(guide.contextNote!.text).toContain('Odisha Gramya Bank');
  expect(guide.contextNote!.sourceUrl).toBe('https://odishabank.bank.in/');
  expect(guide.contextNote!.checkedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
});

test('a non-pilot bank has no guide, so the generic template stays the fallback', () => {
  for (const slug of ['sbi', 'indian-bank', 'upi', 'not-a-bank']) {
    expect(getAtmPinGuide(slug), `${slug} must have no pilot guide`).toBeUndefined();
  }
  expect(Object.keys(ATM_PIN_GUIDES).length).toBeLessThan(banks.length);
});
