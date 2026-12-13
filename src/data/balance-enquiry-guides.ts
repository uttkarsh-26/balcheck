import type { Bank } from './banks';

export interface BalanceEnquiryChannel {
  title: string;
  detail: string;
  href?: string;
  linkLabel?: string;
}

export interface BalanceEnquiryGuide {
  slug: string;
  checkedOn: string;
  description: string;
  ctaLead: string;
  amalgamationNotice?: {
    heading: string;
    body: string;
    sourceHref: string;
    sourceLabel: string;
  };
  sectionHeading: string;
  summary: string;
  eligibilityHeading: string;
  eligibilityPoints: string[];
  stepsHeading: string;
  steps: { name: string; text: string }[];
  channelsHeading: string;
  channels: BalanceEnquiryChannel[];
  evidenceLimits: string[];
  sources: { href: string; label: string }[];
  supportCard: {
    heading: string;
    primaryPhone: string;
    note: string;
  };
  evidenceScope: string;
  faqs: { q: string; a: string }[];
}

export function getBalanceEnquiryGuide(bank: Bank): BalanceEnquiryGuide | undefined {
  if (bank.slug === 'baroda-up-gramin') {
    // Official public sources verified 2026-12-13 (balcheck-wave4-verified-20261213.json):
    // - Amalgamation: Baroda UP Bank (sponsored by Bank of Baroda), Prathama UP Gramin Bank (PNB),
    //   and Aryavart Bank (Bank of India) amalgamated into Uttar Pradesh Gramin Bank (UPGB)
    //   effective 2025-05-01 per Gazette Notification CG-DL-E-07042025-262329 dated 2025-04-07.
    //   Sponsor Bank: Bank of Baroda; Head Office: Lucknow, Uttar Pradesh.
    //   Legacy site https://www.barodaupbank.in is inaccessible / superseded by https://upgb.bank.in/.
    // - https://upgb.bank.in/profile.php
    // - https://upgb.bank.in/Miss-Call-Facility.php (9986454440 active, free of cost, 24x7, SB/CA/OD/CC,
    //   domestic/resident registered mobile, disconnects after 1st ring, SMS with last 4 digits & current
    //   balance for accounts linked to same CUST ID; overseas numbers excluded; base branch for mobile
    //   registration/deletion/change)
    // - https://upgb.bank.in/digital.php (UPGB M-Tarang Mobile Banking, Internet Banking, UPI, AEPS, push SMS Alerts)
    // - https://upgb.bank.in/contact_upgb.php (UPGB Toll-Free 1800-180-0225 / 1800-102-0304; 24x7 ATM card blocking 1800-229-779 / +91 93239 90644)
    // - https://ibanking.upgb.bank.in/
    // Evidence limits:
    // - No pull-based SMS keyword for balance enquiry is published on upgb.bank.in (only missed-call 9986454440 and push SMS alerts).
    // - No WhatsApp banking number is published on upgb.bank.in.
    // - upgb.bank.in does not state whether legacy Baroda UP helpline 1800-180-7700 (listed in banks.ts) remains routed post-May 1, 2025; UPGB publishes 1800-180-0225 and 1800-102-0304.
    const number = bank.missedCall;
    const serviceDescription =
      'upgb.bank.in/Miss-Call-Facility.php इस मिस्ड कॉल बैलेंस सुविधा को free of cost और 24×7 बताता है। यह बैंक का प्रकाशित service description है; हमने live call या SMS करके uptime या delivery समय नहीं जांचा है।';
    return {
      slug: 'baroda-up-gramin',
      checkedOn: '2026-12-13',
      description: `बड़ौदा यूपी बैंक (अब UPGB, 1 मई 2025 से विलय) बैलेंस चेक मिस्ड कॉल नंबर ${number}। आधिकारिक upgb.bank.in नियम, M-Tarang व हेल्पलाइन।`,
      ctaLead: `बड़ौदा यूपी बैंक 1 मई 2025 से Uttar Pradesh Gramin Bank (UPGB) में विलय हो चुका है, लेकिन आधिकारिक upgb.bank.in/Miss-Call-Facility.php पर मिस्ड कॉल नंबर ${number} अब भी सक्रिय है। अपने खाते में रजिस्टर्ड घरेलू (domestic) मोबाइल नंबर से कॉल दें।`,
      amalgamationNotice: {
        heading: '🏛️ विलय (Amalgamation) सूचना — अब Uttar Pradesh Gramin Bank (UPGB)',
        body: 'भारत सरकार की राजपत्र अधिसूचना CG-DL-E-07042025-262329 (दिनांक 07.04.2025) के अनुसार 1 मई 2025 से Baroda UP Bank (प्रायोजक: Bank of Baroda), Prathama UP Gramin Bank (प्रायोजक: Punjab National Bank) और Aryavart Bank (प्रायोजक: Bank of India) का विलय होकर Uttar Pradesh Gramin Bank (UPGB) बन गया है (प्रायोजक बैंक: Bank of Baroda; प्रधान कार्यालय: लखनऊ, उत्तर प्रदेश)। पुरानी वेबसाइट barodaupbank.in अब उपलब्ध नहीं है — वर्तमान आधिकारिक वेबसाइट https://upgb.bank.in/ है।',
        sourceHref: 'https://upgb.bank.in/profile.php',
        sourceLabel: 'UPGB आधिकारिक प्रोफ़ाइल (upgb.bank.in/profile.php) देखें',
      },
      sectionHeading: 'Baroda UP Bank / UPGB Balance Enquiry: पात्रता, प्रक्रिया व आधिकारिक माध्यम',
      summary: `Uttar Pradesh Gramin Bank (UPGB) के आधिकारिक Miss Call Facility पेज (upgb.bank.in/Miss-Call-Facility.php) पर पूर्व Baroda UP Bank का मिस्ड कॉल बैलेंस नंबर ${number} प्रकाशित है। नीचे केवल 2026-12-13 को जांचे गए आधिकारिक upgb.bank.in स्रोतों से सत्यापित नियम और सीमाएँ दी गई हैं:`,
      eligibilityHeading: 'पात्रता और नियम (upgb.bank.in/Miss-Call-Facility.php)',
      eligibilityPoints: [
        'कॉल बैंक में पंजीकृत घरेलू/निवासी (domestic/resident) मोबाइल नंबर से की जानी चाहिए।',
        'पात्र खाते: Saving Bank (SB), Current Account (CA), Overdraft (OD) और Cash Credit (CC)।',
        'पहली घंटी (first ring) के बाद कॉल अपने-आप कट जाती है और जवाबी SMS में उसी CUST ID से जुड़े पात्र खातों के अंतिम 4 अंक व वर्तमान बैलेंस की जानकारी आती है।',
        'विदेशी (overseas) country-code वाले मोबाइल नंबर पर इस सुविधा का SMS नहीं भेजा जाता।',
        'मोबाइल नंबर जोड़ने, हटाने (deletion) या बदलने (change) के लिए अपनी बेस शाखा (base branch) से संपर्क करें।',
      ],
      stepsHeading: '📝 मिस्ड कॉल से बैलेंस चेक करने के सत्यापित चरण',
      steps: [
        {
          name: 'पंजीकृत घरेलू मोबाइल से मिस्ड कॉल दें',
          text: `अपने खाते में पंजीकृत घरेलू (domestic/resident) मोबाइल नंबर से ${number} पर मिस्ड कॉल दें (upgb.bank.in/Miss-Call-Facility.php)।`,
        },
        {
          name: 'पहली घंटी के बाद कॉल अपने-आप कटना',
          text: 'आधिकारिक निर्देश के अनुसार पहली घंटी (first ring) के बाद कॉल अपने-आप कट (disconnect) हो जाती है।',
        },
        {
          name: 'SMS में खाते के अंतिम 4 अंक और बैलेंस देखें',
          text: 'बैंक से आने वाले SMS में उसी CUST ID से जुड़े पात्र खातों (SB, CA, OD, CC) के अंतिम 4 अंक और वर्तमान बैलेंस देखें। विदेशी country-code नंबर पर SMS नहीं आता।',
        },
        {
          name: 'SMS न आए या नंबर बदलना हो तो बेस शाखा जाएँ',
          text: 'यदि मोबाइल नंबर पंजीकृत नहीं है, बदलना है या हटाना है तो अपनी बेस शाखा (base branch) से संपर्क करें; सहायता के लिए आधिकारिक UPGB टोल-फ्री 1800-180-0225 या 1800-102-0304 पर कॉल करें।',
        },
      ],
      channelsHeading: 'UPGB के अन्य सत्यापित डिजिटल चैनल व हेल्पलाइन',
      channels: [
        {
          title: 'UPGB M-Tarang (Mobile Banking) व डिजिटल सेवाएँ',
          detail:
            'upgb.bank.in/digital.php पर UPGB M-Tarang Mobile Banking, UPI, AEPS और push SMS Alerts आधिकारिक डिजिटल माध्यमों के रूप में प्रकाशित हैं।',
          href: 'https://upgb.bank.in/digital.php',
          linkLabel: 'UPGB Digital Banking पेज (upgb.bank.in/digital.php) देखें',
        },
        {
          title: 'UPGB Internet Banking (net banking)',
          detail:
            'बैंक का आधिकारिक Internet Banking (net banking) पोर्टल https://ibanking.upgb.bank.in/ है, जहाँ पंजीकृत ग्राहक ऑनलाइन खाता जानकारी देख सकते हैं।',
          href: 'https://ibanking.upgb.bank.in/',
          linkLabel: 'UPGB Internet Banking पोर्टल (ibanking.upgb.bank.in) खोलें',
        },
        {
          title: 'आधिकारिक UPGB टोल-फ्री व 24×7 ATM कार्ड ब्लॉकिंग हेल्पलाइन',
          detail:
            'upgb.bank.in/contact_upgb.php के अनुसार आधिकारिक UPGB टोल-फ्री हेल्पलाइन 1800-180-0225 और 1800-102-0304 हैं। 24×7 ATM कार्ड ब्लॉक करने के लिए 1800-229-779 और +91 93239 90644 प्रकाशित हैं।',
          href: 'https://upgb.bank.in/contact_upgb.php',
          linkLabel: 'UPGB Contact Us (upgb.bank.in/contact_upgb.php) देखें',
        },
      ],
      evidenceLimits: [
        'बैलेंस पूछताछ के लिए upgb.bank.in पर कोई pull-based SMS कीवर्ड प्रकाशित नहीं है — केवल मिस्ड कॉल (9986454440) और push SMS Alerts प्रकाशित हैं।',
        'upgb.bank.in पर कोई आधिकारिक WhatsApp Banking नंबर प्रकाशित नहीं है।',
        `upgb.bank.in यह स्पष्ट नहीं करता कि 1 मई 2025 के विलय के बाद Baroda UP Bank की पुरानी हेल्पलाइन ${bank.customerCare} (जो हमारे रिकॉर्ड में दर्ज है) अब भी रूट हो रही है या नहीं; UPGB वर्तमान में 1800-180-0225 और 1800-102-0304 प्रकाशित करता है।`,
        'आधिकारिक पेज में SMS मिलने का कोई निश्चित समय (fixed delivery time) प्रकाशित नहीं है और हमने live call/SMS uptime की जांच नहीं की है।',
      ],
      sources: [
        { href: 'https://upgb.bank.in/profile.php', label: 'UPGB: बैंक प्रोफ़ाइल व 1 मई 2025 विलय विवरण (upgb.bank.in/profile.php)' },
        { href: 'https://upgb.bank.in/Miss-Call-Facility.php', label: 'UPGB: Miss Call Facility — 9986454440 नियम व पात्रता' },
        { href: 'https://upgb.bank.in/digital.php', label: 'UPGB: डिजिटल बैंकिंग (M-Tarang, Internet Banking, UPI, AEPS, SMS Alerts)' },
        { href: 'https://upgb.bank.in/contact_upgb.php', label: 'UPGB: Contact Us (1800-180-0225, 1800-102-0304, ATM Block 1800-229-779)' },
        { href: 'https://ibanking.upgb.bank.in/', label: 'UPGB: आधिकारिक Internet Banking पोर्टल (ibanking.upgb.bank.in)' },
      ],
      supportCard: {
        heading: '🎧 आधिकारिक UPGB हेल्पलाइन (upgb.bank.in/contact_upgb.php)',
        primaryPhone: '1800-180-0225',
        note: `UPGB टोल-फ्री: 1800-180-0225, 1800-102-0304 · 24×7 ATM कार्ड ब्लॉक: 1800-229-779, +91 93239 90644। नोट: पुराने Baroda UP Bank रिकॉर्ड का नंबर ${bank.customerCare} विलय (1 मई 2025) के बाद सक्रिय है या नहीं, यह upgb.bank.in पर स्पष्ट नहीं है।`,
      },
      evidenceScope: 'Baroda UP / UPGB missed-call record',
      faqs: [
        {
          q: 'क्या Baroda UP Gramin Bank का विलय हो चुका है और 9986454440 नंबर अब भी काम करता है?',
          a: `हाँ। भारत सरकार की अधिसूचना CG-DL-E-07042025-262329 (07.04.2025) के तहत 1 मई 2025 से Baroda UP Bank, Prathama UP Gramin Bank और Aryavart Bank का विलय होकर Uttar Pradesh Gramin Bank (UPGB, प्रायोजक: Bank of Baroda, मुख्यालय: लखनऊ) बन गया है। आधिकारिक upgb.bank.in/Miss-Call-Facility.php पर मिस्ड कॉल नंबर ${number} अब भी सक्रिय रूप से प्रकाशित है।`,
        },
        {
          q: 'Baroda UP Bank / UPGB मिस्ड कॉल बैलेंस चेक (9986454440) के नियम और पात्र खाते कौन-से हैं?',
          a: `upgb.bank.in/Miss-Call-Facility.php के अनुसार Saving Bank (SB), Current Account (CA), Overdraft (OD) और Cash Credit (CC) खाते पात्र हैं। कॉल बैंक में पंजीकृत घरेलू (domestic/resident) मोबाइल नंबर से करनी होती है; पहली घंटी के बाद कॉल कटती है और SMS में उसी CUST ID से जुड़े पात्र खातों के अंतिम 4 अंक व वर्तमान बैलेंस आता है। विदेशी country-code नंबर पर SMS नहीं आता।`,
        },
        {
          q: 'क्या UPGB मिस्ड कॉल बैलेंस सुविधा मुफ़्त और 24×7 है?',
          a: serviceDescription,
        },
        {
          q: 'क्या UPGB (पूर्व Baroda UP Bank) में बैलेंस चेक के लिए SMS कीवर्ड या WhatsApp Banking है?',
          a: '2026-12-13 को जांचे गए आधिकारिक upgb.bank.in पेजों पर बैलेंस पूछताछ के लिए कोई pull-based SMS कीवर्ड (केवल मिस्ड कॉल 9986454440 व push SMS Alerts) और कोई WhatsApp Banking नंबर प्रकाशित नहीं है। अन्य आधिकारिक विकल्पों में UPGB M-Tarang मोबाइल बैंकिंग, Internet Banking (ibanking.upgb.bank.in), UPI और AEPS शामिल हैं।',
        },
        {
          q: 'मोबाइल नंबर रजिस्टर नहीं है या बदलना है तो क्या करें?',
          a: 'upgb.bank.in/Miss-Call-Facility.php के अनुसार मोबाइल नंबर पंजीकरण, हटाने (deletion) या बदलने (change) के लिए अपनी बेस शाखा (base branch) से संपर्क करें।',
        },
        {
          q: 'पुरानी वेबसाइट barodaupbank.in और हेल्पलाइन 1800-180-7700 के बारे में क्या जानकारी है?',
          a: `पुरानी वेबसाइट barodaupbank.in अब उपलब्ध नहीं है और उसकी जगह आधिकारिक वेबसाइट https://upgb.bank.in/ ले चुकी है। upgb.bank.in यह नहीं बताता कि 1 मई 2025 के विलय के बाद पुरानी हेल्पलाइन ${bank.customerCare} अब भी रूट हो रही है या नहीं — इसलिए सहायता के लिए आधिकारिक UPGB टोल-फ्री 1800-180-0225 / 1800-102-0304 और 24×7 ATM कार्ड ब्लॉकिंग के लिए 1800-229-779 / +91 93239 90644 उपयोग करें।`,
        },
      ],
    };
  }

  if (bank.slug === 'bihar-gramin') {
    // Official public sources verified 2026-12-13 (balcheck-final-a-20261213.json):
    // - https://bgb.bank.in/welcome/eservices/12 & https://bgb.bank.in/mobile-banking
    //   (BGB mBanking App lists Balance enquiry and Mini Statement; self-registration via Debit Card
    //    after activating SMS Alert; passbook CUSTOMER_ID serves as User ID)
    // - https://bgb.bank.in/ (Homepage lists 'Branches & ATMs' and RuPay Kisan Card ATM usage; passbook issued with CUSTOMER_ID)
    // - https://bgb.bank.in/welcome/contact ('TOLL FREE NO 18001807777' — NOT explicitly labeled as a missed-call balance number)
    // Evidence limits:
    // - No dedicated missed-call balance enquiry number published on bgb.bank.in (18001807777 is published as TOLL FREE NO only).
    // - No SMS balance enquiry keywords/shortcodes or WhatsApp banking number published on bgb.bank.in.
    // - No explicit ATM balance-enquiry menu steps or passbook-printing kiosk details published on bgb.bank.in.
    return {
      slug: 'bihar-gramin',
      checkedOn: '2026-12-13',
      description: 'बिहार ग्रामीण बैंक (bgb.bank.in) बैलेंस चेक: BGB mBanking App, ATM/शाखा पासबुक व टोल-फ्री 18001807777। समर्पित मिस्ड-कॉल नंबर प्रकाशित नहीं।',
      ctaLead: 'आधिकारिक bgb.bank.in/welcome/contact पर 18001807777 को "TOLL FREE NO" के रूप में प्रकाशित किया गया है (समर्पित मिस्ड-कॉल बैलेंस नंबर के रूप में नहीं)। बैलेंस देखने के आधिकारिक प्रकाशित माध्यम BGB mBanking App, ATM व शाखा/पासबुक हैं।',
      sectionHeading: 'Bihar Gramin Bank (BGB) Balance Enquiry: आधिकारिक प्रकाशित माध्यम व सीमाएँ',
      summary: '2026-12-13 को जांचे गए आधिकारिक bgb.bank.in पेजों के अनुसार Bihar Gramin Bank (BGB) ने कोई समर्पित मिस्ड-कॉल बैलेंस नंबर, SMS कीवर्ड या WhatsApp बैंकिंग नंबर प्रकाशित नहीं किया है। नीचे केवल bgb.bank.in से सत्यापित बैलेंस पूछताछ माध्यम और सीमाएँ दी गई हैं:',
      eligibilityHeading: 'bgb.bank.in पर सत्यापित मुख्य तथ्य',
      eligibilityPoints: [
        'BGB mBanking App (bgb.bank.in/welcome/eservices/12 व /mobile-banking) पर "Balance enquiry" और "Mini Statement" आधिकारिक रूप से सूचीबद्ध हैं।',
        'BGB mBanking App में डेबिट कार्ड से स्वयं पंजीकरण (self-registration) के लिए खाते में SMS Alert सक्रिय होना आवश्यक है; पासबुक पर छपा CUSTOMER_ID ही User ID के रूप में काम करता है।',
        'आधिकारिक होमपेज (bgb.bank.in) "Branches & ATMs" और RuPay Kisan Card के ATM उपयोग को सूचीबद्ध करता है; शाखा से जारी पासबुक में CUSTOMER_ID दर्ज होता है।',
        'bgb.bank.in/welcome/contact पर 18001807777 को केवल "TOLL FREE NO 18001807777" के रूप में प्रकाशित किया गया है — इसे मिस्ड-कॉल बैलेंस नंबर के रूप में लेबल नहीं किया गया है।',
      ],
      stepsHeading: '📝 BGB में बैलेंस जांचने के सत्यापित आधिकारिक तरीके',
      steps: [
        {
          name: 'BGB mBanking App में बैलेंस देखें',
          text: 'खाते में SMS Alert सक्रिय कराने के बाद अपने Debit Card से BGB mBanking App में self-registration करें (पासबुक पर छपा CUSTOMER_ID आपका User ID होगा) और ऐप में उपलब्ध Balance enquiry व Mini Statement विकल्प उपयोग करें।',
        },
        {
          name: 'ATM या अपनी BGB शाखा / पासबुक का उपयोग करें',
          text: 'bgb.bank.in के अनुसार सक्रिय RuPay Debit / Kisan Card के साथ ATM का उपयोग करें या अपनी Bihar Gramin Bank शाखा में पासबुक अपडेट कराकर बैलेंस देखें।',
        },
        {
          name: 'सहायता के लिए आधिकारिक टोल-फ्री 18001807777 पर कॉल करें',
          text: 'यदि ऐप पंजीकरण या खाता सहायता चाहिए तो bgb.bank.in/welcome/contact पर प्रकाशित टोल-फ्री नंबर 18001807777 पर कॉल करें (यह टोल-फ्री हेल्पलाइन है, समर्पित मिस्ड-कॉल बैलेंस नंबर नहीं)।',
        },
      ],
      channelsHeading: 'Bihar Gramin Bank के सत्यापित आधिकारिक चैनल (bgb.bank.in)',
      channels: [
        {
          title: '1. BGB mBanking App (Balance Enquiry व Mini Statement)',
          detail: 'bgb.bank.in/welcome/eservices/12 और bgb.bank.in/mobile-banking स्पष्ट रूप से Balance enquiry और Mini Statement सूचीबद्ध करते हैं। SMS Alert सक्रिय होने के बाद डेबिट कार्ड से self-registration किया जा सकता है; पासबुक का CUSTOMER_ID ही User ID होता है।',
          href: 'https://bgb.bank.in/mobile-banking',
          linkLabel: 'BGB Mobile Banking पेज (bgb.bank.in/mobile-banking) देखें',
        },
        {
          title: '2. ATMs और BGB शाखाएँ / पासबुक',
          detail: 'bgb.bank.in होमपेज "Branches & ATMs" और RuPay Kisan Card के ATM उपयोग का उल्लेख करता है। पासबुक में छपा CUSTOMER_ID डिजिटल पंजीकरण में भी काम आता है।',
          href: 'https://bgb.bank.in/',
          linkLabel: 'BGB आधिकारिक होमपेज (bgb.bank.in) देखें',
        },
        {
          title: '3. आधिकारिक टोल-फ्री हेल्पलाइन — 18001807777',
          detail: 'bgb.bank.in/welcome/contact पर "TOLL FREE NO 18001807777" प्रकाशित है। ध्यान दें: आधिकारिक साइट इस नंबर को मिस्ड-कॉल बैलेंस नंबर के रूप में नहीं दर्शाती।',
          href: 'https://bgb.bank.in/welcome/contact',
          linkLabel: 'BGB Contact Us (bgb.bank.in/welcome/contact) देखें',
        },
      ],
      evidenceLimits: [
        'bgb.bank.in पर कोई समर्पित मिस्ड-कॉल बैलेंस पूछताछ नंबर प्रकाशित नहीं है (18001807777 केवल "TOLL FREE NO" के रूप में प्रकाशित है)।',
        'bgb.bank.in पर बैलेंस चेक के लिए कोई SMS कीवर्ड/शॉर्टकोड या आधिकारिक WhatsApp बैंकिंग नंबर प्रकाशित नहीं है।',
        'bgb.bank.in पर ATM बैलेंस-चेक के स्क्रीन-दर-स्क्रीन मेन्यू चरण या पासबुक-प्रिंटिंग कियोस्क का विवरण प्रकाशित नहीं है।',
      ],
      sources: [
        { href: 'https://bgb.bank.in/welcome/eservices/12', label: 'BGB: E-Services — BGB mBanking App (Balance enquiry, Mini Statement, CUSTOMER_ID)' },
        { href: 'https://bgb.bank.in/mobile-banking', label: 'BGB: Mobile Banking पेज (bgb.bank.in/mobile-banking)' },
        { href: 'https://bgb.bank.in/welcome/contact', label: 'BGB: Contact Us (TOLL FREE NO 18001807777)' },
        { href: 'https://bgb.bank.in/', label: 'BGB: आधिकारिक वेबसाइट (Branches & ATMs, RuPay Kisan Card)' },
      ],
      supportCard: {
        heading: '🎧 आधिकारिक Bihar Gramin Bank (BGB) टोल-फ्री हेल्पलाइन (bgb.bank.in/welcome/contact)',
        primaryPhone: '1800-180-7777',
        note: 'TOLL FREE NO: 18001807777 (यह टोल-फ्री हेल्पलाइन है; bgb.bank.in पर इसे मिस्ड-कॉल बैलेंस नंबर के रूप में लेबल नहीं किया गया है)। आधिकारिक साइट: https://bgb.bank.in/',
      },
      evidenceScope: 'BGB balance enquiry & helpline record',
      faqs: [
        {
          q: 'क्या Bihar Gramin Bank (BGB) का कोई समर्पित मिस्ड-कॉल बैलेंस चेक नंबर प्रकाशित है?',
          a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक bgb.bank.in पेजों पर कोई समर्पित मिस्ड-कॉल बैलेंस नंबर प्रकाशित नहीं है। bgb.bank.in/welcome/contact पर 18001807777 को केवल "TOLL FREE NO 18001807777" के रूप में प्रकाशित किया गया है।',
        },
        {
          q: 'BGB mBanking App से बिहार ग्रामीण बैंक का बैलेंस कैसे चेक करें?',
          a: 'bgb.bank.in/welcome/eservices/12 और /mobile-banking के अनुसार BGB mBanking App में Balance enquiry और Mini Statement उपलब्ध हैं। खाते में SMS Alert सक्रिय होने के बाद डेबिट कार्ड से self-registration करें; पासबुक पर छपा CUSTOMER_ID ही आपका User ID होता है।',
        },
        {
          q: 'क्या Bihar Gramin Bank में SMS कीवर्ड या WhatsApp Banking से बैलेंस चेक किया जा सकता है?',
          a: '2026-12-13 की जांच में bgb.bank.in पर कोई SMS बैलेंस पूछताछ कीवर्ड/शॉर्टकोड या WhatsApp बैंकिंग नंबर प्रकाशित नहीं मिला। अनजान नंबर या कीवर्ड पर संदेश न भेजें।',
        },
        {
          q: 'BGB mBanking App के अलावा बैलेंस देखने के आधिकारिक माध्यम कौन-से हैं?',
          a: 'bgb.bank.in के अनुसार आप ATM (डेबिट / RuPay Kisan Card से) और अपनी BGB शाखा / पासबुक का उपयोग कर सकते हैं। किसी भी सहायता के लिए टोल-फ्री नंबर 18001807777 पर संपर्क करें।',
        },
      ],
    };
  }

  if (bank.slug === 'mp-gramin') {
    // Official public sources verified 2026-12-13 (balcheck-final-c-20261213.json, item 21):
    // - https://mpgb.bank.in/index.php ('MISSED CALL FACILITY HAS BEEN LAUNCHED..(Dial 8010968293)')
    // - https://mpgb.bank.in/inner-pages/activate_deaf_acc.pdf (confirms balance check via missed call on 8010968293 when linked with a valid mobile number)
    // - https://mpgbib.mpgb.bank.in/ (live Retail Internet Banking portal; branch registration via Retail e-Banking Form)
    // - https://mpgb.bank.in/downloads/Retail%20e-Banking%20Form.pdf
    // - https://mpgb.bank.in/downloads/Citizen_Charter_File_30-05-2026.pdf (lists Internet Banking / Mobile Banking, RuPay ATM Debit Card, and branch Passbook update 5-15 minutes)
    // - https://mpgb.bank.in/cards.php (confirms RuPay ATM/Debit Card)
    // - https://mpgb.bank.in/contactus.php (24x7 Toll-Free 1800 233 6295, Head Office 0731-2445333, Digital Payments Toll-Free 1800 123 3313, Debit Card Hotlisting 1800 425 1112, emails helpline@mpgb.bank.in / ho.ctd@mpgb.bank.in / ho.pgcell@mpgb.bank.in)
    // Evidence limits:
    // - NO specific mobile app name or store link published for MPGB mBanking on mpgb.bank.in (Citizen Charter refers to 'Mobile Banking' generically).
    // - NO SMS-keyword balance enquiry shortcode published on mpgb.bank.in.
    // - Baseline drift: banks.ts stores customerCare='8010968293' (same as missedCall), whereas mpgb.bank.in/contactus.php publishes 1800 233 6295, 0731-2445333, and 1800 123 3313.
    return {
      slug: 'mp-gramin',
      checkedOn: '2026-12-13',
      description: 'मध्य प्रदेश ग्रामीण बैंक (MPGB, mpgb.bank.in) बैलेंस चेक मिस्ड कॉल नंबर 8010968293। Retail IB mpgbib.mpgb.bank.in, RuPay ATM, Passbook व 1800 233 6295।',
      ctaLead: 'आधिकारिक mpgb.bank.in होमपेज और activate_deaf_acc.pdf के अनुसार Madhya Pradesh Gramin Bank (MPGB) खाते का बैलेंस जानने के लिए खाते में लिंक वैध मोबाइल नंबर से 8010968293 पर मिस्ड कॉल दें। कस्टमर केयर सहायता के लिए 1800 233 6295 / 1800 123 3313 उपयोग करें।',
      sectionHeading: 'Madhya Pradesh Gramin Bank (MPGB) Balance Enquiry: सत्यापित आधिकारिक माध्यम',
      summary: '2026-12-13 को जांचे गए आधिकारिक mpgb.bank.in पेजों, Citizen Charter (30-05-2026) और Retail Internet Banking पोर्टल के अनुसार MPGB में बैलेंस पूछताछ के सत्यापित तरीके व सीमाएँ नीचे दी गई हैं:',
      eligibilityHeading: 'mpgb.bank.in पर सत्यापित मुख्य शर्तें व तथ्य',
      eligibilityPoints: [
        'मिस्ड कॉल सुविधा (8010968293): mpgb.bank.in/index.php ("MISSED CALL FACILITY HAS BEEN LAUNCHED..(Dial 8010968293)") और activate_deaf_acc.pdf पुष्टि करते हैं कि खाते में वैध मोबाइल नंबर लिंक होने पर 8010968293 पर मिस्ड कॉल से बैलेंस जाना जा सकता है।',
        'रिटेल इंटरनेट बैंकिंग (mpgbib.mpgb.bank.in): mpgb.bank.in होमपेज से जुड़ा लाइव Retail Internet Banking पोर्टल सक्रिय है (पंजीकरण शाखा में Retail e-Banking Form जमा करके होता है)।',
        'Citizen Charter (30-05-2026) व cards.php: Internet Banking / Mobile Banking, RuPay ATM Debit Card और शाखा में Passbook अपडेट (5–15 मिनट का मानक समय) सूचीबद्ध हैं।',
        'कस्टमर केयर अंतर: mpgb.bank.in/contactus.php पर 24×7 टोल-फ्री हेल्पलाइन 1800 233 6295, Head Office 0731-2445333, Digital Payments टोल-फ्री 1800 123 3313 और Debit Card Hotlisting 1800 425 1112 प्रकाशित हैं।',
      ],
      stepsHeading: '📝 MPGB में बैलेंस चेक करने के सत्यापित तरीके',
      steps: [
        {
          name: 'खाते में लिंक मोबाइल से 8010968293 पर मिस्ड कॉल दें',
          text: 'आधिकारिक mpgb.bank.in/index.php और activate_deaf_acc.pdf के अनुसार अपने MPGB खाते से जुड़े वैध (registered) मोबाइल नंबर से 8010968293 पर मिस्ड कॉल दें और बैलेंस संदेश की प्रतीक्षा करें।',
        },
        {
          name: 'Retail Internet Banking (mpgbib.mpgb.bank.in) से ऑनलाइन देखें',
          text: 'यदि आपने शाखा में Retail e-Banking Form जमा कर इंटरनेट बैंकिंग सक्रिय कराई है, तो आधिकारिक पोर्टल https://mpgbib.mpgb.bank.in/ पर लॉगिन करके खाता बैलेंस देख सकते हैं।',
        },
        {
          name: 'RuPay ATM Debit Card, Mobile Banking या शाखा Passbook का उपयोग करें',
          text: 'MPGB Citizen Charter (30-05-2026) और cards.php के अनुसार सक्रिय RuPay ATM Debit Card से ATM पर, Mobile Banking से, या अपनी MPGB शाखा में Passbook अपडेट (5–15 मिनट) कराकर बैलेंस देखें।',
        },
        {
          name: 'समस्या आने पर आधिकारिक MPGB हेल्पलाइन पर संपर्क करें',
          text: 'मिस्ड कॉल या डिजिटल चैनल में दिक्कत आने पर 24×7 टोल-फ्री 1800 233 6295, Head Office 0731-2445333 या Digital Payments हेल्पलाइन 1800 123 3313 (ईमेल: helpline@mpgb.bank.in) से सहायता लें।',
        },
      ],
      channelsHeading: 'MPGB के सत्यापित बैलेंस पूछताछ चैनल (mpgb.bank.in)',
      channels: [
        {
          title: '1. Missed Call Facility — 8010968293',
          detail: 'mpgb.bank.in/index.php होमपेज घोषणा ("MISSED CALL FACILITY HAS BEEN LAUNCHED..(Dial 8010968293)") और activate_deaf_acc.pdf पुष्टि करते हैं कि खाते से जुड़े वैध मोबाइल नंबर से 8010968293 पर मिस्ड कॉल देकर खाता बैलेंस जाना जा सकता है।',
          href: 'https://mpgb.bank.in/inner-pages/activate_deaf_acc.pdf',
          linkLabel: 'MPGB Missed Call 8010968293 आधिकारिक PDF देखें',
        },
        {
          title: '2. Retail Internet Banking (net banking — mpgbib.mpgb.bank.in)',
          detail: 'लाइव Retail Internet Banking पोर्टल https://mpgbib.mpgb.bank.in/ (mpgb.bank.in होमपेज से लिंक) पर ऑनलाइन खाता बैलेंस देखा जा सकता है। पंजीकरण के लिए शाखा में Retail e-Banking Form जमा करना होता है।',
          href: 'https://mpgbib.mpgb.bank.in/',
          linkLabel: 'MPGB Retail Internet Banking (mpgbib.mpgb.bank.in) खोलें',
        },
        {
          title: '3. Mobile Banking, RuPay ATM Debit Card और Passbook',
          detail: 'Citizen Charter (30-05-2026) में Internet Banking / Mobile Banking, RuPay ATM Debit Card (cards.php) और शाखा में Passbook अपडेट (5–15 मिनट) आधिकारिक रूप से सूचीबद्ध हैं।',
          href: 'https://mpgb.bank.in/downloads/Citizen_Charter_File_30-05-2026.pdf',
          linkLabel: 'MPGB Citizen Charter PDF (30-05-2026) देखें',
        },
      ],
      evidenceLimits: [
        'mpgb.bank.in पर MPGB मोबाइल बैंकिंग ऐप का कोई विशिष्ट नाम या Play Store / App Store लिंक प्रकाशित नहीं है (Citizen Charter केवल सामान्य रूप से "Mobile Banking" का उल्लेख करता है)।',
        'mpgb.bank.in पर बैलेंस पूछताछ के लिए कोई SMS-keyword या शॉर्टकोड प्रकाशित नहीं है।',
        'डेटासेट नोट: हमारे पुराने रिकॉर्ड में customerCare के स्थान पर भी 8010968293 दर्ज है (जो वास्तव में मिस्ड-कॉल बैलेंस नंबर है), जबकि लाइव mpgb.bank.in/contactus.php पर आधिकारिक कस्टमर केयर हेल्पलाइन 1800 233 6295, 0731-2445333 और 1800 123 3313 प्रकाशित हैं।',
      ],
      sources: [
        { href: 'https://mpgb.bank.in/', label: 'MPGB: आधिकारिक वेबसाइट (mpgb.bank.in)' },
        { href: 'https://mpgb.bank.in/index.php', label: 'MPGB: होमपेज घोषणा — Missed Call Facility 8010968293' },
        { href: 'https://mpgb.bank.in/inner-pages/activate_deaf_acc.pdf', label: 'MPGB: Missed Call Balance 8010968293 पुष्टि PDF' },
        { href: 'https://mpgbib.mpgb.bank.in/', label: 'MPGB: Retail Internet Banking पोर्टल (mpgbib.mpgb.bank.in)' },
        { href: 'https://mpgb.bank.in/downloads/Retail%20e-Banking%20Form.pdf', label: 'MPGB: Retail e-Banking पंजीकरण फॉर्म PDF' },
        { href: 'https://mpgb.bank.in/downloads/Citizen_Charter_File_30-05-2026.pdf', label: 'MPGB: Citizen Charter PDF (30-05-2026 — Passbook 5–15 मिनट व डिजिटल चैनल)' },
        { href: 'https://mpgb.bank.in/cards.php', label: 'MPGB: RuPay ATM / Debit Card जानकारी' },
        { href: 'https://mpgb.bank.in/contactus.php', label: 'MPGB: Contact Us (1800 233 6295, 0731-2445333, 1800 123 3313, 1800 425 1112)' },
      ],
      supportCard: {
        heading: '🎧 आधिकारिक MPGB हेल्पलाइन (mpgb.bank.in/contactus.php)',
        primaryPhone: '1800-233-6295',
        note: '24×7 टोल-फ्री: 1800 233 6295 · Head Office: 0731-2445333 · Digital Payments टोल-फ्री: 1800 123 3313 · Debit Card Hotlisting: 1800 425 1112 · ईमेल: helpline@mpgb.bank.in, ho.ctd@mpgb.bank.in, ho.pgcell@mpgb.bank.in। (नोट: 8010968293 मिस्ड-कॉल बैलेंस नंबर है।)',
      },
      evidenceScope: 'MPGB missed-call & helpline record',
      faqs: [
        {
          q: 'Madhya Pradesh Gramin Bank (MPGB) का मिस्ड कॉल बैलेंस चेक नंबर क्या है?',
          a: 'आधिकारिक mpgb.bank.in/index.php और activate_deaf_acc.pdf के अनुसार MPGB का मिस्ड कॉल बैलेंस नंबर 8010968293 है। खाते से जुड़े वैध मोबाइल नंबर से 8010968293 पर मिस्ड कॉल देकर खाता बैलेंस जाना जा सकता है।',
        },
        {
          q: 'MPGB में मिस्ड कॉल के अलावा बैलेंस देखने के आधिकारिक माध्यम कौन-से हैं?',
          a: 'mpgb.bank.in और Citizen Charter (30-05-2026) के अनुसार आप Retail Internet Banking (https://mpgbib.mpgb.bank.in/, शाखा में Retail e-Banking Form से पंजीकरण), Mobile Banking, RuPay ATM Debit Card (cards.php) और शाखा में Passbook अपडेट (5–15 मिनट) से बैलेंस देख सकते हैं।',
        },
        {
          q: 'क्या mpgb.bank.in पर कोई SMS कीवर्ड बैलेंस चेक या मोबाइल ऐप लिंक प्रकाशित है?',
          a: 'नहीं। 2026-12-13 की जांच में mpgb.bank.in पर कोई SMS-keyword बैलेंस शॉर्टकोड और मोबाइल बैंकिंग ऐप का कोई विशिष्ट नाम या Play Store/App Store लिंक प्रकाशित नहीं मिला (Citizen Charter केवल सामान्य रूप से "Mobile Banking" लिखता है)।',
        },
        {
          q: 'MPGB के आधिकारिक कस्टमर केयर और कार्ड हॉटलिस्टिंग नंबर क्या हैं?',
          a: 'mpgb.bank.in/contactus.php के अनुसार 24×7 टोल-फ्री 1800 233 6295, Head Office 0731-2445333, Digital Payments टोल-फ्री 1800 123 3313, Debit Card Hotlisting 1800 425 1112 और ईमेल helpline@mpgb.bank.in, ho.ctd@mpgb.bank.in व ho.pgcell@mpgb.bank.in हैं। (8010968293 मिस्ड-कॉल बैलेंस नंबर है, कस्टमर केयर नहीं।)',
        },
      ],
    };
  }

  return undefined;
}
