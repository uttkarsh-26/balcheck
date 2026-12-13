import type { Bank } from './banks';

export interface MiniStatementChannel {
  title: string;
  detail: string;
  href?: string;
  linkLabel?: string;
}

export interface MiniStatementGuide {
  slug: string;
  checkedOn: string;
  description: string;
  quickAnswer: string;
  unverifiedAltNote?: string;
  officialChannelsHeading: string;
  officialChannelsIntro: string;
  officialChannels: MiniStatementChannel[];
  accessSteps: string[];
  evidenceLimits: string[];
  sources: { href: string; label: string }[];
  faqs: { q: string; a: string }[];
}

export function getMiniStatementGuide(bank: Bank): MiniStatementGuide | undefined {
  if (bank.slug === 'baroda-up-gramin') {
    // Official public sources verified 2026-12-13 (balcheck-final-b-20261213.json, item 15):
    // - Amalgamation: Per Gazette of India Notification CG-DL-E-07042025-262329 dated 07.04.2025,
    //   Baroda U.P. Bank, Aryavart Bank, and Prathama U.P. Gramin Bank amalgamated into
    //   Uttar Pradesh Gramin Bank (UPGB) w.e.f. 01.05.2025.
    // - https://upgb.bank.in/
    // - https://ibanking.upgb.bank.in/ (Internet Banking explicitly lists Mini Statement & Account Statement; branch registration via internet-banking.php)
    // - https://upgb.bank.in/internet-banking.php
    // - https://upgb.bank.in/mobile-banking.php (UPGB M-Tarang app — branch registration + Google Play / App Store download)
    // - https://upgb.bank.in/Miss-Call-Facility.php (9986454440 is explicitly balance-only: last four digits & current balance, NOT mini statement)
    // - https://upgb.bank.in/debit-card.php
    // - https://upgb.bank.in/contact_upgb.php (Toll-Free 1800-180-0225 / 1800-102-0304, 10:00 a.m. to 5:00 p.m. working days; 24x7 ATM block 1800-229-779 / +91 93239 90644 / 022-2676 3671; ibanking.ho@upgb.bank.in / HO@upgb.bank.in)
    // Evidence limits:
    // - NO WhatsApp Banking service or number published on upgb.bank.in.
    // - NO dedicated mini-statement missed-call or SMS-pull number (9986454440 is balance-only).
    // - NO standalone ATM or Passbook mini-statement guide page on upgb.bank.in.
    // - Baseline drift: banks.ts lists legacy barodaupbank.in and 1800-180-7700; live post-amalgamation site is upgb.bank.in with 1800-180-0225 / 1800-102-0304.
    return {
      slug: 'baroda-up-gramin',
      checkedOn: '2026-12-13',
      description:
        'Baroda UP Bank (अब UPGB, upgb.bank.in) Mini Statement: ibanking.upgb.bank.in व UPGB M-Tarang ऐप। 9986454440 केवल बैलेंस; WhatsApp Banking नहीं।',
      quickAnswer: `Baroda UP Gramin Bank (बड़ौदा यूपी बैंक) 1 मई 2025 से Uttar Pradesh Gramin Bank (UPGB, राजपत्र अधिसूचना CG-DL-E-07042025-262329 दिनांक 07.04.2025) में विलय हो चुका है। UPGB की आधिकारिक वेबसाइट upgb.bank.in पर कोई dedicated mini-statement missed-call number verified नहीं है। Balance number ${bank.missedCall} को mini-statement number न मानें — आधिकारिक Miss-Call-Facility.php के अनुसार 9986454440 केवल खाते के अंतिम 4 अंक व वर्तमान बैलेंस बताता है, mini statement नहीं। सत्यापित आधिकारिक विकल्प: UPGB Internet Banking (ibanking.upgb.bank.in — Mini Statement व Account Statement) और UPGB M-Tarang मोबाइल बैंकिंग ऐप। WhatsApp Banking प्रकाशित नहीं है। टोल-फ्री हेल्पलाइन: 1800-180-0225 / 1800-102-0304 (कार्यदिवस 10:00 AM–5:00 PM)।`,
      officialChannelsHeading: 'Baroda UP Bank / UPGB Mini Statement के सत्यापित आधिकारिक माध्यम (upgb.bank.in)',
      officialChannelsIntro:
        'राजपत्र अधिसूचना CG-DL-E-07042025-262329 (07.04.2025) के तहत Baroda U.P. Bank, Aryavart Bank और Prathama U.P. Gramin Bank 01.05.2025 से Uttar Pradesh Gramin Bank (UPGB) में विलय हो चुके हैं। 2026-12-13 को live upgb.bank.in से सत्यापित माध्यम:',
      officialChannels: [
        {
          title: 'UPGB Internet Banking (ibanking.upgb.bank.in — Mini Statement व Account Statement)',
          detail:
            'आधिकारिक पोर्टल https://ibanking.upgb.bank.in/ की सुविधाओं में Mini Statement और Account Statement स्पष्ट रूप से शामिल हैं। upgb.bank.in/internet-banking.php के अनुसार इंटरनेट बैंकिंग पंजीकरण अपनी UPGB शाखा के माध्यम से कराना होता है। तकनीकी सहायता ईमेल: ibanking.ho@upgb.bank.in।',
          href: 'https://ibanking.upgb.bank.in/',
          linkLabel: 'UPGB Internet Banking पोर्टल (ibanking.upgb.bank.in) खोलें',
        },
        {
          title: 'UPGB M-Tarang Mobile Banking App',
          detail:
            'upgb.bank.in/mobile-banking.php के अनुसार आधिकारिक मोबाइल बैंकिंग ऐप "UPGB M-Tarang" है, जो Google Play Store और Apple App Store पर उपलब्ध है और इसके लिए शाखा पंजीकरण आवश्यक है।',
          href: 'https://upgb.bank.in/mobile-banking.php',
          linkLabel: 'UPGB M-Tarang Mobile Banking पेज देखें',
        },
        {
          title: 'Missed Call 9986454440 (केवल बैलेंस) और आधिकारिक UPGB हेल्पलाइन',
          detail:
            'upgb.bank.in/Miss-Call-Facility.php स्पष्ट करता है कि 9986454440 पर मिस्ड कॉल से केवल खाते के अंतिम 4 अंक और वर्तमान बैलेंस का SMS मिलता है, mini statement नहीं। लाइव contact_upgb.php पर टोल-फ्री हेल्पलाइन 1800-180-0225 व 1800-102-0304 (कार्यदिवस 10:00 AM से 5:00 PM), 24×7 ATM ब्लॉक 1800-229-779 / +91 93239 90644 / 022-2676 3671 और ईमेल HO@upgb.bank.in प्रकाशित हैं।',
          href: 'https://upgb.bank.in/contact_upgb.php',
          linkLabel: 'UPGB Contact Us (upgb.bank.in/contact_upgb.php) देखें',
        },
      ],
      accessSteps: [
        `Balance number ${bank.missedCall} को mini-statement number न मानें: upgb.bank.in/Miss-Call-Facility.php के अनुसार 9986454440 केवल balance-only सुविधा के लिए है।`,
        'ऑनलाइन Mini Statement और Account Statement के लिए अपनी UPGB शाखा में Internet Banking पंजीकरण कराएँ (upgb.bank.in/internet-banking.php) और आधिकारिक पोर्टल ibanking.upgb.bank.in में लॉगिन करें।',
        'मोबाइल से खाता विवरण देखने के लिए शाखा पंजीकरण के बाद Google Play Store या App Store से आधिकारिक UPGB M-Tarang ऐप (upgb.bank.in/mobile-banking.php) सक्रिय करें।',
        'WhatsApp Banking या अनजान SMS कीवर्ड पर निर्भर न रहें (upgb.bank.in पर कोई WhatsApp Banking या SMS-pull mini statement प्रकाशित नहीं है)। सहायता के लिए UPGB टोल-फ्री 1800-180-0225 / 1800-102-0304 (10:00 AM–5:00 PM कार्यदिवस) पर संपर्क करें।',
      ],
      evidenceLimits: [
        'upgb.bank.in पर कोई WhatsApp Banking सेवा या नंबर प्रकाशित नहीं है।',
        'Mini Statement के लिए कोई समर्पित missed-call या SMS-pull नंबर प्रकाशित नहीं है — 9986454440 केवल बैलेंस पूछताछ के लिए है।',
        'upgb.bank.in पर ATM या शाखा Passbook से mini statement निकालने का कोई अलग गाइड पेज प्रकाशित नहीं है।',
        `डेटासेट नोट: हमारे पुराने रिकॉर्ड में पूर्व-विलय वेबसाइट ${bank.website} और हेल्पलाइन ${bank.customerCare} दर्ज हैं, जबकि 1 मई 2025 के विलय के बाद लाइव आधिकारिक वेबसाइट https://upgb.bank.in/ और टोल-फ्री नंबर 1800-180-0225 / 1800-102-0304 हैं।`,
      ],
      sources: [
        { href: 'https://upgb.bank.in/', label: 'UPGB: आधिकारिक वेबसाइट (upgb.bank.in — पूर्व Baroda UP Bank)' },
        { href: 'https://ibanking.upgb.bank.in/', label: 'UPGB: Internet Banking पोर्टल (Mini Statement व Account Statement)' },
        { href: 'https://upgb.bank.in/internet-banking.php', label: 'UPGB: Internet Banking शाखा पंजीकरण जानकारी' },
        { href: 'https://upgb.bank.in/mobile-banking.php', label: 'UPGB: M-Tarang Mobile Banking App' },
        { href: 'https://upgb.bank.in/Miss-Call-Facility.php', label: 'UPGB: Miss Call Facility (9986454440 — केवल Balance)' },
        { href: 'https://upgb.bank.in/debit-card.php', label: 'UPGB: Debit Card सेवाएँ (upgb.bank.in/debit-card.php)' },
        { href: 'https://upgb.bank.in/contact_upgb.php', label: 'UPGB: Contact Us (1800-180-0225, 1800-102-0304, 24×7 ATM ब्लॉक)' },
      ],
      faqs: [
        {
          q: 'क्या Baroda UP Gramin Bank अब UPGB बन चुका है और mini statement कैसे देखें?',
          a: 'हाँ। भारत सरकार की राजपत्र अधिसूचना CG-DL-E-07042025-262329 (07.04.2025) के अनुसार 01.05.2025 से Baroda U.P. Bank, Aryavart Bank और Prathama U.P. Gramin Bank का विलय होकर Uttar Pradesh Gramin Bank (UPGB, upgb.bank.in) बन गया है। Mini statement के लिए आधिकारिक UPGB Internet Banking (ibanking.upgb.bank.in) और UPGB M-Tarang मोबाइल बैंकिंग ऐप सत्यापित माध्यम हैं।',
        },
        {
          q: 'क्या 9986454440 पर मिस्ड कॉल देने से Baroda UP / UPGB का mini statement मिलता है?',
          a: 'नहीं। आधिकारिक upgb.bank.in/Miss-Call-Facility.php स्पष्ट करता है कि 9986454440 केवल वर्तमान खाता बैलेंस और खाते के अंतिम 4 अंक जानने के लिए है, mini statement के लिए नहीं।',
        },
        {
          q: 'क्या UPGB (पूर्व Baroda UP Bank) में WhatsApp Banking या SMS से mini statement उपलब्ध है?',
          a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक upgb.bank.in पेजों पर कोई WhatsApp Banking सेवा/नंबर और कोई pull-based SMS mini statement कीवर्ड प्रकाशित नहीं है।',
        },
        {
          q: 'UPGB Internet Banking और UPGB M-Tarang ऐप कैसे शुरू करें?',
          a: 'upgb.bank.in/internet-banking.php और mobile-banking.php के अनुसार दोनों सेवाओं के लिए अपनी UPGB शाखा में पंजीकरण कराना होता है; इसके बाद ibanking.upgb.bank.in या Google Play / App Store से UPGB M-Tarang ऐप का उपयोग किया जा सकता है।',
        },
        {
          q: 'Baroda UP Bank / UPGB की वर्तमान आधिकारिक हेल्पलाइन क्या है?',
          a: 'लाइव upgb.bank.in/contact_upgb.php के अनुसार टोल-फ्री हेल्पलाइन 1800-180-0225 और 1800-102-0304 (कार्यदिवस सुबह 10:00 से शाम 5:00 बजे), 24×7 ATM ब्लॉक नंबर 1800-229-779 / +91 93239 90644 / 022-2676 3671 और ईमेल ibanking.ho@upgb.bank.in / HO@upgb.bank.in हैं (पुराने रिकॉर्ड में दर्ज 1800-180-7700 व barodaupbank.in विलय-पूर्व विवरण हैं)।',
        },
      ],
    };
  }

  if (bank.slug === 'bihar-gramin') {
    // Official public sources verified 2026-12-13 (balcheck-final-c-20261213.json, item 24):
    // - https://bgb.bank.in/mobile-banking (BGB mBanking App explicitly lists Mini Statement & Balance enquiry; branch registration or self-registration via Debit Card after activating SMS Alert; passbook CUSTOMER_ID is User ID)
    // - https://bgb.bank.in/rupay-debit-card & https://bgb.bank.in/pmjdy-debit-card (RuPay Classic & PMJDY Debit Cards work at any ATM incl. PNB ATMs)
    // - https://bgb.bank.in/saving-deposit (Passbook facility at base branch)
    // - https://bgb.bank.in/contact (Toll-Free 18001807777; banks.ts uses 1800-180-7777 for both missedCall & customerCare so balanceMode = 'customer-care')
    // Evidence limits:
    // - NO dedicated missed-call mini statement number or SMS keyword/shortcode published on bgb.bank.in.
    return {
      slug: 'bihar-gramin',
      checkedOn: '2026-12-13',
      description:
        'Bihar Gramin Bank (BGB, bgb.bank.in) Mini Statement: BGB mBanking App, RuPay/PMJDY ATM (PNB ATM सहित) व पासबुक। कोई मिस्ड-कॉल/SMS नंबर प्रकाशित नहीं।',
      quickAnswer: `Bihar Gramin Bank (BGB, bgb.bank.in) के लिए कोई dedicated mini-statement missed-call number verified नहीं है। Balance number ${bank.missedCall} को mini-statement number न मानें — 1800-180-7777 (18001807777) आधिकारिक टोल-फ्री कस्टमर केयर हेल्पलाइन है, समर्पित मिस्ड-कॉल या SMS mini-statement नंबर नहीं। सत्यापित आधिकारिक विकल्प: (1) BGB mBanking App (Mini Statement व Balance enquiry स्पष्ट सूचीबद्ध), (2) RuPay Classic / PMJDY Debit Card से किसी भी ATM (PNB ATMs सहित) पर, और (3) अपनी बेस शाखा में Passbook।`,
      officialChannelsHeading: 'Bihar Gramin Bank (BGB) Mini Statement के सत्यापित आधिकारिक तरीके (bgb.bank.in)',
      officialChannelsIntro:
        '2026-12-13 को live bgb.bank.in पेजों से सत्यापित mini statement व हाल के लेन-देन देखने के माध्यम:',
      officialChannels: [
        {
          title: 'BGB mBanking App (Mini Statement व Balance Enquiry)',
          detail:
            'bgb.bank.in/mobile-banking पर BGB mBanking App की सुविधाओं में "Mini Statement" और "Balance enquiry" स्पष्ट रूप से सूचीबद्ध हैं। पंजीकरण शाखा से या खाते में SMS Alert सक्रिय कराने के बाद Debit Card के ज़रिए self-registration से होता है (पासबुक पर छपा CUSTOMER_ID ही आपका User ID है)।',
          href: 'https://bgb.bank.in/mobile-banking',
          linkLabel: 'BGB Mobile Banking पेज (bgb.bank.in/mobile-banking) देखें',
        },
        {
          title: 'RuPay Classic / PMJDY Debit Card (किसी भी ATM व PNB ATMs पर)',
          detail:
            'bgb.bank.in/rupay-debit-card और bgb.bank.in/pmjdy-debit-card के अनुसार BGB के RuPay Classic और PMJDY Debit Cards का उपयोग किसी भी ATM (प्रायोजक बैंक PNB ATMs सहित) पर ATM लेनदेन व पूछताछ के लिए किया जा सकता है।',
          href: 'https://bgb.bank.in/rupay-debit-card',
          linkLabel: 'BGB RuPay Debit Card जानकारी देखें',
        },
        {
          title: 'बेस शाखा में Passbook व टोल-फ्री हेल्पलाइन 18001807777',
          detail:
            'bgb.bank.in/saving-deposit के अनुसार खाताधारकों को बेस शाखा पर Passbook सुविधा मिलती है (शाखा निकासी पर्ची के लिए भी पासबुक आवश्यक है)। सामान्य सहायता के लिए आधिकारिक टोल-फ्री हेल्पलाइन 18001807777 (1800-180-7777) उपलब्ध है।',
          href: 'https://bgb.bank.in/saving-deposit',
          linkLabel: 'BGB Saving Deposit व Passbook विवरण देखें',
        },
      ],
      accessSteps: [
        `Balance number ${bank.missedCall} को mini-statement number न मानें: bgb.bank.in पर कोई समर्पित मिस्ड-कॉल या SMS mini-statement नंबर प्रकाशित नहीं है — 18001807777 टोल-फ्री हेल्पलाइन है।`,
        'मोबाइल पर Mini Statement देखने के लिए खाते में SMS Alert सक्रिय कराएँ और शाखा या Debit Card self-registration से BGB mBanking App (User ID = पासबुक का CUSTOMER_ID) सक्रिय करें।',
        'यदि मोबाइल ऐप उपलब्ध नहीं है, तो अपने RuPay Classic या PMJDY Debit Card से नजदीकी ATM (PNB ATM सहित) पर जाएं या अपनी बेस BGB शाखा में Passbook अपडेट कराएँ।',
        'सहायता के लिए आधिकारिक टोल-फ्री 18001807777 पर कॉल करें; कभी भी OTP, PIN, MPIN या पासवर्ड किसी से साझा न करें।',
      ],
      evidenceLimits: [
        'bgb.bank.in पर Mini Statement के लिए कोई समर्पित missed-call नंबर या SMS कीवर्ड/शॉर्टकोड प्रकाशित नहीं है।',
        '1800-180-7777 (18001807777) आधिकारिक टोल-फ्री कस्टमर केयर नंबर है — इसे मिस्ड-कॉल mini statement नंबर के रूप में लेबल नहीं किया गया है।',
        'BGB mBanking App या ATM mini statement में दिखने वाले सटीक लेनदेन की संख्या (exact transaction count) या WhatsApp Banking bgb.bank.in पर प्रकाशित नहीं है।',
      ],
      sources: [
        { href: 'https://bgb.bank.in/mobile-banking', label: 'BGB: Mobile Banking — BGB mBanking App (Mini Statement व Balance Enquiry)' },
        { href: 'https://bgb.bank.in/rupay-debit-card', label: 'BGB: RuPay Classic Debit Card (ATMs व PNB ATMs)' },
        { href: 'https://bgb.bank.in/pmjdy-debit-card', label: 'BGB: PMJDY Debit Card' },
        { href: 'https://bgb.bank.in/saving-deposit', label: 'BGB: Saving Deposit व बेस शाखा Passbook सुविधा' },
        { href: 'https://bgb.bank.in/contact', label: 'BGB: Contact Us (Toll-Free 18001807777)' },
      ],
      faqs: [
        {
          q: 'Bihar Gramin Bank (BGB) का mini statement देखने के सत्यापित तरीके कौन-से हैं?',
          a: '2026-12-13 को जांचे गए आधिकारिक bgb.bank.in पेजों के अनुसार तीन माध्यम सत्यापित हैं: (1) BGB mBanking App (bgb.bank.in/mobile-banking में Mini Statement स्पष्ट सूचीबद्ध), (2) RuPay Classic या PMJDY Debit Card से किसी भी ATM (PNB ATMs सहित) पर, और (3) अपनी बेस BGB शाखा में Passbook अपडेट कराकर।',
        },
        {
          q: 'क्या Bihar Gramin Bank में मिस्ड कॉल या SMS कीवर्ड से mini statement मिलता है?',
          a: 'नहीं। bgb.bank.in पर Mini Statement के लिए कोई समर्पित missed-call नंबर या SMS कीवर्ड/शॉर्टकोड प्रकाशित नहीं है। 18001807777 (1800-180-7777) बैंक की टोल-फ्री कस्टमर केयर हेल्पलाइन है।',
        },
        {
          q: 'BGB mBanking App में mini statement देखने के लिए पंजीकरण कैसे करें?',
          a: 'bgb.bank.in/mobile-banking के अनुसार आप अपनी शाखा से पंजीकरण करा सकते हैं या खाते में SMS Alert सक्रिय कराने के बाद Debit Card से स्वयं पंजीकरण (self-registration) कर सकते हैं। पासबुक पर छपा CUSTOMER_ID ही आपका User ID होता है।',
        },
        {
          q: 'क्या BGB का RuPay या PMJDY डेबिट कार्ड PNB ATM पर चलता है?',
          a: 'हाँ। bgb.bank.in/rupay-debit-card और pmjdy-debit-card के अनुसार BGB के RuPay Classic और PMJDY Debit Cards किसी भी ATM (PNB ATMs सहित) पर काम करते हैं।',
        },
        {
          q: 'Bihar Gramin Bank की आधिकारिक टोल-फ्री हेल्पलाइन क्या है?',
          a: 'bgb.bank.in/contact के अनुसार आधिकारिक टोल-फ्री हेल्पलाइन 18001807777 (1800-180-7777) है। कभी भी कॉल या SMS पर OTP, PIN या पासवर्ड साझा न करें।',
        },
      ],
    };
  }

  if (bank.slug === 'airtel-payments') {
    // Official public sources verified 2026-12-13 (balcheck-final-c-20261213.json, item 25):
    // - https://www.airtelpayments.bank.in/static/mobile-banking-policy (Airtel Thanks App / My Airtel App, USSD, SMS banking scope: View Account Balance/Statements — Mini statements, Period based, download statements)
    // - https://www.airtelpayments.bank.in/static/terms-conditions/transit-card (Thanks App transaction history + ATM/mATM Mini Statement for Full-KYC Debit Cardholders; other-bank ATM balance enquiry/mini-statement fee Rs 9 + GST after 3 metro / 5 non-metro free txns)
    // - https://www.airtelpayments.bank.in/frequently-asked-questions/aeps (AePS Mini Statement at authorized Business Correspondent BC agents)
    // - https://www.airtelpayments.bank.in/frequently-asked-questions/savings-account (Missed Call balance check 9971199711 returning SMS)
    // - https://www.airtelpayments.bank.in/frequently-asked-questions/customer-care (Toll-Free 1800-23400, email wecare@airtelbank.com)
    // - https://www.airtel.in/bank/bankoffers/apb_faq/questions.html (USSD *400# from registered mobile; legacy IVR 400 for Airtel users / 8800688006 for all customers)
    // Evidence limits:
    // - NO specific SMS-keyword format or shortcode published for requesting mini statement via SMS (Mobile Banking Policy includes SMS banking in scope without syntax).
    // - Baseline drift: banks.ts stores missedCall='8800688006' (legacy IVR for non-Airtel users vs live missed-call balance 9971199711), customerCare='1800-103-4400' (unpublished on airtelpayments.bank.in vs live 1800-23400), and website='https://www.airtel.in/bank' (vs live https://www.airtelpayments.bank.in).
    return {
      slug: 'airtel-payments',
      checkedOn: '2026-12-13',
      description:
        'Airtel Payments Bank (airtelpayments.bank.in) Mini Statement: Airtel Thanks App, USSD *400#, AePS BC व ATM/mATM। Missed call 9971199711; टोल-फ्री 1800-23400।',
      quickAnswer: `Airtel Payments Bank (आधिकारिक डोमेन https://www.airtelpayments.bank.in) के लिए कोई dedicated mini-statement missed-call number verified नहीं है। Balance number ${bank.missedCall} को mini-statement number न मानें — 8800688006 पुरानी FAQ में सभी ग्राहकों के लिए IVR/कस्टमर केयर नंबर है, जबकि लाइव savings-account FAQ पर मिस्ड-कॉल बैलेंस चेक नंबर 9971199711 (केवल बैलेंस SMS) प्रकाशित है। Mini Statement के सत्यापित आधिकारिक तरीके: (1) Airtel Thanks App, (2) USSD *400#, (3) अधिकृत BC एजेंट्स पर AePS Mini Statement, और (4) Full-KYC Debit Cardधारकों के लिए ATM/mATM। लाइव टोल-फ्री हेल्पलाइन: 1800-23400 (IVR 400 / 8800688006)।`,
      officialChannelsHeading: 'Airtel Payments Bank Mini Statement के सत्यापित आधिकारिक तरीके (airtelpayments.bank.in)',
      officialChannelsIntro:
        '2026-12-13 को airtelpayments.bank.in (और airtel.in/bank FAQ) के आधिकारिक नीति व FAQ पेजों से सत्यापित mini statement माध्यम:',
      officialChannels: [
        {
          title: 'Airtel Thanks App / My Airtel App (Mini Statement व Period-based Download)',
          detail:
            'airtelpayments.bank.in/static/mobile-banking-policy में "View Account Balance/Statements (Mini statements, Period based etc., download statements)" स्पष्ट रूप से सूचीबद्ध है। Transit Card T&C भी Airtel Thanks App में लेनदेन इतिहास (transaction history) देखने की पुष्टि करता है।',
          href: 'https://www.airtelpayments.bank.in/static/mobile-banking-policy',
          linkLabel: 'Airtel Payments Bank Mobile Banking Policy देखें',
        },
        {
          title: 'USSD (*400#) — बिना इंटरनेट पंजीकृत मोबाइल से',
          detail:
            'Mobile Banking Policy में non-financial सेवाओं (Balance/Mini Statement) के दायरे में USSD शामिल है, और airtel.in/bank की आधिकारिक FAQ पंजीकृत मोबाइल नंबर से *400# डायल कर सेवा उपयोग करने की पुष्टि करती है।',
          href: 'https://www.airtel.in/bank/bankoffers/apb_faq/questions.html',
          linkLabel: 'Airtel Payments Bank USSD (*400#) व IVR FAQ देखें',
        },
        {
          title: 'अधिकृत BC एजेंट्स पर AePS Mini Statement',
          detail:
            'airtelpayments.bank.in/frequently-asked-questions/aeps पर अधिकृत Business Correspondent (BC) एजेंट्स के माध्यम से मिलने वाली AePS सेवाओं में Balance Enquiry, Cash Withdrawal और Cash Deposit के साथ "Mini Statement" स्पष्ट रूप से सूचीबद्ध है।',
          href: 'https://www.airtelpayments.bank.in/frequently-asked-questions/aeps',
          linkLabel: 'Airtel Payments Bank AePS Mini Statement FAQ देखें',
        },
        {
          title: 'ATM / micro-ATM (mATM) — Full-KYC Savings Account Debit Card धारकों हेतु',
          detail:
            'Transit Card T&C में Full-KYC Savings Account ग्राहकों के लिए Non-financial Transactions के अंतर्गत "Mini Statement (ATM/mATM)" सूचीबद्ध है। अन्य-बैंक ATM पर 3 मेट्रो / 5 गैर-मेट्रो निशुल्क लेनदेन के बाद बैलेंस पूछताछ/मिनी स्टेटमेंट शुल्क ₹9 + GST लागू है।',
          href: 'https://www.airtelpayments.bank.in/static/terms-conditions/transit-card',
          linkLabel: 'Airtel Payments Bank Transit Card T&C (ATM/mATM शुल्क) देखें',
        },
        {
          title: 'बैलेंस मिस्ड कॉल (9971199711) व लाइव कस्टमर केयर (1800-23400 / 400 / 8800688006)',
          detail:
            'savings-account FAQ के अनुसार 9971199711 पर मिस्ड कॉल से बैलेंस SMS मिलता है (यह बैलेंस जांच है, mini statement नहीं)। customer-care FAQ पर लाइव टोल-फ्री नंबर 1800-23400 और ईमेल wecare@airtelbank.com प्रकाशित हैं, जबकि पुरानी FAQ में Airtel ग्राहकों के लिए IVR 400 और सभी ग्राहकों के लिए 8800688006 सूचीबद्ध है।',
          href: 'https://www.airtelpayments.bank.in/frequently-asked-questions/customer-care',
          linkLabel: 'Airtel Payments Bank Customer Care FAQ देखें',
        },
      ],
      accessSteps: [
        `Balance number ${bank.missedCall} को mini-statement number न मानें: 8800688006 पुरानी FAQ में सभी ग्राहकों का IVR नंबर है, और 9971199711 केवल missed-call balance SMS के लिए है।`,
        'तुरंत Mini Statement या अवधि-आधारित (period-based) स्टेटमेंट डाउनलोड करने के लिए Airtel Thanks App में लॉगिन करके अपने Savings Account का transaction history / statement अनुभाग खोलें।',
        'बिना इंटरनेट मिनी स्टेटमेंट विकल्प के लिए पंजीकृत मोबाइल से *400# (USSD) डायल करें, या नजदीकी अधिकृत Airtel Payments Bank BC एजेंट के पास AePS Mini Statement प्राप्त करें।',
        'Full-KYC Debit Card होने पर ATM / mATM से भी Mini Statement देखा जा सकता है (अन्य-बैंक ATM सीमा के बाद ₹9 + GST)। सहायता के लिए लाइव टोल-फ्री 1800-23400 या wecare@airtelbank.com पर संपर्क करें।',
      ],
      evidenceLimits: [
        'SMS के माध्यम से mini statement मंगवाने का कोई विशिष्ट SMS-keyword प्रारूप या शॉर्टकोड प्रकाशित नहीं है (Mobile Banking Policy केवल सामान्य दायरे में SMS banking का उल्लेख करती है, सिंटैक्स नहीं)।',
        '9971199711 आधिकारिक savings-account FAQ में केवल बैलेंस पूछताछ मिस्ड-कॉल नंबर के रूप में दर्ज है, mini statement के लिए नहीं।',
        `डेटासेट नोट: हमारे बेसलाइन रिकॉर्ड में missedCall=${bank.missedCall} (जो पुरानी FAQ में गैर-Airtel ग्राहकों का IVR नंबर है, जबकि लाइव मिस्ड-कॉल बैलेंस 9971199711 है), customerCare=${bank.customerCare} (जो airtelpayments.bank.in पर प्रकाशित नहीं है; लाइव टोल-फ्री 1800-23400 है) और पुराना डोमेन ${bank.website} दर्ज हैं (वर्तमान लाइव साइट https://www.airtelpayments.bank.in है)।`,
      ],
      sources: [
        { href: 'https://www.airtelpayments.bank.in/static/mobile-banking-policy', label: 'Airtel Payments Bank: Mobile Banking Policy (Thanks App, USSD व Mini Statements)' },
        { href: 'https://www.airtelpayments.bank.in/static/terms-conditions/transit-card', label: 'Airtel Payments Bank: Transit Card T&C (ATM/mATM Mini Statement व ₹9+GST शुल्क)' },
        { href: 'https://www.airtelpayments.bank.in/frequently-asked-questions/aeps', label: 'Airtel Payments Bank: AePS FAQ (BC एजेंट पर Mini Statement)' },
        { href: 'https://www.airtelpayments.bank.in/frequently-asked-questions/savings-account', label: 'Airtel Payments Bank: Savings Account FAQ (Missed Call Balance 9971199711)' },
        { href: 'https://www.airtelpayments.bank.in/frequently-asked-questions/customer-care', label: 'Airtel Payments Bank: Customer Care FAQ (Toll-Free 1800-23400, wecare@airtelbank.com)' },
        { href: 'https://www.airtel.in/bank/bankoffers/apb_faq/questions.html', label: 'Airtel Payments Bank: Legacy FAQ (USSD *400#, IVR 400 व 8800688006)' },
      ],
      faqs: [
        {
          q: 'Airtel Payments Bank का mini statement देखने के सत्यापित आधिकारिक तरीके क्या हैं?',
          a: '2026-12-13 को जांचे गए airtelpayments.bank.in स्रोतों के अनुसार आप (1) Airtel Thanks App (Mini statements व period-based download), (2) USSD *400#, (3) अधिकृत BC एजेंट्स पर AePS Mini Statement, और (4) Full-KYC Debit Card से ATM / mATM के माध्यम से mini statement देख सकते हैं।',
        },
        {
          q: 'क्या Airtel Payments Bank में ATM/mATM से mini statement निकालने पर कोई शुल्क लगता है?',
          a: 'Transit Card T&C के अनुसार Full-KYC Savings Account Debit Cardधारकों के लिए अन्य-बैंक ATM पर 3 मेट्रो / 5 गैर-मेट्रो निशुल्क लेनदेन के बाद balance enquiry / mini statement पर ₹9 + GST शुल्क लागू होता है।',
        },
        {
          q: 'क्या 8800688006 या 9971199711 से Airtel Payments Bank का mini statement मिलता है?',
          a: 'नहीं। savings-account FAQ के अनुसार 9971199711 मिस्ड-कॉल से बैलेंस SMS जांचने के लिए है, जबकि 8800688006 पुरानी FAQ में सभी ग्राहकों के लिए IVR/कस्टमर केयर नंबर है (Airtel यूज़र्स के लिए 400)। Mini statement के लिए कोई समर्पित मिस्ड-कॉल नंबर या SMS कीवर्ड सिंटैक्स प्रकाशित नहीं है।',
        },
        {
          q: 'क्या Airtel Payments Bank के BC एजेंट पर AePS से mini statement निकलता है?',
          a: 'हाँ। airtelpayments.bank.in/frequently-asked-questions/aeps स्पष्ट रूप से अधिकृत Business Correspondent (BC) एजेंट्स पर उपलब्ध AePS सेवाओं में Mini Statement को सूचीबद्ध करता है।',
        },
        {
          q: 'Airtel Payments Bank का वर्तमान आधिकारिक टोल-फ्री नंबर और ईमेल क्या है?',
          a: 'airtelpayments.bank.in/frequently-asked-questions/customer-care पर लाइव टोल-फ्री नंबर 1800-23400 और ईमेल wecare@airtelbank.com प्रकाशित हैं (डेटासेट का पुराना नंबर 1800-103-4400 लाइव साइट पर प्रकाशित नहीं है)। कभी भी OTP, mPIN या पासवर्ड साझा न करें।',
        },
      ],
    };
  }

  if (bank.slug === 'andhra-pradesh-grameena') {
    // Official public sources verified 2026-12-13 (balcheck-wave6a-verified-20261213.json):
    // - https://apgb.bank.in/
    // - https://apgb.bank.in/banking-products/technology-products (APGB Money 2.0 e-Passbook up to 6mo PDF, Micro ATM Mini Statement at branches & 226+ BCs, Missed Call 9090290912 balance-only, SMS BAL->9902988992 balance-only, WhatsApp 'Hi' to 9090290912)
    // - https://apgb.bank.in/netbanking (https://netbanking.apgb.bank.in/ Account Statement; legacy netbanking.cggbonline.in)
    // - https://apgb.bank.in/public/uploads/document/FAQs_Amalgamation_ITDept.pdf (erstwhile helplines eSGB 1800 425 5115, eCGGB 1800 425 6708, eAPGB 08554-360111, eAPGVB 1800 121 0354)
    // - https://apgb.bank.in/public/uploads/document/Customer-Advisory-Channels-English-version3.0-APGVB_APGB-101025.pdf
    return {
      slug: 'andhra-pradesh-grameena',
      checkedOn: '2026-12-13',
      description:
        'APGB Mini Statement (apgb.bank.in): APGB Money 2.0 e-Passbook (6 माह PDF), netbanking.apgb.bank.in व Micro ATM। 9090290912 केवल बैलेंस।',
      quickAnswer: `Andhra Pradesh Grameena Bank (APGB) के लिए apgb.bank.in पर कोई dedicated mini-statement missed-call number verified नहीं है। Balance number ${bank.missedCall} को mini-statement number न मानें — आधिकारिक technology-products पेज के अनुसार Missed Call 9090290912 और SMS (BAL → 9902988992) केवल खाता बैलेंस के लिए हैं, mini statement के लिए नहीं। सत्यापित आधिकारिक विकल्प: APGB Money 2.0 ऐप (e-Passbook 6 महीने तक PDF डाउनलोड), Internet Banking (netbanking.apgb.bank.in) और शाखाओं व 226+ BCs पर Micro ATM। टोल-फ्री हेल्पलाइन: 1800 425 6708।`,
      unverifiedAltNote: `नोट: हमारे रिकॉर्ड में वैकल्पिक नंबर (${bank.missedCallAlt}) दर्ज है, जो apgb.bank.in के अनुसार SMS बैलेंस पूछताछ (BAL भेजें 9902988992 पर) के लिए है — यह dedicated mini-statement नंबर नहीं है।`,
      officialChannelsHeading: 'APGB Mini Statement के सत्यापित आधिकारिक तरीके (apgb.bank.in)',
      officialChannelsIntro:
        '2026-12-13 को apgb.bank.in के आधिकारिक पेजों और PDF दस्तावेज़ों से सत्यापित mini statement व account statement माध्यम:',
      officialChannels: [
        {
          title: 'APGB Money 2.0 Mobile Banking App (e-Passbook — 6 माह तक PDF)',
          detail:
            'apgb.bank.in/banking-products/technology-products के अनुसार APGB Money 2.0 ऐप (Google Play Store व App Store) में e-Passbook सुविधा से 6 महीने तक का खाता स्टेटमेंट PDF में डाउनलोड किया जा सकता है। पंजीकरण के लिए Customer ID, RuPay डेबिट (ATM) कार्ड विवरण, PIN और OTP (या शाखा टोकन) आवश्यक है।',
          href: 'https://apgb.bank.in/banking-products/technology-products',
          linkLabel: 'APGB Technology Products (APGB Money 2.0) देखें',
        },
        {
          title: 'APGB Internet Banking (netbanking.apgb.bank.in)',
          detail:
            'आधिकारिक नेट बैंकिंग पेज (apgb.bank.in/netbanking) और पोर्टल netbanking.apgb.bank.in (पुराने लिंक netbanking.cggbonline.in का भी उल्लेख) पर लॉगिन करके Account Statement जनरेट किया जा सकता है।',
          href: 'https://apgb.bank.in/netbanking',
          linkLabel: 'APGB Net Banking जानकारी पेज खोलें',
        },
        {
          title: 'Micro ATM (सभी शाखाएँ व 226+ Business Correspondents)',
          detail:
            'apgb.bank.in के अनुसार सभी APGB शाखाओं और 226+ Business Correspondents (BC) पर उपलब्ध Micro ATM सुविधा में non-financial Mini Statement और Balance Enquiry दोनों समर्थित हैं।',
          href: 'https://apgb.bank.in/',
          linkLabel: 'APGB आधिकारिक वेबसाइट (apgb.bank.in) खोलें',
        },
        {
          title: 'हेल्पलाइन व अन्य चैनलों की स्थिति (1800 425 6708)',
          detail:
            'प्राथमिक टोल-फ्री हेल्पलाइन 1800 425 6708 है (Amalgamation FAQ में पुराने बैंकों के नंबर: eSGB 1800 425 5115, eCGGB 1800 425 6708, eAPGB 08554-360111, eAPGVB 1800 121 0354)। WhatsApp Banking (9090290912 पर पंजीकृत मोबाइल से "Hi") उपलब्ध है, पर mini statement मेन्यू विकल्प आधिकारिक साइट पर स्पष्ट प्रकाशित नहीं हैं।',
          href: 'https://apgb.bank.in/public/uploads/document/FAQs_Amalgamation_ITDept.pdf',
          linkLabel: 'APGB Amalgamation IT FAQ PDF देखें',
        },
      ],
      accessSteps: [
        `Balance number ${bank.missedCall} को mini-statement number न मानें: apgb.bank.in के अनुसार Missed Call 9090290912 और SMS ("BAL" → 9902988992) केवल Account Balance के लिए हैं, mini statement के लिए नहीं।`,
        'मोबाइल से 6 महीने तक का स्टेटमेंट PDF में पाने के लिए Google Play Store या App Store से आधिकारिक APGB Money 2.0 ऐप इंस्टॉल करें, Customer ID / RuPay डेबिट कार्ड विवरण / PIN / OTP (या शाखा टोकन) से पंजीकरण करें और e-Passbook खोलें।',
        'वेब ब्राउज़र से Account Statement के लिए आधिकारिक पोर्टल netbanking.apgb.bank.in (apgb.bank.in/netbanking) में लॉगिन करें।',
        'ऑफलाइन mini statement के लिए अपनी APGB शाखा या 226+ Business Correspondents (BC) के Micro ATM पर जाएँ। सहायता के लिए टोल-फ्री 1800 425 6708 पर संपर्क करें; OTP, PIN या पासवर्ड किसी से साझा न करें।',
      ],
      evidenceLimits: [
        'Mini Statement के लिए कोई missed-call नंबर प्रकाशित नहीं है — 9090290912 आधिकारिक स्रोतों में केवल खाता बैलेंस पूछताछ के लिए दर्ज है।',
        'Mini Statement के लिए कोई SMS कीवर्ड प्रकाशित नहीं है — 9902988992 पर "BAL" SMS केवल खाता बैलेंस पूछताछ के लिए दर्ज है।',
        'WhatsApp Banking (9090290912 पर "Hi") के सटीक मेन्यू विकल्प — विशेष रूप से क्या इसमें mini statement समर्थित है — आधिकारिक स्रोतों में प्रकाशित नहीं हैं।',
        'सामान्य ATM मशीन पर mini statement के चरण अलग से प्रकाशित नहीं हैं (केवल शाखाओं व BCs के Micro ATM में Mini Statement स्पष्ट रूप से सूचीबद्ध है)।',
      ],
      sources: [
        { href: 'https://apgb.bank.in/', label: 'APGB: आधिकारिक वेबसाइट (apgb.bank.in)' },
        { href: 'https://apgb.bank.in/banking-products/technology-products', label: 'APGB: Technology Products (APGB Money 2.0, Micro ATM, Missed Call, SMS व WhatsApp)' },
        { href: 'https://apgb.bank.in/netbanking', label: 'APGB: Internet Banking (netbanking.apgb.bank.in — Account Statement)' },
        { href: 'https://apgb.bank.in/public/uploads/document/FAQs_Amalgamation_ITDept.pdf', label: 'APGB: Amalgamation IT FAQs PDF (हेल्पलाइन विवरण)' },
        { href: 'https://apgb.bank.in/public/uploads/document/Customer-Advisory-Channels-English-version3.0-APGVB_APGB-101025.pdf', label: 'APGB: Customer Advisory on Digital Channels (v3.0 PDF)' },
      ],
      faqs: [
        {
          q: 'Andhra Pradesh Grameena Bank (APGB) mini statement देखने के सत्यापित तरीके क्या हैं?',
          a: '2026-12-13 को जांचे गए आधिकारिक apgb.bank.in स्रोतों के अनुसार आप (1) APGB Money 2.0 ऐप के e-Passbook से 6 महीने तक का PDF स्टेटमेंट, (2) APGB Internet Banking (netbanking.apgb.bank.in) से Account Statement, और (3) सभी APGB शाखाओं व 226+ BCs पर Micro ATM से Mini Statement प्राप्त कर सकते हैं।',
        },
        {
          q: 'क्या 9090290912 पर मिस्ड कॉल या 9902988992 पर SMS से APGB mini statement मिलता है?',
          a: 'नहीं। apgb.bank.in/banking-products/technology-products के अनुसार 9090290912 पर मिस्ड कॉल और 9902988992 पर "BAL" SMS केवल Account Balance जानने के लिए हैं। Mini statement के लिए कोई missed-call नंबर या SMS कीवर्ड प्रकाशित नहीं है।',
        },
        {
          q: 'APGB Money 2.0 ऐप में e-Passbook कैसे इस्तेमाल करें?',
          a: 'आधिकारिक पेज के अनुसार APGB Money 2.0 ऐप Google Play Store और App Store पर उपलब्ध है। Customer ID, RuPay डेबिट (ATM) कार्ड विवरण, PIN व OTP (या शाखा टोकन) से पंजीकरण करके e-Passbook से 6 महीने तक का स्टेटमेंट PDF में डाउनलोड कर सकते हैं।',
        },
        {
          q: 'क्या APGB WhatsApp Banking (9090290912) से mini statement मिलता है?',
          a: 'पंजीकृत मोबाइल से 9090290912 पर "Hi" भेजकर APGB WhatsApp Banking शुरू की जा सकती है, लेकिन आधिकारिक स्रोतों में इसके सटीक मेन्यू विकल्प (कि mini statement उपलब्ध है या नहीं) प्रकाशित नहीं हैं।',
        },
        {
          q: 'क्या APGB में Micro ATM से mini statement निकल सकता है?',
          a: 'हाँ। apgb.bank.in के अनुसार सभी APGB शाखाओं और 226+ Business Correspondents (BC) पर उपलब्ध Micro ATM सुविधा non-financial Mini Statement और Balance Enquiry का समर्थन करती है। सामान्य ATM के अलग चरण प्रकाशित नहीं हैं।',
        },
        {
          q: 'APGB की आधिकारिक टोल-फ्री हेल्पलाइन क्या है?',
          a: 'APGB का प्राथमिक टोल-फ्री नंबर 1800 425 6708 है। विलय IT FAQ में पुराने बैंकों के हेल्पलाइन नंबर (eSGB 1800 425 5115, eCGGB 1800 425 6708, eAPGB 08554-360111, eAPGVB 1800 121 0354) भी दर्ज हैं। कभी भी OTP, PIN या पासवर्ड साझा न करें।',
        },
      ],
    };
  }

  if (bank.slug === 'gujarat-gramin') {
    // Official public sources verified 2026-12-13 (balcheck-wave6a-verified-20261213.json):
    // - https://ggb.bank.in/
    // - https://www.ggb.bank.in/miss-call-facility.php (7829977711 balance-only, 24x7, max 5/day, SB/CA/OD/CC)
    // - https://www.ggb.bank.in/mconnect.php (GGB MConnect Android app: balance, mini statement, transaction history; base branch form -> mPIN -> OTP)
    // - https://www.ggb.bank.in/e-banking.php & https://ggbib.ggb.bank.in/ (GGB Connect Internet Banking: Mini Statement, Balance Enquiry, Account Summary, Account Statements)
    // - https://www.ggb.bank.in/sms-alert.php (push transaction/balance alerts only, Rs. 15+taxes/quarter SB, exempt BSBD/FI/PMJDY)
    // - https://www.ggb.bank.in/rupay-card.php
    // - https://www.ggb.bank.in/webdata/pdf/FAQ%20for%20Customers%2029-09-2025_Final.pdf (Q39: "WhatsApp Banking will not be available."; Call Centre 07968271260)
    return {
      slug: 'gujarat-gramin',
      checkedOn: '2026-12-13',
      description:
        'GGB Mini Statement (ggb.bank.in): GGB MConnect ऐप व GGB Connect (ggbib.ggb.bank.in)। 7829977711 केवल बैलेंस; WhatsApp Banking नहीं।',
      quickAnswer: `Gujarat Gramin Bank (GGB) के लिए ggb.bank.in पर कोई dedicated mini-statement missed-call number verified नहीं है। Balance number ${bank.missedCall} को mini-statement number न मानें — आधिकारिक miss-call-facility.php के अनुसार 7829977711 केवल Balance Inquiry (अधिकतम 5 बार/दिन) के लिए है। सत्यापित आधिकारिक विकल्प: GGB MConnect Android ऐप (Mini Statement व transaction history) और GGB Connect Internet Banking (ggbib.ggb.bank.in)। विलय FAQ Q39 के अनुसार WhatsApp Banking उपलब्ध नहीं है। कॉल सेंटर: 07968271260।`,
      officialChannelsHeading: 'GGB Mini Statement के सत्यापित आधिकारिक तरीके (ggb.bank.in)',
      officialChannelsIntro:
        '2026-12-13 को ggb.bank.in और ggbib.ggb.bank.in के आधिकारिक पेजों व विलय FAQ PDF से सत्यापित mini statement माध्यम:',
      officialChannels: [
        {
          title: 'GGB MConnect Mobile Banking App (Android)',
          detail:
            'www.ggb.bank.in/mconnect.php के अनुसार GGB MConnect ऐप (Google Play Store — FAQ के अनुसार केवल Android) से account balance, mini statement और transaction history देखी जा सकती है। पंजीकरण के लिए बेस शाखा में Mobile Banking आवेदन फॉर्म जमा करें → mPIN प्राप्त करें → "GGB MConnect" डाउनलोड करके OTP से सक्रिय करें।',
          href: 'https://www.ggb.bank.in/mconnect.php',
          linkLabel: 'GGB MConnect Mobile Banking पेज देखें',
        },
        {
          title: 'GGB Connect Internet Banking (ggbib.ggb.bank.in)',
          detail:
            'www.ggb.bank.in/e-banking.php और आधिकारिक पोर्टल ggbib.ggb.bank.in पर Mini Statement, Balance Enquiry, Account Summary और Account Statements की सुविधा सूचीबद्ध है।',
          href: 'https://ggbib.ggb.bank.in/',
          linkLabel: 'GGB Connect पोर्टल (ggbib.ggb.bank.in) खोलें',
        },
        {
          title: 'बैलेंस-ओनली Missed Call (7829977711), Push SMS Alerts व हेल्पलाइन (07968271260)',
          detail:
            'miss-call-facility.php के अनुसार 7829977711 केवल 24×7 Balance Inquiry (अधिकतम 5 बार/दिन, SB/CA/OD/CC) हेतु है। sms-alert.php केवल push लेनदेन/बैलेंस अलर्ट के लिए है (SB हेतु ₹15 + कर/तिमाही; BSBD/FI/PMJDY को छूट)। Amalgamation FAQ (29-09-2025, Q39) स्पष्ट करता है कि "WhatsApp Banking will not be available." सहायता कॉल सेंटर: 07968271260।',
          href: 'https://www.ggb.bank.in/webdata/pdf/FAQ%20for%20Customers%2029-09-2025_Final.pdf',
          linkLabel: 'GGB Customer Amalgamation FAQ PDF (29-09-2025) देखें',
        },
      ],
      accessSteps: [
        `Balance number ${bank.missedCall} को mini-statement number न मानें: www.ggb.bank.in/miss-call-facility.php के अनुसार 7829977711 केवल Balance Inquiry (अधिकतम 5 बार/दिन) के लिए है।`,
        'मोबाइल पर mini statement देखने के लिए बेस शाखा में Mobile Banking फॉर्म जमा कर mPIN प्राप्त करें, फिर Google Play Store से GGB MConnect (Android) डाउनलोड कर OTP से सक्रिय करें।',
        'ऑनलाइन Mini Statement या Account Statement देखने के लिए आधिकारिक GGB Connect Internet Banking पोर्टल (ggbib.ggb.bank.in; विवरण www.ggb.bank.in/e-banking.php) में लॉगिन करें।',
        'किसी भी अनजान SMS कीवर्ड या WhatsApp नंबर का उपयोग न करें (FAQ Q39 में WhatsApp Banking अनुपलब्ध घोषित है)। सहायता के लिए कॉल सेंटर 07968271260 या अपनी बेस शाखा से संपर्क करें।',
      ],
      evidenceLimits: [
        'Mini Statement के लिए कोई missed-call नंबर प्रकाशित नहीं है — 7829977711 पूरी तरह केवल Balance Inquiry के लिए दर्ज है।',
        'www.ggb.bank.in/sms-alert.php पर कोई pull-based SMS कीवर्ड (जैसे MINSTMT) प्रकाशित नहीं है; यह सेवा केवल push लेनदेन अलर्ट देती है।',
        'Amalgamation FAQ Q39 स्पष्ट रूप से पुष्टि करता है कि Gujarat Gramin Bank में WhatsApp Banking उपलब्ध नहीं होगी ("WhatsApp Banking will not be available.")।',
        'www.ggb.bank.in/rupay-card.php पर ATM mini statement या शाखा पासबुक प्रिंटिंग के चरण विस्तार से प्रकाशित नहीं हैं, और mconnect.php केवल Android (iOS अनुपस्थित) दर्शाता है।',
      ],
      sources: [
        { href: 'https://ggb.bank.in/', label: 'GGB: आधिकारिक वेबसाइट (ggb.bank.in)' },
        { href: 'https://www.ggb.bank.in/mconnect.php', label: 'GGB: GGB MConnect Mobile Banking (Android Mini Statement)' },
        { href: 'https://www.ggb.bank.in/e-banking.php', label: 'GGB: GGB Connect Internet Banking जानकारी' },
        { href: 'https://ggbib.ggb.bank.in/', label: 'GGB: आधिकारिक GGB Connect पोर्टल (ggbib.ggb.bank.in)' },
        { href: 'https://www.ggb.bank.in/miss-call-facility.php', label: 'GGB: Miss Call Facility (7829977711 — केवल Balance Inquiry)' },
        { href: 'https://www.ggb.bank.in/sms-alert.php', label: 'GGB: SMS Alert सेवा (केवल Push अलर्ट)' },
        { href: 'https://www.ggb.bank.in/rupay-card.php', label: 'GGB: RuPay Debit Card जानकारी' },
        { href: 'https://www.ggb.bank.in/webdata/pdf/FAQ%20for%20Customers%2029-09-2025_Final.pdf', label: 'GGB: Customer Amalgamation FAQ PDF (29-09-2025, Q39 WhatsApp Banking अनुपलब्ध)' },
      ],
      faqs: [
        {
          q: 'Gujarat Gramin Bank (GGB) mini statement देखने के सत्यापित तरीके कौन-से हैं?',
          a: '2026-12-13 को जांचे गए आधिकारिक ggb.bank.in स्रोतों के अनुसार दो डिजिटल माध्यम सत्यापित हैं: (1) GGB MConnect Android ऐप (mconnect.php: account balance, mini statement व transaction history), और (2) GGB Connect Internet Banking पोर्टल ggbib.ggb.bank.in (e-banking.php: Mini Statement, Account Summary व Account Statements)।',
        },
        {
          q: 'क्या 7829977711 पर मिस्ड कॉल देकर GGB का mini statement मिलता है?',
          a: 'नहीं। www.ggb.bank.in/miss-call-facility.php के अनुसार 7829977711 केवल Balance Inquiry के लिए है (24×7, अधिकतम 5 बार प्रतिदिन, SB/CA/OD/CC खाते)। Mini statement के लिए कोई मिस्ड-कॉल नंबर प्रकाशित नहीं है।',
        },
        {
          q: 'क्या Gujarat Gramin Bank में WhatsApp Banking या SMS कीवर्ड से mini statement मिलता है?',
          a: 'नहीं। 29-09-2025 के आधिकारिक Amalgamation FAQ (Q39) में स्पष्ट लिखा है: "WhatsApp Banking will not be available." साथ ही sms-alert.php केवल push अलर्ट (SB हेतु ₹15 + कर/तिमाही; BSBD/FI/PMJDY को छूट) के लिए है — कोई pull SMS कीवर्ड प्रकाशित नहीं है।',
        },
        {
          q: 'GGB MConnect ऐप कैसे सक्रिय करें और क्या यह iOS (iPhone) पर उपलब्ध है?',
          a: 'www.ggb.bank.in/mconnect.php के अनुसार पहले अपनी बेस शाखा में Mobile Banking फॉर्म जमा करके mPIN प्राप्त करें, फिर Google Play Store से "GGB MConnect" डाउनलोड करके OTP से सक्रिय करें। आधिकारिक mconnect.php FAQ में केवल Android का उल्लेख है (iOS उपलब्धता प्रकाशित नहीं है)।',
        },
        {
          q: 'क्या GGB ATM या पासबुक से mini statement के चरण ggb.bank.in पर दिए गए हैं?',
          a: 'www.ggb.bank.in/rupay-card.php पर ATM mini statement या शाखा पासबुक प्रिंटिंग के चरण विस्तृत रूप से प्रकाशित नहीं हैं। ऑफलाइन विकल्प की पुष्टि अपनी बेस शाखा या कॉल सेंटर 07968271260 से करें।',
        },
        {
          q: 'Gujarat Gramin Bank का आधिकारिक कॉल सेंटर नंबर क्या है?',
          a: 'ggb.bank.in और Amalgamation FAQ के अनुसार GGB का आधिकारिक कॉल सेंटर नंबर 07968271260 है। कॉल पर कभी भी OTP, mPIN, ATM PIN या पासवर्ड साझा न करें।',
        },
      ],
    };
  }

  if (bank.slug === 'jio-payments') {
    // Official public sources verified 2026-12-13 (balcheck-wave6a-verified-20261213.json):
    // - https://www.jiopayments.bank.in/
    // - https://www.jiopayments.bank.in/faqs/ (JioFinance App & MyJio App balance & account statement download with MPIN/biometric)
    // - https://www.jiopayments.bank.in/accounts/
    // - https://www.jiopayments.bank.in/contact-us/ (1800 890 7070, we.care@jiopayments.bank.in)
    // - https://www.jiopayments.bank.in/grievance-redressal/ (9:00 AM to 9:00 PM all days)
    // - https://www.jiopayments.bank.in/docs/interest-rates-and-service-charges/service-charges-effective-from-1st-february-2026.pdf
    //   (Monthly e-Statement Free, Ad-hoc e-Statement Nil, Ad-hoc physical statement Rs 75.00 + GST via customer care; SMS alerts 10 free/mo then Rs 0.30/SMS)
    // - https://www.jiopayments.bank.in/docs/terms-and-conditions/jio-payments-bank-tncs/terms-conditions.pdf (Clause 3.6: online statement on Platform)
    return {
      slug: 'jio-payments',
      checkedOn: '2026-12-13',
      description:
        'Jio Payments Bank Mini Statement (jiopayments.bank.in): JioFinance व MyJio App, फ्री Email e-Statement; Physical ₹75+GST। 1800 890 7070।',
      quickAnswer: `Jio Payments Bank के लिए jiopayments.bank.in पर कोई dedicated mini-statement missed-call number verified नहीं है। Balance number ${bank.missedCall} को mini-statement number न मानें — आधिकारिक contact-us पेज के अनुसार 1800 890 7070 (18008907070) कस्टमर केयर हेल्पलाइन है, मिस्ड-कॉल नंबर नहीं। सत्यापित आधिकारिक विकल्प: JioFinance App या MyJio App (MPIN/biometric से स्टेटमेंट डाउनलोड), पंजीकृत ईमेल पर निशुल्क मासिक व ad-hoc e-statement, तथा कस्टमर केयर 1800 890 7070 से physical statement (₹75 + GST)। कोई SMS mini statement या रिटेल वेब नेट बैंकिंग स्टेटमेंट पोर्टल उपलब्ध नहीं है।`,
      officialChannelsHeading: 'Jio Payments Bank स्टेटमेंट के सत्यापित आधिकारिक तरीके (jiopayments.bank.in)',
      officialChannelsIntro:
        '2026-12-13 को jiopayments.bank.in, 1 फरवरी 2026 से प्रभावी Schedule of Charges व Terms & Conditions से सत्यापित माध्यम:',
      officialChannels: [
        {
          title: 'JioFinance App और MyJio App (ऑनलाइन स्टेटमेंट डाउनलोड)',
          detail:
            'jiopayments.bank.in/faqs/ के अनुसार ग्राहक JioFinance App या MyJio App में MPIN अथवा biometric लॉगिन करके खाता बैलेंस देख सकते हैं और किसी भी समय ऐप से Account Statement डाउनलोड कर सकते हैं। Terms & Conditions की धारा 3.6 (Clause 3.6) के अनुसार बैंक प्लेटफॉर्म पर ऑनलाइन खाता स्टेटमेंट उपलब्ध कराता है।',
          href: 'https://www.jiopayments.bank.in/faqs/',
          linkLabel: 'Jio Payments Bank आधिकारिक FAQs देखें',
        },
        {
          title: 'Email e-Statement (निशुल्क) और Physical Statement (₹75 + GST)',
          detail:
            '1 फरवरी 2026 से प्रभावी Schedule of Charges PDF के अनुसार पंजीकृत ईमेल पर मासिक e-statement (Monthly e-Statement) निशुल्क है और ad-hoc e-statement का शुल्क भी Nil (₹0) है। यदि आपको ad-hoc physical statement चाहिए, तो कस्टमर केयर के माध्यम से अनुरोध करने पर ₹75.00 + लागू GST शुल्क देय है।',
          href: 'https://www.jiopayments.bank.in/docs/interest-rates-and-service-charges/service-charges-effective-from-1st-february-2026.pdf',
          linkLabel: 'Jio Payments Bank Service Charges PDF (1 Feb 2026) देखें',
        },
        {
          title: 'आधिकारिक Customer Care (1800 890 7070 / we.care@jiopayments.bank.in)',
          detail:
            'jiopayments.bank.in/contact-us/ व grievance-redressal/ के अनुसार आधिकारिक टोल-फ्री हेल्पलाइन 1800 890 7070 और ईमेल we.care@jiopayments.bank.in है (शिकायत निवारण पेज पर समय: सभी दिन 9:00 AM से 9:00 PM; अकाउंट्स पेज पर round-the-clock सहायता का उल्लेख)। (ध्यान दें: हमारे पुराने डेटासेट में दर्ज 1800-889-1000 लाइव jiopayments.bank.in पर प्रकाशित नहीं है।)',
          href: 'https://www.jiopayments.bank.in/contact-us/',
          linkLabel: 'Jio Payments Bank Contact Us पेज खोलें',
        },
      ],
      accessSteps: [
        `Balance number ${bank.missedCall} को mini-statement number न मानें: jiopayments.bank.in पर कोई missed-call balance या mini-statement नंबर प्रकाशित नहीं है — 1800 890 7070 आधिकारिक टोल-फ्री कस्टमर केयर हेल्पलाइन है।`,
        'तुरंत लेनदेन इतिहास और खाता स्टेटमेंट डाउनलोड करने के लिए JioFinance App या MyJio App में अपने MPIN या biometric से लॉगिन करें।',
        'ईमेल पर स्टेटमेंट के लिए अपना पंजीकृत ईमेल जांचें — फरवरी 2026 की शुल्क सूची के अनुसार मासिक e-statement और ad-hoc e-statement निशुल्क (Nil) हैं।',
        'यदि भौतिक (physical) स्टेटमेंट चाहिए, तो आधिकारिक कस्टमर केयर 1800 890 7070 या we.care@jiopayments.bank.in पर अनुरोध करें (शुल्क ₹75.00 + लागू GST)। कभी भी OTP, MPIN या PIN साझा न करें।',
      ],
      evidenceLimits: [
        'कोई missed-call balance या mini-statement नंबर उपलब्ध नहीं है — 1800 890 7070 कस्टमर केयर हेल्पलाइन है, मिस्ड-कॉल सेवा नहीं।',
        'कोई SMS-आधारित mini statement कीवर्ड या पुल नंबर उपलब्ध नहीं है (फरवरी 2026 SOC के अनुसार SMS केवल अलर्ट हेतु हैं: प्रति माह 10 निशुल्क, उसके बाद ₹0.30/SMS)।',
        'स्टेटमेंट देखने या डाउनलोड करने के लिए कोई रिटेल Internet Banking वेब पोर्टल उपलब्ध नहीं है — स्टेटमेंट JioFinance App, MyJio App, ईमेल या कस्टमर केयर से मिलते हैं।',
        'हमारे डेटासेट में दर्ज पुराना नंबर 1800-889-1000 और डोमेन jiopaymentsbank.com लाइव jiopayments.bank.in/contact-us/ पर प्रकाशित नहीं हैं (वर्तमान आधिकारिक वेबसाइट https://www.jiopayments.bank.in/ और हेल्पलाइन 1800 890 7070 है)।',
      ],
      sources: [
        { href: 'https://www.jiopayments.bank.in/', label: 'Jio Payments Bank: आधिकारिक वेबसाइट (jiopayments.bank.in)' },
        { href: 'https://www.jiopayments.bank.in/faqs/', label: 'Jio Payments Bank: FAQs (JioFinance व MyJio App स्टेटमेंट)' },
        { href: 'https://www.jiopayments.bank.in/accounts/', label: 'Jio Payments Bank: Accounts जानकारी' },
        { href: 'https://www.jiopayments.bank.in/contact-us/', label: 'Jio Payments Bank: Contact Us (1800 890 7070, we.care@jiopayments.bank.in)' },
        { href: 'https://www.jiopayments.bank.in/grievance-redressal/', label: 'Jio Payments Bank: Grievance Redressal (9:00 AM–9:00 PM सभी दिन)' },
        { href: 'https://www.jiopayments.bank.in/docs/interest-rates-and-service-charges/service-charges-effective-from-1st-february-2026.pdf', label: 'Jio Payments Bank: Service Charges PDF (1 Feb 2026 — e-Statement फ्री, Physical ₹75+GST)' },
        { href: 'https://www.jiopayments.bank.in/docs/terms-and-conditions/jio-payments-bank-tncs/terms-conditions.pdf', label: 'Jio Payments Bank: Terms & Conditions PDF (Clause 3.6)' },
      ],
      faqs: [
        {
          q: 'Jio Payments Bank का mini statement या account statement कैसे डाउनलोड करें?',
          a: 'jiopayments.bank.in/faqs/ के अनुसार JioFinance App या MyJio App में MPIN या biometric लॉगिन करके आप किसी भी समय खाता बैलेंस देख सकते हैं और Account Statement डाउनलोड कर सकते हैं। इसके अलावा पंजीकृत ईमेल पर मासिक व ad-hoc e-statement निशुल्क मिलता है।',
        },
        {
          q: 'क्या Jio Payments Bank में मिस्ड कॉल या SMS से mini statement मिलता है?',
          a: 'नहीं। jiopayments.bank.in पर कोई missed-call या SMS mini-statement सुविधा प्रकाशित नहीं है। 1800 890 7070 कस्टमर केयर हेल्पलाइन है, और SMS सेवा केवल अलर्ट के लिए है (फरवरी 2026 शुल्क सूची: 10 निशुल्क/माह, बाद में ₹0.30/SMS)।',
        },
        {
          q: 'क्या Jio Payments Bank में रिटेल इंटरनेट बैंकिंग वेब पोर्टल से स्टेटमेंट देख सकते हैं?',
          a: 'नहीं। जांचे गए आधिकारिक स्रोतों के अनुसार Jio Payments Bank का कोई रिटेल वेब नेट बैंकिंग स्टेटमेंट पोर्टल उपलब्ध नहीं है — स्टेटमेंट JioFinance App, MyJio App, पंजीकृत ईमेल या कस्टमर केयर (1800 890 7070) से प्राप्त होते हैं।',
        },
        {
          q: 'Jio Payments Bank के e-Statement और Physical Statement का शुल्क क्या है?',
          a: '1 फरवरी 2026 से प्रभावी Schedule of Charges PDF के अनुसार पंजीकृत ईमेल पर मासिक e-statement और ad-hoc e-statement निशुल्क (Nil) हैं। कस्टमर केयर के माध्यम से ad-hoc physical statement मंगवाने पर ₹75.00 + लागू GST शुल्क लगता है।',
        },
        {
          q: 'Jio Payments Bank की आधिकारिक वेबसाइट और सही हेल्पलाइन नंबर क्या है?',
          a: 'वर्तमान आधिकारिक वेबसाइट https://www.jiopayments.bank.in/ है, टोल-फ्री हेल्पलाइन 1800 890 7070 है और ईमेल we.care@jiopayments.bank.in है (शिकायत निवारण पेज के अनुसार सभी दिन 9:00 AM से 9:00 PM; अकाउंट्स पेज पर round-the-clock सहायता का उल्लेख)। पुराना 1800-889-1000 लाइव साइट पर प्रकाशित नहीं है।',
        },
        {
          q: 'क्या Jio Payments Bank Terms & Conditions में स्टेटमेंट के बारे में क्या लिखा है?',
          a: 'Jio Payments Bank Terms & Conditions की धारा 3.6 (Clause 3.6) के अनुसार बैंक प्लेटफॉर्म पर ऑनलाइन Account Statement उपलब्ध कराता है। यदि भौतिक प्रति चाहिए, तो 1800 890 7070 पर अनुरोध कर सकते हैं।',
        },
      ],
    };
  }

  if (bank.slug === 'karnataka-grameena') {
    // Official public sources verified 2026-12-13 (balcheck-wave6b-verified-20261213.json):
    // - https://karnatakagb.bank.in/tech-products/mobile-banking (KGB Connect app Android com.npst.kagbconnect / iOS id6740229179: Mini Statement & Balance enquiry; FAQ_Mobile_Banking_190925.pdf post 23.09.2025 migration)
    // - https://karnatakagb.bank.in/ebanking-services/call-centre (24x7x365 IVR Services: Mini Statement on 1800 103 8210 / 1800 102 5250, 1 Kannada / 2 English; Agent Mon-Sat 8AM-8PM; also 1800 890 6766)
    // - https://karnatakagb.bank.in/tech-products/internet-banking (Enquiry: Mini Statement, Balance enquiry, Download account statement; branch form reg)
    // - https://karnatakagb.bank.in/tech-products/selfie-account (DiGi KAGB e-Passbook Passbook tab: latest 10 transactions + More button)
    // - https://karnatakagb.bank.in/banking-proserv/commission-services-charges & service-charges-2026.pdf (w.e.f. 02.04.2026 Item 53: BC Agents Mini Statement Nil at KaGB BCAs, Rs 6+GST other bank BCAs non-BSBD / Nil BSBD)
    // - https://karnatakagb.bank.in/banking-proserv/savings-account, ebanking-services/statements, tech-products/atm-cards
    // - https://karnatakagb.bank.in/ebanking-services/balance-enquiry (9015800700 balance enquiry only, requires SMSREG)
    return {
      slug: 'karnataka-grameena',
      checkedOn: '2026-12-13',
      description:
        'KaGB Mini Statement (karnatakagb.bank.in): KGB Connect ऐप, 24×7 IVR 1800 103 8210, Net Banking, DiGi KAGB (10 txns) व BC। 9015800700 केवल बैलेंस।',
      quickAnswer: `Karnataka Grameena Bank (KaGB) के लिए karnatakagb.bank.in पर कोई dedicated mini-statement missed-call number verified नहीं है। Balance number ${bank.missedCall} को mini-statement number न मानें — आधिकारिक balance-enquiry पेज के अनुसार 9015800700 केवल Balance Enquiry के लिए है (SMSREG आवश्यक)। सत्यापित आधिकारिक विकल्प: KGB Connect ऐप, 24×7×365 IVR (1800 103 8210 / 1800 102 5250), Internet Banking (Enquiry), DiGi KAGB ऐप (Passbook टैब — नवीनतम 10 लेन-देन), BC Agents (KaGB BCAs पर Nil), ATM और Passbook / e-Statement।`,
      officialChannelsHeading: 'KaGB Mini Statement के सत्यापित आधिकारिक तरीके (karnatakagb.bank.in)',
      officialChannelsIntro:
        '2026-12-13 को karnatakagb.bank.in के आधिकारिक पेजों और 02.04.2026 की सेवा शुल्क सूची से सत्यापित mini statement माध्यम:',
      officialChannels: [
        {
          title: 'KGB Connect Mobile Banking App (Android व iOS)',
          detail:
            'karnatakagb.bank.in/tech-products/mobile-banking पर KGB Connect ऐप (Android: com.npst.kagbconnect, iOS: id6740229179) की सुविधाओं में "Mini Statement" और "Balance enquiry" स्पष्ट रूप से सूचीबद्ध हैं। विलय FAQ (19.09.2025) के अनुसार तकनीकी माइग्रेशन (23.09.2025) के बाद के लेन-देन ऐप स्टेटमेंट में उपलब्ध हैं।',
          href: 'https://karnatakagb.bank.in/tech-products/mobile-banking',
          linkLabel: 'KaGB KGB Connect Mobile Banking पेज देखें',
        },
        {
          title: '24×7×365 IVR और Customer Call Centre (1800 103 8210 / 1800 102 5250)',
          detail:
            'karnatakagb.bank.in/ebanking-services/call-centre पर टोल-फ्री नंबर 1800 103 8210 और 1800 102 5250 की "24x7x365 IVR Services" में "Mini Statement" सूचीबद्ध है (भाषा: 1 कन्नड़, 2 अंग्रेज़ी)। Statement of Account / Transaction Details के लिए एजेंट सहायता सोम–शनि 8:00 AM से 8:00 PM (रविवार, 2रे व 4थे शनिवार व सरकारी छुट्टियों को बंद)। अन्य टोल-फ्री: 1800 890 6766।',
          href: 'https://karnatakagb.bank.in/ebanking-services/call-centre',
          linkLabel: 'KaGB Call Centre व 24×7 IVR पेज देखें',
        },
        {
          title: 'Internet Banking (Enquiry अनुभाग) और DiGi KAGB (e-Passbook — 10 लेन-देन)',
          detail:
            'karnatakagb.bank.in/tech-products/internet-banking के Enquiry अनुभाग में Mini Statement, Balance enquiry व Download account statement सूचीबद्ध हैं (पंजीकरण शाखा फॉर्म से)। साथ ही DiGi KAGB ऐप (selfie-account पेज) के Passbook टैब में पास शीट खुलती है, जो शुरुआत में नवीनतम 10 लेन-देन (latest 10 transactions) और "More" बटन से पुराने लेन-देन दिखाती है।',
          href: 'https://karnatakagb.bank.in/tech-products/selfie-account',
          linkLabel: 'KaGB DiGi KAGB e-Passbook जानकारी देखें',
        },
        {
          title: 'BC Agents (Bank Mitra), ATM और Passbook / e-Statement',
          detail:
            '02.04.2026 से प्रभावी सेवा शुल्क सूची (Item 53) के अनुसार KaGB BCAs पर Non-Financial Mini Statement शुल्क Nil है (अन्य बैंक BCAs पर गैर-BSBD खातों के लिए ₹6 + GST; BSBD के लिए Nil)। इसके अलावा ATM (KAGB व Canara ATMs पर Metro में 3 / Non-Metro में 5 निशुल्क लेन-देन), भौतिक पासबुक (पहली पासबुक निशुल्क; प्रतिमाह पहला पास शीट सेट निशुल्क) और शाखा से ईमेल e-statement पंजीकरण उपलब्ध है।',
          href: 'https://karnatakagb.bank.in/public/download-files/service-charges-2026.pdf',
          linkLabel: 'KaGB Service Charges PDF (02.04.2026) देखें',
        },
      ],
      accessSteps: [
        `Balance number ${bank.missedCall} को mini-statement number न मानें: karnatakagb.bank.in/ebanking-services/balance-enquiry के अनुसार 9015800700 केवल Balance Enquiry (SMSREG पंजीकरण आवश्यक) के लिए है, mini statement के लिए नहीं।`,
        'मोबाइल ऐप से तुरंत mini statement देखने के लिए आधिकारिक KGB Connect ऐप या DiGi KAGB ऐप (Passbook टैब: नवीनतम 10 लेन-देन + More बटन) का उपयोग करें।',
        'फोन से 24×7×365 IVR Mini Statement के लिए टोल-फ्री 1800 103 8210 या 1800 102 5250 पर कॉल करें (1 कन्नड़, 2 अंग्रेज़ी), या Internet Banking के Enquiry अनुभाग में लॉगिन करें।',
        'ऑफलाइन विकल्प के लिए KaGB BC Agent (Bank Mitra — KaGB BCA पर Nil शुल्क), ATM या शाखा Passbook / ईमेल e-statement का उपयोग करें। कभी भी OTP, PIN या पासवर्ड साझा न करें।',
      ],
      evidenceLimits: [
        'Mini Statement के लिए कोई missed-call नंबर प्रकाशित नहीं है — 9015800700 आधिकारिक balance-enquiry पेज पर केवल Balance Enquiry के लिए दर्ज है।',
        'Mini Statement के लिए कोई SMS बैंकिंग कीवर्ड या शॉर्टकोड karnatakagb.bank.in पर प्रकाशित नहीं है।',
        'KGB Connect ऐप या 24×7 IVR mini statement में दिखने वाले लेनदेन की सटीक संख्या प्रकाशित नहीं है (केवल DiGi KAGB स्पष्ट रूप से "latest 10 transaction" बताता है)।',
      ],
      sources: [
        { href: 'https://karnatakagb.bank.in/tech-products/mobile-banking', label: 'KaGB: KGB Connect Mobile Banking (Mini Statement)' },
        { href: 'https://karnatakagb.bank.in/public/download-files/FAQ_Mobile_Banking_190925.pdf', label: 'KaGB: Mobile Banking FAQ PDF (23.09.2025 माइग्रेशन संदर्भ)' },
        { href: 'https://karnatakagb.bank.in/ebanking-services/call-centre', label: 'KaGB: 24×7×365 IVR व Call Centre (1800 103 8210 / 1800 102 5250)' },
        { href: 'https://karnatakagb.bank.in/tech-products/internet-banking', label: 'KaGB: Internet Banking (Enquiry: Mini Statement)' },
        { href: 'https://karnatakagb.bank.in/tech-products/selfie-account', label: 'KaGB: DiGi KAGB e-Passbook (नवीनतम 10 लेन-देन)' },
        { href: 'https://karnatakagb.bank.in/banking-proserv/commission-services-charges', label: 'KaGB: Commission & Service Charges' },
        { href: 'https://karnatakagb.bank.in/public/download-files/service-charges-2026.pdf', label: 'KaGB: Service Charges PDF (w.e.f. 02.04.2026, Item 53 BCA शुल्क)' },
        { href: 'https://karnatakagb.bank.in/ebanking-services/balance-enquiry', label: 'KaGB: Balance Enquiry (9015800700 — केवल बैलेंस)' },
      ],
      faqs: [
        {
          q: 'Karnataka Grameena Bank (KaGB) mini statement देखने के सत्यापित तरीके कौन-से हैं?',
          a: '2026-12-13 को जांचे गए आधिकारिक karnatakagb.bank.in स्रोतों के अनुसार आप KGB Connect ऐप, 24×7×365 IVR (1800 103 8210 / 1800 102 5250), Internet Banking (Enquiry अनुभाग), DiGi KAGB ऐप (Passbook टैब — नवीनतम 10 लेन-देन), BC Agents (Bank Mitra), ATM और Passbook / e-Statement से mini statement प्राप्त कर सकते हैं।',
        },
        {
          q: 'क्या 9015800700 पर मिस्ड कॉल या किसी SMS कीवर्ड से KaGB mini statement मिलता है?',
          a: 'नहीं। karnatakagb.bank.in/ebanking-services/balance-enquiry के अनुसार 9015800700 केवल Balance Enquiry के लिए है (SMS Alert पंजीकरण SMSREG आवश्यक)। Mini statement के लिए कोई missed-call नंबर या SMS कीवर्ड प्रकाशित नहीं है।',
        },
        {
          q: '24×7 IVR से KaGB Mini Statement कैसे सुनें?',
          a: 'karnatakagb.bank.in/ebanking-services/call-centre के अनुसार टोल-फ्री नंबर 1800 103 8210 या 1800 102 5250 पर कॉल करें (भाषा: 1 कन्नड़, 2 अंग्रेज़ी) — 24×7×365 IVR सेवाओं में Mini Statement शामिल है। एजेंट सहायता सोम–शनि 8:00 AM से 8:00 PM उपलब्ध है।',
        },
        {
          q: 'DiGi KAGB ऐप में कितने लेन-देन दिखते हैं?',
          a: 'karnatakagb.bank.in/tech-products/selfie-account के अनुसार DiGi KAGB ऐप के Passbook टैब में पास शीट शुरुआत में नवीनतम 10 लेन-देन (latest 10 transactions) दिखाती है, और पुराने लेन-देन देखने के लिए "More" बटन दिया गया है। KGB Connect व IVR में सटीक संख्या प्रकाशित नहीं है।',
        },
        {
          q: 'BC Agent (Bank Mitra) से KaGB Mini Statement लेने पर कितना शुल्क लगता है?',
          a: '02.04.2026 से प्रभावी सेवा शुल्क सूची (Item 53) के अनुसार KaGB के अपने BCAs पर Non-Financial Mini Statement शुल्क Nil (₹0) है। अन्य बैंक BCAs पर गैर-BSBD खातों के लिए ₹6 + GST शुल्क है (BSBD खातों के लिए Nil)।',
        },
        {
          q: 'KaGB के आधिकारिक टोल-फ्री हेल्पलाइन नंबर क्या हैं?',
          a: 'karnatakagb.bank.in पर आधिकारिक टोल-फ्री नंबर 1800 102 5250, 1800 103 8210 और 1800 890 6766 प्रकाशित हैं। कॉल पर कभी भी OTP, ATM PIN या पासवर्ड साझा न करें।',
        },
      ],
    };
  }

  if (bank.slug === 'up-gramin') {
    // Official public sources verified 2026-12-13 (balcheck-wave3-verified-20261213.json):
    // - https://upgb.bank.in/internet-banking.php ('Mini Statement' and 'Account Statement' explicitly listed)
    // - https://ibanking.upgb.bank.in/ (UPGB Internet Banking portal)
    // - https://upgb.bank.in/mobile-banking.php (UPGB M-Tarang Mobile Banking)
    // - https://upgb.bank.in/faq.php (Q14: M-Tarang 'balance check, mini statement, etc.'; Q30: passbook/ATM)
    // - https://upgb.bank.in/Miss-Call-Facility.php (9986454440 is balance-only: last 4 digits + current balance, NOT mini statement)
    // - https://upgb.bank.in/sms-alert.php (transaction SMS alerts only, NOT pull-based SMS mini statement commands)
    // - https://upgb.bank.in/ATM.php (UPGB ATMs)
    // - https://upgb.bank.in/contact_upgb.php (Toll-Free 1800-180-0225 / 1800-102-0304)
    // Critical evidence limits:
    // - NO dedicated missed-call number for Mini Statement (9986454440 is balance-only).
    // - NO SMS keyword/shortcode for Mini Statement.
    // - WhatsApp Banking is NOT available (confirmed absent across upgb.bank.in).
    // - Exact number of transactions shown in M-Tarang / Internet Banking mini statement is NOT published.
    return {
      slug: 'up-gramin',
      checkedOn: '2026-12-13',
      description:
        'UPGB Mini Statement: आधिकारिक Internet Banking (ibanking.upgb.bank.in), M-Tarang ऐप व ATM/Passbook। 9986454440 केवल बैलेंस के लिए है।',
      quickAnswer: `Uttar Pradesh Gramin Bank (UPGB) के लिए upgb.bank.in पर कोई dedicated mini-statement missed-call number verified नहीं है। Balance number ${bank.missedCall} को mini-statement number न मानें — आधिकारिक Miss-Call-Facility.php पेज के अनुसार 9986454440 केवल Account Balance (खाते के अंतिम 4 अंक व वर्तमान बैलेंस) बताता है, mini statement नहीं। सत्यापित आधिकारिक विकल्प: UPGB Internet Banking (ibanking.upgb.bank.in), UPGB M-Tarang Mobile Banking और UPGB ATM / Passbook। UPGB में WhatsApp Banking उपलब्ध नहीं है।`,
      officialChannelsHeading: 'UPGB Mini Statement के सत्यापित आधिकारिक तरीके (upgb.bank.in)',
      officialChannelsIntro:
        '2026-12-13 को upgb.bank.in और ibanking.upgb.bank.in के आधिकारिक पेजों से सत्यापित mini statement माध्यम:',
      officialChannels: [
        {
          title: 'UPGB Internet Banking (ibanking.upgb.bank.in)',
          detail:
            'आधिकारिक Internet Banking जानकारी पेज (upgb.bank.in/internet-banking.php) पर "Mini Statement" और "Account Statement" सेवाएँ स्पष्ट रूप से सूचीबद्ध हैं। पंजीकृत ग्राहक आधिकारिक पोर्टल ibanking.upgb.bank.in पर लॉगिन करके mini statement देख सकते हैं।',
          href: 'https://ibanking.upgb.bank.in/',
          linkLabel: 'UPGB Internet Banking पोर्टल (ibanking.upgb.bank.in) खोलें',
        },
        {
          title: 'UPGB M-Tarang Mobile Banking ऐप',
          detail:
            'आधिकारिक FAQ (upgb.bank.in/faq.php, Q14) में UPGB M-Tarang मोबाइल बैंकिंग ऐप की सुविधाओं में "balance check, mini statement, etc." स्पष्ट रूप से दर्ज है। ऐप विवरण व पंजीकरण जानकारी upgb.bank.in/mobile-banking.php पर देखें।',
          href: 'https://upgb.bank.in/mobile-banking.php',
          linkLabel: 'UPGB M-Tarang Mobile Banking पेज देखें',
        },
        {
          title: 'UPGB ATM और Passbook',
          detail:
            'upgb.bank.in/ATM.php पर UPGB ATM नेटवर्क की जानकारी है और आधिकारिक FAQ (upgb.bank.in/faq.php, Q30) में लेनदेन विवरण देखने के लिए ATM व Passbook का उल्लेख किया गया है। सहायता के लिए टोल-फ्री 1800-180-0225 या 1800-102-0304 पर संपर्क करें।',
          href: 'https://upgb.bank.in/ATM.php',
          linkLabel: 'UPGB ATM जानकारी पेज देखें',
        },
      ],
      accessSteps: [
        `Balance number ${bank.missedCall} को mini-statement number न मानें: upgb.bank.in/Miss-Call-Facility.php के अनुसार 9986454440 केवल खाते के अंतिम 4 अंक व वर्तमान बैलेंस बताता है, mini statement नहीं। किसी तीसरे पक्ष के SMS कीवर्ड या फर्जी WhatsApp नंबर का उपयोग न करें।`,
        'ऑनलाइन mini statement या account statement देखने के लिए आधिकारिक UPGB Internet Banking पोर्टल (ibanking.upgb.bank.in) में लॉगिन करें (upgb.bank.in/internet-banking.php पर Mini Statement व Account Statement सूचीबद्ध हैं)।',
        'मोबाइल से mini statement देखने के लिए आधिकारिक UPGB M-Tarang ऐप (upgb.bank.in/mobile-banking.php; faq.php Q14) का उपयोग करें, या ऑफलाइन विकल्प के लिए नजदीकी UPGB ATM / शाखा Passbook (upgb.bank.in/ATM.php; faq.php Q30) का उपयोग करें।',
        'यदि Internet Banking या M-Tarang सक्रिय नहीं है, तो अपनी शाखा या आधिकारिक टोल-फ्री हेल्पलाइन 1800-180-0225 / 1800-102-0304 (upgb.bank.in/contact_upgb.php) से सहायता लें। OTP, PIN, CVV या पासवर्ड किसी से साझा न करें।',
      ],
      evidenceLimits: [
        'Mini Statement के लिए कोई समर्पित missed-call नंबर प्रकाशित नहीं है — upgb.bank.in/Miss-Call-Facility.php पर 9986454440 केवल Account Balance (खाते के अंतिम 4 अंक व वर्तमान बैलेंस) के लिए दर्ज है।',
        'Mini Statement के लिए कोई SMS कीवर्ड या शॉर्टकोड प्रकाशित नहीं है — upgb.bank.in/sms-alert.php केवल लेनदेन के SMS अलर्ट के बारे में है, pull-based SMS mini statement कमांड के बारे में नहीं।',
        'UPGB का कोई आधिकारिक WhatsApp Banking चैनल उपलब्ध नहीं है (upgb.bank.in के सभी पेजों पर अनुपस्थित पाया गया)।',
        'UPGB M-Tarang या Internet Banking के mini statement में दिखने वाले लेनदेन की सटीक संख्या (exact transaction count) आधिकारिक स्रोतों में प्रकाशित नहीं है।',
      ],
      sources: [
        { href: 'https://upgb.bank.in/internet-banking.php', label: 'UPGB: Internet Banking (Mini Statement व Account Statement सूची)' },
        { href: 'https://ibanking.upgb.bank.in/', label: 'UPGB: आधिकारिक Internet Banking पोर्टल (ibanking.upgb.bank.in)' },
        { href: 'https://upgb.bank.in/mobile-banking.php', label: 'UPGB: M-Tarang Mobile Banking पेज' },
        { href: 'https://upgb.bank.in/faq.php', label: 'UPGB: आधिकारिक FAQ (Q14 M-Tarang Mini Statement, Q30 ATM/Passbook)' },
        { href: 'https://upgb.bank.in/Miss-Call-Facility.php', label: 'UPGB: Miss Call Facility (9986454440 — केवल Account Balance)' },
        { href: 'https://upgb.bank.in/sms-alert.php', label: 'UPGB: SMS Alert सेवा (केवल ट्रांज़ैक्शन अलर्ट)' },
        { href: 'https://upgb.bank.in/ATM.php', label: 'UPGB: ATM जानकारी पेज' },
        { href: 'https://upgb.bank.in/contact_upgb.php', label: 'UPGB: Contact Us (टोल-फ्री 1800-180-0225 / 1800-102-0304)' },
      ],
      faqs: [
        {
          q: 'Uttar Pradesh Gramin Bank (UPGB) mini statement देखने के आधिकारिक सत्यापित तरीके क्या हैं?',
          a: '2026-12-13 को जांचे गए आधिकारिक स्रोतों के अनुसार UPGB mini statement तीन सत्यापित तरीकों से देखा जा सकता है: (1) UPGB Internet Banking (ibanking.upgb.bank.in; upgb.bank.in/internet-banking.php पर Mini Statement व Account Statement दर्ज), (2) UPGB M-Tarang Mobile Banking ऐप (faq.php Q14), और (3) UPGB ATM व Passbook (ATM.php व faq.php Q30)।',
        },
        {
          q: 'क्या 9986454440 पर मिस्ड कॉल देकर UPGB का mini statement मिलता है?',
          a: 'नहीं। upgb.bank.in/Miss-Call-Facility.php के अनुसार 9986454440 केवल Account Balance (खाते के अंतिम 4 अंक व वर्तमान बैलेंस) जानने के लिए है, mini statement के लिए नहीं। UPGB का कोई समर्पित mini-statement missed-call नंबर प्रकाशित नहीं है।',
        },
        {
          q: 'क्या UPGB में SMS कीवर्ड या WhatsApp Banking से mini statement मिलता है?',
          a: 'नहीं। upgb.bank.in/sms-alert.php केवल लेनदेन के SMS अलर्ट के लिए है — mini statement के लिए कोई SMS कीवर्ड या शॉर्टकोड प्रकाशित नहीं है। साथ ही upgb.bank.in पर कोई आधिकारिक WhatsApp Banking चैनल उपलब्ध नहीं है।',
        },
        {
          q: 'UPGB M-Tarang या Internet Banking mini statement में कितने लेनदेन दिखते हैं?',
          a: 'जांचे गए आधिकारिक UPGB स्रोतों (internet-banking.php, mobile-banking.php, faq.php) में mini statement में दिखने वाले लेनदेन की सटीक संख्या प्रकाशित नहीं है। हम किसी तय संख्या का अनुमान नहीं लगाते — पूरा विवरण देखने के लिए Internet Banking में Account Statement या शाखा Passbook देखें।',
        },
        {
          q: 'UPGB Internet Banking और M-Tarang में mini statement न दिखे तो क्या करें?',
          a: 'सुनिश्चित करें कि आपकी Internet Banking या M-Tarang सेवा खाते में सक्रिय है। किसी भी तकनीकी समस्या या सेवा सक्रियण के लिए अपनी UPGB शाखा या आधिकारिक टोल-फ्री हेल्पलाइन 1800-180-0225 / 1800-102-0304 (upgb.bank.in/contact_upgb.php) से संपर्क करें।',
        },
        {
          q: 'UPGB के आधिकारिक टोल-फ्री Customer Care नंबर क्या हैं?',
          a: 'upgb.bank.in/contact_upgb.php के अनुसार UPGB के आधिकारिक टोल-फ्री हेल्पलाइन नंबर 1800-180-0225 और 1800-102-0304 हैं। कॉल पर कभी भी OTP, ATM PIN, MPIN या पासवर्ड साझा न करें।',
        },
      ],
    };
  }

  if (bank.slug === 'bob') {
    // Official public sources verified (banks.ts 2026-09-18 + mobile-registration Wave 5a 2026-12-13):
    // - https://bankofbaroda.bank.in/digital-products/other-digital-services/phone-banking/missed-call-service
    //   (Dedicated mini statement missed-call number: 9966066621; separate balance enquiry number: 9966066511)
    // - https://bobworld.bankofbaroda.bank.in/ (bob World Mobile Banking app)
    // - https://bobibanking.bankofbaroda.bank.in/ (Baroda Connect / bob World Internet)
    // - https://bankofbaroda.bank.in/contact-us (Toll-Free 1800 5000 / 1800 5700; dataset fallback 1800-258-4435)
    // Evidence limits:
    // - Exact transaction count returned on 9966066621 is NOT documented in our verified record (do NOT claim a numeric count).
    return {
      slug: 'bob',
      checkedOn: '2026-12-13',
      description:
        'Bank of Baroda (BoB) Mini Statement Number 9966066621। bankofbaroda.bank.in पर सत्यापित मिस्ड कॉल, bob World ऐप व Baroda Connect विवरण।',
      quickAnswer:
        'Bank of Baroda (BoB) की आधिकारिक Missed Call Service सूची (bankofbaroda.bank.in) के अनुसार समर्पित Mini Statement नंबर 9966066621 है, जबकि बैलेंस पूछताछ का नंबर अलग (9966066511) है। अपने खाते में पंजीकृत मोबाइल से 9966066621 पर मिस्ड कॉल दें; सेवा सक्रिय होने पर SMS में हाल के लेनदेन का विवरण मिल सकता है। विस्तृत तारीख-वार या PDF स्टेटमेंट के लिए bob World ऐप या bob World Internet (Baroda Connect) उपयोग करें।',
      officialChannelsHeading: 'Bank of Baroda Mini Statement के सत्यापित आधिकारिक माध्यम (bankofbaroda.bank.in)',
      officialChannelsIntro:
        'Bank of Baroda में बैलेंस चेक और मिनी स्टेटमेंट के लिए अलग-अलग आधिकारिक मिस्ड-कॉल नंबर व डिजिटल चैनल प्रकाशित हैं:',
      officialChannels: [
        {
          title: 'समर्पित मिस्ड कॉल Mini Statement — 9966066621',
          detail:
            'bankofbaroda.bank.in के Phone Banking / Missed Call Service पेज पर 9966066621 को Mini Statement के लिए और 9966066511 को Account Balance Enquiry के लिए अलग-अलग दर्ज किया गया है। यह सुविधा केवल खाते में पंजीकृत मोबाइल नंबर (RMN) से कॉल करने पर काम करती है।',
          href: 'https://bankofbaroda.bank.in/digital-products/other-digital-services/phone-banking/missed-call-service',
          linkLabel: 'BoB: Missed Call Service आधिकारिक पेज देखें',
        },
        {
          title: 'bob World मोबाइल ऐप व bob World Internet (Baroda Connect)',
          detail:
            'यदि आपको अधिक पुरानी एंट्री, विशिष्ट तारीखों का चयन या डाउनलोड करने योग्य PDF खाता विवरण चाहिए, तो आधिकारिक bob World ऐप (bobworld.bankofbaroda.bank.in) या इंटरनेट बैंकिंग पोर्टल (bobibanking.bankofbaroda.bank.in) का उपयोग करें।',
          href: 'https://bobworld.bankofbaroda.bank.in/',
          linkLabel: 'bob World आधिकारिक पोर्टल देखें',
        },
        {
          title: 'आधिकारिक टोल-फ्री हेल्पलाइन (1800 5000 / 1800 5700)',
          detail:
            'मिस्ड कॉल SMS न आने, मोबाइल नंबर पंजीकरण जांचने या किसी संदिग्ध डेबिट की रिपोर्ट के लिए bankofbaroda.bank.in/contact-us पर प्रकाशित टोल-फ्री नंबर 1800 5000 / 1800 5700 (तथा रिकॉर्ड में दर्ज 1800-258-4435) से संपर्क करें।',
          href: 'https://bankofbaroda.bank.in/contact-us',
          linkLabel: 'BoB: Contact Us पेज देखें',
        },
      ],
      accessSteps: [
        'सुनिश्चित करें कि आपका मोबाइल नंबर Bank of Baroda खाते में Home/Base Branch के माध्यम से पंजीकृत (RMN) है।',
        'पंजीकृत SIM से समर्पित BoB Mini Statement नंबर 9966066621 पर मिस्ड कॉल दें (बैलेंस नंबर 9966066511 इसके स्थान पर न मिलाएँ)।',
        'कॉल अपने आप कटने के बाद बैंक के SMS का इंतज़ार करें और हाल की डेबिट/क्रेडिट एंट्री की जांच करें।',
        'पूर्ण मासिक स्टेटमेंट या PDF के लिए bob World ऐप, bobibanking.bankofbaroda.bank.in या नजदीकी BoB ATM/शाखा पासबुक का उपयोग करें। सहायता के लिए 1800 5000, 1800 5700 या 1800-258-4435 पर कॉल करें।',
      ],
      evidenceLimits: [
        '9966066621 से मिलने वाले SMS में लेनदेन की सटीक संख्या (exact transaction count) हमारे सत्यापित रिकॉर्ड में दर्ज नहीं है — हम किसी अनुमानित संख्या का दावा नहीं करते।',
        'मिस्ड कॉल SMS के लिए बैंक के वर्तमान उपयोग नियम, दैनिक सीमा या टेलीकॉम शुल्क bankofbaroda.bank.in पर बदल सकते हैं।',
        'नए मोबाइल नंबर को खाते से जोड़ने के लिए घरेलू ग्राहकों को Home/Base Branch में KYC फॉर्म देना होता है; मिस्ड कॉल से मोबाइल नंबर लिंक नहीं होता।',
      ],
      sources: [
        {
          href: 'https://bankofbaroda.bank.in/digital-products/other-digital-services/phone-banking/missed-call-service',
          label: 'BoB: Missed Call Service (9966066621 Mini Statement / 9966066511 Balance)',
        },
        {
          href: 'https://bobworld.bankofbaroda.bank.in/',
          label: 'BoB: bob World Mobile Banking पोर्टल',
        },
        {
          href: 'https://bobibanking.bankofbaroda.bank.in/',
          label: 'BoB: bob World Internet / Baroda Connect पोर्टल',
        },
        {
          href: 'https://bankofbaroda.bank.in/contact-us',
          label: 'BoB: Contact Us (टोल-फ्री 1800 5000 / 1800 5700)',
        },
      ],
      faqs: [
        {
          q: 'Bank of Baroda (BoB) का आधिकारिक Mini Statement नंबर क्या है?',
          a: 'bankofbaroda.bank.in के Missed Call Service पेज के अनुसार BoB का समर्पित Mini Statement नंबर 9966066621 है। खाते के पंजीकृत मोबाइल नंबर से मिस्ड कॉल देकर हाल के लेनदेन का SMS प्राप्त किया जा सकता है।',
        },
        {
          q: 'क्या BoB के बैलेंस चेक नंबर 9966066511 से भी मिनी स्टेटमेंट मिलता है?',
          a: 'नहीं। Bank of Baroda दोनों सेवाओं के लिए अलग नंबर रखता है: 9966066511 केवल Balance Enquiry के लिए है, जबकि 9966066621 समर्पित Mini Statement सेवा के लिए दर्ज है।',
        },
        {
          q: 'BoB 9966066621 के मिनी स्टेटमेंट में कितने लेनदेन दिखते हैं?',
          a: 'हमारे सत्यापित रिकॉर्ड में 9966066621 के SMS की सटीक लेनदेन संख्या दर्ज नहीं है। नवीनतम एंट्री संख्या और शर्तें bankofbaroda.bank.in पर या 1800 5000 / 1800 5700 से पुष्टि करें।',
        },
        {
          q: 'BoB का पूरा PDF Account Statement कहाँ से डाउनलोड करें?',
          a: 'पूरे महीने या चुनी हुई अवधि का PDF स्टेटमेंट पाने के लिए आधिकारिक bob World मोबाइल ऐप (bobworld.bankofbaroda.bank.in), Baroda Connect इंटरनेट बैंकिंग (bobibanking.bankofbaroda.bank.in) या अपनी BoB शाखा से पासबुक अपडेट कराएँ।',
        },
        {
          q: '9966066621 पर मिस्ड कॉल के बाद SMS न आए तो क्या करें?',
          a: 'जांचें कि आपका मोबाइल नंबर BoB खाते में पंजीकृत है और SIM सक्रिय है। यदि नंबर नया है तो पहले Home Branch में Mobile Number Updation फॉर्म जमा करें, या सहायता के लिए टोल-फ्री 1800 5000 / 1800 5700 / 1800-258-4435 पर कॉल करें।',
        },
      ],
    };
  }

  if (bank.slug === 'kvb') {
    // Official public sources verified (banks.ts 2026-07-20):
    // - https://www.kvb.bank.in/ways-to-bank/missed-call-banking/
    //   (Dedicated mini statement missed-call number: 09266292665 -> last 3 transactions;
    //    separate balance enquiry number: 09266292666)
    // - https://www.kvb.co.in (official website)
    // - Customer Care: 1860-200-1913 (shared-cost 1860 line, NOT 1800 toll-free)
    return {
      slug: 'kvb',
      checkedOn: '2026-07-20',
      description:
        'Karur Vysya Bank (KVB) Mini Statement Number 09266292665 — kvb.bank.in पर सत्यापित मिस्ड कॉल से last 3 transactions व डिजिटल विकल्प।',
      quickAnswer:
        'Karur Vysya Bank (KVB) के आधिकारिक Missed Call Banking पेज (kvb.bank.in) पर समर्पित Mini Statement नंबर 09266292665 प्रकाशित है, जिससे पंजीकृत मोबाइल पर मिस्ड कॉल देकर last 3 transactions का SMS मिलता है। ध्यान दें: KVB का बैलेंस चेक नंबर अलग (09266292666) है और कस्टमर केयर नंबर 1860-200-1913 एक 1860 शुल्कीय (non-toll-free) लाइन है।',
      officialChannelsHeading: 'Karur Vysya Bank (KVB) Mini Statement के सत्यापित माध्यम (kvb.bank.in)',
      officialChannelsIntro:
        'अधिकांश बैंकों (5 लेनदेन) के विपरीत KVB की मिस्ड कॉल मिनी स्टेटमेंट सेवा last 3 transactions देती है। आधिकारिक स्रोत के अनुसार उपलब्ध विकल्प:',
      officialChannels: [
        {
          title: 'समर्पित मिस्ड कॉल Mini Statement — 09266292665 (last 3 transactions)',
          detail:
            'kvb.bank.in/ways-to-bank/missed-call-banking/ पर 09266292665 को Mini Statement (last 3 transactions) के लिए और 09266292666 को Balance Enquiry के लिए अलग-अलग प्रकाशित किया गया है। खाते से जुड़े मोबाइल से कॉल करने पर रिंग के बाद कॉल कट जाती है और SMS आता है।',
          href: 'https://www.kvb.bank.in/ways-to-bank/missed-call-banking/',
          linkLabel: 'KVB: Missed Call Banking आधिकारिक पेज देखें',
        },
        {
          title: 'आधिकारिक KVB वेबसाइट, ऐप व इंटरनेट बैंकिंग (3 से अधिक लेनदेन के लिए)',
          detail:
            'यदि आपको last 3 transactions से अधिक पुरानी एंट्री, विशिष्ट तारीखों का स्टेटमेंट या PDF रिकॉर्ड चाहिए, तो KVB की आधिकारिक वेबसाइट (kvb.co.in / kvb.bank.in), KVB DLite ऐप, इंटरनेट बैंकिंग या KVB ATM/शाखा पासबुक का उपयोग करें।',
          href: 'https://www.kvb.co.in',
          linkLabel: 'Karur Vysya Bank आधिकारिक वेबसाइट देखें',
        },
        {
          title: 'KVB कस्टमर केयर सहायता — 1860-200-1913 (1860 शेयर्ड-कॉस्ट)',
          detail:
            'मोबाइल नंबर लिंकिंग की स्थिति जांचने या अनधिकृत लेनदेन की रिपोर्ट करने के लिए 1860-200-1913 पर कॉल करें। ध्यान रखें कि 1860 नंबर 1800 की तरह निःशुल्क नहीं होता — आपके टेलीकॉम प्लान के अनुसार सामान्य कॉल दर लागू हो सकती है।',
        },
      ],
      accessSteps: [
        'जांच लें कि आप उसी मोबाइल नंबर से कॉल कर रहे हैं जो आपके Karur Vysya Bank खाते में पंजीकृत है।',
        'समर्पित KVB Mini Statement नंबर 09266292665 डायल करें और कॉल को अपने आप कटने दें (09266292666 केवल बैलेंस के लिए है)।',
        'बैंक से आए SMS में अपने खाते के last 3 transactions (तिथि और राशि सहित) का मिलान करें।',
        'यदि 3 से अधिक लेनदेन या पूरा खाता विवरण चाहिए, अथवा SMS न आए, तो kvb.co.in / आधिकारिक ऐप, ATM या कस्टमर केयर 1860-200-1913 से सहायता लें।',
      ],
      evidenceLimits: [
        'KVB की मिस्ड कॉल मिनी स्टेटमेंट सेवा केवल last 3 transactions (न कि 5) के लिए सत्यापित है — अधिक पुरानी एंट्री के लिए डिजिटल बैंकिंग या पासबुक आवश्यक है।',
        '1860-200-1913 एक 1860 (shared-cost) नंबर है, 1800 टोल-फ्री नहीं; इस पर कॉल करने पर टेलीकॉम प्लान शुल्क लागू हो सकता है।',
        'मिस्ड कॉल SMS की सटीक डिलीवरी समय-सीमा और सेवा सक्रियण की शर्तें KVB की वर्तमान नीति के अधीन हैं।',
      ],
      sources: [
        {
          href: 'https://www.kvb.bank.in/ways-to-bank/missed-call-banking/',
          label: 'KVB: Missed Call Banking (09266292665 Mini Statement — last 3 transactions / 09266292666 Balance)',
        },
        {
          href: 'https://www.kvb.co.in',
          label: 'Karur Vysya Bank आधिकारिक वेबसाइट (kvb.co.in)',
        },
      ],
      faqs: [
        {
          q: 'Karur Vysya Bank (KVB) का Mini Statement मिस्ड कॉल नंबर क्या है?',
          a: 'kvb.bank.in/ways-to-bank/missed-call-banking/ के अनुसार KVB का समर्पित Mini Statement नंबर 09266292665 है। पंजीकृत मोबाइल से मिस्ड कॉल देने पर SMS में last 3 transactions की जानकारी मिलती है।',
        },
        {
          q: 'KVB मिनी स्टेटमेंट में 5 नहीं बल्कि कितने लेनदेन आते हैं?',
          a: 'सत्यापित आधिकारिक kvb.bank.in स्रोत के अनुसार KVB के 09266292665 मिस्ड कॉल नंबर से last 3 transactions का विवरण मिलता है। पूरे महीने या अधिक एंट्री के लिए आधिकारिक ऐप, नेट बैंकिंग या शाखा स्टेटमेंट उपयोग करें।',
        },
        {
          q: 'KVB के 09266292666 और 09266292665 नंबरों में क्या अंतर है?',
          a: '09266292666 केवल Account Balance Enquiry के लिए है, जबकि 09266292665 समर्पित Mini Statement (last 3 transactions) के लिए है। दोनों नंबरों का उद्देश्य अलग है।',
        },
        {
          q: 'क्या KVB कस्टमर केयर 1860-200-1913 टोल-फ्री है?',
          a: 'नहीं। 1860 से शुरू होने वाले नंबर भारत में shared-cost श्रेणी में आते हैं, जिन पर मोबाइल ऑपरेटर के प्लान के अनुसार कॉल शुल्क लग सकता है।',
        },
        {
          q: '09266292665 पर कॉल करने के बाद SMS न मिले तो क्या करें?',
          a: 'पहले सुनिश्चित करें कि आपका मोबाइल नंबर KVB खाते में पंजीकृत है और नेटवर्क उपलब्ध है। फिर भी समस्या रहे तो kvb.co.in पर ताज़ा निर्देश जांचें या 1860-200-1913 / नजदीकी शाखा से संपर्क करें।',
        },
      ],
    };
  }

  if (bank.slug !== 'boi') return undefined;

  // Official public sources verified 2026-12-12 (wave2-official-sources-20261212.json):
  // - https://bankofindia.bank.in/ (RBI-mandated .bank.in migration notice)
  // - https://bankofindia.bank.in/boi-mobile-omni-neo-bank-app (statement download + AI BOI Seva Chatbot)
  // - Pre-Login & Post-Login BOI Mobile Banking FAQs PDFs (View User Mini Statement & mPASSBOOK PDF/email)
  // - https://bankofindia.bank.in/customer-care (Toll-Free 1800 220 229 / 1800 103 1906, 24x7 chargeable (022) - 40919191, BOI.Callcentre@bankofindia.bank.in)
  // - https://uaibconnect.bankofindia.bank.in/omnineo (confirms helplines + branch Email/Mobile update for Internet Banking)
  // - https://www.bseindia.com/xml-data/corpfiling/AttachHis/09147b0a-b389-4f9b-a994-384a7df0fc1f.pdf (Q3 FY26 BSE Investor Presentation Slide 33: WhatsApp Banking @ +91 7997987601, 26 services)
  // Critical evidence limits:
  // - /missed-call-facility, /missed-call-service, /sms-banking, /whatsapp-banking on bankofindia.bank.in return HTTP 404.
  // - Third-party/legacy missed-call numbers and SMS TRANS codes are NOT published on live bankofindia.bank.in — do NOT present them as official steps.
  return {
    slug: 'boi',
    checkedOn: '2026-12-12',
    description:
      'BOI Mini Statement: आधिकारिक BOI Mobile Omni Neo App, mPassbook PDF/email, WhatsApp +91 7997987601 व टोल-फ्री 1800 220 229। missed-call अपुष्ट।',
    quickAnswer: `Bank of India (BOI) के लिए live bankofindia.bank.in पर कोई dedicated mini-statement missed-call number verified नहीं है (/missed-call-facility और /sms-banking पेज 404 लौटाते हैं)। Balance number ${bank.missedCall} को mini-statement number न मानें। सत्यापित आधिकारिक विकल्प: BOI Mobile Omni Neo Bank App (Mini Statement व mPASSBOOK PDF/email), BOI WhatsApp Banking (+91 7997987601) और टोल-फ्री Customer Care 1800 220 229 / 1800 103 1906।`,
    unverifiedAltNote: `नोट: हमारे रिकॉर्ड में वैकल्पिक नंबर (${bank.missedCallAlt}) दर्ज है और तीसरी-पक्ष वेबसाइटों पर पुराने missed-call नंबर व SMS TRANS कोड बताए जाते हैं, लेकिन live bankofindia.bank.in पर /missed-call-facility, /missed-call-service और /sms-banking 404 लौटाते हैं — इसलिए कोई भी अप्रमाणित missed-call नंबर या SMS TRANS कोड आधिकारिक चरण के रूप में नहीं दिया गया है।`,
    officialChannelsHeading: 'BOI Mini Statement के सत्यापित आधिकारिक तरीके (bankofindia.bank.in)',
    officialChannelsIntro:
      'RBI के साइबर-सुरक्षा दिशानिर्देशों के तहत Bank of India की कॉर्पोरेट वेबसाइट https://bankofindia.bank.in/ पर माइग्रेट हो चुकी है। नीचे केवल 2026-12-12 को जांचे गए आधिकारिक स्रोतों से सत्यापित माध्यम दिए गए हैं:',
    officialChannels: [
      {
        title: 'BOI Mobile Omni Neo Bank App — Mini Statement व mPASSBOOK (PDF / Email)',
        detail:
          'आधिकारिक ऐप पेज (bankofindia.bank.in/boi-mobile-omni-neo-bank-app) के अनुसार यह ऐप Savings, Current, Term Deposits, PPF, OD और Loan खातों के स्टेटमेंट डाउनलोड तथा AI-आधारित BOI Seva Chatbot का समर्थन करता है। Pre-Login व Post-Login Mobile Banking FAQs PDF के अनुसार "View User" भी Account Balance, Account Details, Mini Statement और M-Passbook देख सकता है; किसी खाते पर क्लिक करके Mini Statement व spending pattern देख सकते हैं और mPASSBOOK से मोबाइल में PDF डाउनलोड या बैंक में पंजीकृत ईमेल पर स्टेटमेंट भेज सकते हैं।',
        href: 'https://bankofindia.bank.in/boi-mobile-omni-neo-bank-app',
        linkLabel: 'BOI Mobile Omni Neo Bank App पेज देखें',
      },
      {
        title: 'BOI WhatsApp Banking (+91 7997987601)',
        detail:
          'Bank of India की Q3 FY26 Investor Presentation (21.01.2026, BSE फाइलिंग, Slide 33) के अनुसार आधिकारिक WhatsApp Banking नंबर +91 7997987601 पर दैनिक बैंकिंग आवश्यकताओं के लिए 26 सेवाएँ उपलब्ध बताई गई हैं। (ध्यान दें: bankofindia.bank.in पर सटीक मेन्यू कीवर्ड सूची प्रकाशित नहीं है।)',
        href: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/09147b0a-b389-4f9b-a994-384a7df0fc1f.pdf',
        linkLabel: 'BOI Q3 FY26 BSE Investor Presentation (PDF)',
      },
      {
        title: 'BOI Omni Neo Online Banking व आधिकारिक Customer Care',
        detail:
          'bankofindia.bank.in/customer-care और uaibconnect.bankofindia.bank.in/omnineo पर आधिकारिक टोल-फ्री हेल्पलाइन 1800 220 229 व 1800 103 1906, 24×7 chargeable नंबर (022) - 40919191 और ईमेल BOI.Callcentre@bankofindia.bank.in प्रकाशित हैं। Omni Neo Online Banking सक्रिय करने के लिए नजदीकी शाखा में मोबाइल नंबर व ईमेल आईडी अपडेट कराना आवश्यक बताया गया है।',
        href: 'https://bankofindia.bank.in/customer-care',
        linkLabel: 'BOI आधिकारिक Customer Care पेज देखें',
      },
    ],
    accessSteps: [
      `अपुष्ट missed-call या SMS TRANS कोड का उपयोग न करें: live bankofindia.bank.in पर /missed-call-facility और /sms-banking 404 लौटाते हैं। Balance number ${bank.missedCall} को mini-statement number न मानें।`,
      'BOI Mobile Omni Neo Bank App (bankofindia.bank.in/boi-mobile-omni-neo-bank-app) में View User या Financial User के रूप में लॉगिन करके संबंधित खाते पर क्लिक करें — आधिकारिक FAQs के अनुसार वहीं से Mini Statement देखा जा सकता है और mPASSBOOK से PDF डाउनलोड या पंजीकृत ईमेल पर स्टेटमेंट भेजा जा सकता है।',
      'वैकल्पिक डिजिटल चैनल के लिए आधिकारिक BOI WhatsApp Banking (+91 7997987601, BSE Q3 FY26 फाइलिंग में 26 सेवाएँ दर्ज) या BOI Omni Neo Online Banking (uaibconnect.bankofindia.bank.in/omnineo; सक्रियण के लिए नजदीकी शाखा में मोबाइल/ईमेल अपडेट कराएं) जांचें।',
      'किसी भी समस्या या वर्तमान प्रक्रिया की पुष्टि के लिए आधिकारिक टोल-फ्री हेल्पलाइन 1800 220 229 या 1800 103 1906 (या 24×7 chargeable (022) - 40919191) पर संपर्क करें। OTP, PIN, CVV या पासवर्ड किसी से साझा न करें।',
    ],
    evidenceLimits: [
      'Live bankofindia.bank.in पर /missed-call-facility, /missed-call-service, /sms-banking और /whatsapp-banking पेज HTTP 404 लौटाते हैं।',
      'तीसरे पक्ष की वेबसाइटों पर बताए जाने वाले पुराने/परस्पर-विरोधी missed-call नंबर और SMS TRANS कोड live bankofindia.bank.in पेजों या आधिकारिक FAQs में प्रकाशित नहीं मिले — इसलिए उन्हें आधिकारिक चरण के रूप में नहीं दिया गया है।',
      'BOI WhatsApp Banking (+91 7997987601) BOI की Q3 FY26 BSE Investor Presentation में सत्यापित है, हालांकि इसके मेन्यू कीवर्ड (जैसे "Mini Statement") live bankofindia.bank.in पर अलग से सूचीबद्ध नहीं हैं।',
      'जांचे गए आधिकारिक स्रोतों में mini statement के लिए कोई तय लेनदेन संख्या (exact transaction count), शुल्क (fee) या लगने वाला समय (turnaround time) प्रकाशित नहीं है।',
    ],
    sources: [
      {
        href: 'https://bankofindia.bank.in/',
        label: 'BOI: आधिकारिक वेबसाइट (.bank.in RBI माइग्रेशन नोटिस)',
      },
      {
        href: 'https://bankofindia.bank.in/boi-mobile-omni-neo-bank-app',
        label: 'BOI: Mobile Omni Neo Bank App (स्टेटमेंट डाउनलोड व BOI Seva Chatbot)',
      },
      {
        href: 'https://bankofindia.bank.in/documents/20121/1725409/BOI-Mobile-Banking-Pre-login-FAQs.pdf/4ab8481e-3127-149f-438d-f8a3bad18493?t=1670403462333',
        label: 'BOI: Mobile Banking Pre-Login FAQs PDF (View User: Mini Statement व M-Passbook)',
      },
      {
        href: 'https://bankofindia.bank.in/documents/20121/1725409/BOI-Mobile-Banking-Post-Login-FAQs.pdf/209b6e00-3da8-953f-5fb1-3fdeca40f013?t=1670403461472',
        label: 'BOI: Mobile Banking Post-Login FAQs PDF (Mini Statement व mPASSBOOK PDF/Email)',
      },
      {
        href: 'https://bankofindia.bank.in/customer-care',
        label: 'BOI: Customer Care (1800 220 229, 1800 103 1906, (022) - 40919191)',
      },
      {
        href: 'https://uaibconnect.bankofindia.bank.in/omnineo',
        label: 'BOI: Omni Neo Online Banking (हेल्पलाइन व शाखा मोबाइल/ईमेल अपडेट नोटिस)',
      },
      {
        href: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/09147b0a-b389-4f9b-a994-384a7df0fc1f.pdf',
        label: 'BOI: Q3 FY26 BSE Investor Presentation (Slide 33: WhatsApp Banking +91 7997987601)',
      },
    ],
    faqs: [
      {
        q: 'Bank of India (BOI) mini statement देखने के आधिकारिक सत्यापित तरीके क्या हैं?',
        a: '2026-12-12 को जांचे गए आधिकारिक स्रोतों के अनुसार BOI Mobile Omni Neo Bank App (View User या Financial User लॉगिन, किसी खाते पर क्लिक करके Mini Statement व mPASSBOOK PDF/email) सत्यापित आधिकारिक विकल्प है। इसके अलावा BOI की Q3 FY26 BSE फाइलिंग में WhatsApp Banking (+91 7997987601) और bankofindia.bank.in/customer-care पर टोल-फ्री 1800 220 229 / 1800 103 1906 प्रकाशित हैं।',
      },
      {
        q: 'क्या BOI का कोई आधिकारिक mini statement missed-call नंबर या SMS TRANS कोड है?',
        a: 'नहीं, live bankofindia.bank.in पर /missed-call-facility, /missed-call-service और /sms-banking पेज 404 लौटाते हैं। तीसरे पक्ष की वेबसाइटों पर दिए पुराने missed-call नंबर या SMS TRANS कोड आधिकारिक बैंक पेजों/FAQs में प्रकाशित नहीं मिले, इसलिए हम उन्हें आधिकारिक प्रक्रिया के रूप में प्रस्तुत नहीं करते।',
      },
      {
        q: 'BOI Mobile Omni Neo Bank App और mPASSBOOK से स्टेटमेंट कैसे मिलता है?',
        a: 'आधिकारिक Pre-Login व Post-Login FAQs PDF के अनुसार View User भी Account Balance, Mini Statement और M-Passbook देख सकता है। किसी खाते पर क्लिक करके Mini Statement व spending pattern देखा जा सकता है, और mPASSBOOK में मोबाइल पर PDF डाउनलोड करने तथा बैंक में पंजीकृत ईमेल पर स्टेटमेंट भेजने का विकल्प दिया गया है।',
      },
      {
        q: 'BOI WhatsApp Banking का आधिकारिक नंबर क्या है?',
        a: 'Bank of India की Q3 FY26 Investor Presentation (21.01.2026, BSE फाइलिंग, Slide 33) में आधिकारिक WhatsApp Banking नंबर +91 7997987601 (26 दैनिक बैंकिंग सेवाएँ) प्रकाशित है। चूंकि live bankofindia.bank.in/whatsapp-banking 404 लौटाता है, इसलिए सटीक मेन्यू कीवर्ड सूची साइट पर उपलब्ध नहीं है।',
      },
      {
        q: 'BOI mini statement में कितने transactions दिखते हैं और क्या कोई शुल्क या समय-सीमा है?',
        a: 'जांचे गए आधिकारिक BOI पेजों और FAQs में mini statement के लिए कोई तय लेनदेन संख्या (exact transaction count), शुल्क (fee) या लगने वाला समय (turnaround time) प्रकाशित नहीं है। हम किसी तय संख्या या शुल्क का अनुमान नहीं लगाते — सटीक जानकारी 1800 220 229 या 1800 103 1906 से पुष्टि करें।',
      },
      {
        q: 'Bank of India का आधिकारिक वेबसाइट डोमेन और Customer Care नंबर क्या है?',
        a: 'RBI के साइबर-सुरक्षा दिशानिर्देशों के तहत आधिकारिक कॉर्पोरेट वेबसाइट https://bankofindia.bank.in/ है। bankofindia.bank.in/customer-care पर टोल-फ्री नंबर 1800 220 229 और 1800 103 1906, 24×7 chargeable नंबर (022) - 40919191 तथा ईमेल BOI.Callcentre@bankofindia.bank.in प्रकाशित हैं।',
      },
    ],
  };
}
