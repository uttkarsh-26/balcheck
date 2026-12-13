// Bank-specific copy builder for /bank/[slug]/ pages.
// Keeps every claim strictly bounded to verified fields in src/data/banks.ts
// and indexPolicy.verifiedGuides, while eliminating verbatim 8-word template
// boilerplate repetition across the 75 bank pages.

import type { Bank, BankCategory } from '../data/banks';
import { categoryHindi } from '../data/banks';
import { isTrueTollFreeNumber } from './phone';
import { indexPolicy } from '../data/index-policy.mjs';

function hashSlug(slug: string): number {
  let h = 2166136261;
  for (let i = 0; i < slug.length; i++) {
    h ^= slug.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function pick<T>(arr: readonly T[], seed: number): T {
  return arr[seed % arr.length];
}

export interface BankVerifiedGuideLink {
  family: string;
  href: string;
  label: string;
  summary: string;
}

const GUIDE_FAMILY_META: Record<string, { label: string; summary: (b: Bank) => string }> = {
  'atm-pin': {
    label: 'ATM Green PIN गाइड',
    summary: (b) => `${b.shortName} डेबिट कार्ड का नया PIN सेटअप और OTP प्रक्रिया`,
  },
  'mobile-number-registration': {
    label: 'मोबाइल नंबर रजिस्ट्रेशन',
    summary: (b) => `${b.shortName} खाते में मोबाइल नंबर लिंक या अपडेट करने के नियम`,
  },
  'mini-statement': {
    label: 'Mini Statement विकल्प',
    summary: (b) => `${b.shortName} के हाल के लेनदेन और आधिकारिक स्टेटमेंट चैनल`,
  },
  'net-banking': {
    label: 'Net Banking पोर्टल गाइड',
    summary: (b) => `${b.shortName} ऑनलाइन बैंकिंग लॉगिन व सुरक्षा सीमाएँ`,
  },
  'sms-banking': {
    label: 'SMS Banking व अलर्ट',
    summary: (b) => `${b.shortName} SMS अलर्ट और सत्यापित कीवर्ड जानकारी`,
  },
  'aadhaar-link': {
    label: 'Aadhaar Seeding & DBT',
    summary: (b) => `${b.shortName} खाते में आधार लिंक और NPCI मैपिंग प्रक्रिया`,
  },
  'customer-care': {
    label: 'विस्तृत Customer Care',
    summary: (b) => `${b.shortName} हेल्पलाइन, कार्ड ब्लॉक और शिकायत स्तर`,
  },
  'missed-call': {
    label: 'Missed Call सेवा विवरण',
    summary: (b) => `${b.shortName} मिस्ड कॉल बैंकिंग नियम और आधिकारिक स्पष्टीकरण`,
  },
  'balance-enquiry': {
    label: 'Balance Enquiry गाइड',
    summary: (b) => `${b.shortName} खाता शेष जांचने के सभी सत्यापित तरीके`,
  },
};

export function getVerifiedServiceLinksForBank(
  bank: Bank,
  hiddenServices?: ReadonlySet<string>,
): BankVerifiedGuideLink[] {
  const results: BankVerifiedGuideLink[] = [];
  const guides = indexPolicy.verifiedGuides as Record<string, string[]>;
  for (const [family, slugs] of Object.entries(guides)) {
    if (hiddenServices?.has(family)) continue;
    if (!Array.isArray(slugs) || !slugs.includes(bank.slug)) continue;
    const meta = GUIDE_FAMILY_META[family];
    if (!meta) continue;
    results.push({
      family,
      href: `/${family}/${bank.slug}/`,
      label: `${bank.shortName} ${meta.label}`,
      summary: meta.summary(bank),
    });
  }
  return results;
}

const CATEGORY_NOTES: Record<BankCategory, (b: Bank, host: string) => string> = {
  'Public Sector': (b, host) =>
    `${b.nameHindi} एक सरकारी (Public Sector) बैंक है। बैलेंस जांच के अलावा पासबुक प्रिंटिंग, ATM और ${host} पर उपलब्ध डिजिटल चैनल भी उपयोग किए जा सकते हैं।`,
  'Private Sector': (b, host) =>
    `${b.nameHindi} एक निजी क्षेत्र (Private Sector) का बैंक है। टेलीफोन बैलेंस सेवा के साथ ${host} व बैंक के मोबाइल ऐप से खाता विवरण जांचा जा सकता है।`,
  'Regional Rural Bank': (b, host) =>
    `${b.nameHindi} एक क्षेत्रीय ग्रामीण बैंक (RRB) है। ग्रामीण व अर्ध-शहरी खाताधारक पंजीकृत मोबाइल, नजदीकी शाखा या ${host} से अद्यतन सेवा स्थिति जांच सकते हैं।`,
  'Small Finance Bank': (b, host) =>
    `${b.nameHindi} एक स्मॉल फाइनेंस बैंक (SFB) है। खाता शेष और नवीनतम डिजिटल सेवाओं के लिए ${host} या हेल्पलाइन ${b.customerCare} से पुष्टि करें।`,
  'Payments Bank': (b, host) =>
    `${b.nameHindi} एक पेमेंट्स बैंक है, जहाँ अधिकतर सेवाएं पंजीकृत मोबाइल नंबर और आधिकारिक ऐप पर केंद्रित होती हैं; वर्तमान निर्देश ${host} पर देखें।`,
  'Foreign Bank': (b, host) =>
    `${b.nameHindi} भारत में संचालित एक विदेशी बैंक है। खाता पूछताछ के नियम और कॉल शुल्क ${host} तथा ग्राहक सेवा ${b.customerCare} पर सत्यापित करें।`,
  'Cooperative Bank': (b, host) =>
    `${b.nameHindi} एक सहकारी (Cooperative) बैंक है। मिस्ड कॉल या फोन बैंकिंग सक्रियण की शर्तें अपनी होम ब्रांच या ${host} से जांचें।`,
};

function helplineTypeNote(bank: Bank): string {
  const digits = bank.customerCare.replace(/\D/g, '');
  if (isTrueTollFreeNumber(bank.customerCare)) {
    return `${bank.customerCare} एक 1800 टोल-फ्री नंबर है`;
  }
  if (digits.startsWith('1860')) {
    return `${bank.customerCare} एक 1860 (शेयर्ड-कॉस्ट / गैर-टोल-फ्री) नंबर है जिस पर सामान्य कॉल दर लागू हो सकती है`;
  }
  return `${bank.customerCare} एक सामान्य / STD हेल्पलाइन नंबर है जिस पर प्लान के अनुसार कॉल शुल्क लग सकता है`;
}

export interface BankPageCopy {
  websiteHost: string;
  heroSubtitle: string;
  serviceInstruction: string;
  steps: { title: string; detail: string; schemaText: string }[];
  faqs: { q: string; a: string }[];
  categoryContext: string;
  pdfTitle: string;
  pdfSubtitle: string;
  verifiedDisclaimer: string;
  unverifiedDisclaimer: string;
  footerAttribution: string;
}

export function buildBankPageCopy(bank: Bank, totalBanks: number): BankPageCopy {
  const h = hashSlug(bank.slug);
  const h2 = hashSlug(`${bank.slug}:steps`);
  const h3 = hashSlug(`${bank.slug}:faq`);
  const h4 = hashSlug(`${bank.slug}:footer`);
  const host = bank.website.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  const isMissedCall = bank.balanceMode === 'missed-call';
  const isVerified = Boolean(bank.verified);
  const catHi = categoryHindi[bank.category];
  const careDesc = helplineTypeNote(bank);

  const missedCallInstructions = [
    `${bank.shortName} में जुड़े मोबाइल से मिस्ड कॉल करें; सुविधा चालू होने पर SMS से शेष राशि प्राप्त होती है।`,
    `अपने ${bank.nameHindi} पंजीकृत नंबर से कॉल डायल करें — रिंग कटने के बाद बैंक SMS द्वारा बैलेंस भेज सकता है।`,
    `खाते से लिंक SIM से ${bank.missedCall} मिलाएँ; सेवा सक्रिय रहने पर खाता शेष का संदेश मिलता है।`,
    `${bank.shortName} खाते के रजिस्टर्ड फोन से मिस्ड कॉल देकर SMS के माध्यम से वर्तमान बैलेंस जांचें।`,
    `पंजीकृत मोबाइल से ${bank.missedCall} पर कॉल करें; कॉल स्वतः कटने के उपरांत बैंक SMS से शेष सूचित कर सकता है।`,
    `${bank.name} में दर्ज मोबाइल नंबर से कॉल करें और सेवा सक्रिय होने पर SMS में उपलब्ध राशि देखें।`,
  ] as const;

  const ivrInstructions = [
    `${bank.shortName} की इस customer-care/IVR लाइन पर कॉल कर मेन्यू से balance enquiry चुनें।`,
    `${bank.nameHindi} के ${bank.missedCall} customer-care/IVR नंबर पर फोन करके बैलेंस पूछताछ विकल्प दबाएँ।`,
    `इस ${bank.shortName} customer-care/IVR हेल्पलाइन पर जुड़कर वॉइस मेन्यू के ज़रिए खाता शेष जानें।`,
    `${bank.name} के customer-care/IVR नंबर ${bank.missedCall} पर कॉल करें और निर्देशानुसार बैलेंस सुनें।`,
  ] as const;

  const unverifiedInstructions = [
    `${bank.shortName} के ${bank.missedCall} की आधिकारिक पुष्टि अभी दर्ज नहीं है — डायल करने से पहले ${host} या ${bank.customerCare} पर सत्यापित करें।`,
    `${bank.nameHindi} का यह नंबर (${bank.missedCall}) अभी अपुष्ट है; उपयोग से पूर्व ${host} अथवा ${bank.customerCare} से जांच अवश्य करें।`,
    `इस ${bank.shortName} नंबर की आधिकारिक पुष्टि लंबित है — पहले ${host} या ग्राहक सेवा ${bank.customerCare} पर वर्तमान नंबर मिला लें।`,
  ] as const;

  const serviceInstruction = !isVerified
    ? pick(unverifiedInstructions, h)
    : isMissedCall
    ? pick(missedCallInstructions, h)
    : pick(ivrInstructions, h);

  const heroSubtitle = !isVerified
    ? `${bank.shortName} का अपुष्ट रिकॉर्ड — कॉल से पहले ${host} पर जांचें`
    : isMissedCall
    ? `${bank.shortName} खाते की शेष राशि — मिस्ड कॉल सेवा`
    : `${bank.shortName} Customer Care / IVR से बैलेंस पूछताछ`;

  const missedStepSets = [
    [
      {
        title: `${bank.shortName} नंबर मिलाएँ`,
        detail: `खाते में दर्ज मोबाइल से ${bank.missedCall} डायल करें।`,
        schemaText: `${bank.nameHindi} खाते में पंजीकृत मोबाइल से ${bank.missedCall} पर मिस्ड कॉल दें।`,
      },
      {
        title: 'ऑटो-कट का इंतज़ार',
        detail: `${bank.shortName} सिस्टम रिंग के बाद कॉल अपने आप काट देता है।`,
        schemaText: `रिंग बजने के बाद कॉल को स्वतः कटने दें और ${bank.shortName} के SMS की प्रतीक्षा करें।`,
      },
      {
        title: 'SMS में शेष राशि',
        detail: `सक्रिय सेवा पर शेष राशि का संदेश आता है; न आए तो ${bank.customerCare} या ${host} देखें।`,
        schemaText: `SMS में ${bank.shortName} खाता शेष देखें; संदेश न मिलने पर ${bank.customerCare} या ${host} पर पुष्टि करें।`,
      },
    ],
    [
      {
        title: 'पंजीकृत SIM चुनें',
        detail: `${bank.nameHindi} में लिंक नंबर से ${bank.missedCall} पर कॉल करें।`,
        schemaText: `डुअल-SIM फोन में ${bank.nameHindi} से जुड़े नंबर को चुनकर ${bank.missedCall} डायल करें।`,
      },
      {
        title: 'कॉल स्वतः समाप्त होगी',
        detail: `लाइन जुड़ने से पहले कट जाती है; ${bank.shortName} से संदेश आने दें।`,
        schemaText: `कॉल अपने आप बंद होने दें और कुछ क्षण ${bank.name} के उत्तर SMS की प्रतीक्षा करें।`,
      },
      {
        title: 'बैलेंस मिलान करें',
        detail: `आए SMS में राशि जांचें; समस्या होने पर ${host} या ${bank.customerCare} से मदद लें।`,
        schemaText: `प्राप्त संदेश में उपलब्ध शेष जांचें; SMS न आने पर ${host} अथवा ${bank.customerCare} से संपर्क करें।`,
      },
    ],
    [
      {
        title: `${bank.missedCall} डायल करें`,
        detail: `${bank.shortName} खाते से जुड़े मोबाइल नंबर से मिस्ड कॉल दें।`,
        schemaText: `${bank.shortName} के पंजीकृत मोबाइल नंबर से ${bank.missedCall} पर कॉल करें।`,
      },
      {
        title: 'SMS उत्तर की प्रतीक्षा',
        detail: `कॉल कटने पर ${bank.nameHindi} का सर्वर नंबर सत्यापित करता है।`,
        schemaText: `कॉल कटने के बाद ${bank.nameHindi} द्वारा भेजे जाने वाले बैलेंस SMS का इंतज़ार करें।`,
      },
      {
        title: 'खाता शेष जांचें',
        detail: `यदि SMS न मिले तो मोबाइल लिंकिंग ${bank.customerCare} या शाखा से जांचें।`,
        schemaText: `SMS में शेष राशि पढ़ें; संदेश न आए तो ${bank.customerCare} या नजदीकी ${bank.shortName} शाखा से पुष्टि करें।`,
      },
    ],
    [
      {
        title: 'रजिस्टर्ड फोन से कॉल',
        detail: `${bank.name} के लिए दर्ज नंबर ${bank.missedCall} पर रिंग दें।`,
        schemaText: `${bank.name} खाते में पंजीकृत मोबाइल से ${bank.missedCall} पर मिस्ड कॉल दें।`,
      },
      {
        title: 'रिंग के बाद विराम',
        detail: `कॉल खुद कटने दें — किसी को OTP या PIN न बताएँ।`,
        schemaText: `कॉल स्वतः समाप्त होने दें और बैंक से आने वाले SMS संदेश की प्रतीक्षा करें।`,
      },
      {
        title: 'SMS विवरण पढ़ें',
        detail: `उपलब्ध बैलेंस देखें या अतिरिक्त सहायता के लिए ${host} खोलें।`,
        schemaText: `प्राप्त SMS में ${bank.shortName} का बैलेंस जांचें; सहायता हेतु ${host} या ${bank.customerCare} उपयोग करें।`,
      },
    ],
  ] as const;

  const ivrStepSets = [
    [
      {
        title: `${bank.shortName} IVR मिलाएँ`,
        detail: `पंजीकृत मोबाइल से ${bank.customerCare} पर कॉल करें।`,
        schemaText: `${bank.nameHindi} के Customer Care / IVR नंबर ${bank.customerCare} पर कॉल करें।`,
      },
      {
        title: 'भाषा व बैलेंस मेन्यू',
        detail: `IVR निर्देश सुनकर ${bank.shortName} balance enquiry विकल्प चुनें।`,
        schemaText: `IVR मेन्यू में अपनी भाषा और Balance Enquiry विकल्प का चयन करें।`,
      },
      {
        title: 'पहचान सत्यापन',
        detail: `${bank.name} की स्वचालित प्रक्रिया पूरी कर शेष राशि सुनें।`,
        schemaText: `${bank.shortName} IVR के निर्देशानुसार सत्यापन पूरा कर खाता शेष प्राप्त करें।`,
      },
    ],
    [
      {
        title: `${bank.customerCare} पर जुड़ें`,
        detail: `${bank.nameHindi} की फोन बैंकिंग/कस्टमर केयर लाइन डायल करें।`,
        schemaText: `${bank.name} की हेल्पलाइन ${bank.customerCare} पर फोन करें।`,
      },
      {
        title: 'खाता पूछताछ विकल्प',
        detail: `स्वचालित मेन्यू में खाता शेष (account balance) दबाएँ।`,
        schemaText: `कॉल जुड़ने पर Balance Enquiry / खाता जानकारी विकल्प चुनें।`,
      },
      {
        title: 'शेष राशि की पुष्टि',
        detail: `IVR सत्यापन के बाद राशि सुनें या ${host} पर ऑनलाइन जांचें।`,
        schemaText: `सत्यापन पूर्ण होने पर शेष सुनें अथवा ${host} पर विकल्प जांचें।`,
      },
    ],
  ] as const;

  const steps = isMissedCall ? [...pick(missedStepSets, h2)] : [...pick(ivrStepSets, h2)];

  // Build 4 distinct FAQs with bank-specific facts and varied wording
  const q1Variants = [
    {
      q: `${bank.shortName} बैलेंस चेक करने का नंबर कौन-सा है?`,
      a: isVerified
        ? isMissedCall
          ? `${bank.name} (${bank.nameHindi}) के लिए दर्ज मिस्ड कॉल बैलेंस नंबर ${bank.missedCall} है। खाते में जुड़े मोबाइल नंबर से कॉल करने पर बैंक की सक्रिय सेवा के अनुसार SMS द्वारा शेष राशि प्राप्त हो सकती है।`
          : `${bank.name} (${bank.nameHindi}) में अलग मिस्ड कॉल बैलेंस नंबर सत्यापित नहीं है; खाता शेष पूछताछ के लिए ${bank.missedCall} (Customer Care / IVR लाइन) पर कॉल कर मेन्यू विकल्प चुनें।`
        : `${bank.name} (${bank.shortName}) का दर्ज नंबर ${bank.missedCall} अभी अपुष्ट (unconfirmed) है। इसका उपयोग करने से पहले आधिकारिक वेबसाइट ${host} या कस्टमर केयर ${bank.customerCare} से ताज़ा नंबर अवश्य मिला लें।`,
    },
    {
      q: `${bank.nameHindi} का बैलेंस चेक नंबर क्या है?`,
      a: isVerified
        ? isMissedCall
          ? `${bank.nameHindi} (${catHi}) खाताधारकों के लिए बैलेंस पूछताछ नंबर ${bank.missedCall} दर्ज है। अपने पंजीकृत SIM से इस नंबर पर मिस्ड कॉल दें और बैंक द्वारा भेजे जाने वाले SMS की प्रतीक्षा करें।`
          : `${bank.nameHindi} (${catHi}) के लिए ${bank.missedCall} एक Customer Care / IVR लाइन है। इस पर कॉल करके फोन बैंकिंग मेन्यू से बैलेंस पूछताछ की जा सकती है।`
        : `हमारे रिकॉर्ड में ${bank.nameHindi} के लिए ${bank.missedCall} लिखा है, किंतु इसकी आधिकारिक पुष्टि अभी शेष है। सही नंबर के लिए सीधे ${host} या ${bank.customerCare} से संपर्क करें।`,
    },
    {
      q: `${bank.shortName} खाते का बैलेंस किस नंबर से जानें?`,
      a: isVerified
        ? isMissedCall
          ? `${bank.shortName} (${bank.name}) खाते की शेष राशि जांचने के लिए ${bank.missedCall} डायल करें। कॉल केवल उसी मोबाइल नंबर से करें जो आपकी ${bank.shortName} शाखा में पंजीकृत है।`
          : `${bank.shortName} (${bank.name}) के लिए समर्पित मिस्ड कॉल नंबर की पुष्टि नहीं है — आप ${bank.missedCall} पर कॉल कर IVR के माध्यम से या ${host} से बैलेंस जांच सकते हैं।`
        : `${bank.shortName} का यह नंबर (${bank.missedCall}) अभी आधिकारिक रूप से सत्यापित नहीं है। कृपया पहले ${host} पर या ${bank.customerCare} पर कॉल करके पुष्टि करें।`,
    },
  ] as const;

  const q2Variants = [
    {
      q: `${bank.nameHindi} में बैलेंस न दिखने या SMS न आने पर क्या करें?`,
      a: isVerified
        ? `यदि ${bank.missedCall} पर कॉल करने के बाद ${bank.shortName} से उत्तर न आए, तो जांचें कि आपका मोबाइल नंबर खाते में पंजीकृत है और नेटवर्क सक्रिय है। वैकल्पिक रूप से ${host}, बैंक के मोबाइल ऐप, ATM या नजदीकी शाखा से शेष जांचें।`
        : `चूंकि ${bank.shortName} का दर्ज नंबर अभी अपुष्ट है, इसलिए बैलेंस जांचने के लिए सीधे ${host}, आधिकारिक मोबाइल ऐप, ATM या अपनी नजदीकी ${bank.nameHindi} शाखा का उपयोग करें।`,
    },
    {
      q: `${bank.shortName} बैलेंस चेक के अन्य आधिकारिक विकल्प कौन-से हैं?`,
      a: `${bank.missedCall} के अतिरिक्त आप ${bank.name} की वेबसाइट ${host}, UPI ऐप, *99# USSD सेवा, ATM मशीन या शाखा पासबुक से भी खाते का शेष देख सकते हैं। किसी भी अनजान कॉल पर OTP या PIN साझा न करें।`,
    },
    {
      q: `${bank.nameHindi} खाते की शेष राशि बिना इंटरनेट कैसे जांचें?`,
      a: isMissedCall
        ? `बिना इंटरनेट के आप ${bank.shortName} में पंजीकृत फोन से ${bank.missedCall} पर मिस्ड कॉल दे सकते हैं, *99# USSD डायल कर सकते हैं, या नजदीकी ATM से बैलेंस स्लिप निकाल सकते हैं।`
        : `बिना इंटरनेट बैलेंस देखने के लिए ${bank.shortName} की फोन बैंकिंग लाइन ${bank.customerCare} पर कॉल करें, *99# USSD सेवा आज़माएँ या ATM/पासबुक का सहारा लें।`,
    },
  ] as const;

  const q3Variants = [
    {
      q: `क्या ${bank.shortName} बैलेंस पूछताछ पर कॉल या SMS शुल्क लगता है?`,
      a: !isVerified
        ? `${bank.shortName} के इस नंबर की आधिकारिक पुष्टि लंबित है, इसलिए सेवा उपलब्धता और कॉल/SMS शुल्क की सटीक जानकारी ${host} या ${bank.customerCare} से प्राप्त करें।`
        : isMissedCall
        ? `${bank.shortName} मिस्ड कॉल सेवा में कॉल प्रायः उत्तर में नहीं जुड़ती, लेकिन टेलीकॉम ऑपरेटर या बैंक की शर्तें बदल सकती हैं — नवीनतम शुल्क नियम ${host} पर देख लें।`
        : `${bank.missedCall} एक Customer Care / IVR लाइन है; ${careDesc}। नवीनतम शुल्क विवरण ${host} पर जांचें।`,
    },
    {
      q: `${bank.nameHindi} बैलेंस चेक सेवा के नियम और शुल्क क्या हैं?`,
      a: !isVerified
        ? `अपुष्ट रिकॉर्ड होने के कारण हम ${bank.nameHindi} के लिए किसी निःशुल्क सेवा का दावा नहीं करते; ताज़ा शर्तें ${host} या ${bank.customerCare} से पूछें।`
        : isMissedCall
        ? `${bank.nameHindi} की मिस्ड कॉल प्रणाली में कॉल रिंग के बाद कट जाती है, फिर भी ऑपरेटर व बैंक के अद्यतन नियम लागू होते हैं — कृपया ${host} पर शर्तें जांच लें।`
        : `${bank.nameHindi} की यह IVR/कस्टमर केयर लाइन है (${careDesc}); किसी भी टेलीकॉम चार्ज की पुष्टि अपने ऑपरेटर या ${host} से करें।`,
    },
  ] as const;

  const q4AnswerExtra = bank.miniStatement
    ? ` इसके अलावा मिनी स्टेटमेंट के लिए अलग नंबर ${bank.miniStatement.number} दर्ज है।`
    : bank.missedCallAlt
    ? ` रिकॉर्ड में एक वैकल्पिक नंबर (${bank.missedCallAlt}) भी दर्ज है, जिसकी भूमिका उपयोग से पहले ${host} पर जांच लें।`
    : '';

  const q4Variants = [
    {
      q: `${bank.shortName} कस्टमर केयर हेल्पलाइन नंबर क्या है?`,
      a: `${bank.name} (${bank.nameHindi}) के लिए दर्ज कस्टमर केयर नंबर ${bank.customerCare} है (${careDesc})।${isVerified ? '' : ' इसकी आधिकारिक पुष्टि अभी दर्ज नहीं है।'} कार्ड ब्लॉक, शिकायत या खाता सहायता के लिए इस लाइन अथवा ${host} का उपयोग करें।${q4AnswerExtra}`,
    },
    {
      q: `${bank.nameHindi} ग्राहक सेवा (Helpline) से कैसे संपर्क करें?`,
      a: `${bank.nameHindi} सहायता के लिए ${bank.customerCare} दर्ज है — ${careDesc}।${isVerified ? '' : ' उपयोग से पहले आधिकारिक वेबसाइट से सत्यापित करें।'} ऑनलाइन जानकारी हेतु ${host} देखें और कॉल पर कभी भी OTP या CVV न बताएँ।${q4AnswerExtra}`,
    },
  ] as const;

  const faqs = [
    pick(q1Variants, h3),
    pick(q2Variants, h2 + h3),
    pick(q3Variants, h + h3),
    pick(q4Variants, h4),
  ];

  const pdfTitles = [
    `सभी ${totalBanks} बैंक नंबर एक PDF में`,
    `${totalBanks} भारतीय बैंकों की ऑफलाइन PDF शीट`,
    `${bank.shortName} सहित ${totalBanks} बैंकों के नंबर PDF में`,
    `ऑफलाइन प्रिंट के लिए ${totalBanks} बैंक नंबर PDF`,
  ] as const;

  const pdfSubtitles = [
    `${bank.shortName} व अन्य ${totalBanks - 1} बैंकों के नंबर बिना इंटरनेट उपयोग के लिए सहेजें।`,
    `घर या दुकान में प्रिंट करके रखें — ${totalBanks} बैंकों के बैलेंस चेक और हेल्पलाइन एक जगह।`,
    `इंटरनेट न होने पर भी ${bank.nameHindi} और सभी ${totalBanks} बैंकों के संपर्क तुरंत देखें।`,
    `एक शीट में ${totalBanks} बैंकों की संपूर्ण संदर्भ सूची — डाउनलोड या प्रिंट करें।`,
  ] as const;

  const verifiedDisclaimers = [
    `${bank.nameHindi} का यह विवरण सार्वजनिक/आधिकारिक स्रोतों से संकलित है। नंबर बदलने की संभावना रहती है, इसलिए उपयोग से पूर्व ${host} पर जांच करें।`,
    `${bank.shortName} से जुड़े यह संपर्क नंबर संदर्भ हेतु प्रकाशित हैं; ताज़ा बदलावों की पुष्टि हमेशा आधिकारिक पोर्टल ${host} से करें।`,
    `${bank.name} अपने नंबर या सेवा शर्तें कभी भी अद्यतन कर सकता है — डायल करने से पहले ${host} पर वर्तमान स्थिति देख लें।`,
    `यह ${catHi} रिकॉर्ड सत्यापन स्रोतों के आधार पर दर्ज है; अंतिम पुष्टि हेतु ${bank.shortName} की वेबसाइट ${host} अवश्य जांचें।`,
  ] as const;

  const unverifiedDisclaimers = [
    `${bank.name} के इस रिकॉर्ड की आधिकारिक पुष्टि अभी शेष है; उपयोग से पहले ${host} पर सही नंबर जांच लें।`,
    `${bank.nameHindi} का यह संपर्क अभी अपुष्ट श्रेणी में है — कृपया सीधे ${host} से अद्यतन नंबर सत्यापित करें।`,
  ] as const;

  const footerAttributions = [
    `BalCheck.in स्वतंत्र बैंकिंग संदर्भ साइट है, ${bank.shortName} का आधिकारिक पोर्टल नहीं।`,
    `सूचना नोट: BalCheck.in का ${bank.name} से कोई आधिकारिक संबंध नहीं है; विवरण सार्वजनिक स्रोतों पर आधारित हैं।`,
    `BalCheck.in केवल जानकारी निर्देशिका है — खाते से जुड़े कार्यों के लिए सीधे ${bank.nameHindi} से संपर्क करें।`,
  ] as const;

  return {
    websiteHost: host,
    heroSubtitle,
    serviceInstruction,
    steps,
    faqs,
    categoryContext: CATEGORY_NOTES[bank.category](bank, host),
    pdfTitle: pick(pdfTitles, h4),
    pdfSubtitle: pick(pdfSubtitles, h2 + h4),
    verifiedDisclaimer: pick(verifiedDisclaimers, h3 + h4),
    unverifiedDisclaimer: pick(unverifiedDisclaimers, h4),
    footerAttribution: pick(footerAttributions, h + h4),
  };
}
