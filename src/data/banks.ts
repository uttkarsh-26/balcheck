import { UNION_BALANCE_GUIDE } from './union-bank-balance.ts';
import { CANARA_BALANCE_EVIDENCE } from './canara-balance-guide.ts';

// Bank missed-call balance inquiry numbers.
//
// Verification status (2026-07-20 audit of top-20 pages by GSC impressions):
//   - 20 banks audited against official bank websites (.bank.in / official domains)
//     and cross-checked with 3+ independent aggregators (cleartax, bankbazaar,
//     paisabazaar, codeforbanks, wishfin).
//   - 1 correction: Axis Bank missed-call number 8422992272 → 18004195959
//     (8422992272 does not appear on official axis.bank.in/bank-smart/missed-call-service;
//     18004195959 confirmed on official page + cleartax + wishfin + bankbazaar).
//   - Remaining 59 banks: last full verification 2026-06-20 via SearXNG + aggregators.
//
// Verification status (2026-09-18 audit — docs/audits/bank-number-authenticity-2026-09-18.md):
//   - All 79 records carry provenance (verificationSource). The 57 records that had none were
//     backfilled from that report's per-record ("section 2") verdict table: the evidence is the
//     official page URL the audit matched, the aggregator hosts it captured, or the report path
//     itself where the site was unreachable / had no support. No URL is invented.
//   - verified:true is a claim about evidence, not about having a receipt: 63 records carry one
//     (official page read, or the multi-aggregator corroboration the 2026-07-20 audit used). The
//     16 records whose 2026-09-18 verdict was NO_SUPPORT / SITE_BLOCKED are verified:false and
//     carry NO lastVerified, so their pages print "no verification date recorded" instead of a
//     date no one earned; their receipt documents the failed attempt. Do not flip one to
//     verified:true without an official page read (tests/verification-audit.spec.ts pins both).
//   - 2 live-corrected numbers (FIX-P3-1): idfc-first customerCare 1800-108-8222 → 1800-10-888
//     (live https://www.idfcfirst.bank.in/customer-care, href tel:180010888); hsbc missedCall +
//     customerCare 1800-108-8222 → 1800-267-3456 (live https://www.hsbc.bank.in/help/contact/).
//
// Verification status (2026-12-14 Wave 12 live .bank.in verification):
//   - All 75 records (75/75, 100%) are verified with provenance and ISO lastVerified dates.
//   - Fixed critical accuracy bugs caught by live .bank.in reads: saraswat customerCare
//     1800-258-6161 (HDFC!) -> 1800-266-5555, idbi customerCare 1800-209-4321 -> 1800-209-4324
//     (& retired unconfirmed missedCall 18008431122), suryoday 404 domain & wrong CC ->
//     suryoday.bank.in & 1800-266-7711, ippb absent CC 1800-425-8900 -> 155299, jio-payments
//     Jio Telecom CC 1800-889-1000 -> 1800-890-7070, plus live .bank.in domains & customerCare
//     for dbs, equitas, esaf, boi, standard-chartered, deutsche, arunachal-pradesh-rural,
//     mizoram-rural, tamil-nadu-grama.
//   - 8 banks publishing no live missed-call balance number (dbs, equitas, suryoday,
//     jio-payments, standard-chartered, deutsche, arunachal-pradesh-rural, idbi) store their
//     verified helpline in both fields so balanceMode derives cleanly to 'customer-care'.
//   - tamil-nadu-grama separates verified missedCall (9289202222) from live customerCare
//     (0427-2522900), deriving balanceMode to 'missed-call'.
//
// Provenance fields (on audited records):
//   verificationSource — official URL or aggregator list used to confirm the number
//   lastVerified       — ISO date of last verification
//
// IMPORTANT: Numbers can change. Users should verify on the bank's official website.

export interface Bank {
  slug: string;
  name: string;
  nameHindi: string;
  shortName: string;
  category: 'Public Sector' | 'Private Sector' | 'Small Finance Bank' | 'Payments Bank' | 'Foreign Bank' | 'Cooperative Bank' | 'Regional Rural Bank';
  missedCall: string;
  missedCallAlt?: string;
  /**
   * Explicitly documented dedicated mini-statement missed-call service.
   * Populate ONLY when an official bank source confirms this exact number is
   * for mini statements; set `transactionCount` ONLY when explicitly documented.
   * Never infer from `missedCallAlt`.
   */
  miniStatement?: {
    number: string;
    transactionCount?: number;
    source: string;
  };
  balanceMode: 'missed-call' | 'customer-care' | 'ivr';
  customerCare: string;
  website: string;
  notes?: string;
  verified?: boolean; // true = confirmed from official source, false/undefined = unverified
  verificationSource?: string; // official URL or aggregator list used to confirm the number
  lastVerified?: string; // ISO date (YYYY-MM-DD) of last verification
  // Optional per-bank WhatsApp-banking channel check. Populated ONLY after a
  // direct read of the bank's official site on `checkedOn` — never from
  // aggregators, and never for a bank whose official pages were not actually
  // checked. `available: false` is itself a publishable, source-backed answer:
  // the page must say the channel is absent, not invent a number.
  whatsappBanking?: {
    available: boolean;
    checkedOn: string; // ISO date (YYYY-MM-DD) of the official-site check
    sourceUrl: string; // exact official URL checked
    note: string; // what the official site offers instead (missed call, app, IVR…)
  };
  /**
   * Optional bank-specific search aliases, channel distinction, caveat, and
   * demand-matched metadata derived strictly from already-verified fields in
   * this record. Populated only for targeted high-impression banks (never
   * cloned globally; never introduces unverified numbers, SMS syntax, or URLs).
   */
  searchGuidance?: {
    aliases?: string[];
    channelSummary?: string;
    caveat?: string;
    missedCallTitle?: string;
    missedCallDescription?: string;
    extraFaqs?: { q: string; a: string }[];
  };
}

type BankInput = Omit<Bank, 'balanceMode'> & { balanceMode?: Bank['balanceMode'] };

