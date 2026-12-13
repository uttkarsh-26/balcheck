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

  return undefined;
}
