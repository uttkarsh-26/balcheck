import type { Bank } from './banks';

export interface AadhaarLinkChannel {
  title: string;
  detail: string;
  href?: string;
  linkLabel?: string;
}

export type AadhaarLinkGuide = {
  variant?: 'verified-channels';
  checkedOn?: string;
  description: string;
  introduction: string;
  quickAnswer?: string;
  amalgamationNotice?: {
    heading: string;
    body: string;
  };
  channelsHeading?: string;
  channelsIntro?: string;
  channels?: AadhaarLinkChannel[];
  distinctions: string[];
  guidance: string[];
  evidenceLimits?: string[];
  sources: { label: string; href: string }[];
  supportCard?: {
    heading: string;
    primaryPhone: string;
    note: string;
  };
  evidenceScope?: string;
  faqs: { q: string; a: string }[];
};

// Sources are general RRB/DBT guidance, not an RGB-specific channel verification.
const rajasthan: AadhaarLinkGuide = {
  description: 'राजस्थान ग्रामीण बैंक में Aadhaar, KYC और DBT mapping का अंतर समझें। उपलब्ध तरीके, दस्तावेज, शुल्क और समय बैंक से पूछें।',
  introduction: 'Rajasthan Gramin Bank खाते में Aadhaar से जुड़ी जानकारी के लिए बैंक से संपर्क करें। KYC, खाते में Aadhaar की जानकारी और DBT मैपिंग अलग विषय हैं।',
  distinctions: [
    'बैंक का CBS/KYC रिकॉर्ड खाते से संबंधित है। Aadhaar देना और लागू KYC आवश्यकताएँ एक ही बात नहीं हैं।',
    'NPCI का APB मैपर Aadhaar आधारित DBT के लिए बैंक मैपिंग से जुड़ा है। बैंक रिकॉर्ड में लिंक और मैपर में सीडिंग अलग चरण हैं।',
    'UIDAI के Aadhaar रिकॉर्ड में registered mobile अलग है; बैंक खाता या NPCI मैपर अपडेट होने से इसे एक ही प्रक्रिया न समझें।',
  ],
  guidance: [
    'बैंक से फिलहाल उपलब्ध तरीके, जरूरी दस्तावेज, शुल्क और लगने वाला समय पूछें। उपलब्धता के बारे में किसी एक माध्यम को एकमात्र विकल्प न मानें।',
    'UIDAI का सामान्य DBT मार्गदर्शन खाता रखने वाले बैंक की शाखा में मैंडेट और सहमति देने को कहता है; बैंक NPCI मैपर में सीडिंग करता है। RGB के लिए इसे इकलौता माध्यम न मानें और बैंक से मौजूदा प्रक्रिया की पुष्टि करें।',
    'myAadhaar का bank seeding status NPCI से मिली जानकारी है; UIDAI उसकी सही होने की ज़िम्मेदारी नहीं लेता। यह हर खाते के CBS/KYC, योजना की पात्रता या भविष्य के भुगतान का प्रमाण नहीं है। दिक्कत पर बैंक से रिकॉर्ड और मैपर की स्थिति अलग-अलग पूछें।',
    'इस वेबसाइट पर अपना Aadhaar या खाता नंबर साझा न करें।',
  ],
  sources: [
    { label: 'RBI: RRB KYC निर्देश', href: 'https://www.rbi.org.in/SCRIPTS/BS_ViewMasDirections.aspx?id=13040' },
    { label: 'UIDAI: DBT मार्गदर्शन', href: 'https://uidai.gov.in/en/direct-benefit-transfer' },
    { label: 'NPCI: APB प्रक्रिया (सरकारी प्रति)', href: 'https://dbtbharat.gov.in/data/dbt_payments/Standard-Operating-Procedure-of-Aadhaar-Payments-Bridge-(APB).pdf' },
    { label: 'Rajasthan Gramin Bank की आधिकारिक वेबसाइट', href: 'https://rgb.bank.in/' },
  ],
  faqs: [
    { q: 'क्या KYC के लिए Aadhaar अनिवार्य है?', a: 'लागू KYC आवश्यकताएँ पूरी करना ज़रूरी है, लेकिन RBI के RRB निर्देश के अनुसार Aadhaar सामान्य रूप से KYC के लिए अनिवार्य नहीं है। Aadhaar कानून की धारा 7 के तहत अधिसूचित लाभ या सब्सिडी के लिए Aadhaar बैंक को देना होता है; अन्य मामलों में इसे स्वेच्छा से दिया जा सकता है।' },
    { q: 'बैंक में Aadhaar कैसे link कराएँ?', a: 'बैंक से अभी उपलब्ध तरीके, जरूरी दस्तावेज, शुल्क और लगने वाला समय पूछें। किसी विशेष माध्यम की उपलब्धता या न होने का अनुमान न लगाएँ।' },
    { q: 'DBT के लिए क्या अलग करना होता है?', a: 'UIDAI का सामान्य मार्गदर्शन खाता रखने वाले बैंक की शाखा में मैंडेट और सहमति देने को कहता है। बैंक Aadhaar को NPCI मैपर में सीड करता है। यह RGB का एकमात्र माध्यम होने का दावा नहीं है; बैंक से मौजूदा प्रक्रिया की पुष्टि करें।' },
    { q: 'CBS, NPCI मैपर और Aadhaar mobile में क्या अंतर है?', a: 'बैंक का CBS खाते और KYC रिकॉर्ड से जुड़ा है; NPCI मैपर Aadhaar आधारित DBT के लिए बैंक मैपिंग से जुड़ा है। UIDAI में registered mobile एक अलग रिकॉर्ड है। एक स्थिति से बाकी सभी स्थितियाँ साबित नहीं होतीं।' },
    { q: 'myAadhaar का bank seeding status क्या बताता है?', a: 'यह NPCI से मिली जानकारी दिखाता है और UIDAI इसके सही होने के लिए ज़िम्मेदार नहीं है। यह हर खाते का CBS या KYC पूरा होने, योजना की पात्रता या भविष्य के भुगतान का प्रमाण नहीं है।' },
    { q: 'लिंक या DBT में दिक्कत हो तो क्या करें?', a: 'बैंक से खाते के CBS रिकॉर्ड और NPCI मैपर की स्थिति अलग-अलग पूछें और समस्या व आगे की प्रक्रिया की पुष्टि करें।' },
  ],
};

