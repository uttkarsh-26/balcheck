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

// Official public sources verified 2026-12-13 (balcheck-wave6a-verified-20261213.json):
// - https://upgb.bank.in/base.php (NPCI BASE portal https://npci.org.in -> Consumer Tab -> Bharat Aadhaar Seeding Enabler: status check & mapping history; seeding/de-seeding/bank-to-bank move noted as 'to be enabled')
// - https://upgb.bank.in/customer.php (Account Opening, Re-KYC, CKYC consent forms; new savings accounts via Video KYC use Aadhaar & PAN; NO downloadable Aadhaar Seeding / DBT Consent Form PDF)
// - https://upgb.bank.in/AEPS.php & https://upgb.bank.in/BHIM-AADHAAR-PAY.php (active at BC Customer Access Points via Micro ATM for already Aadhaar-linked accounts; does NOT state BCs perform new Aadhaar-NPCI DBT seeding)
// - https://upgb.bank.in/contact_upgb.php (Toll-Free 1800-180-0225 / 1800-102-0304, 10:00 AM–5:00 PM working days; 24x7 ATM block 1800-229-779 / +91 93239 90644)
// - https://upgb.bank.in/digital.php, https://upgb.bank.in/Term-Conditions.php, https://upgb.bank.in/
// Evidence limits:
// - NO downloadable Aadhaar Seeding / DBT Consent Form PDF on upgb.bank.in/customer.php.
// - NO self-service online Aadhaar seeding portal on upgb.bank.in or ibanking.upgb.bank.in.
// - NO SMS-based or ATM-based Aadhaar seeding procedure published on upgb.bank.in.
// - NO explicit statement on upgb.bank.in/AEPS.php that BC points perform new Aadhaar-NPCI DBT seeding.
const upGramin: AadhaarLinkGuide = {
  variant: 'verified-channels',
  checkedOn: '2026-12-13',
  description:
    'उत्तर प्रदेश ग्रामीण बैंक (upgb.bank.in) Aadhaar लिंक: NPCI BASE से स्थिति जांच, शाखा KYC फॉर्म व BC AEPS। ऑनलाइन/SMS/ATM seeding प्रकाशित नहीं।',
  introduction:
    'Uttar Pradesh Gramin Bank (UPGB) की आधिकारिक वेबसाइट upgb.bank.in या ibanking.upgb.bank.in पर कोई self-service ऑनलाइन, SMS या ATM-आधारित Aadhaar seeding प्रक्रिया प्रकाशित नहीं है। आधिकारिक upgb.bank.in/base.php पेज NPCI BASE के माध्यम से Aadhaar seeding status जांचने का लिंक देता है और upgb.bank.in/customer.php पर शाखा KYC/खाता फॉर्म उपलब्ध हैं।',
  quickAnswer:
    'Uttar Pradesh Gramin Bank (upgb.bank.in) पर कोई ऑनलाइन, SMS या ATM self-service Aadhaar seeding पोर्टल प्रकाशित नहीं है। आधिकारिक upgb.bank.in/base.php पेज npci.org.in (Consumer Tab → Bharat Aadhaar Seeding Enabler — BASE) से Aadhaar seeding status व mapping history जांचने की जानकारी देता है (सीडिंग/डी-सीडिंग "to be enabled" दर्ज है)। खाते में Aadhaar/KYC अपडेट के लिए अपनी UPGB शाखा से संपर्क करें; हेल्पलाइन: 1800-180-0225 / 1800-102-0304 (10:00 AM–5:00 PM कार्यदिवस)।',
  channelsHeading: 'Uttar Pradesh Gramin Bank में Aadhaar लिंक व जांच के सत्यापित तथ्य (upgb.bank.in)',
  channelsIntro:
    '2026-12-13 को upgb.bank.in के आधिकारिक पेजों से सत्यापित चैनल, स्थिति जांच और स्पष्ट सीमाएँ:',
  channels: [
    {
      title: '1. NPCI BASE से Aadhaar Seeding Status जांच (upgb.bank.in/base.php)',
      detail:
        'UPGB का आधिकारिक base.php पेज ग्राहकों को npci.org.in → Consumer Tab → Bharat Aadhaar Seeding Enabler (BASE) पर जाकर Aadhaar seeding status और mapping history जांचने का निर्देश देता है। पेज यह भी स्पष्ट करता है कि BASE के माध्यम से Aadhaar seeding, de-seeding और bank-to-bank move फिलहाल "to be enabled" श्रेणी में हैं।',
      href: 'https://upgb.bank.in/base.php',
      linkLabel: 'UPGB आधिकारिक NPCI BASE पेज (upgb.bank.in/base.php) देखें',
    },
    {
      title: '2. UPGB शाखा व KYC फॉर्म (upgb.bank.in/customer.php)',
      detail:
        'upgb.bank.in/customer.php पर Account Opening, Re-KYC और CKYC consent फॉर्म उपलब्ध हैं, तथा नए बचत खातों के लिए Video KYC में Aadhaar व PAN उपयोग होता है। चूंकि अलग से डाउनलोड करने योग्य Aadhaar Seeding / DBT Consent Form PDF यहाँ उपलब्ध नहीं है, मौजूदा खाते में Aadhaar/DBT सीडिंग के लिए अपनी UPGB शाखा से फॉर्म, दस्तावेज़ व प्रक्रिया की पुष्टि करें।',
      href: 'https://upgb.bank.in/customer.php',
      linkLabel: 'UPGB Customer Forms (upgb.bank.in/customer.php) देखें',
    },
    {
      title: '3. BC Micro ATMs पर AEPS व BHIM Aadhaar Pay (पहले से Aadhaar-लिंक्ड खातों हेतु)',
      detail:
        'upgb.bank.in/AEPS.php और BHIM-AADHAAR-PAY.php के अनुसार BC Customer Access Points पर Micro ATM उपकरणों से Aadhaar नंबर व बायोमेट्रिक प्रमाणीकरण द्वारा AEPS और BHIM Aadhaar Pay सेवाएँ सक्रिय हैं (इसके लिए खाता पहले से Aadhaar-लिंक्ड होना चाहिए)। ध्यान दें: AEPS.php पर यह स्पष्ट उल्लेख नहीं है कि BC पॉइंट नए Aadhaar-NPCI DBT seeding करते हैं।',
      href: 'https://upgb.bank.in/AEPS.php',
      linkLabel: 'UPGB AEPS जानकारी (upgb.bank.in/AEPS.php) देखें',
    },
  ],
  distinctions: [
    'बैंक का CBS/KYC रिकॉर्ड: सामान्य बैंक KYC के लिए Aadhaar देना स्वैच्छिक (voluntary) है; लागू KYC के लिए अन्य आधिकारिक वैध दस्तावेज़ (OVD) भी उपयोग किए जा सकते हैं। केवल Aadhaar अधिनियम की धारा 7 के तहत अधिसूचित सरकारी सब्सिडी या DBT लाभ के लिए Aadhaar देना आवश्यक होता है।',
    'NPCI APBS / DBT मैपिंग अलग चरण है: बैंक के CBS/KYC रिकॉर्ड में Aadhaar जुड़ना और सरकारी सब्सिडी हेतु NPCI APBS मैपर में सीडिंग (DBT mapping) दो अलग चरण हैं — दोनों की स्थिति अपनी UPGB शाखा व NPCI BASE से अलग-अलग जांचें।',
    'UIDAI मोबाइल रिकॉर्ड अलग है: UIDAI में आधार से जुड़ा मोबाइल नंबर और UPGB बैंक खाते में पंजीकृत मोबाइल नंबर अलग-अलग रिकॉर्ड हैं।',
  ],
  guidance: [
    'NPCI मैपर में Aadhaar seeding status व mapping history देखने के लिए upgb.bank.in/base.php के निर्देशानुसार npci.org.in (Consumer Tab → BASE) या UIDAI के myaadhaar.uidai.gov.in पर Bank Seeding Status देखें; खाते के CBS/KYC रिकॉर्ड की पुष्टि अपनी UPGB शाखा से करें।',
    'शाखा जाने से पहले आवश्यक दस्तावेज़, DBT सहमति फॉर्म और अपेक्षित समय की पुष्टि अपनी शाखा या आधिकारिक टोल-फ्री 1800-180-0225 / 1800-102-0304 (कार्यदिवस 10:00 AM से 5:00 PM) से कर लें।',
    'BalCheck पर या किसी अनजान कॉल, SMS लिंक या तीसरे पक्ष के साथ अपना Aadhaar नंबर, OTP, ATM PIN या बैंक खाता विवरण कभी साझा न करें।',
  ],
  evidenceLimits: [
    'upgb.bank.in/customer.php पर डाउनलोड करने योग्य Aadhaar Seeding / DBT Consent Form PDF प्रकाशित नहीं है।',
    'upgb.bank.in या ibanking.upgb.bank.in पर कोई self-service ऑनलाइन Aadhaar seeding पोर्टल प्रकाशित नहीं है (और base.php पर NPCI BASE की seeding/de-seeding/move सेवाएँ "to be enabled" दर्ज हैं)।',
    'upgb.bank.in पर SMS-आधारित या ATM-आधारित Aadhaar seeding प्रक्रिया प्रकाशित नहीं है।',
    'upgb.bank.in/AEPS.php पर यह स्पष्ट उल्लेख नहीं है कि BC पॉइंट नए Aadhaar-NPCI DBT seeding करते हैं, और न ही कोई शुल्क या लगने वाला समय (turnaround time) प्रकाशित है।',
  ],
  sources: [
    { label: 'UPGB: NPCI BASE Aadhaar Seeding Status जानकारी (upgb.bank.in/base.php)', href: 'https://upgb.bank.in/base.php' },
    { label: 'UPGB: Customer Forms — Account Opening, Re-KYC व CKYC (upgb.bank.in/customer.php)', href: 'https://upgb.bank.in/customer.php' },
    { label: 'UPGB: AEPS सेवाएँ — BC Micro ATM (upgb.bank.in/AEPS.php)', href: 'https://upgb.bank.in/AEPS.php' },
    { label: 'UPGB: BHIM Aadhaar Pay (upgb.bank.in/BHIM-AADHAAR-PAY.php)', href: 'https://upgb.bank.in/BHIM-AADHAAR-PAY.php' },
    { label: 'UPGB: Digital Banking सेवाएँ (upgb.bank.in/digital.php)', href: 'https://upgb.bank.in/digital.php' },
    { label: 'UPGB: Contact Us — 1800-180-0225 / 1800-102-0304 (upgb.bank.in/contact_upgb.php)', href: 'https://upgb.bank.in/contact_upgb.php' },
    { label: 'UPGB: Terms & Conditions (upgb.bank.in/Term-Conditions.php)', href: 'https://upgb.bank.in/Term-Conditions.php' },
    { label: 'UPGB: आधिकारिक वेबसाइट (upgb.bank.in)', href: 'https://upgb.bank.in/' },
  ],
  supportCard: {
    heading: '🎧 आधिकारिक Uttar Pradesh Gramin Bank संपर्क (upgb.bank.in/contact_upgb.php)',
    primaryPhone: '1800-180-0225',
    note: 'टोल-फ्री: 1800-180-0225 / 1800-102-0304 (कार्यदिवस 10:00 AM से 5:00 PM) · 24×7 ATM ब्लॉक: 1800-229-779 / +91 93239 90644।',
  },
  evidenceScope: 'UPGB phone number record — balance enquiry और customer care number',
  faqs: [
    {
      q: 'Uttar Pradesh Gramin Bank (UPGB) खाते में Aadhaar लिंक कैसे कराएँ?',
      a: 'upgb.bank.in पर कोई ऑनलाइन, SMS या ATM self-service Aadhaar seeding पोर्टल प्रकाशित नहीं है। अपने मौजूदा UPGB खाते में Aadhaar/KYC और DBT सीडिंग के लिए अपनी UPGB शाखा में जाकर आवश्यक फॉर्म व दस्तावेज़ों की पुष्टि करें (customer.php पर Account Opening, Re-KYC व CKYC फॉर्म उपलब्ध हैं)।',
    },
    {
      q: 'UPGB में Aadhaar seeding status कैसे जांचें?',
      a: 'आधिकारिक upgb.bank.in/base.php पेज के अनुसार आप npci.org.in → Consumer Tab → Bharat Aadhaar Seeding Enabler (BASE) पर जाकर Aadhaar seeding status और mapping history देख सकते हैं (या UIDAI के myaadhaar.uidai.gov.in पर Bank Seeding Status देखें)।',
    },
    {
      q: 'क्या UPGB में ऑनलाइन, SMS, ATM या NPCI BASE से नई Aadhaar seeding हो सकती है?',
      a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक स्रोतों के अनुसार upgb.bank.in या ibanking.upgb.bank.in पर कोई ऑनलाइन, SMS या ATM Aadhaar seeding पोर्टल प्रकाशित नहीं है, और upgb.bank.in/base.php पर NPCI BASE की seeding/de-seeding/bank-to-bank move सुविधा "to be enabled" बताई गई है।',
    },
    {
      q: 'क्या UPGB के BC (Micro ATM) पॉइंट पर नई Aadhaar-NPCI DBT seeding होती है?',
      a: 'upgb.bank.in/AEPS.php व BHIM-AADHAAR-PAY.php बताते हैं कि BC Customer Access Points पर Micro ATM द्वारा पहले से Aadhaar-लिंक्ड खातों के लिए AEPS और BHIM Aadhaar Pay सेवाएँ सक्रिय हैं, लेकिन यह स्पष्ट नहीं लिखा है कि BC पॉइंट नई Aadhaar-NPCI DBT seeding करते हैं — इसकी पुष्टि अपनी शाखा से करें।',
    },
    {
      q: 'क्या KYC के लिए Aadhaar अनिवार्य है और CBS/KYC व NPCI DBT मैपिंग में क्या अंतर है?',
      a: 'सामान्य बैंक KYC के लिए Aadhaar देना स्वैच्छिक (voluntary) है और अन्य आधिकारिक वैध दस्तावेज़ (OVD) भी उपयोग किए जा सकते हैं। केवल Aadhaar अधिनियम की धारा 7 के तहत अधिसूचित सरकारी सब्सिडी/DBT लाभ हेतु Aadhaar देना आवश्यक होता है। बैंक का CBS/KYC रिकॉर्ड और NPCI APBS/DBT मैपर दो अलग चरण हैं।',
    },
    {
      q: 'UPGB के आधिकारिक टोल-फ्री हेल्पलाइन नंबर और समय क्या हैं?',
      a: 'upgb.bank.in/contact_upgb.php के अनुसार टोल-फ्री हेल्पलाइन 1800-180-0225 और 1800-102-0304 कार्यदिवसों में सुबह 10:00 बजे से शाम 5:00 बजे तक उपलब्ध हैं, तथा 24×7 ATM कार्ड ब्लॉकिंग के लिए 1800-229-779 और +91 93239 90644 प्रकाशित हैं।',
    },
  ],
};