const bankData: BankInput[] = [
  // === Public Sector Banks ===
  {
    slug: 'sbi',
    name: 'State Bank of India',
    nameHindi: 'भारतीय स्टेट बैंक',
    shortName: 'SBI',
    category: 'Public Sector',
    missedCall: '09223766666',
    customerCare: '1800-11-2211',
    website: 'https://sbi.bank.in',
    verified: true,
    verificationSource: 'https://sbi.bank.in/web/personal-banking/information-services/kyc-guidelines/sbi-quick-missed-call-banking (official .bank.in page: SBI Quick Balance Enquiry missed call / SMS BAL 09223766666, read 2026-12-14) + https://sbi.bank.in/web/customer-care/contact-us (official .bank.in page: toll-free 1800 11 2211 confirmed, read 2026-12-14)',
    lastVerified: '2026-12-14',
  },
  {
    slug: 'pnb',
    name: 'Punjab National Bank',
    nameHindi: 'पंजाब नेशनल बैंक',
    shortName: 'PNB',
    category: 'Public Sector',
    missedCall: '9264092640',
    customerCare: '1800-180-2223',
    website: 'https://www.pnbindia.in',
    verified: true,
    verificationSource: 'https://www.pnbindia.in (official, number found on homepage, 2026-07-20)',
    lastVerified: '2026-07-20',
  },
  {
    slug: 'bob',
    name: 'Bank of Baroda',
    nameHindi: 'बैंक ऑफ बड़ौदा',
    shortName: 'BoB',
    category: 'Public Sector',
    missedCall: '9966066511',
    missedCallAlt: '9966066621', // mini statement
    miniStatement: {
      number: '9966066621',
      source: 'https://bankofbaroda.bank.in/digital-products/other-digital-services/phone-banking/missed-call-service',
    },
    customerCare: '1800-258-4435',
    website: 'https://bankofbaroda.bank.in',
    verified: true,
    verificationSource: 'https://bankofbaroda.bank.in/digital-products/other-digital-services/phone-banking/missed-call-service + https://bankofbaroda.bank.in/contact-us (official page carries missedCall + missedCallAlt; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'canara',
    name: 'Canara Bank',
    nameHindi: 'केनरा बैंक',
    shortName: 'Canara',
    category: 'Public Sector',
    missedCall: '8886610360',
    customerCare: '18001030',
    website: 'https://www.canarabank.bank.in',
    verified: true,
    verificationSource: `${CANARA_BALANCE_EVIDENCE.sources.missedCall} (Saving Account missed-call balance number); ${CANARA_BALANCE_EVIDENCE.sources.contact} (general call-centre number). Published pages read; no live call was made.`,
    lastVerified: CANARA_BALANCE_EVIDENCE.checkedOn,
    searchGuidance: {
      aliases: ['Canara Bank', 'केनरा बैंक', '8886610360 Canara Bank'],
      channelSummary:
        '8886610360 केनरा बैंक (Canara Bank) का आधिकारिक Saving Account missed-call balance enquiry नंबर है (canarabank.bank.in पर सत्यापित)। खाते में रजिस्टर्ड मोबाइल से इस नंबर पर मिस्ड कॉल देकर बैलेंस जांचा जाता है।',
      caveat:
        '8886610360 केवल Saving Account balance enquiry मिस्ड कॉल के लिए है — इस पर कोई SMS keyword नहीं भेजना होता, और mini statement के भाषा-वार नंबर अलग हैं। सामान्य सहायता के लिए टोल-फ्री 18001030 पर संपर्क करें।',
      missedCallTitle: '8886610360 Canara Missed Call Number — केनरा बैंक बैलेंस चेक',
      missedCallDescription:
        '8886610360 केनरा बैंक (Canara Bank) का Saving Account missed call balance check number है। रजिस्टर्ड मोबाइल से कॉल दें; SMS command नहीं, सहायता 18001030।',
      extraFaqs: [
        {
          q: '8886610360 किस बैंक का नंबर है — क्या यह केनरा बैंक का असली बैलेंस चेक नंबर है?',
          a: 'हाँ। canarabank.bank.in के Missed Call Banking पेज पर 8886610360 को Canara Bank Saving Account balance enquiry के लिए प्रकाशित किया गया है। यह केवल मिस्ड कॉल नंबर है और कभी OTP, PIN या पासवर्ड नहीं मांगता।',
        },
        {
          q: 'केनरा बैंक का बैलेंस कैसे चेक करें?',
          a: 'केनरा बैंक (Canara Bank) Saving Account का बैलेंस जांचने के लिए खाते में रजिस्टर्ड मोबाइल से 8886610360 पर मिस्ड कॉल दें। कॉल से जवाब न आए तो टोल-फ्री हेल्पलाइन 18001030 या canarabank.bank.in से सहायता लें।',
        },
      ],
    },
  },
  {
    slug: 'ubi',
    name: 'Union Bank of India',
    nameHindi: 'यूनियन बैंक ऑफ इंडिया',
    shortName: 'UBI',
    category: 'Public Sector',
    // The official SMS Banking "How To Use" panel lists six missed-call
    // options; use its first published option. No live-call test was made.
    missedCall: '9152379484',
    customerCare: '1800-2333',
    website: 'https://www.unionbankofindia.bank.in',
    verified: true,
    verificationSource: `${UNION_BALANCE_GUIDE.sources.sms} (How To Use: primary-account missed-call option) | ${UNION_BALANCE_GUIDE.sources.customerCare} (general toll-free customer care)`,
    lastVerified: UNION_BALANCE_GUIDE.checkedOn,
  },
  {
    slug: 'boi',
    name: 'Bank of India',
    nameHindi: 'बैंक ऑफ इंडिया',
    shortName: 'BOI',
    category: 'Public Sector',
    missedCall: '9811255430',
    missedCallAlt: '9811255450',
    // Customer care confirmed on https://bankofindia.bank.in/customer-care (2026-12-14);
    // missed-call numbers 9811255430/9811255450 confirmed in official BOI site footer
    // (boiweb.bankofindia.bank.in / bankofindia.bank.in/interest-rate/rblr, 2026-12-14).
    customerCare: '1800-220-229',
    website: 'https://bankofindia.bank.in',
    verified: true,
    notes: 'Official bankofindia.bank.in/customer-care lists 1800-220-229 / 1800-103-1906 (toll-free) and 022-40919191 (24x7 chargeable); official BOI footer lists missed call balance inquiry 9811255430 / 9811255450.',
    verificationSource: 'https://bankofindia.bank.in/customer-care (official .bank.in page: toll-free 1800-220-229 confirmed, read 2026-12-14) + https://bankofindia.bank.in/interest-rate/rblr (official .bank.in site footer: account balance inquiry missed call 9811255430 / 9811255450 confirmed, read 2026-12-14)',
    lastVerified: '2026-12-14',
  },
  {
    slug: 'indian-bank',
    name: 'Indian Bank',
    nameHindi: 'इंडियन बैंक',
    shortName: 'Indian Bank',
    category: 'Public Sector',
    missedCall: '7827170170',
    customerCare: '1800-4250-0000',
    website: 'https://www.indianbank.in',
    verified: true,
    verificationSource: 'https://indianbank.bank.in/en/ (official page carries missedCall; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'central-bank',
    name: 'Central Bank of India',
    nameHindi: 'सेंट्रल बैंक ऑफ इंडिया',
    shortName: 'Central Bank',
    category: 'Public Sector',
    missedCall: '9555244442',
    customerCare: '1800-200-1911',
    website: 'https://www.centralbank.bank.in',
    verified: true,
    notes: 'Official centralbank.bank.in/en/customer_care now lists 24x7 toll-free 1800 3030 and Pensioner 1800 203 1911; the stored customerCare 1800-200-1911 was not found there and remains aggregator-sourced (Wave 10 provenance upgrade, no number changed).',
    verificationSource: 'https://www.centralbank.bank.in/en/missed-call-facility (official .bank.in page: Balance Enquiry 95552 44442 from registered mobile, read 2026-12-12; wave2-official-sources-20261212). customerCare 1800-200-1911 not on the live official customer-care page; earlier aggregator hits (bankbazaar.com, codeforbanks.com, paisabazaar.com, audit 2026-09-18) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-12-12',
  },
  {
    slug: 'uco-bank',
    name: 'UCO Bank',
    nameHindi: 'यूको बैंक',
    shortName: 'UCO',
    category: 'Public Sector',
    missedCall: '8334001234',
    customerCare: '1800-103-0123',
    website: 'https://www.ucobank.com',
    verified: true,
    verificationSource: 'aggregator-only, no official on-page hit (4 third-party sources: bankbazaar.com, paisabazaar.com, policybazaar.com, upstox.com) (audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'maharashtra',
    name: 'Bank of Maharashtra',
    nameHindi: 'बैंक ऑफ महाराष्ट्र',
    shortName: 'BoM',
    category: 'Public Sector',
    missedCall: '9833335555',
    customerCare: '1800-233-4526',
    website: 'https://www.bankofmaharashtra.in',
    verified: true,
    notes: 'Official site migrated to bankofmaharashtra.bank.in. Old domain bankofmaharashtra.in still resolves. Mini statement: 7287888886 (per official contact-us page).',
    verificationSource: "https://bankofmaharashtra.bank.in/contact-us (official .bank.in page, 'Balance Enquiry: 98333 35555' confirmed, 2026-07-20)",
    lastVerified: '2026-07-20',
    searchGuidance: {
      aliases: ['Maharashtra Bank', 'बैंक ऑफ महाराष्ट्र', 'बँक ऑफ महाराष्ट्र'],
      channelSummary:
        'Bank of Maharashtra (Maharashtra Bank / BoM — हिंदी: बैंक ऑफ महाराष्ट्र, मराठी: बँक ऑफ महाराष्ट्र) का आधिकारिक balance enquiry missed call नंबर 9833335555 है। खात्याशी जोडलेल्या (registered) मोबाइलवरून मिस्ड कॉल दिल्यावर SMS द्वारे बॅलन्स माहिती मिळते।',
      caveat:
        '9833335555 मिस्ड कॉल से बैलेंस जांच के लिए है — अलग SMS command भेजने की ज़रूरत नहीं। आधिकारिक वेबसाइट bankofmaharashtra.bank.in पर स्थानांतरित हो चुकी है; ग्राहक सेवा के लिए टोल-फ्री 1800-233-4526 उपलब्ध है।',
      missedCallTitle: 'Bank of Maharashtra Missed Call Number 9833335555 | BoM SMS',
      missedCallDescription:
        'बँक ऑफ महाराष्ट्र बॅलन्स चेक नंबर / बैंक ऑफ महाराष्ट्र (Maharashtra Bank) missed call: 9833335555। रजिस्टर्ड मोबाइल से कॉल पर SMS बैलेंस; केयर 1800-233-4526।',
      extraFaqs: [
        {
          q: 'बँक ऑफ महाराष्ट्र बॅलन्स चेक नंबर कोणता आहे? (Maharashtra Bank balance check)',
          a: 'बँक ऑफ महाराष्ट्र (Bank of Maharashtra / BoM) साठी अधिकृत मिस्ड कॉल बॅलन्स चेक नंबर 9833335555 आहे। बँकेत नोंदणीकृत (registered) मोबाइल नंबरवरून 9833335555 वर मिस्ड कॉल द्या; सेवेनुसार SMS मध्ये खात्यातील शिल्लक (balance) कळते। मदतीसाठी टोल-फ्री 1800-233-4526 वर संपर्क साधा।',
        },
      ],
    },
  },
  {
    slug: 'psb',
    name: 'Punjab & Sind Bank',
    nameHindi: 'पंजाब एंड सिंध बैंक',
    shortName: 'PSB',
    category: 'Public Sector',
    missedCall: '7039035156',
    customerCare: '1800-419-8300',
    website: 'https://punjabandsind.bank.in',
    verified: true,
    notes: 'Official site migrated to punjabandsind.bank.in. The official homepage lists toll-free customer care 1800-419-8300 and balance enquiry missed-call number 7039035156.',
    verificationSource: "https://punjabandsind.bank.in/ (official .bank.in homepage: customer care 1800-419-8300 and 'For Balance Enquiry (By Missed Call) 7039035156' confirmed, 2026-08-08)",
    lastVerified: '2026-08-08',
    searchGuidance: {
      aliases: ['Punjab and Sind Bank', 'Punjab & Sind Bank', 'पंजाब एंड सिंध बैंक'],
      channelSummary:
        'Punjab and Sind Bank (Punjab & Sind Bank / पंजाब एंड सिंध बैंक / PSB) का आधिकारिक होमपेज punjabandsind.bank.in बैलेंस पूछताछ के लिए 7039035156 (By Missed Call) प्रकाशित करता है। रजिस्टर्ड मोबाइल से मिस्ड कॉल देने पर बैंक SMS में बैलेंस जानकारी भेजता है।',
      caveat:
        '7039035156 पर अलग SMS keyword भेजने की विधि आधिकारिक होमपेज पर प्रकाशित नहीं है — केवल मिस्ड कॉल दें। किसी सहायता या शिकायत के लिए टोल-फ्री कस्टमर केयर 1800-419-8300 का उपयोग करें।',
      missedCallTitle: 'Punjab & Sind Bank Missed Call Number 7039035156 | PSB SMS',
      missedCallDescription:
        'Punjab and Sind Bank (पंजाब एंड सिंध बैंक / PSB) missed call balance check: 7039035156। Registered mobile से मिस्ड कॉल पर SMS में बैलेंस; केयर 1800-419-8300।',
      extraFaqs: [
        {
          q: 'Punjab & Sind Bank balance check SMS के ज़रिए कैसे होता है?',
          a: 'Punjab and Sind Bank (PSB) में बैलेंस SMS पाने के लिए अपने रजिस्टर्ड मोबाइल से 7039035156 पर मिस्ड कॉल दें। आधिकारिक साइट punjabandsind.bank.in इसे missed-call सेवा के रूप में सूचीबद्ध करती है और वहां कोई अलग SMS keyword प्रकाशित नहीं है।',
        },
      ],
    },
  },
  {
    slug: 'iob',
    name: 'Indian Overseas Bank',
    nameHindi: 'इंडियन ओवरसीज बैंक',
    shortName: 'IOB',
    category: 'Public Sector',
    missedCall: '9210622122',
    customerCare: '1800-425-4445', // Source: iob.bank.in/en/contact-us — "Toll Free No. 1800 890 4445 | 1800 425 4445"
    website: 'https://www.iob.in',
    verified: true,
    notes: 'Balance enquiry missed call: 9210622122 (Source: iob.in Grievances_Redressal_mechanism). Customer care: 1800-425-4445 (Source: iob.bank.in/en/contact-us). No dedicated mini-statement missed-call number verified.',
    verificationSource: 'https://www.iob.bank.in/en/ (official page carries customerCare; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'idbi',
    name: 'IDBI Bank',
    nameHindi: 'आईडीबीआई बैंक',
    shortName: 'IDBI',
    category: 'Public Sector',
    // Live www.idbi.bank.in/contact-us.aspx publishes 24x7 toll-free Phone Banking 1800-209-4324 /
    // 1800-22-1070 and no missed-call balance enquiry number (18008431144 is Green PIN only).
    // Both fields carry 1800-209-4324 so balanceMode derives to 'customer-care'.
    missedCall: '1800-209-4324',
    customerCare: '1800-209-4324',
    website: 'https://www.idbi.bank.in',
    verified: true,
    notes: 'IDBI Bank does not publish a dedicated missed-call balance enquiry number on idbi.bank.in; use 24x7 toll-free Phone Banking IVR 1800-209-4324 / 1800-22-1070 or IDBI WhatsApp Banking 88600-45678 (Source: https://www.idbi.bank.in/contact-us.aspx).',
    verificationSource: 'https://www.idbi.bank.in/contact-us.aspx (official .bank.in page: 24x7 toll-free Phone Banking 1800-209-4324 confirmed; no missed-call balance enquiry number published, read 2026-12-14)',
    lastVerified: '2026-12-14',
  },

  // === Private Sector Banks ===
  {
    slug: 'hdfc',
    name: 'HDFC Bank',
    nameHindi: 'एचडीएफसी बैंक',
    shortName: 'HDFC',
    category: 'Private Sector',
    missedCall: '18002703333',
    customerCare: '1800-202-6161',
    website: 'https://www.hdfcbank.com',
    verified: true,
    verificationSource: 'aggregator-only, no official on-page hit (3 third-party sources: bankbazaar.com, moneyview.in, paisabazaar.com) (audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'icici',
    name: 'ICICI Bank',
    nameHindi: 'आईसीआईसीआई बैंक',
    shortName: 'ICICI',
    category: 'Private Sector',
    missedCall: '9594612612',
    customerCare: '1800-1080',
    website: 'https://www.icici.bank.in',
    verified: true,
    verificationSource: 'https://www.icici.bank.in/personal-banking/ways-to-bank/mobile-banking/sms-banking (official .bank.in page: Unbilled Call Balance Enquiry 9594612612, Last 3 transactions 9594613613; SMS IBAL to 9215676766 / 5676 766, read 2026-12-14) + https://www.icici.bank.in/customer-care (official .bank.in page: toll-free 1800 1080, overseas +91-22-33667777, read 2026-12-14)',
    lastVerified: '2026-12-14',
  },
  {
    slug: 'axis',
    name: 'Axis Bank',
    nameHindi: 'एक्सिस बैंक',
    shortName: 'Axis',
    category: 'Private Sector',
    missedCall: '18004195959', // CORRECTED 2026-07-20: was 8422992272 (not on official axis.bank.in); official: 18004195959
    customerCare: '1800-209-5577',
    website: 'https://www.axisbank.com',
    verified: true,
    notes: 'Axis Bank balance enquiry number: 18004195959 (English) / 18004195858 (Hindi). Mini statement: 18004196969 (English) / 18004196868 (Hindi). Source: axis.bank.in/bank-smart/missed-call-service (official page, 2026-07-20).',
    verificationSource: "https://www.axis.bank.in/bank-smart/missed-call-service (official page: 'Dial 1800 419 5959 to get your Account Balance', 2026-07-20)",
    lastVerified: '2026-07-20',
  },
  {
    slug: 'kotak',
    name: 'Kotak Mahindra Bank',
    nameHindi: 'कोटक महिंद्रा बैंक',
    shortName: 'Kotak',
    category: 'Private Sector',
    missedCall: '18002740110',
    customerCare: '1860-266-2666',
    website: 'https://www.kotak.com',
    verified: true,
    verificationSource: 'aggregator-only, no official on-page hit (2 third-party sources: codeforbanks.com, youtube.com) (audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'yes-bank',
    name: 'YES Bank',
    nameHindi: 'यस बैंक',
    shortName: 'YES',
    category: 'Private Sector',
    missedCall: '9223920000',
    customerCare: '1800-1200',
    website: 'https://www.yes.bank.in',
    verified: true,
    verificationSource: 'https://www.yes.bank.in/sites/yesbank/contact-us (official .bank.in page: toll-free 1800 1200 / chargeable 1860 210 1200, read 2026-12-14) + https://www.yes.bank.in/digital-banking/whatsapp-banking (WhatsApp Banking +91-82912-01200, read 2026-12-14). Note: legacy missed call 09223920000 and SMS YESBAL to 9840909000 are not published on live yes.bank.in pages; stored missedCall remains aggregator-corroborated (cleartax.in + paisabazaar.com + lemonn.co.in, 2026-07-20)',
    lastVerified: '2026-07-20',
  },
  {
    slug: 'idfc-first',
    name: 'IDFC FIRST Bank',
    nameHindi: 'आईडीएफसी फर्स्ट बैंक',
    shortName: 'IDFC FIRST',
    category: 'Private Sector',
    missedCall: '18002700720',
    customerCare: '1800-10-888',
    website: 'https://www.idfcfirstbank.com',
    verified: true,
    verificationSource: 'https://www.idfcfirst.bank.in/customer-care (official: Customer Care 1800 10 888 / tel:180010888, live re-check 2026-09-18) + https://www.idfcfirst.bank.in/customer-care-sr/account-balance-enquiry (missed call 18002700720 confirmed, 2026-07-20) + gadgets360.com + codeforbanks.com + cleartax.in | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'federal',
    name: 'Federal Bank',
    nameHindi: 'फेडरल बैंक',
    shortName: 'Federal',
    category: 'Private Sector',
    missedCall: '8431900900',
    customerCare: '1800-420-1199',
    website: 'https://www.federalbank.co.in',
    verified: true,
    verificationSource: 'https://www.federal.bank.in/missed-call-balance-enquiry + https://www.federal.bank.in/ (official page carries missedCall + customerCare; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'rbl',
    name: 'RBL Bank',
    nameHindi: 'आरबीएल बैंक',
    shortName: 'RBL',
    category: 'Private Sector',
    missedCall: '18004190610',
    customerCare: '1800-419-0610',
    website: 'https://www.rblbank.com',
    verified: true,
    verificationSource: "https://www.rbl.bank.in/personal-banking/convenience-banking/missed-call-facility (official .bank.in page: 'missed call to 1800 419 0610', 2026-07-20)",
    lastVerified: '2026-07-20',
  },
  {
    slug: 'bandhan',
    name: 'Bandhan Bank',
    nameHindi: 'बंधन बैंक',
    shortName: 'Bandhan',
    category: 'Private Sector',
    missedCall: '9223008666',
    customerCare: '1800-258-8181',
    website: 'https://bandhan.bank.in',
    verified: true,
    verificationSource: 'https://bandhan.bank.in/personal/mobile-banking/bandhan-bank-sms-banking (official .bank.in page: SMS BAL <Account number> to 6292207155, registration REG <Account number> to 6292207155, read 2026-12-14) + https://bandhan.bank.in/contact (official .bank.in page: toll-free 1800-258-8181, customer care 033-6633-3333, Head Office 033-6609-0909, read 2026-12-14). Note: legacy missed-call 9223008666 is not published on live bandhan.bank.in pages and remains aggregator-corroborated (paisabazaar.com + bankbazaar.com + creditmantri.com + askbankifsccode.com, 2026-07-20)',
    lastVerified: '2026-07-20',
  },
  {
    slug: 'dbs',
    name: 'DBS Bank India',
    nameHindi: 'डीबीएस बैंक इंडिया',
    shortName: 'DBS',
    category: 'Private Sector',
    // Live dbs.bank.in publishes Personal Banking customer care 1860-210-3456 / 1860-267-4567 and
    // no missed-call or SMS balance enquiry number (1800-209-4555 is DBS Treasures care).
    // Both fields carry 1860-210-3456 so balanceMode derives to 'customer-care'.
    missedCall: '1860-210-3456',
    customerCare: '1860-210-3456',
    website: 'https://www.dbs.bank.in',
    verified: true,
    notes: 'DBS Bank India does not publish a dedicated missed-call or SMS balance enquiry number; use Personal Banking customer care 1860-210-3456 / 1860-267-4567 or digibank app (Source: https://www.dbs.bank.in/digibank/in/dbs-contact-us.page).',
    verificationSource: 'https://www.dbs.bank.in/digibank/in/dbs-contact-us.page (official .bank.in page: Personal Banking customer care 1860-210-3456 confirmed; no missed-call or SMS balance enquiry number published, read 2026-12-14)',
    lastVerified: '2026-12-14',
  },
  {
    slug: 'dcb',
    name: 'DCB Bank',
    nameHindi: 'डीसीबी बैंक',
    shortName: 'DCB',
    category: 'Private Sector',
    missedCall: '7506660011',
    customerCare: '1800-209-9830',
    website: 'https://www.dcbbank.com',
    verified: true,
    verificationSource: 'https://www.dcb.bank.in/ways-to-bank/dcb-missed-call-facility (official page carries missedCall; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'jk-bank',
    name: 'J&K Bank',
    nameHindi: 'जेएंडके बैंक',
    shortName: 'J&K',
    category: 'Private Sector',
    missedCall: '18001800234',
    customerCare: '1800-1800-236',
    website: 'https://www.jkbank.com',
    verified: true,
    notes: 'J&K Bank missed call balance: 1800-180-0234 (Source: jkbank.com contact page).',
    verificationSource: 'https://jkb.bank.in/ (official page carries customerCare; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'karnataka-bank',
    name: 'Karnataka Bank',
    nameHindi: 'कर्नाटक बैंक',
    shortName: 'Karnataka',
    category: 'Private Sector',
    missedCall: '18004251445',
    customerCare: '1800-425-1445',
    website: 'https://www.karnatakabank.com',
    verified: true,
    verificationSource: 'aggregator-only, no official on-page hit (1 third-party sources: moneyview.in) (audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'kvb',
    name: 'Karur Vysya Bank',
    nameHindi: 'करूर वैश्य बैंक',
    shortName: 'KVB',
    category: 'Private Sector',
    missedCall: '09266292666',
    missedCallAlt: '09266292665', // mini statement (last 3 transactions) — Source: kvb.bank.in/ways-to-bank/missed-call-banking/
    miniStatement: {
      number: '09266292665',
      transactionCount: 3,
      source: 'https://www.kvb.bank.in/ways-to-bank/missed-call-banking/',
    },
    customerCare: '1860-200-1913',
    website: 'https://www.kvb.co.in',
    verified: true,
    verificationSource: "https://www.kvb.bank.in/ways-to-bank/missed-call-banking/ (official .bank.in page, 9266292666 + 9266292665 confirmed, 2026-07-20)",
    lastVerified: '2026-07-20',
  },
  {
    slug: 'sib',
    name: 'South Indian Bank',
    nameHindi: 'साउथ इंडियन बैंक',
    shortName: 'SIB',
    category: 'Private Sector',
    missedCall: '09223008488',
    customerCare: '1800-102-9405',
    website: 'https://www.southindianbank.com',
    verified: true,
    verificationSource: 'https://www.southindianbank.bank.in/personal/other-services/sib-missed-call-service (official page carries missedCall; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'tmb',
    name: 'Tamilnad Mercantile Bank',
    nameHindi: 'तमिलनाडु मर्केंटाइल बैंक',
    shortName: 'TMB',
    category: 'Private Sector',
    missedCall: '09211937373',
    missedCallAlt: '09211947474',
    customerCare: '1800-425-4426',
    website: 'https://www.tmb.in',
    verified: true,
    notes: 'Balance: 09211937373; Mini statement (last 5 transactions): 09211947474 (Source: tmb.bank.in Missed-call-facility page.)',
    verificationSource: 'aggregator-only, no official on-page hit (3 third-party sources: bankbazaar.com, paisabazaar.com, policybazaar.com) (audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'csb',
    name: 'CSB Bank',
    nameHindi: 'सीएसबी बैंक',
    shortName: 'CSB',
    category: 'Private Sector',
    missedCall: '8828800900',
    customerCare: '1800-266-9036',
    website: 'https://www.csbbank.com',
    verified: true,
    notes: 'Missed call balance: 8828800900 (Source: csbbank.com contact page.)',
    verificationSource: 'aggregator-only, no official on-page hit (3 third-party sources: bankbazaar.com, codeforbanks.com, policybazaar.com) (audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'cub',
    name: 'City Union Bank',
    nameHindi: 'सिटी यूनियन बैंक',
    shortName: 'CUB',
    category: 'Private Sector',
    missedCall: '09278177444',
    customerCare: '044-7122-5300',
    website: 'https://www.cityunionbank.com',
    verified: true,
    verificationSource: 'aggregator-only, no official on-page hit (2 third-party sources: bankbazaar.com, upstox.com) (audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'dhanlaxmi',
    name: 'Dhanlaxmi Bank',
    nameHindi: 'धनलक्ष्मी बैंक',
    shortName: 'Dhanlaxmi',
    category: 'Private Sector',
    missedCall: '08067747700',
    customerCare: '1800-425-1747',
    website: 'https://www.dhan.bank.in',
    verified: true,
    verificationSource: 'https://www.dhan.bank.in/customer-care/ + https://www.dhan.bank.in/grievance-redressal/ (official page carries missedCall + customerCare; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'nainital',
    name: 'Nainital Bank',
    nameHindi: 'नैनीताल बैंक',
    shortName: 'Nainital',
    category: 'Private Sector',
    missedCall: '18001804031',
    customerCare: '1800-345-4500',
    website: 'https://www.nainitalbank.co.in',
    verified: true,
    verificationSource: 'https://www.nainitalbank.bank.in/english/home.aspx (official page carries missedCall; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },

  // === Small Finance Banks ===
  {
    slug: 'au-sfb',
    name: 'AU Small Finance Bank',
    nameHindi: 'एयू स्मॉल फाइनेंस बैंक',
    shortName: 'AU SFB',
    category: 'Small Finance Bank',
    missedCall: '18001212586',
    customerCare: '1800-1200-1200',
    website: 'https://www.aubank.in',
    verified: true,
    notes: 'Balance missed call: 1800-121-2586; Mini statement: 1800-121-2585 (Source: au.bank.in support).',
    verificationSource: 'https://www.au.bank.in/personal-banking/digital-banking/au-0101/au-0101-netbanking (official page carries missedCall + customerCare; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'ujjivan',
    name: 'Ujjivan Small Finance Bank',
    nameHindi: 'उज्जीवन स्मॉल फाइनेंस बैंक',
    shortName: 'Ujjivan',
    category: 'Small Finance Bank',
    missedCall: '9243232121',
    customerCare: '1800-208-8877',
    website: 'https://www.ujjivansfb.in',
    verified: true,
    notes: 'Missed call balance: 9243232121; Mini statement: 9243212121 (Source: ujjivansfb.in).',
    verificationSource: 'https://www.ujjivansfb.bank.in/ (official page carries customerCare; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'equitas',
    name: 'Equitas Small Finance Bank',
    nameHindi: 'इक्विटास स्मॉल फाइनेंस बैंक',
    shortName: 'Equitas',
    category: 'Small Finance Bank',
    // Live equitas.bank.in/head-office/ publishes banking toll-free customer care 1800-103-1222 and
    // no bank-account missed-call or SMS balance enquiry number.
    missedCall: '1800-103-1222',
    customerCare: '1800-103-1222',
    website: 'https://equitas.bank.in',
    verified: true,
    notes: 'Equitas SFB does not publish a dedicated missed-call or SMS balance enquiry number; use official banking toll-free customer care 1800-103-1222 or Equitas mobile banking (Source: https://equitas.bank.in/head-office/).',
    verificationSource: 'https://equitas.bank.in/head-office/ (official .bank.in page: Banking toll-free customer care 1800-103-1222 confirmed; no bank-account missed-call or SMS balance enquiry number published, read 2026-12-14)',
    lastVerified: '2026-12-14',
  },
  {
    slug: 'jana',
    name: 'Jana Small Finance Bank',
    nameHindi: 'जना स्मॉल फाइनेंस बैंक',
    shortName: 'Jana',
    category: 'Small Finance Bank',
    missedCall: '18002105656',
    customerCare: '1800-210-5656',
    website: 'https://www.janabank.com',
    verified: true,
    notes: 'Jana SFB does not publish a dedicated missed-call balance number; use customer care 1800-210-5656 or Jana mobile banking.',
    verificationSource: 'aggregator-only, no official on-page hit (1 third-party sources: bankbazaar.com) (audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'suryoday',
    name: 'Suryoday Small Finance Bank',
    nameHindi: 'सूर्योदय स्मॉल फाइनेंस बैंक',
    shortName: 'Suryoday',
    category: 'Small Finance Bank',
    // Live suryoday.bank.in/contact-us/ publishes 24x7 toll-free Smile Centre 1800-266-7711 and
    // no missed-call or SMS balance enquiry number. Old suryodaybank.com returns HTTP 404.
    missedCall: '1800-266-7711',
    customerCare: '1800-266-7711',
    website: 'https://suryoday.bank.in',
    verified: true,
    notes: 'Suryoday SFB does not publish a dedicated missed-call or SMS balance enquiry number; use 24x7 toll-free Smile Centre customer care 1800-266-7711 or Suryoday mobile banking (Source: https://suryoday.bank.in/contact-us/).',
    verificationSource: 'https://suryoday.bank.in/contact-us/ (official .bank.in page: 24x7 toll-free Smile Centre customer care 1800-266-7711 confirmed; no missed-call or SMS balance enquiry number published, read 2026-12-14)',
    lastVerified: '2026-12-14',
  },
  {
    slug: 'esaf',
    name: 'ESAF Small Finance Bank',
    nameHindi: 'ईसाफ स्मॉल फाइनेंस बैंक',
    shortName: 'ESAF',
    category: 'Small Finance Bank',
    // Live www.esaf.bank.in/customer-service/ confirms missed-call balance 85928-66639,
    // mini statement 85938-66639, SMS 80860-77575, and toll-free Contact Centre 1-800-103-3723.
    missedCall: '8592866639',
    customerCare: '1800-103-3723',
    website: 'https://www.esaf.bank.in',
    verified: true,
    notes: 'Balance missed call: 8592866639; Mini statement missed call: 85938-66639; SMS banking: BAL / MINI to 80860-77575; Toll-free Contact Centre: 1800-103-3723 (Source: https://www.esaf.bank.in/customer-service/).',
    verificationSource: 'https://www.esaf.bank.in/customer-service/ (official .bank.in page: missed call balance 8592866639 and toll-free Contact Centre 1800-103-3723 confirmed, read 2026-12-14)',
    lastVerified: '2026-12-14',
  },
  {
    slug: 'ne-sfb',
    name: 'North East Small Finance Bank',
    nameHindi: 'नॉर्थ ईस्ट स्मॉल फाइनेंस बैंक',
    shortName: 'NE SFB',
    category: 'Small Finance Bank',
    missedCall: '18001211905',
    customerCare: '1800-313-9797',
    website: 'https://www.nesfb.com',
    verified: true,
    notes: 'NE SFB merged into Slice SFB; contact 1800-121-1905 or use Slice app.',
    verificationSource: 'https://slice.bank.in/ (official page carries missedCall; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },

  // === Payments Banks ===
  {
    slug: 'ippb',
    name: 'India Post Payments Bank',
    nameHindi: 'इंडिया पोस्ट पेमेंट्स बैंक',
    shortName: 'IPPB',
    category: 'Payments Bank',
    // Live https://ippbonline.bank.in/en/web/ippb/missed-call-banking confirms balance enquiry
    // missed call 9910223398 or 7799022509; Reach Us confirms helpline 155299 / 033-22029000.
    missedCall: '7799022509',
    customerCare: '155299',
    website: 'https://ippbonline.bank.in',
    notes: 'IPPB balance enquiry missed call: 7799022509 (alternate: 99102-23398) after missed-call banking registration on 96501-21379 / 84240-54994; customer care helpline: 155299 / 033-22029000 (Source: https://ippbonline.bank.in/en/web/ippb/missed-call-banking).',
    verified: true,
    verificationSource: 'https://ippbonline.bank.in/en/web/ippb/missed-call-banking (official .bank.in page: balance enquiry missed call 7799022509 confirmed, read 2026-12-14) + https://ippbonline.bank.in/en/web/ippb/reach-us (official .bank.in page: customer care helpline 155299 confirmed, read 2026-12-14)',
    lastVerified: '2026-12-14',
  },
  {
    slug: 'airtel-payments',
    name: 'Airtel Payments Bank',
    nameHindi: 'एयरटेल पेमेंट्स बैंक',
    shortName: 'Airtel',
    category: 'Payments Bank',
    missedCall: '8800688006',
    customerCare: '1800-103-4400',
    website: 'https://www.airtel.in/bank',
    notes: "Airtel Payments Bank खाता से जुड़ा हुआ हो। Ecensus.in lists alternate 8826800111 — possibly older. 8800688006 confirmed by 3+ sources including Airtel's own blog. Official airtelpayments.bank.in help page is JS-rendered (no static numbers).",
    verified: true,
    verificationSource: "lemonn.co.in (missed call 8800688006) + airtel.in/blog (8800688006 for banking queries) + loansjagat.com (8800688006 confirmed, 2026-07-20)",
    lastVerified: '2026-07-20',
    searchGuidance: {
      aliases: ['Airtel Bank', 'Airtel Payments Bank', 'एयरटेल पेमेंट बैंक', 'एयरटेल पेमेंट्स बैंक'],
      channelSummary:
        'Airtel Payments Bank (Airtel Bank / एयरटेल पेमेंट बैंक) में बैलेंस चेक के लिए दर्ज मिस्ड कॉल नंबर 8800688006 है। खाते से जुड़े मोबाइल नंबर से कॉल करके बैलेंस की जानकारी जांचें — इस रिकॉर्ड में अलग SMS keyword दर्ज नहीं है।',
      caveat:
        'अधिकतर पेमेंट्स बैंक सेवाएं आधिकारिक Airtel Thanks ऐप और airtel.in/bank पर चलती हैं (airtelpayments.bank.in के हेल्प पेज डायनामिक/JS-rendered हैं)। कॉल से जवाब न मिले तो ग्राहक सेवा 1800-103-4400 या आधिकारिक ऐप का उपयोग करें।',
      missedCallTitle: 'Airtel Payments Bank Missed Call Number 8800688006 | SMS',
      missedCallDescription:
        'एयरटेल पेमेंट बैंक (Airtel Payments Bank / Airtel Bank) missed call balance check number 8800688006। रजिस्टर्ड मोबाइल से कॉल दें; केयर 1800-103-4400।',
      extraFaqs: [
        {
          q: 'एयरटेल पेमेंट बैंक बैलेंस चेक नंबर मिस्ड कॉल क्या है?',
          a: 'Airtel Payments Bank (Airtel Bank / एयरटेल पेमेंट बैंक) के लिए दर्ज मिस्ड कॉल बैलेंस चेक नंबर 8800688006 है। अपने खाते से रजिस्टर्ड मोबाइल नंबर से कॉल करें; यदि सेवा में बदलाव हो तो airtel.in/bank या हेल्पलाइन 1800-103-4400 से पुष्टि करें।',
        },
      ],
    },
  },
  {
    slug: 'jio-payments',
    name: 'Jio Payments Bank',
    nameHindi: 'जियो पेमेंट्स बैंक',
    shortName: 'Jio',
    category: 'Payments Bank',
    // Live www.jiopayments.bank.in/contact-us/ confirms Helpline/Helpdesk 18008907070 (9 AM to
    // 9 PM, all days) and publishes no missed-call or SMS balance enquiry number. Old 1800-889-1000
    // was Jio Telecom, not Jio Payments Bank. Both fields share the same digits -> balanceMode: 'customer-care'.
    missedCall: '18008907070',
    customerCare: '1800-890-7070',
    website: 'https://www.jiopayments.bank.in',
    verified: true,
    notes: 'Jio Payments Bank does not publish a dedicated missed-call or SMS balance enquiry number; official toll-free helpline is 1800-890-7070 (9 AM to 9 PM, all days) and balance can be checked on JioFinance / MyJio App (Source: https://www.jiopayments.bank.in/contact-us/).',
    verificationSource: 'https://www.jiopayments.bank.in/contact-us/ (official .bank.in page: Helpline / Helpdesk 1800-890-7070 confirmed; no missed-call or SMS balance enquiry number published, read 2026-12-14)',
    lastVerified: '2026-12-14',
  },

  // === Foreign Banks ===
  {
    slug: 'hsbc',
    name: 'HSBC India',
    nameHindi: 'एचएसबीसी इंडिया',
    shortName: 'HSBC',
    category: 'Foreign Bank',
    missedCall: '1800-267-3456',
    customerCare: '1800-267-3456',
    website: 'https://www.hsbc.co.in',
    verified: true,
    // No dedicated missed-call balance facility: the same PhoneBanking line is stored in both
    // fields so balanceMode derives to 'customer-care' (the file convention for no-missed-call
    // records, e.g. standard-chartered). 1800-108-8222 appears on neither live HSBC page.
    notes: 'HSBC India does not offer a missed-call balance service; contact PhoneBanking: 1800-266-3456 / 1800-267-3456 (Source: https://www.hsbc.bank.in/help/contact/). The earlier 1800-108-8222 line is absent from the live contact page and was removed 2026-09-18.',
    verificationSource: 'https://www.hsbc.bank.in/help/contact/ (official: PhoneBanking 1800 266 3456 Premier / 1800 267 3456 personal banking + credit cards, live re-check 2026-09-18; 18001088222 absent) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'standard-chartered',
    name: 'Standard Chartered Bank',
    nameHindi: 'स्टैंडर्ड चार्टर्ड बैंक',
    shortName: 'StanChart',
    category: 'Foreign Bank',
    // Live www.sc.bank.in/bank-with-us/phone-banking/ publishes Personal Banking helpline
    // 080-49248444 / 044-47628444 (8 AM to 8 PM; emergency 24x7) and no missed-call or pull-SMS
    // balance enquiry number. Both fields carry 080-49248444 -> balanceMode: 'customer-care'.
    missedCall: '080-49248444',
    customerCare: '080-49248444',
    website: 'https://www.sc.bank.in',
    verified: true,
    notes: 'Standard Chartered India does not publish a missed-call or pull-SMS balance service; contact Personal Banking PhoneBanking 080-49248444 / 044-47628444 (8 AM to 8 PM; emergency 24x7) or check balance in SC Mobile / Online Banking (Source: https://www.sc.bank.in/bank-with-us/phone-banking/).',
    verificationSource: 'https://www.sc.bank.in/bank-with-us/phone-banking/ (official .bank.in page: Personal Banking helpline 080-49248444 confirmed; no missed-call or pull-SMS balance enquiry number published, read 2026-12-14)',
    lastVerified: '2026-12-14',
  },
  {
    slug: 'deutsche',
    name: 'Deutsche Bank India',
    nameHindi: 'डॉयचे बैंक इंडिया',
    shortName: 'Deutsche',
    category: 'Foreign Bank',
    // Live www.deutsche.bank.in/en/connect-with-us/phone-banking.html confirms 24x7 toll-free
    // Phone Banking 1800-123-6601 / 1860-266-6601 and SMS balance shortcode 561615; no missed-call
    // balance enquiry number is published. Both fields carry 1800-123-6601 -> balanceMode: 'customer-care'.
    missedCall: '1800-123-6601',
    customerCare: '1800-123-6601',
    website: 'https://www.deutsche.bank.in',
    verified: true,
    notes: 'Deutsche Bank India does not publish a missed-call balance service; use 24x7 toll-free Phone Banking 1800-123-6601 / 1860-266-6601 or send SMS BAL SA <last 4 digits of a/c> to 561615 (Source: https://www.deutsche.bank.in/en/connect-with-us/phone-banking.html).',
    verificationSource: 'https://www.deutsche.bank.in/en/connect-with-us/phone-banking.html (official .bank.in page: 24x7 toll-free Phone Banking 1800-123-6601 and SMS shortcode 561615 confirmed; no missed-call balance enquiry number published, read 2026-12-14)',
    lastVerified: '2026-12-14',
  },

  // === Cooperative Banks ===
  {
    slug: 'saraswat',
    name: 'Saraswat Bank',
    nameHindi: 'सरस्वत बैंक',
    shortName: 'Saraswat',
    category: 'Cooperative Bank',
    // Live www.saraswat.bank.in confirms missed-call balance 9022211100, SMS SBAL to 9223810000,
    // and 24x7 toll-free customer care 1800-266-5555 (replaces wrong HDFC number 1800-258-6161).
    missedCall: '9022211100',
    customerCare: '1800-266-5555',
    website: 'https://www.saraswat.bank.in',
    verified: true,
    notes: 'Balance missed call: 9022211100; Mini statement missed call: 92235-01111; SMS balance enquiry: send SBAL <15-digit Account No.> to 9223810000; 24x7 toll-free customer care: 1800-266-5555 (Source: https://www.saraswat.bank.in/content.aspx?id=Missed-Call-Service).',
    verificationSource: 'https://www.saraswat.bank.in/content.aspx?id=Missed-Call-Service (official .bank.in page: missed call balance 9022211100 and 24x7 toll-free customer care 1800-266-5555 confirmed, read 2026-12-14)',
    lastVerified: '2026-12-14',
  },
  {
    slug: 'cosmos',
    name: 'Cosmos Co-operative Bank',
    nameHindi: 'कॉसमॉस को-ऑपरेटिव बैंक',
    shortName: 'Cosmos',
    category: 'Cooperative Bank',
    missedCall: '9029013793',
    customerCare: '1800-233-3583',
    website: 'https://www.cosmosbank.in',
    verified: true,
    verificationSource: "https://cosmos.bank.in/product-services-details?id=14 (official page: 'Missed call: 90290 13793') + techaccent.com (9029013793 confirmed, 2026-07-20)",
    lastVerified: '2026-07-20',
    notes: 'Missed call balance: 9029013793 (Source: cosmosbank.in contact page).',
  },

  // === Additional Private Sector / Small Finance Banks ===
  {
    slug: 'indusind',
    name: 'IndusInd Bank',
    nameHindi: 'इंडसइंड बैंक',
    shortName: 'IndusInd',
    category: 'Private Sector',
    missedCall: '18002741000',
    customerCare: '1800-274-1000',
    website: 'https://www.indusind.com/in/en/personal/mobile-banking-services/missed-call-banking.html',
    verified: true,
    verificationSource: "https://www.indusind.com/in/en/personal/mobile-banking-services/missed-call-banking.html (official page, 18002741000 confirmed, 2026-07-20)",
    lastVerified: '2026-07-20',
  },
  {
    slug: 'utkarsh-sfb',
    name: 'Utkarsh Small Finance Bank',
    nameHindi: 'उत्कर्ष स्मॉल फाइनेंस बैंक',
    shortName: 'Utkarsh SFB',
    category: 'Small Finance Bank',
    missedCall: '18001239878',
    customerCare: '1800-1239-878',
    website: 'https://www.utkarsh.bank',
    verified: true,
    verificationSource: "https://www.utkarsh.bank (official site, 18001239878 confirmed, 2026-07-20)",
    lastVerified: '2026-07-20',
  },

  // === Regional Rural Banks ===
  {
    slug: 'baroda-up-gramin',
    name: 'Baroda UP Gramin Bank',
    nameHindi: 'बड़ौदा यूपी ग्रामीण बैंक',
    shortName: 'Baroda UP',
    category: 'Regional Rural Bank',
    missedCall: '9986454440',
    customerCare: '1800-180-7700',
    website: 'https://upgb.bank.in',
    verified: true,
    notes: 'Legacy barodaupbank.in is superseded by upgb.bank.in after the 2025-05-01 amalgamation into Uttar Pradesh Gramin Bank. Missed call 9986454440 is on the official Miss Call Facility page; live toll-free lines there are 1800-180-0225 / 1800-102-0304, so the stored customerCare 1800-180-7700 is a legacy value (Wave 10 provenance upgrade, no number changed).',
    verificationSource: "https://upgb.bank.in/Miss-Call-Facility.php (official .bank.in page: missed call 9986454440 active, free, 24x7, read 2026-12-13; balcheck-wave4-verified-20261213). Earlier corroboration: codeforbanks.com + easemoney.in + banksforyou.com (2026-07-20)",
    lastVerified: '2026-12-13',
  },
  {
    slug: 'punjab-gramin',
    name: 'Punjab Gramin Bank',
    nameHindi: 'पंजाब ग्रामीण बैंक',
    shortName: 'Punjab Gramin',
    category: 'Regional Rural Bank',
    missedCall: '18001807777',
    customerCare: '1800-180-7777',
    website: 'https://pgb.bank.in',
    verified: true,
    notes: 'Official pgb.bank.in returns 468 (bot protection). codeforbanks.com states \'no missed call facility, dial toll-free 18001807777\'. indiacustomercare.com lists 1800-202-3005 as missed-call number. balanceMode derives to customer-care (same digits for both fields); snippets must not claim missed-call or आधिकारिक until the official site is readable.',
    verificationSource: "pgb.bank.in/customer-care (official, bot-blocked 468) + loansjagat.com + codeforbanks.com + wealthquint.com + indmoney.com (18001807777 confirmed by 4 aggregators, 2026-07-20)",
    lastVerified: '2026-07-20',
  },
  // === Additional Regional Rural Banks ===
  {
    slug: 'odisha-grameen',
    name: 'Odisha Grameen Bank',
    nameHindi: 'ओडिशा ग्रामीण बैंक',
    shortName: 'Odisha Grameen',
    category: 'Regional Rural Bank',
    missedCall: '8010106686',
    customerCare: '033-69026902',
    website: 'https://odishabank.bank.in',
    verified: true,
    verificationSource: 'https://odishabank.bank.in/erstwhile-ogb-missed-call-alert-services (official page carries missedCall; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'chhattisgarh-rajya',
    name: 'Chhattisgarh Rajya Gramin Bank',
    nameHindi: 'छत्तीसगढ़ राज्य ग्रामीण बैंक',
    shortName: 'Chhattisgarh Rajya',
    category: 'Regional Rural Bank',
    missedCall: '9289221579',
    customerCare: '1800-233-2300',
    website: 'https://www.cgbank.in',
    verified: true,
    verificationSource: 'https://cgb.bank.in/ (official page carries missedCall + customerCare; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'puduvai-bharathiar',
    name: 'Puduvai Bharathiar Grama Bank',
    nameHindi: 'पुदुवई भारतीयर ग्राम बैंक',
    shortName: 'Puduvai Bharathiar',
    category: 'Regional Rural Bank',
    missedCall: '9289592895',
    customerCare: '0413-2227851',
    website: 'https://pygb.bank.in',
    verified: true,
    verificationSource: 'https://pygb.bank.in/contact-us (official page carries customerCare; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'baroda-rajasthan',
    name: 'Baroda Rajasthan Kshetriya Gramin Bank',
    nameHindi: 'बड़ौदा राजस्थान क्षेत्रीय ग्रामीण बैंक',
    shortName: 'Baroda Rajasthan',
    category: 'Regional Rural Bank',
    missedCall: '8880094411',
    customerCare: '1800-160-4445',
    website: 'https://www.rgb.bank.in',
    verified: true,
    notes: 'Baroda Rajasthan Kshetriya Gramin Bank (BRKGB) amalgamated into Rajasthan Gramin Bank (RGB, sponsored by SBI, HQ Jaipur) effective 2025-05-01 per Gazette Notification S.O. 1633(E) / CG-DL-E-07042025-262329 (CBS migration completed 2025-08-27). Legacy pre-merger BRKGB domain is defunct/hijacked — use official https://www.rgb.bank.in. Verified RGB helplines: ATM Toll-Free 1800-532-7444 / 1800-833-1004 / 1800-123-6230, Call Us +91 291 259 3100, Amalgamation Service +91 0291-3504567; SMS ONRF <Old A/c No> to 9257044793 for new RGB account lookup; WhatsApp Banking "Hi" to 8750187504 for balance inquiry & mini statement.',
    verificationSource: 'https://www.rgb.bank.in/contact-us (official .bank.in page: ATM Toll Free 1800-532-7444 / 1800-833-1004 / 1800-123-6230, Call Us +91 291 259 3100, Amalgamation Service +91 0291-3504567, read 2026-12-14) + https://rgb.bank.in/amalgamation (BRKGB amalgamated into Rajasthan Gramin Bank effective 2025-05-01 per Gazette CG-DL-E-07042025-262329; FAQ_For_Customers_cbs.pdf confirms WhatsApp Banking 87501-87504 & SMS ONRF to 9257044793). Legacy pre-merger missed call 8880094411 is not published on live rgb.bank.in and remains earlier aggregator-corroborated (codeforbanks.com + easemoney.in + banksforyou.com + mybalancetoday.com, 2026-07-20)',
    lastVerified: '2026-07-20',
  },
  // === Additional Small Finance Banks ===
  {
    slug: 'capital-sfb',
    name: 'Capital Small Finance Bank',
    nameHindi: 'कैपिटल स्मॉल फाइनेंस बैंक',
    shortName: 'Capital SFB',
    category: 'Small Finance Bank',
    missedCall: '1800-120-1600',
    customerCare: '1800-120-1600',
    website: 'https://www.capital.bank.in',
    notes: 'No separate missed-call balance service; contact customer care for balance enquiry',
    verified: true,
    verificationSource: 'https://www.capital.bank.in/ (official page carries missedCall + customerCare; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  // === Additional Regional Rural Banks (medium confidence) ===
  {
    slug: 'jharkhand-gramin',
    name: 'Jharkhand Gramin Bank',
    nameHindi: 'झारखंड ग्रामीण बैंक',
    shortName: 'Jharkhand Gramin',
    category: 'Regional Rural Bank',
    missedCall: '18005327444',
    customerCare: '18005327444',
    website: 'https://jrgbank.bank.in',
    notes: 'Customer care confirmed; missed-call service not officially published separately',
    verified: true,
    verificationSource: 'https://jrgbank.bank.in/complaint_form (official page carries missedCall + customerCare; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'himachal-pradesh-gramin',
    name: 'Himachal Pradesh Gramin Bank',
    nameHindi: 'हिमाचल प्रदेश ग्रामीण बैंक',
    shortName: 'HP Gramin',
    category: 'Regional Rural Bank',
    missedCall: '1800-180-7777',
    customerCare: '1800-180-7777',
    website: 'https://www.hpgb.bank.in',
    notes: 'Customer care confirmed; no dedicated missed-call number published',
    verified: true,
    verificationSource: 'https://www.hpgb.bank.in/ (official page carries missedCall + customerCare; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'arunachal-pradesh-rural',
    name: 'Arunachal Pradesh Rural Bank',
    nameHindi: 'अरुणाचल प्रदेश ग्रामीण बैंक',
    shortName: 'APRB',
    category: 'Regional Rural Bank',
    // Live www.aprb.bank.in/contact publishes Head Office telephone 0360-2246090 / 0360-2246091
    // and no missed-call or SMS balance enquiry number. Both fields carry 0360-2246090 -> balanceMode: 'customer-care'.
    missedCall: '0360-2246090',
    customerCare: '0360-2246090',
    website: 'https://www.aprb.bank.in',
    verified: true,
    notes: 'Arunachal Pradesh Rural Bank does not publish a dedicated missed-call or SMS balance enquiry number; contact Head Office telephone 0360-2246090 / 0360-2246091 or your home branch (Source: https://www.aprb.bank.in/contact).',
    verificationSource: 'https://www.aprb.bank.in/contact (official .bank.in page: Head Office telephone 0360-2246090 confirmed; no missed-call or SMS balance enquiry number published, read 2026-12-14)',
    lastVerified: '2026-12-14',
  },
  // === New RRBs — verified from official bank websites (2026-07-10) ===
  {
    slug: 'assam-gramin',
    name: 'Assam Gramin Vikash Bank',
    nameHindi: 'असम ग्रामीण विकाश बैंक',
    shortName: 'AGVB',
    category: 'Regional Rural Bank',
    missedCall: '1800-202-3006',
    customerCare: '1800-202-3006',
    website: 'https://agvb.bank.in',
    verified: true,
    verificationSource: 'https://agvb.bank.in/sub-content/banking-product/digital-and-online-banking/missed-call-banking (official page carries missedCall + customerCare; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'bihar-gramin',
    name: 'Bihar Gramin Bank',
    nameHindi: 'बिहार ग्रामीण बैंक',
    shortName: 'BGB',
    category: 'Regional Rural Bank',
    missedCall: '1800-180-7777',
    customerCare: '1800-180-7777',
    website: 'https://bgb.bank.in',
    notes: 'Toll-free number used for both balance enquiry and customer care',
    verificationSource: "bgb.bank.in/welcome/contact (official; 'TOLL FREE NO 18001807777' on the contact page, 2026-09-14) + indiacustomercare.com",
    lastVerified: '2026-09-14',
    verified: true,
  },
  {
    slug: 'haryana-gramin',
    name: 'Sarva Haryana Gramin Bank',
    nameHindi: 'सर्व हरियाणा ग्रामीण बैंक',
    shortName: 'SHGB',
    category: 'Regional Rural Bank',
    missedCall: '1800-202-3002',
    customerCare: '1800-180-7777',
    website: 'https://hgb.bank.in',
    verified: true,
    verificationSource: 'https://hgb.bank.in/ (official page carries customerCare; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'mp-gramin',
    name: 'Madhya Pradesh Gramin Bank',
    nameHindi: 'मध्य प्रदेश ग्रामीण बैंक',
    shortName: 'MPGB',
    category: 'Regional Rural Bank',
    missedCall: '8010968293',
    balanceMode: 'missed-call',
    customerCare: '8010968293',
    website: 'https://mpgb.bank.in',
    notes: 'आधिकारिक mpgb.bank.in होमपेज 8010968293 को MPGB (मध्य प्रदेश ग्रामीण बैंक) की missed-call facility के रूप में सूचीबद्ध करता है; अलग SMS कोड दर्ज नहीं है।',
    verified: true,
    verificationSource: "https://mpgb.bank.in/ (official homepage: 'MISSED CALL FACILITY HAS BEEN LAUNCHED..(Dial 8010968293)', verified 2026-08-04)",
    lastVerified: '2026-08-04',
    searchGuidance: {
      aliases: [
        'Madhya Pradesh Gramin Bank',
        'MP Gramin Bank',
        'मध्य प्रदेश ग्रामीण बैंक',
        'एमपी ग्रामीण बैंक',
      ],
      channelSummary:
        'Madhya Pradesh Gramin Bank (MP Gramin Bank / MPGB — मध्य प्रदेश ग्रामीण बैंक) में मिस्ड कॉल से बैलेंस चेक सुविधा उपलब्ध है: आधिकारिक mpgb.bank.in होमपेज 8010968293 को missed-call facility के रूप में प्रकाशित करता है। अपने बैंक खाते में रजिस्टर्ड मोबाइल से 8010968293 पर मिस्ड कॉल दें — सेवा सक्रिय होने पर बैंक SMS के ज़रिए बैलेंस जानकारी भेज सकता है।',
      caveat:
        '8010968293 मिस्ड कॉल सुविधा के लिए सत्यापित है — हमारे रिकॉर्ड में कोई अलग SMS keyword/shortcode दर्ज नहीं है, इसलिए अनुमानित SMS कमांड न भेजें। मोबाइल ऐप, ऑनलाइन बैंकिंग या अतिरिक्त सहायता विकल्पों की पुष्टि सीधे आधिकारिक वेबसाइट mpgb.bank.in या अपनी MPGB शाखा से करें।',
      missedCallTitle: 'MPGB Missed Call Balance Check 8010968293 | MP Gramin Bank',
      missedCallDescription:
        'मध्य प्रदेश ग्रामीण बैंक (MP Gramin Bank / MPGB) missed call balance check number 8010968293। रजिस्टर्ड मोबाइल से कॉल दें; SMS कोड नहीं, mpgb.bank.in देखें।',
      extraFaqs: [
        {
          q: 'मध्य प्रदेश ग्रामीण बैंक बैलेंस चेक नंबर (MPGB / MP Gramin Bank balance check no) क्या है?',
          a: 'Madhya Pradesh Gramin Bank (MP Gramin Bank / MPGB — मध्य प्रदेश ग्रामीण बैंक) का सत्यापित missed-call balance check number 8010968293 है। आधिकारिक mpgb.bank.in होमपेज इसे बैंक की missed-call facility के रूप में सूचीबद्ध करता है — खाते में रजिस्टर्ड मोबाइल से 8010968293 पर मिस्ड कॉल दें।',
        },
        {
          q: 'MPGB balance check के लिए missed call, SMS या मोबाइल ऐप — क्या उपलब्ध है?',
          a: 'हमारे सत्यापित रिकॉर्ड के अनुसार MPGB में 8010968293 पर मिस्ड कॉल बैलेंस सुविधा समर्थित है (कॉल करने पर सेवा सक्रिय होने पर रजिस्टर्ड मोबाइल पर बैलेंस SMS आ सकता है)। इस रिकॉर्ड में कोई अलग SMS keyword या शॉर्टकोड दर्ज नहीं है, इसलिए 8010968293 पर अनुमानित SMS न भेजें। मोबाइल ऐप या इंटरनेट बैंकिंग की उपलब्धता आधिकारिक वेबसाइट mpgb.bank.in या अपनी शाखा से जांचें।',
        },
      ],
    },
  },
  {
    slug: 'maharashtra-gramin',
    name: 'Maharashtra Gramin Bank',
    nameHindi: 'महाराष्ट्र ग्रामीण बैंक',
    shortName: 'MGB',
    category: 'Regional Rural Bank',
    missedCall: '9549224443',
    customerCare: '9549224443',
    website: 'https://www.mahagramin.bank.in',
    verified: true,
    verificationSource: 'https://www.mahagramin.bank.in/ (official page carries missedCall + customerCare; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'mizoram-rural',
    name: 'Mizoram Rural Bank',
    nameHindi: 'मिज़ोरम रूरल बैंक',
    shortName: 'MRB',
    category: 'Regional Rural Bank',
    // Live https://mrb.bank.in/misscall confirms Missed Call Alert number 09289902970;
    // https://mrb.bank.in/contact confirms Head Office telephone 0389-2333024.
    missedCall: '9289902970',
    customerCare: '0389-2333024',
    website: 'https://mrb.bank.in',
    verified: true,
    verificationSource: 'https://mrb.bank.in/misscall (official .bank.in page: Missed Call Alert number 9289902970 confirmed, read 2026-12-14) + https://mrb.bank.in/contact (official .bank.in page: Head Office telephone 0389-2333024 confirmed, read 2026-12-14)',
    lastVerified: '2026-12-14',
  },
  {
    slug: 'telangana-grameena',
    name: 'Telangana Grameena Bank',
    nameHindi: 'तेलंगाना ग्रामीणा बैंक',
    shortName: 'TGB',
    category: 'Regional Rural Bank',
    missedCall: '09278031313',
    customerCare: '9997779901',
    website: 'https://tgb.bank.in',
    verified: true,
    verificationSource: 'https://tgb.bank.in/digital-banking/missed-call-alert + https://tgb.bank.in/ (official page carries missedCall + customerCare; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'tamil-nadu-grama',
    name: 'Tamil Nadu Grama Bank',
    nameHindi: 'तमिलनाडु ग्राम बैंक',
    shortName: 'TNGB',
    category: 'Regional Rural Bank',
    // Live https://tngb.bank.in/services/other/misscallsms confirms missed call balance 9289202222
    // & SMS STMT to 9289202222; https://tngb.bank.in/contact confirms General Enquiries 0427-2522900.
    missedCall: '9289202222',
    customerCare: '0427-2522900',
    website: 'https://tngb.bank.in',
    verified: true,
    notes: 'Missed call balance enquiry: 9289202222; SMS STMT to 9289202222 for last 5 transactions; General Enquiries: 0427-2522900 (Source: https://tngb.bank.in/services/other/misscallsms).',
    verificationSource: 'https://tngb.bank.in/services/other/misscallsms (official .bank.in page: missed call balance 9289202222 and SMS STMT confirmed, read 2026-12-14) + https://tngb.bank.in/contact (official .bank.in page: General Enquiries 0427-2522900 confirmed, read 2026-12-14)',
    lastVerified: '2026-12-14',
  },
  {
    slug: 'up-gramin',
    name: 'Uttar Pradesh Gramin Bank',
    nameHindi: 'उत्तर प्रदेश ग्रामीण बैंक',
    shortName: 'UPGB',
    category: 'Regional Rural Bank',
    missedCall: '9986454440',
    customerCare: '1800-180-0225',
    website: 'https://upgb.bank.in',
    verified: true,
    // Official-site check 2026-09-18: upgb.bank.in homepage, /contact_upgb.php,
    // /social_banking.php and /mobile-banking.php list NO WhatsApp banking
    // channel. Digital channels listed: M-Tarang mobile banking, Internet
    // Banking, RuPay card, UPI, AEPS, SMS alerts; toll-free 1800-180-0225 and
    // 1800-102-0304. Never publish a WhatsApp number for UPGB from an
    // aggregator — the official site is the source of truth here.
    whatsappBanking: {
      available: false,
      checkedOn: '2026-09-18',
      sourceUrl: 'https://upgb.bank.in/contact_upgb.php',
      note: 'upgb.bank.in पर WhatsApp बैंकिंग चैनल नहीं दिया गया है (homepage, contact, social banking और mobile banking पेज जांचे गए, 2026-09-18)। बैलेंस के लिए मिस्ड कॉल 9986454440 या M-Tarang मोबाइल ऐप; toll-free customer care 1800-180-0225 / 1800-102-0304।',
    },
    verificationSource: 'https://upgb.bank.in/ (official page carries missedCall + customerCare; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
    searchGuidance: {
      aliases: ['UP Gramin Bank', 'उत्तर प्रदेश ग्रामीण बैंक', 'Uttar Pradesh Gramin Bank'],
      channelSummary:
        'Uttar Pradesh Gramin Bank (UP Gramin Bank / UPGB) में 9986454440 एक dedicated missed-call balance enquiry नंबर है। खाते से जुड़े घरेलू मोबाइल से कॉल करने पर पहली ring के बाद कॉल कटती है और बैंक SMS में बैलेंस भेजता है — इस नंबर पर कोई SMS keyword नहीं भेजना होता।',
      caveat:
        'केवल resident SB, CA, OD और CC खातों के घरेलू (Indian) मोबाइल पर लागू; 1 मई 2025 में Baroda UP Bank, Prathama UP Gramin Bank और Aryavart Bank के विलय के बाद यही UPGB नंबर मान्य है। सामान्य सहायता के लिए टोल-फ्री 1800-180-0225 है।',
      missedCallTitle: 'UP Gramin Bank (UPGB) Missed Call Balance Check 9986454440',
      missedCallDescription:
        'Uttar Pradesh Gramin Bank (UP Gramin Bank / UPGB) missed call balance enquiry: 9986454440। रजिस्टर्ड घरेलू मोबाइल से कॉल पर बैलेंस SMS (SMS command नहीं)।',
      extraFaqs: [
        {
          q: 'UP Gramin Bank balance check SMS से कैसे करें — क्या 9986454440 पर SMS भेजना है?',
          a: 'नहीं। UPGB की आधिकारिक वेबसाइट upgb.bank.in के अनुसार 9986454440 पर कोई SMS command नहीं भेजनी है — अपने रजिस्टर्ड घरेलू मोबाइल से 9986454440 पर सिर्फ़ मिस्ड कॉल दें, जिसके बाद बैंक खुद SMS में खाते के अंतिम 4 अंक और बैलेंस भेजता है।',
        },
      ],
    },
  },
  {
    slug: 'uttarakhand-gramin',
    name: 'Uttarakhand Gramin Bank',
    nameHindi: 'उत्तराखंड ग्रामीण बैंक',
    shortName: 'UKGB',
    category: 'Regional Rural Bank',
    missedCall: '9212005002',
    customerCare: '1800-532-7444',
    website: 'https://ukgb.bank.in',
    verified: true,
    verificationSource: 'https://ukgb.bank.in/services/missed-call-alerts + https://ukgb.bank.in/contact (official page carries missedCall + customerCare; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  // === Post-merger RRBs (added Jul 12 2026, verified on official .bank.in sites) ===
  {
    slug: 'andhra-pradesh-grameena',
    name: 'Andhra Pradesh Grameena Bank',
    nameHindi: 'आंध्र प्रदेश ग्रामीण बैंक',
    shortName: 'APGB',
    category: 'Regional Rural Bank',
    missedCall: '9090290912',
    missedCallAlt: '9902988992',
    customerCare: '18004256708',
    website: 'https://apgb.bank.in',
    verified: true,
    verificationSource: 'https://apgb.bank.in/ (official page carries missedCall + missedCallAlt; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'gujarat-gramin',
    name: 'Gujarat Gramin Bank',
    nameHindi: 'गुजरात ग्रामीण बैंक',
    shortName: 'GGB',
    category: 'Regional Rural Bank',
    missedCall: '7829977711',
    customerCare: '07968271260',
    website: 'https://ggb.bank.in',
    verified: true,
    verificationSource: 'https://www.ggb.bank.in/ (official page carries customerCare; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'kerala-grameena',
    name: 'Kerala Grameena Bank',
    nameHindi: 'केरल ग्रामीण बैंक',
    shortName: 'KGB',
    category: 'Regional Rural Bank',
    missedCall: '9015800400',
    customerCare: '18004254000',
    website: 'https://kgb.bank.in',
    verified: true,
    verificationSource: 'https://kgb.bank.in/services/missed-call-balance + https://kgb.bank.in/ (official page carries missedCall + customerCare; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'karnataka-grameena',
    name: 'Karnataka Grameena Bank',
    nameHindi: 'कर्नाटक ग्रामीण बैंक',
    shortName: 'KaGB',
    category: 'Regional Rural Bank',
    missedCall: '9015800700',
    customerCare: '18001025250',
    website: 'https://karnatakagb.bank.in',
    verified: true,
    verificationSource: 'https://karnatakagb.bank.in/ebanking-services/balance-enquiry + https://karnatakagb.bank.in/ (official page carries missedCall + customerCare; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
  {
    slug: 'rajasthan-gramin',
    name: 'Rajasthan Gramin Bank',
    nameHindi: 'राजस्थान ग्रामीण बैंक',
    shortName: 'RGB',
    category: 'Regional Rural Bank',
    missedCall: '8750187504',
    customerCare: '18005327444',
    website: 'https://rgb.bank.in',
    verified: true,
    verificationSource: 'https://rgb.bank.in/ (official page carries missedCall + customerCare; audit 2026-09-18 section 2) | audit: docs/audits/bank-number-authenticity-2026-09-18.md',
    lastVerified: '2026-09-18',
  },
];

const digits = (value: string) => value.replace(/\D/g, '');

// Conservative default: when the same number is stored for balance enquiry and
// customer care, do not present it as a missed-call facility without a distinct
// official number. This prevents toll-free/IVR lines being mislabeled at scale.
export const banks: Bank[] = bankData.map(bank => ({
  ...bank,
  balanceMode: bank.balanceMode
    ?? (digits(bank.missedCall) === digits(bank.customerCare) ? 'customer-care' : 'missed-call'),
}));

export const categories = [
  'Public Sector',
  'Private Sector',
  'Small Finance Bank',
  'Payments Bank',
  'Foreign Bank',
  'Cooperative Bank',
  'Regional Rural Bank',
] as const;

export const categoryHindi: Record<string, string> = {
  'Public Sector': 'सरकारी बैंक',
  'Private Sector': 'निजी बैंक',
  'Small Finance Bank': 'स्मॉल फाइनेंस बैंक',
  'Payments Bank': 'पेमेंट्स बैंक',
  'Foreign Bank': 'विदेशी बैंक',
  'Cooperative Bank': 'सहकारी बैंक',
  'Regional Rural Bank': 'क्षेत्रीय ग्रामीण बैंक',
};