// Official public sources verified 2026-12-13 (balcheck-wave5a-verified-20261213.json):
// - https://bgb.bank.in/business-correspondent (7,400+ BC Agents under 9 Corporate BCs across Bihar; listed service includes obtaining Aadhaar cards to facilitate AEPS and seeding into accounts for KYC)
// - https://bgb.bank.in/saving-deposit (branches handle account opening, KYC norms & PMJDY/banking services)
// - https://bgb.bank.in/mobile-banking (BGB mBanking App supports balance enquiry, mini statement, NEFT/IMPS, recharge, cheque status/stop payment — Aadhaar seeding NOT listed)
// - https://bgb.bank.in/amalgamation (eUBGB + eDBGB amalgamated into Bihar Gramin Bank w.e.f. 2025-05-01; 2,104 branches across Bihar)
// - https://bgb.bank.in/contact (Toll-Free 18001807777, Cyber Crime Helpline 1930)
// - https://bgb.bank.in/pmjdy
// Evidence limits:
// - NO online Aadhaar seeding or NPCI DBT/APBS mapping portal on bgb.bank.in.
// - NO downloadable Aadhaar seeding / DBT consent PDF form on bgb.bank.in.
// - NO SMS, missed-call, ATM, or BGB mBanking App Aadhaar seeding flow.
// - NO turnaround time or fees published on bgb.bank.in for Aadhaar seeding.
const biharGramin: AadhaarLinkGuide = {
  variant: 'verified-channels',
  checkedOn: '2026-12-13',
  description:
    'बिहार ग्रामीण बैंक (bgb.bank.in) में Aadhaar seeding: 7,400+ BC आउटलेट व शाखा माध्यम। ऑनलाइन/SMS/ATM seeding प्रकाशित नहीं; टोल-फ्री 18001807777।',
  introduction:
    'Bihar Gramin Bank (BGB) खाते में Aadhaar KYC/CBS सीडिंग के लिए bgb.bank.in पर कोई ऑनलाइन पोर्टल, SMS, ATM या BGB mBanking App प्रक्रिया प्रकाशित नहीं है। आधिकारिक स्रोतों के अनुसार ग्राहक बिहार के सभी जिलों में संचालित 7,400+ Business Correspondent (BC) आउटलेट्स या अपनी BGB शाखा के माध्यम से KYC और Aadhaar seeding सहायता ले सकते हैं।',
  quickAnswer:
    'Bihar Gramin Bank (bgb.bank.in) पर ऑनलाइन, SMS, missed-call, ATM या BGB mBanking App से Aadhaar seeding की सुविधा प्रकाशित नहीं है। आधिकारिक bgb.bank.in/business-correspondent के अनुसार 9 Corporate BCs के तहत 7,400+ BC Agents की सूचीबद्ध सेवाओं में AEPS और KYC के लिए खाते में Aadhaar seeding शामिल है; साथ ही आप अपनी BGB शाखा में जाकर KYC/DBT सहमति की प्रक्रिया पूरी कर सकते हैं। टोल-फ्री हेल्पलाइन: 18001807777।',
  amalgamationNotice: {
    heading: 'विलय संदर्भ (bgb.bank.in/amalgamation — 1 मई 2025)',
    body: '1 मई 2025 से Uttar Bihar Gramin Bank (eUBGB) और Dakshin Bihar Gramin Bank (eDBGB) का विलय होकर Bihar Gramin Bank (BGB) बना है, जिसकी बिहार भर में 2,104 शाखाएँ हैं। CBS माइग्रेशन पूरा होने तक पुराने मिस्ड-कॉल नंबर (eDBGB: 18002023001, eUBGB: 9223008811) बैंक नोटिस में दर्ज हैं; सामान्य टोल-फ्री सहायता 18001807777 पर उपलब्ध है।',
  },
  channelsHeading: 'Bihar Gramin Bank में Aadhaar सीडिंग के सत्यापित माध्यम (bgb.bank.in)',
  channelsIntro:
    '2026-12-13 को bgb.bank.in के आधिकारिक पेजों से सत्यापित माध्यम और स्पष्ट सीमाएँ:',
  channels: [
    {
      title: '1. Business Correspondent (BC) आउटलेट्स — 7,400+ BC Agents (उपलब्ध)',
      detail:
        'bgb.bank.in/business-correspondent के अनुसार बिहार के सभी जिलों में 9 Corporate BCs के अंतर्गत 7,400 से अधिक BC Agents कार्यरत हैं। इनकी आधिकारिक सूचीबद्ध सेवाओं में खाताधारकों से Aadhaar प्राप्त कर AEPS सुविधा हेतु और KYC के लिए खाते में Aadhaar seed करना शामिल है।',
      href: 'https://bgb.bank.in/business-correspondent',
      linkLabel: 'BGB Business Correspondent पेज देखें',
    },
    {
      title: '2. Bihar Gramin Bank शाखा (Branch Visit — उपलब्ध)',
      detail:
        'bgb.bank.in/saving-deposit और bgb.bank.in/pmjdy के अनुसार बैंक की 2,104 शाखाएँ खाता खोलने, KYC मानदंडों और PMJDY/बैंकिंग सेवाओं का संचालन करती हैं। Aadhaar seeding व NPCI DBT मैपिंग सहमति के लिए अपनी शाखा से फॉर्म, दस्तावेज़ और प्रक्रिया की पुष्टि करें (bgb.bank.in पर डाउनलोड करने योग्य अलग Aadhaar seeding PDF फॉर्म होस्ट नहीं है)।',
      href: 'https://bgb.bank.in/saving-deposit',
      linkLabel: 'BGB Saving Deposit व KYC जानकारी देखें',
    },
    {
      title: '3. BGB mBanking App — Aadhaar Seeding सूचीबद्ध नहीं',
      detail:
        'bgb.bank.in/mobile-banking के अनुसार BGB mBanking App में Balance enquiry, Mini Statement, Fund transfer (NEFT/IMPS), Recharge और Cheque status/Stop payment सुविधाएँ सूचीबद्ध हैं — ऐप में Aadhaar seeding या DBT mapping का विकल्प सूचीबद्ध नहीं है।',
      href: 'https://bgb.bank.in/mobile-banking',
      linkLabel: 'BGB Mobile Banking पेज देखें',
    },
  ],
  distinctions: [
    'बैंक का CBS/KYC रिकॉर्ड: सामान्य बैंक KYC के लिए Aadhaar देना स्वैच्छिक (voluntary) है; अन्य आधिकारिक वैध दस्तावेज़ (OVD) भी उपयोग किए जा सकते हैं। केवल Aadhaar अधिनियम की धारा 7 के तहत अधिसूचित सरकारी सब्सिडी या DBT लाभ के लिए Aadhaar देना आवश्यक होता है।',
    'NPCI APBS / DBT मैपिंग अलग चरण है: बैंक खाते के CBS/KYC रिकॉर्ड में Aadhaar जुड़ना और सरकारी सब्सिडी के लिए NPCI के APBS मैपर में सीडिंग (DBT mapping) दो अलग चरण हैं — दोनों की स्थिति अपनी शाखा से अलग-अलग पुष्टि करें।',
    'UIDAI मोबाइल रिकॉर्ड अलग है: UIDAI में आधार से जुड़ा मोबाइल नंबर और बैंक खाते में पंजीकृत मोबाइल नंबर अलग-अलग रिकॉर्ड हैं।',
  ],
  guidance: [
    'NPCI मैपर में DBT बैंक सीडिंग स्थिति देखने के लिए UIDAI के आधिकारिक पोर्टल myaadhaar.uidai.gov.in पर "Bank Seeding Status" जांच सकते हैं; खाते के CBS/KYC रिकॉर्ड की पुष्टि सीधे अपनी BGB शाखा या BC आउटलेट से करें।',
    'शाखा या BC आउटलेट जाने से पहले आवश्यक दस्तावेज़, DBT सहमति प्रक्रिया और अपेक्षित समय की पुष्टि अपनी शाखा या आधिकारिक टोल-फ्री 18001807777 से कर लें।',
    'BalCheck पर या किसी अनजान कॉल, SMS लिंक या तीसरे पक्ष के साथ अपना Aadhaar नंबर, OTP, ATM PIN या बैंक खाता विवरण कभी साझा न करें। साइबर धोखाधड़ी पर राष्ट्रीय हेल्पलाइन 1930 पर रिपोर्ट करें।',
  ],
  evidenceLimits: [
    'bgb.bank.in पर ऑनलाइन Aadhaar seeding या NPCI DBT/APBS mapping के लिए कोई वेब पोर्टल प्रकाशित नहीं है।',
    'bgb.bank.in पर डाउनलोड करने योग्य Aadhaar seeding / DBT consent PDF फॉर्म प्रकाशित नहीं है।',
    'SMS, missed-call, ATM या BGB mBanking App के माध्यम से Aadhaar seeding की कोई प्रक्रिया प्रकाशित नहीं है।',
    'Aadhaar seeding में लगने वाला समय (turnaround time) या कोई शुल्क (fee) bgb.bank.in पर प्रकाशित नहीं है।',
  ],
  sources: [
    { label: 'BGB: Business Correspondent नेटवर्क (7,400+ BC Agents, AEPS व Aadhaar KYC seeding)', href: 'https://bgb.bank.in/business-correspondent' },
    { label: 'BGB: Saving Deposit व KYC मानदंड (bgb.bank.in/saving-deposit)', href: 'https://bgb.bank.in/saving-deposit' },
    { label: 'BGB: PMJDY सेवाएँ (bgb.bank.in/pmjdy)', href: 'https://bgb.bank.in/pmjdy' },
    { label: 'BGB: Mobile Banking — BGB mBanking App सुविधाएँ (bgb.bank.in/mobile-banking)', href: 'https://bgb.bank.in/mobile-banking' },
    { label: 'BGB: Amalgamation जानकारी — eUBGB व eDBGB विलय (bgb.bank.in/amalgamation)', href: 'https://bgb.bank.in/amalgamation' },
    { label: 'BGB: Contact Us — टोल-फ्री 18001807777 व साइबर हेल्पलाइन 1930 (bgb.bank.in/contact)', href: 'https://bgb.bank.in/contact' },
    { label: 'BGB: आधिकारिक वेबसाइट (bgb.bank.in)', href: 'https://bgb.bank.in/' },
  ],
  supportCard: {
    heading: '🎧 आधिकारिक Bihar Gramin Bank संपर्क (bgb.bank.in/contact)',
    primaryPhone: '1800-180-7777',
    note: 'आधिकारिक टोल-फ्री नंबर: 18001807777 · राष्ट्रीय साइबर क्राइम हेल्पलाइन: 1930।',
  },
  evidenceScope: 'BGB phone number record — balance enquiry और customer care number',
  faqs: [
    {
      q: 'Bihar Gramin Bank (BGB) खाते में Aadhaar seeding कैसे कराएँ?',
      a: 'आधिकारिक bgb.bank.in/business-correspondent के अनुसार बिहार के सभी जिलों में 9 Corporate BCs के तहत 7,400+ Business Correspondent (BC) आउटलेट्स AEPS और KYC हेतु Aadhaar seeding में सहायता देते हैं। इसके अलावा आप अपनी नजदीकी BGB शाखा में जाकर KYC और DBT सहमति की प्रक्रिया पूरी कर सकते हैं।',
    },
    {
      q: 'क्या BGB में ऑनलाइन, SMS, ATM या BGB mBanking App से Aadhaar link हो सकता है?',
      a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक bgb.bank.in पेजों पर कोई ऑनलाइन Aadhaar seeding पोर्टल, SMS, missed-call या ATM प्रक्रिया प्रकाशित नहीं है। bgb.bank.in/mobile-banking पर BGB mBanking App की सूचीबद्ध सुविधाओं में भी Aadhaar seeding शामिल नहीं है।',
    },
    {
      q: 'क्या bgb.bank.in पर Aadhaar seeding फॉर्म PDF, शुल्क या लगने वाला समय प्रकाशित है?',
      a: 'नहीं। bgb.bank.in पर डाउनलोड करने योग्य Aadhaar seeding / DBT consent PDF फॉर्म, प्रक्रिया में लगने वाला समय (turnaround time) या शुल्क (fee) प्रकाशित नहीं है। हम किसी तय समय या शुल्क का अनुमान नहीं लगाते — सटीक जानकारी अपनी शाखा या टोल-फ्री 18001807777 से पूछें।',
    },
    {
      q: 'क्या KYC के लिए Aadhaar अनिवार्य है और बैंक CBS व NPCI DBT मैपिंग में क्या अंतर है?',
      a: 'सामान्य बैंक KYC के लिए Aadhaar देना स्वैच्छिक (voluntary) है; अन्य आधिकारिक वैध दस्तावेज़ (OVD) भी उपयोग किए जा सकते हैं। केवल Aadhaar अधिनियम की धारा 7 के तहत अधिसूचित सरकारी सब्सिडी/DBT के लिए Aadhaar आवश्यक होता है। बैंक का CBS/KYC रिकॉर्ड और NPCI APBS/DBT मैपर दो अलग चरण हैं — दोनों की स्थिति शाखा से अलग-अलग पुष्टि करें।',
    },
    {
      q: 'पुराने eUBGB या eDBGB खाताधारकों के लिए Aadhaar seeding और संपर्क जानकारी क्या है?',
      a: 'bgb.bank.in/amalgamation के अनुसार 1 मई 2025 से Uttar Bihar Gramin Bank (eUBGB) और Dakshin Bihar Gramin Bank (eDBGB) का विलय Bihar Gramin Bank (2,104 शाखाएँ) में हो चुका है। Aadhaar seeding के लिए अपनी BGB शाखा या नजदीकी BC आउटलेट जाएँ और सहायता के लिए आधिकारिक टोल-फ्री 18001807777 पर संपर्क करें।',
    },
    {
      q: 'DBT / Aadhaar सीडिंग की स्थिति कैसे जांचें?',
      a: 'NPCI मैपर में किस बैंक का नाम दर्ज है, यह देखने के लिए UIDAI के आधिकारिक पोर्टल myaadhaar.uidai.gov.in पर "Bank Seeding Status" देख सकते हैं। खाते के CBS/KYC रिकॉर्ड या किसी समस्या की पुष्टि अपनी BGB शाखा या टोल-फ्री 18001807777 से करें।',
    },
  ],
};

export function getAadhaarLinkGuide(bank: Pick<Bank, 'slug'>): AadhaarLinkGuide | null {
  if (bank.slug === 'rajasthan-gramin') return rajasthan;
  if (bank.slug === 'bihar-gramin') return biharGramin;
  return null;
}