// Official public sources verified 2026-12-13 (balcheck-final-b-20261213.json, item 17):
// - Amalgamation: Per Gazette S.O. 1631(E) dated 05.04.2025, MGB and VKGB amalgamated into
//   Maharashtra Gramin Bank w.e.f. 01.05.2025 under Bank of Maharashtra sponsorship.
// - https://www.mahagramin.bank.in/dbt (Govt. DBT benefits via Aadhaar Payments Bridge System APBS are credited provided Aadhaar number is linked to accounts at MGB branches)
// - https://www.mahagramin.bank.in/contact & https://www.mahagramin.bank.in/head-office (+91 0240-2590050, crm@mahagramin.bank.in, loan enquiry missed call 18002331765)
// - https://www.mahagramin.bank.in/writereaddata/doclibrary/06980aa0-582b-48e1-9dcc-ed1d8ffd2d91.pdf
// - https://www.mahagramin.bank.in/
// - https://myaadhaar.uidai.gov.in/bank-seeding-status/en (official UIDAI/NPCI mapper status check)
// Evidence limits:
// - NO online, SMS, Mobile App, or ATM self-service Aadhaar seeding / NPCI DBT mapping instructions published on mahagramin.bank.in.
// - NO toll-free 1800 general customer care number published on mahagramin.bank.in/contact or /head-office (only 0240-2590050 and crm@mahagramin.bank.in are published there).
const maharashtraGramin: AadhaarLinkGuide = {
  variant: 'verified-channels',
  checkedOn: '2026-12-13',
  description:
    'महाराष्ट्र ग्रामीण बैंक (MGB, mahagramin.bank.in/dbt) Aadhaar seeding: शाखा में DBT/APBS लिंकिंग व myAadhaar स्थिति जांच। ऑनलाइन/SMS/ATM seeding प्रकाशित नहीं।',
  introduction:
    'Maharashtra Gramin Bank (MGB, आधिकारिक पोर्टल https://www.mahagramin.bank.in/) की आधिकारिक वेबसाइट पर ऑनलाइन, SMS, Mobile App या ATM से self-service Aadhaar seeding की कोई प्रक्रिया प्रकाशित नहीं है। आधिकारिक mahagramin.bank.in/dbt पेज के अनुसार सरकारी DBT लाभ (APBS) प्राप्त करने के लिए खाते में Aadhaar नंबर MGB शाखा में लिंक कराया जाता है।',
  quickAnswer:
    'Maharashtra Gramin Bank (mahagramin.bank.in/dbt) पर ऑनलाइन, SMS, Mobile App या ATM से self-service Aadhaar seeding / NPCI DBT मैपिंग निर्देश प्रकाशित नहीं हैं। आधिकारिक DBT पेज के अनुसार Aadhaar Payments Bridge System (APBS) से सरकारी DBT लाभ पाने के लिए अपना Aadhaar नंबर MGB शाखा में खाते से लिंक कराएँ। सीडिंग स्थिति जांचने के लिए UIDAI के myaadhaar.uidai.gov.in/bank-seeding-status/en का उपयोग करें। ग्राहक सहायता: +91 0240-2590050 / crm@mahagramin.bank.in।',
  amalgamationNotice: {
    heading: 'विलय संदर्भ (Gazette S.O. 1631(E) दिनांक 05.04.2025 — 1 मई 2025)',
    body: 'भारत सरकार की राजपत्र अधिसूचना S.O. 1631(E) (दिनांक 05.04.2025) के अनुसार 01.05.2025 से Maharashtra Gramin Bank (MGB) और Vidharbha Konkan Gramin Bank (VKGB) का विलय होकर Bank of Maharashtra के प्रायोजन (sponsorship) में Maharashtra Gramin Bank बना है।',
  },
  channelsHeading: 'Maharashtra Gramin Bank (MGB) में Aadhaar / DBT सीडिंग के सत्यापित माध्यम (mahagramin.bank.in)',
  channelsIntro:
    '2026-12-13 को www.mahagramin.bank.in/dbt, /contact, /head-office और UIDAI पोर्टल से सत्यापित जानकारी:',
  channels: [
    {
      title: '1. MGB शाखा में Aadhaar लिंकिंग (DBT / APBS हेतु — mahagramin.bank.in/dbt)',
      detail:
        'आधिकारिक www.mahagramin.bank.in/dbt के अनुसार सरकारी Direct Benefit Transfer (DBT) लाभ Aadhaar Payments Bridge System (APBS) के ज़रिए खाते में तभी जमा होते हैं जब Aadhaar नंबर MGB शाखा में खाते से लिंक किया गया हो। आवश्यक KYC दस्तावेज़, DBT सहमति फॉर्म और समय की पुष्टि अपनी नजदीकी MGB शाखा से करें।',
      href: 'https://www.mahagramin.bank.in/dbt',
      linkLabel: 'MGB आधिकारिक DBT पेज (mahagramin.bank.in/dbt) देखें',
    },
    {
      title: '2. UIDAI / NPCI Bank Seeding Status जांच पोर्टल',
      detail:
        'NPCI मैपर में आपका Aadhaar किस बैंक से सीड है, यह ऑनलाइन जांचने के लिए आधिकारिक UIDAI पोर्टल https://myaadhaar.uidai.gov.in/bank-seeding-status/en का उपयोग करें। ध्यान दें: यह पोर्टल NPCI मैपर स्थिति दिखाता है; खाते के CBS/KYC रिकॉर्ड की पुष्टि अपनी MGB शाखा से करें।',
      href: 'https://myaadhaar.uidai.gov.in/bank-seeding-status/en',
      linkLabel: 'UIDAI Bank Seeding Status पोर्टल खोलें',
    },
    {
      title: '3. आधिकारिक Head Office ग्राहक सहायता (+91 0240-2590050 / crm@mahagramin.bank.in)',
      detail:
        'www.mahagramin.bank.in/contact और /head-office पर ग्राहक सहायता के लिए लैंडलाइन +91 0240-2590050 और ईमेल crm@mahagramin.bank.in प्रकाशित हैं (18002331765 लोन पूछताछ मिस्ड-कॉल के लिए प्रकाशित है)। इन पेजों पर कोई अलग 1800 सामान्य कस्टमर केयर नंबर प्रकाशित नहीं है।',
      href: 'https://www.mahagramin.bank.in/contact',
      linkLabel: 'MGB Contact Us (mahagramin.bank.in/contact) देखें',
    },
  ],
  distinctions: [
    'बैंक का CBS/KYC रिकॉर्ड: सामान्य बैंक KYC के लिए Aadhaar देना स्वैच्छिक (voluntary) है; अन्य आधिकारिक वैध दस्तावेज़ (OVD) भी उपयोग किए जा सकते हैं। केवल Aadhaar अधिनियम की धारा 7 के तहत अधिसूचित सरकारी सब्सिडी या DBT लाभ के लिए Aadhaar देना आवश्यक होता है।',
    'NPCI APBS / DBT मैपिंग अलग चरण है: बैंक के CBS/KYC रिकॉर्ड में Aadhaar जुड़ना और सरकारी सब्सिडी के लिए NPCI के APBS मैपर में सीडिंग (DBT mapping) दो अलग चरण हैं — दोनों की स्थिति अपनी MGB शाखा और myAadhaar पोर्टल से अलग-अलग जांचें।',
    'UIDAI मोबाइल रिकॉर्ड अलग है: UIDAI में आधार से जुड़ा मोबाइल नंबर और MGB बैंक खाते में पंजीकृत मोबाइल नंबर अलग-अलग रिकॉर्ड हैं।',
  ],
  guidance: [
    'NPCI मैपर में DBT बैंक सीडिंग स्थिति जांचने के लिए https://myaadhaar.uidai.gov.in/bank-seeding-status/en देखें और खाते के CBS/KYC रिकॉर्ड की पुष्टि सीधे अपनी MGB शाखा से करें।',
    'शाखा जाने से पहले आवश्यक दस्तावेज़, DBT मैंडेट/सहमति फॉर्म और अपेक्षित समय की पुष्टि अपनी शाखा या Head Office ग्राहक सहायता +91 0240-2590050 / crm@mahagramin.bank.in से कर लें।',
    'BalCheck पर या किसी अनजान कॉल, SMS लिंक या तीसरे पक्ष के साथ अपना Aadhaar नंबर, OTP, ATM PIN या बैंक खाता विवरण कभी साझा न करें।',
  ],
  evidenceLimits: [
    'mahagramin.bank.in पर ऑनलाइन, SMS, Mobile App या ATM के ज़रिए self-service Aadhaar seeding / NPCI DBT मैपिंग के कोई निर्देश प्रकाशित नहीं हैं।',
    'mahagramin.bank.in/contact या /head-office पर कोई टोल-फ्री 1800 सामान्य कस्टमर केयर नंबर प्रकाशित नहीं है — केवल +91 0240-2590050 और crm@mahagramin.bank.in प्रकाशित हैं (18002331765 लोन पूछताछ हेतु है)।',
    'डेटासेट नोट: हमारे बेसलाइन रिकॉर्ड में 9549224443 दर्ज है, लेकिन जांचे गए mahagramin.bank.in/contact या /dbt पेजों पर यह नंबर सामान्य ग्राहक सहायता के रूप में प्रकाशित नहीं है।',
    'mahagramin.bank.in/dbt पर Aadhaar seeding का कोई शुल्क (fee) या लगने वाला समय (turnaround time) प्रकाशित नहीं है।',
  ],
  sources: [
    { label: 'MGB: Direct Benefit Transfer (DBT / APBS शाखा Aadhaar लिंकिंग — mahagramin.bank.in/dbt)', href: 'https://www.mahagramin.bank.in/dbt' },
    { label: 'MGB: आधिकारिक वेबसाइट (www.mahagramin.bank.in)', href: 'https://www.mahagramin.bank.in/' },
    { label: 'MGB: Contact Us (+91 0240-2590050, crm@mahagramin.bank.in)', href: 'https://www.mahagramin.bank.in/contact' },
    { label: 'MGB: Head Office संपर्क विवरण (mahagramin.bank.in/head-office)', href: 'https://www.mahagramin.bank.in/head-office' },
    { label: 'MGB: Amalgamation दस्तावेज़ PDF (Gazette S.O. 1631(E), MGB + VKGB विलय)', href: 'https://www.mahagramin.bank.in/writereaddata/doclibrary/06980aa0-582b-48e1-9dcc-ed1d8ffd2d91.pdf' },
    { label: 'UIDAI: आधिकारिक Bank Seeding Status पोर्टल (myaadhaar.uidai.gov.in)', href: 'https://myaadhaar.uidai.gov.in/bank-seeding-status/en' },
  ],
  supportCard: {
    heading: '🎧 आधिकारिक Maharashtra Gramin Bank (MGB) ग्राहक सहायता (mahagramin.bank.in/contact)',
    primaryPhone: '0240-2590050',
    note: 'Head Office Customer Support: +91 0240-2590050 · ईमेल: crm@mahagramin.bank.in · लोन पूछताछ मिस्ड कॉल: 18002331765 (इन पेजों पर कोई अलग 1800 सामान्य कस्टमर केयर नंबर प्रकाशित नहीं है)।',
  },
  evidenceScope: 'MGB phone number record — balance enquiry और customer care number',
  faqs: [
    {
      q: 'Maharashtra Gramin Bank (MGB) खाते में DBT के लिए Aadhaar कैसे लिंक कराएँ?',
      a: 'आधिकारिक www.mahagramin.bank.in/dbt के अनुसार Aadhaar Payments Bridge System (APBS) से सरकारी DBT लाभ पाने के लिए अपना Aadhaar नंबर MGB शाखा में खाते से लिंक कराना होता है। आवश्यक दस्तावेज़ और DBT सहमति फॉर्म की पुष्टि अपनी नजदीकी MGB शाखा से करें।',
    },
    {
      q: 'क्या MGB में ऑनलाइन, SMS, Mobile App या ATM से Aadhaar seeding हो सकती है?',
      a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक mahagramin.bank.in पेजों पर ऑनलाइन, SMS, Mobile App या ATM के ज़रिए self-service Aadhaar seeding या NPCI DBT मैपिंग की कोई प्रक्रिया प्रकाशित नहीं है।',
    },
    {
      q: 'MGB में Aadhaar / DBT बैंक सीडिंग की स्थिति ऑनलाइन कैसे जांचें?',
      a: 'NPCI मैपर में किस बैंक का नाम दर्ज है, यह देखने के लिए UIDAI के आधिकारिक पोर्टल https://myaadhaar.uidai.gov.in/bank-seeding-status/en पर "Bank Seeding Status" जांच सकते हैं। खाते के CBS/KYC रिकॉर्ड की पुष्टि अपनी MGB शाखा से करें।',
    },
    {
      q: 'क्या VKGB का विलय Maharashtra Gramin Bank (MGB) में हो चुका है?',
      a: 'हाँ। भारत सरकार की राजपत्र अधिसूचना S.O. 1631(E) (दिनांक 05.04.2025) के अनुसार 01.05.2025 से MGB और Vidharbha Konkan Gramin Bank (VKGB) का विलय Bank of Maharashtra के प्रायोजन में Maharashtra Gramin Bank में हो चुका है।',
    },
    {
      q: 'क्या KYC के लिए Aadhaar अनिवार्य है और CBS/KYC व NPCI DBT मैपिंग में क्या अंतर है?',
      a: 'सामान्य बैंक KYC के लिए Aadhaar देना स्वैच्छिक (voluntary) है; अन्य आधिकारिक वैध दस्तावेज़ (OVD) भी उपयोग किए जा सकते हैं। केवल Aadhaar अधिनियम की धारा 7 के तहत अधिसूचित सरकारी सब्सिडी/DBT के लिए Aadhaar देना आवश्यक होता है। बैंक का CBS/KYC रिकॉर्ड और NPCI APBS/DBT मैपर दो अलग चरण हैं।',
    },
    {
      q: 'Maharashtra Gramin Bank (MGB) की आधिकारिक ग्राहक सहायता जानकारी क्या है?',
      a: 'www.mahagramin.bank.in/contact और /head-office के अनुसार Head Office Customer Support लैंडलाइन +91 0240-2590050 और ईमेल crm@mahagramin.bank.in हैं (18002331765 लोन पूछताछ मिस्ड-कॉल हेतु है; कोई अलग 1800 सामान्य कस्टमर केयर नंबर वहाँ प्रकाशित नहीं है)।',
    },
  ],
};

export function getAadhaarLinkGuide(bank: Pick<Bank, 'slug'>): AadhaarLinkGuide | null {
  if (bank.slug === 'rajasthan-gramin') return rajasthan;
  if (bank.slug === 'bihar-gramin') return biharGramin;
  if (bank.slug === 'up-gramin') return upGramin;
  if (bank.slug === 'maharashtra-gramin') return maharashtraGramin;
  return null;
}
