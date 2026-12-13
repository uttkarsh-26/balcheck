import type { Bank } from './banks';

export interface NetBankingChannel {
  title: string;
  detail: string;
  href?: string;
  linkLabel?: string;
}

export interface NetBankingGuide {
  slug: string;
  checkedOn: string;
  description: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaText: string;
  subtitleHindi: string;
  quickAnswer: string;
  officialEntry: {
    heading: string;
    intro: string;
    url: string;
    label: string;
    note: string;
  };
  channelsHeading: string;
  channelsIntro: string;
  channels: NetBankingChannel[];
  stepsHeading: string;
  steps: string[];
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

export function getNetBankingGuide(bank: Bank): NetBankingGuide | undefined {
  if (bank.slug === 'bihar-gramin') {
    // Official public sources verified 2026-12-13 (balcheck-wave3-verified-20261213.json):
    // - https://bgb.bank.in/ (no customer web net banking portal published; /login is labeled "Employee Login")
    // - https://bgb.bank.in/mobile-banking (BGB mBanking App: branch registration or RuPay debit card self-registration after SMS Alert activation; passbook CUSTOMER_ID = USER ID)
    // - https://bgb.bank.in/welcome/eservices/12
    // - https://bgb.bank.in/contact (Toll-Free 18001807777, header tel 06243242109, Cyber Crime Helpline 1930)
    // - https://bgb.bank.in/rupay-debit-card
    // - https://mbs.bgb.bank.in/ (legacy MBGB-branded portal/FAQ: retail mobile banking, features listed; legacy FAQ mentions Rs. 1,00,000/day limit)
    // Evidence limits:
    // - NO customer web Internet Banking / Net Banking login portal (retail or corporate) is published on bgb.bank.in.
    // - NO corporate internet/mobile banking onboarding, current BGB-branded daily limits, or branch activation turnaround time is published.
    return {
      slug: 'bihar-gramin',
      checkedOn: '2026-12-13',
      description:
        'बिहार ग्रामीण बैंक (bgb.bank.in) पर ग्राहक Web Net Banking पोर्टल प्रकाशित नहीं है। आधिकारिक BGB mBanking App, पंजीकरण व टोल-फ्री 18001807777 देखें।',
      heroTitle: 'BGB Digital Banking जानकारी',
      heroSubtitle: 'bgb.bank.in पर ग्राहक Net Banking पोर्टल प्रकाशित नहीं — आधिकारिक विकल्प BGB mBanking App',
      heroCtaText: 'आधिकारिक जानकारी देखें',
      subtitleHindi: 'बिहार ग्रामीण बैंक — डिजिटल बैंकिंग व BGB mBanking App जानकारी',
      quickAnswer:
        'Bihar Gramin Bank (BGB) की आधिकारिक वेबसाइट bgb.bank.in पर ग्राहकों के लिए कोई Web Internet Banking / Net Banking login पोर्टल प्रकाशित नहीं है (bgb.bank.in/login केवल "Employee Login" के लिए है)। डिजिटल बैंकिंग के लिए बैंक का आधिकारिक विकल्प BGB mBanking App (bgb.bank.in/mobile-banking) है। शाखा में Mobile Banking / SMS Alert सक्रिय कराने के बाद RuPay Debit Card वाले ग्राहक ऐप में स्वयं पंजीकरण कर सकते हैं; पासबुक पर छपा CUSTOMER_ID ही USER ID होता है।',
      officialEntry: {
        heading: '📱 आधिकारिक डिजिटल बैंकिंग विकल्प — BGB mBanking App',
        intro:
          'चूंकि bgb.bank.in पर ग्राहक Web Net Banking पोर्टल प्रकाशित नहीं है, इसलिए आधिकारिक मोबाइल बैंकिंग निर्देशों के लिए सीधे bgb.bank.in/mobile-banking देखें। ध्यान दें: https://bgb.bank.in/login केवल कर्मचारियों ("Employee Login") के लिए है, ग्राहक लॉगिन के लिए नहीं।',
        url: 'https://bgb.bank.in/mobile-banking',
        label: 'bgb.bank.in/mobile-banking — आधिकारिक BGB mBanking पेज',
        note: '⚠️ किसी अनजान या तीसरे पक्ष के "BGB Net Banking Login" लिंक पर अपनी USER ID, पासवर्ड, ATM PIN या OTP कभी न डालें।',
      },
      channelsHeading: 'Bihar Gramin Bank डिजिटल बैंकिंग के सत्यापित आधिकारिक स्रोत (bgb.bank.in)',
      channelsIntro:
        'नीचे केवल 2026-12-13 को bgb.bank.in और mbs.bgb.bank.in के आधिकारिक पेजों से सत्यापित जानकारी दी गई है:',
      channels: [
        {
          title: 'BGB mBanking App — रिटेल डिजिटल बैंकिंग विकल्प',
          detail:
            'bgb.bank.in/mobile-banking और mbs.bgb.bank.in के अनुसार रिटेल ग्राहकों के लिए प्रकाशित मुख्य सुविधाएँ: Balance enquiry, Mini Statement, Fund transfer (Self-linked accounts, Within bank, NEFT, IMPS), Mobile/DTH recharge, Cheque Status / Stop payment Request और Online registration / Password reset।',
          href: 'https://bgb.bank.in/mobile-banking',
          linkLabel: 'BGB Mobile Banking पेज देखें',
        },
        {
          title: 'पंजीकरण (Branch / RuPay Debit Card Self-Registration)',
          detail:
            'मोबाइल बैंकिंग या SMS Alert सक्रिय कराने के लिए अपनी Bihar Gramin Bank शाखा से संपर्क करें। खाते में SMS Alert सक्रिय होने के बाद RuPay Debit Card धारक ग्राहक BGB mBanking App में अपने डेबिट कार्ड से self-registration कर सकते हैं। पासबुक पर छपा CUSTOMER_ID ही USER ID के रूप में उपयोग होता है।',
          href: 'https://bgb.bank.in/rupay-debit-card',
          linkLabel: 'BGB RuPay Debit Card जानकारी देखें',
        },
        {
          title: 'Legacy पोर्टल (mbs.bgb.bank.in) व Employee Login सावधानी',
          detail:
            'https://mbs.bgb.bank.in/ पर अब भी पुरानी Madhya Bihar Gramin Bank (MBGB) ब्रांडिंग के साथ रिटेल मोबाइल बैंकिंग FAQ दिखता है। वहीं https://bgb.bank.in/login स्पष्ट रूप से "Employee Login" के लिए लेबल है — इसे ग्राहक Internet Banking लॉगिन न मानें।',
          href: 'https://mbs.bgb.bank.in/',
          linkLabel: 'mbs.bgb.bank.in (Legacy FAQ पोर्टल) देखें',
        },
      ],
      stepsHeading: 'BGB mBanking App से डिजिटल बैंकिंग शुरू करने के सत्यापित चरण',
      steps: [
        'यदि आपके खाते में SMS Alert सक्रिय नहीं है या आप शाखा फॉर्म से पंजीकरण करना चाहते हैं, तो अपनी Bihar Gramin Bank शाखा में जाकर Mobile Banking / SMS Alert सक्रिय कराएँ।',
        'खाते में SMS Alert सक्रिय होने के बाद, यदि आपके पास RuPay Debit Card है, तो आप BGB mBanking App पर अपने डेबिट कार्ड के ज़रिए स्वयं पंजीकरण (self-registration) कर सकते हैं।',
        'पंजीकरण के समय पासबुक पर मुद्रित CUSTOMER_ID को USER ID के रूप में उपयोग करें। किसी भी चरण में OTP, MPIN, पासवर्ड या कार्ड विवरण किसी अन्य व्यक्ति से साझा न करें।',
        'सहायता के लिए आधिकारिक टोल-फ्री नंबर 18001807777 (या हेडर टेलीफोन 06243242109) पर संपर्क करें; साइबर धोखाधड़ी की स्थिति में राष्ट्रीय साइबर क्राइम हेल्पलाइन 1930 पर रिपोर्ट करें।',
      ],
      evidenceLimits: [
        'Web Internet Banking / Net Banking पोर्टल URL (रिटेल या कॉर्पोरेट): bgb.bank.in पर ग्राहकों के लिए कोई Web Net Banking लॉगिन पोर्टल प्रकाशित नहीं है (bgb.bank.in/login केवल "Employee Login" है)।',
        'कॉर्पोरेट इंटरनेट बैंकिंग या कॉर्पोरेट मोबाइल बैंकिंग पंजीकरण के बारे में bgb.bank.in पर कोई जानकारी प्रकाशित नहीं है (mbs.bgb.bank.in FAQ में केवल रिटेल ग्राहकों के लिए मोबाइल बैंकिंग का उल्लेख है)।',
        'वर्तमान BGB-ब्रांडेड दैनिक या प्रति-लेनदेन सीमाएँ प्रकाशित नहीं हैं (केवल mbs.bgb.bank.in के पुराने MBGB FAQ में ₹1,00,000 प्रतिदिन प्रति ग्राहक का उल्लेख है — ताज़ा सीमा शाखा से पुष्टि करें)।',
        'शाखा से Mobile Banking या SMS Alert सक्रिय होने में लगने वाला समय (turnaround time) प्रकाशित नहीं है।',
      ],
      sources: [
        { href: 'https://bgb.bank.in/', label: 'BGB: आधिकारिक वेबसाइट (bgb.bank.in)' },
        { href: 'https://bgb.bank.in/mobile-banking', label: 'BGB: Mobile Banking (BGB mBanking App)' },
        { href: 'https://bgb.bank.in/welcome/eservices/12', label: 'BGB: E-Services जानकारी पेज' },
        { href: 'https://bgb.bank.in/contact', label: 'BGB: Contact Us (टोल-फ्री 18001807777, 06243242109, 1930)' },
        { href: 'https://bgb.bank.in/rupay-debit-card', label: 'BGB: RuPay Debit Card जानकारी' },
        { href: 'https://mbs.bgb.bank.in/', label: 'BGB: Legacy Mobile Banking पोर्टल व FAQ (mbs.bgb.bank.in)' },
      ],
      supportCard: {
        heading: '🎧 आधिकारिक Bihar Gramin Bank संपर्क (bgb.bank.in/contact)',
        primaryPhone: '1800-180-7777',
        note: 'टोल-फ्री हेल्पलाइन: 18001807777 · हेडर टेलीफोन: 06243242109 · साइबर क्राइम हेल्पलाइन: 1930।',
      },
      evidenceScope: 'BGB phone number record',
      faqs: [
        {
          q: 'क्या Bihar Gramin Bank (BGB) का कोई ग्राहक Web Net Banking लॉगिन पोर्टल है?',
          a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक स्रोतों के अनुसार bgb.bank.in पर ग्राहकों के लिए कोई Web Internet Banking / Net Banking लॉगिन पोर्टल (रिटेल या कॉर्पोरेट) प्रकाशित नहीं है। bgb.bank.in/login पेज "Employee Login" के लिए है। डिजिटल बैंकिंग के लिए बैंक का आधिकारिक विकल्प BGB mBanking App (bgb.bank.in/mobile-banking) है।',
        },
        {
          q: 'BGB mBanking App में पंजीकरण कैसे करें और USER ID क्या होती है?',
          a: 'आधिकारिक bgb.bank.in/mobile-banking के अनुसार Mobile Banking / SMS Alert सक्रिय कराने के लिए अपनी BGB शाखा में जाएँ। खाते में SMS Alert सक्रिय होने के बाद RuPay Debit Card वाले ग्राहक BGB mBanking App में डेबिट कार्ड से स्वयं पंजीकरण कर सकते हैं। पासबुक पर छपा CUSTOMER_ID ही आपकी USER ID होता है।',
        },
        {
          q: 'BGB mBanking App में कौन-सी आधिकारिक सुविधाएँ प्रकाशित हैं?',
          a: 'आधिकारिक स्रोतों में प्रकाशित सुविधाओं में Balance enquiry, Mini Statement, Fund transfer (Self-linked accounts, Within bank, NEFT, IMPS), Mobile/DTH recharge, Cheque Status / Stop payment Request और Online registration / Password reset शामिल हैं।',
        },
        {
          q: 'क्या BGB में कॉर्पोरेट नेट बैंकिंग या दैनिक ट्रांज़ैक्शन सीमा की ताज़ा जानकारी प्रकाशित है?',
          a: 'bgb.bank.in पर कॉर्पोरेट इंटरनेट बैंकिंग या कॉर्पोरेट मोबाइल बैंकिंग की प्रक्रिया प्रकाशित नहीं है (mbs.bgb.bank.in के पुराने FAQ में केवल रिटेल ग्राहकों का उल्लेख है)। वर्तमान BGB-ब्रांडेड दैनिक सीमाएँ भी प्रकाशित नहीं हैं (केवल पुराने MBGB FAQ में ₹1,00,000 प्रतिदिन प्रति ग्राहक दर्ज है) और शाखा सक्रियण का समय भी प्रकाशित नहीं है।',
        },
        {
          q: 'Bihar Gramin Bank की आधिकारिक हेल्पलाइन और साइबर सुरक्षा नंबर क्या हैं?',
          a: 'bgb.bank.in/contact के अनुसार आधिकारिक टोल-फ्री नंबर 18001807777, हेडर टेलीफोन 06243242109 और साइबर क्राइम हेल्पलाइन 1930 है। कभी भी किसी कॉल या अनजान लिंक पर OTP, PIN, पासवर्ड या कार्ड विवरण साझा न करें।',
        },
      ],
    };
  }

  if (bank.slug === 'mp-gramin') {
    // Official public sources verified 2026-12-13 (balcheck-wave3-verified-20261213.json):
    // - https://mpgb.bank.in/
    // - https://mpgbib.mpgb.bank.in/ret/AuthenticationController?FORMSGROUP_ID__=AuthenticationFG&__START_TRAN_FLAG__=Y&__FG_BUTTONS__=LOAD&ACTION.LOAD=Y&AuthenticationFG.LOGIN_FLAG=1&BANK_ID=MGB
    // - https://mpgb.bank.in/downloads/Retail+e-Banking+Form.pdf
    // - https://mpgb.bank.in/contactus.php (24x7 general: 1800 233 6295 / 0731-244 5333; digital payments: 1800 123 3313 / helpline@mpgb.bank.in; debit card hotlisting: 1800 425 1112; missed call: 8010968293)
    // Evidence limits:
    // - NO corporate Internet Banking portal URL or corporate e-banking form published.
    // - NO transaction limits (NEFT/RTGS/IMPS/daily caps), official Mobile Banking app guide, or branch activation turnaround time published on mpgb.bank.in / mpgbib.mpgb.bank.in.
    const retailPortalUrl =
      'https://mpgbib.mpgb.bank.in/ret/AuthenticationController?FORMSGROUP_ID__=AuthenticationFG&__START_TRAN_FLAG__=Y&__FG_BUTTONS__=LOAD&ACTION.LOAD=Y&AuthenticationFG.LOGIN_FLAG=1&BANK_ID=MGB';
    return {
      slug: 'mp-gramin',
      checkedOn: '2026-12-13',
      // Must retain 'MPGB net banking login' and 'mpgb.bank.in' and stay <= 155 chars (tests/technical-seo.spec.ts).
      description:
        'MPGB net banking login के लिए आधिकारिक रिटेल पोर्टल mpgbib.mpgb.bank.in (mpgb.bank.in) देखें। PAN/DOB पंजीकरण, फॉर्म व हेल्पलाइन जानकारी।',
      heroTitle: 'MPGB Retail Net Banking',
      heroSubtitle: 'आधिकारिक रिटेल पोर्टल mpgbib.mpgb.bank.in — ऑनलाइन पंजीकरण व शाखा फॉर्म जानकारी',
      heroCtaText: 'आधिकारिक पोर्टल देखें',
      subtitleHindi: 'मध्य प्रदेश ग्रामीण बैंक — आधिकारिक रिटेल इंटरनेट बैंकिंग जानकारी',
      quickAnswer:
        'Madhya Pradesh Gramin Bank (MPGB) का आधिकारिक Retail (/ret/) Internet Banking पोर्टल mpgbib.mpgb.bank.in है। नए रिटेल ग्राहक पोर्टल पर "New user?" → "Register with PAN/DOB" से ऑनलाइन पंजीकरण कर सकते हैं या आधिकारिक "APPLICATION FORM FOR INTERNET BANKING (FOR INDIVIDUALS)" (Retail+e-Banking+Form.pdf) अपनी शाखा में जमा कर सकते हैं। mpgb.bank.in पर कॉर्पोरेट पोर्टल, ट्रांज़ैक्शन सीमाएँ या शाखा सक्रियण का समय प्रकाशित नहीं है।',
      officialEntry: {
        heading: '🔒 आधिकारिक MPGB Retail Internet Banking पोर्टल',
        intro:
          'नीचे Madhya Pradesh Gramin Bank का आधिकारिक Retail (/ret/) Internet Banking लॉगिन पोर्टल लिंक है। पोर्टल पर "New user?" → "Register with PAN/DOB", "Know Your User ID", "Enable Transaction Facility" और "Disable Internet Banking" विकल्प उपलब्ध हैं।',
        url: retailPortalUrl,
        label: 'mpgbib.mpgb.bank.in — MPGB Retail Internet Banking Login',
        note: '⚠️ केवल आधिकारिक mpgbib.mpgb.bank.in / mpgb.bank.in डोमेन पर ही लॉगिन करें। URL में https और सही डोमेन अवश्य जांचें।',
      },
      channelsHeading: 'MPGB Retail Internet Banking पंजीकरण व आधिकारिक विकल्प',
      channelsIntro:
        '2026-12-13 को mpgb.bank.in और mpgbib.mpgb.bank.in से सत्यापित पंजीकरण व सहायता माध्यम:',
      channels: [
        {
          title: 'ऑनलाइन Self-Registration (mpgbib.mpgb.bank.in)',
          detail:
            'आधिकारिक Retail (/ret/) पोर्टल पर "New user?" → "Register with PAN/DOB" विकल्प से ऑनलाइन पंजीकरण की सुविधा दी गई है। इसी पोर्टल पर "Know Your User ID", "Enable Transaction Facility" और "Disable Internet Banking" लिंक भी प्रकाशित हैं।',
          href: retailPortalUrl,
          linkLabel: 'MPGB Retail पोर्टल खोलें',
        },
        {
          title: 'शाखा आवेदन — Retail e-Banking Form PDF',
          detail:
            'व्यक्तिगत (Individual) खातों के लिए बैंक की वेबसाइट पर आधिकारिक "APPLICATION FORM FOR INTERNET BANKING (FOR INDIVIDUALS)" PDF उपलब्ध है, जिसे भरकर अपनी MPGB शाखा में जमा किया जा सकता है।',
          href: 'https://mpgb.bank.in/downloads/Retail+e-Banking+Form.pdf',
          linkLabel: 'Retail e-Banking Form PDF डाउनलोड करें',
        },
        {
          title: 'आधिकारिक MPGB डिजिटल भुगतान व 24×7 हेल्पलाइन',
          detail:
            'mpgb.bank.in/contactus.php के अनुसार 24×7 सामान्य पूछताछ के लिए 1800 233 6295 / 0731-244 5333, डिजिटल भुगतान टोल-फ्री 1800 123 3313 (ईमेल: helpline@mpgb.bank.in), डेबिट कार्ड हॉटलिस्टिंग 1800 425 1112 और मिस्ड कॉल बैलेंस सुविधा 8010968293 प्रकाशित है।',
          href: 'https://mpgb.bank.in/contactus.php',
          linkLabel: 'MPGB Contact Us पेज देखें',
        },
      ],
      stepsHeading: 'MPGB Retail Net Banking शुरू करने के सत्यापित तरीके',
      steps: [
        'ब्राउज़र में सीधे आधिकारिक वेबसाइट mpgb.bank.in या Retail पोर्टल mpgbib.mpgb.bank.in खोलें (SMS या अनजान लिंक से लॉगिन न करें)।',
        'ऑनलाइन पंजीकरण के लिए पोर्टल पर "New user?" → "Register with PAN/DOB" चुनें और पोर्टल के निर्देशों का पालन करें। यदि User ID जानना हो या ट्रांज़ैक्शन सुविधा चालू/बंद करनी हो, तो पोर्टल के संबंधित लिंक ("Know Your User ID", "Enable Transaction Facility", "Disable Internet Banking") उपयोग करें।',
        'शाखा के माध्यम से आवेदन करने के लिए mpgb.bank.in/downloads/Retail+e-Banking+Form.pdf ("APPLICATION FORM FOR INTERNET BANKING (FOR INDIVIDUALS)") भरकर अपनी शाखा में जमा करें और सक्रियण समय शाखा से पूछें।',
        'डिजिटल बैंकिंग सहायता के लिए टोल-फ्री 1800 123 3313 या helpline@mpgb.bank.in (और 24×7 सामान्य पूछताछ के लिए 1800 233 6295 / 0731-244 5333) पर संपर्क करें। OTP, पासवर्ड या ATM PIN किसी को न बताएँ।',
      ],
      evidenceLimits: [
        'कॉर्पोरेट इंटरनेट बैंकिंग पोर्टल URL या कॉर्पोरेट e-Banking आवेदन फॉर्म mpgb.bank.in पर प्रकाशित नहीं है (केवल Retail /ret/ पोर्टल व Individuals फॉर्म प्रकाशित है)।',
        'इंटरनेट बैंकिंग की ट्रांज़ैक्शन सीमाएँ (दैनिक या प्रति-लेनदेन कैप्स) mpgb.bank.in या mpgbib.mpgb.bank.in के लॉगिन/पंजीकरण पेजों पर प्रकाशित नहीं हैं।',
        'mpgb.bank.in पर कोई आधिकारिक Mobile Banking ऐप गाइड या समर्पित ऐप पेज प्रकाशित नहीं है।',
        'शाखा में जमा किए गए Retail e-Banking आवेदन फॉर्म के सक्रिय होने में लगने वाला समय (turnaround time) प्रकाशित नहीं है।',
      ],
      sources: [
        { href: 'https://mpgb.bank.in/', label: 'MPGB: आधिकारिक वेबसाइट (mpgb.bank.in)' },
        { href: retailPortalUrl, label: 'MPGB: Retail (/ret/) Internet Banking पोर्टल (mpgbib.mpgb.bank.in)' },
        {
          href: 'https://mpgb.bank.in/downloads/Retail+e-Banking+Form.pdf',
          label: 'MPGB: APPLICATION FORM FOR INTERNET BANKING (FOR INDIVIDUALS) PDF',
        },
        {
          href: 'https://mpgb.bank.in/contactus.php',
          label: 'MPGB: Contact Us (1800 233 6295, 1800 123 3313, helpline@mpgb.bank.in)',
        },
      ],
      supportCard: {
        heading: '🎧 आधिकारिक MPGB हेल्पलाइन (mpgb.bank.in/contactus.php)',
        primaryPhone: '1800-233-6295',
        note: '24×7 सामान्य पूछताछ: 1800 233 6295 / 0731-244 5333 · डिजिटल भुगतान टोल-फ्री: 1800 123 3313 (helpline@mpgb.bank.in) · डेबिट कार्ड हॉटलिस्टिंग: 1800 425 1112 · मिस्ड कॉल सुविधा: 8010968293।',
      },
      evidenceScope: 'MPGB missed-call record',
      faqs: [
        {
          q: 'Madhya Pradesh Gramin Bank (MPGB) का आधिकारिक Net Banking पोर्टल कौन-सा है?',
          a: 'MPGB का आधिकारिक Retail (/ret/) Internet Banking पोर्टल mpgbib.mpgb.bank.in है (जिसे mpgb.bank.in से खोला जा सकता है)। लॉगिन करने से पहले ब्राउज़र में https और सही डोमेन नाम अवश्य जांचें।',
        },
        {
          q: 'MPGB Net Banking के लिए पंजीकरण (Registration) कैसे करें?',
          a: 'दो आधिकारिक तरीके प्रकाशित हैं: (1) mpgbib.mpgb.bank.in पर "New user?" → "Register with PAN/DOB" से ऑनलाइन पंजीकरण, या (2) आधिकारिक "APPLICATION FORM FOR INTERNET BANKING (FOR INDIVIDUALS)" (mpgb.bank.in/downloads/Retail+e-Banking+Form.pdf) भरकर अपनी शाखा में जमा करना।',
        },
        {
          q: 'MPGB पोर्टल पर User ID या Transaction Facility के लिए क्या विकल्प हैं?',
          a: 'आधिकारिक Retail पोर्टल (mpgbib.mpgb.bank.in) के लॉगिन पेज पर "Know Your User ID", "Enable Transaction Facility" और "Disable Internet Banking" लिंक दिए गए हैं। किसी भी शंका पर 1800 123 3313 या helpline@mpgb.bank.in से सहायता लें।',
        },
        {
          q: 'क्या MPGB में कॉर्पोरेट नेट बैंकिंग, ट्रांज़ैक्शन लिमिट या सक्रियण समय प्रकाशित है?',
          a: 'नहीं। 2026-12-13 को जांचे गए mpgb.bank.in और mpgbib.mpgb.bank.in पेजों पर कॉर्पोरेट इंटरनेट बैंकिंग पोर्टल/फॉर्म, दैनिक ट्रांज़ैक्शन सीमाएँ, आधिकारिक मोबाइल बैंकिंग ऐप गाइड या शाखा फॉर्म सक्रियण में लगने वाला समय प्रकाशित नहीं है — इनकी पुष्टि अपनी शाखा या 1800 123 3313 से करें।',
        },
        {
          q: 'MPGB डिजिटल बैंकिंग और सामान्य सहायता के आधिकारिक संपर्क नंबर क्या हैं?',
          a: 'mpgb.bank.in/contactus.php के अनुसार 24×7 सामान्य पूछताछ के लिए 1800 233 6295 और 0731-244 5333, डिजिटल भुगतान के लिए टोल-फ्री 1800 123 3313 व ईमेल helpline@mpgb.bank.in, तथा डेबिट कार्ड हॉटलिस्टिंग के लिए 1800 425 1112 प्रकाशित हैं। OTP, पासवर्ड या PIN किसी को न बताएँ।',
        },
      ],
    };
  }

  if (bank.slug === 'boi') {
    // Official public sources verified 2026-12-13 (balcheck-wave5a-verified-20261213.json):
    // - https://bankofindia.bank.in (homepage directs customers to Retail Omni Neo Internet Banking; activate transaction right via active debit card or branch)
    // - https://uaibconnect.bankofindia.bank.in/omnineo (Retail Omni Neo Internet Banking; Login/Registration via User/Cust ID or Debit Card; update Email ID & Mobile at nearest branch; toll-free 1800 220 229 / 1800 103 1906; missed call 9811255430 / 9811255450)
    // - https://uaibconnect.bankofindia.bank.in/omnineobiz (Corporate Omni Neo portal)
    // - https://bankofindia.bank.in/online-services-home (BOI Mobile Omni Neo Bank App; old mobile app discontinued)
    // - https://boiweb.bankofindia.bank.in/internet-banking-global-page
    // - https://bankofindia.bank.in/internet-banking-demo-online-internet-banking-registration
    // Evidence limits:
    // - Legacy StarConnect URLs (istarconnect.bankofindia.bank.in, starconnectcbs.bankofindia.bank.in) returned WAF 'Request Rejected'; full retirement status for all retail users is not officially published.
    // - Exact daily transaction limits are not published on the Omni Neo login landing page.
    return {
      slug: 'boi',
      checkedOn: '2026-12-13',
      // Pinned verbatim by tests/technical-seo.spec.ts (GSC 'boi net banking' CTR contract).
      description:
        'BOI net banking login के लिए https://bankofindia.bank.in खोलें। उपलब्ध ऑनलाइन सेवाएं, पंजीकरण व सुरक्षा जानकारी बैंक पोर्टल से जांचें।',
      heroTitle: 'BOI Omni Neo Net Banking',
      heroSubtitle: 'आधिकारिक Retail Omni Neo पोर्टल uaibconnect.bankofindia.bank.in/omnineo व पंजीकरण जानकारी',
      heroCtaText: 'आधिकारिक पोर्टल देखें',
      subtitleHindi: 'बैंक ऑफ इंडिया — आधिकारिक Retail Omni Neo इंटरनेट बैंकिंग जानकारी',
      quickAnswer:
        'Bank of India (BOI) का आधिकारिक Retail Internet Banking पोर्टल BOI Omni Neo Online Banking (https://uaibconnect.bankofindia.bank.in/omnineo) है, जबकि कॉर्पोरेट ग्राहकों के लिए https://uaibconnect.bankofindia.bank.in/omnineobiz प्रकाशित है। bankofindia.bank.in के अनुसार रिटेल ग्राहक User/Cust ID या सक्रिय Debit Card के ज़रिए पंजीकरण कर सकते हैं और सक्रिय डेबिट कार्ड या शाखा अनुरोध के माध्यम से ट्रांज़ैक्शन अधिकार (transaction right) सक्रिय करा सकते हैं। टोल-फ्री हेल्पलाइन: 1800 220 229 / 1800 103 1906।',
      officialEntry: {
        heading: '🔒 आधिकारिक BOI Retail Omni Neo Internet Banking पोर्टल',
        intro:
          'Bank of India की आधिकारिक वेबसाइट bankofindia.bank.in रिटेल ग्राहकों को Retail Omni Neo Internet Banking पोर्टल (uaibconnect.bankofindia.bank.in/omnineo) पर निर्देशित करती है। कॉर्पोरेट बैंकिंग के लिए अलग पोर्टल uaibconnect.bankofindia.bank.in/omnineobiz है।',
        url: 'https://uaibconnect.bankofindia.bank.in/omnineo',
        label: 'uaibconnect.bankofindia.bank.in/omnineo — BOI Retail Omni Neo Login',
        note: '⚠️ केवल आधिकारिक bankofindia.bank.in / uaibconnect.bankofindia.bank.in डोमेन पर ही लॉगिन करें। SMS या अनजान लिंक पर अपनी User ID, पासवर्ड या OTP कभी न डालें।',
      },
      channelsHeading: 'BOI Internet Banking पंजीकरण व आधिकारिक डिजिटल चैनल (bankofindia.bank.in)',
      channelsIntro:
        '2026-12-13 को bankofindia.bank.in और uaibconnect.bankofindia.bank.in/omnineo से सत्यापित आधिकारिक विवरण:',
      channels: [
        {
          title: '1. ऑनलाइन Self-Registration व Debit Card से Transaction Right सक्रियण',
          detail:
            'bankofindia.bank.in के आधिकारिक होमपेज नोटिस के अनुसार ग्राहक Retail Omni Neo Internet Banking में पंजीकरण कर सकते हैं और सक्रिय डेबिट कार्ड (active debit card) के ज़रिए या शाखा में अनुरोध देकर ट्रांज़ैक्शन अधिकार सक्रिय कर सकते हैं। Omni Neo पोर्टल User/Cust ID या Debit Card से Login/Registration का समर्थन करता है।',
          href: 'https://uaibconnect.bankofindia.bank.in/omnineo',
          linkLabel: 'BOI Retail Omni Neo पोर्टल खोलें',
        },
        {
          title: '2. शाखा अनुरोध और Email ID / Mobile Number अपडेट',
          detail:
            'uaibconnect.bankofindia.bank.in/omnineo पर दिए निर्देश के अनुसार इंटरनेट बैंकिंग सेवाओं को सक्रिय करने के लिए ग्राहकों को अपनी नजदीकी BOI शाखा में Email ID और Mobile Number अपडेट रखना आवश्यक है। डेबिट कार्ड न होने या अतिरिक्त सहायता के लिए शाखा में इंटरनेट बैंकिंग / ट्रांज़ैक्शन अधिकार का अनुरोध दिया जा सकता है।',
          href: 'https://bankofindia.bank.in',
          linkLabel: 'Bank of India आधिकारिक वेबसाइट (bankofindia.bank.in)',
        },
        {
          title: '3. Corporate पोर्टल व BOI Mobile Omni Neo Bank App',
          detail:
            'कॉर्पोरेट उपयोगकर्ताओं के लिए आधिकारिक पोर्टल https://uaibconnect.bankofindia.bank.in/omnineobiz प्रकाशित है। मोबाइल बैंकिंग के लिए आधिकारिक ऐप "BOI Mobile Omni Neo Bank App" (bankofindia.bank.in/online-services-home) है — बैंक का पुराना मोबाइल ऐप बंद (discontinued) किया जा चुका है।',
          href: 'https://bankofindia.bank.in/online-services-home',
          linkLabel: 'BOI Online Services व Omni Neo App पेज देखें',
        },
      ],
      stepsHeading: 'BOI Retail Omni Neo Internet Banking शुरू करने के सत्यापित चरण',
      steps: [
        'सुनिश्चित करें कि आपका वर्तमान Mobile Number और Email ID आपकी नजदीकी Bank of India शाखा में खाते के साथ अपडेट है (Omni Neo पोर्टल के अनुसार इंटरनेट बैंकिंग सक्रियण के लिए यह आवश्यक है)।',
        'ब्राउज़र में सीधे आधिकारिक वेबसाइट https://bankofindia.bank.in या Retail Omni Neo पोर्टल https://uaibconnect.bankofindia.bank.in/omnineo खोलें (पुराने अपुष्ट या तीसरे पक्ष के लिंक से बचें)।',
        'पोर्टल पर User/Cust ID या सक्रिय Debit Card के माध्यम से पंजीकरण / लॉगिन पूरा करें। ट्रांज़ैक्शन अधिकार (transaction right) सक्रिय डेबिट कार्ड से या अपनी BOI शाखा में अनुरोध देकर सक्रिय कराएँ।',
        'सहायता के लिए आधिकारिक टोल-फ्री हेल्पलाइन 1800 220 229 या 1800 103 1906 पर संपर्क करें। मिस्ड-कॉल बैलेंस जानकारी के लिए दर्ज नंबर 9811255430 / 9811255450 हैं। OTP, पासवर्ड या ATM PIN किसी से साझा न करें।',
      ],
      evidenceLimits: [
        'पुराने StarConnect URLs (istarconnect.bankofindia.bank.in और starconnectcbs.bankofindia.bank.in) स्वचालित जांच में WAF "Request Rejected" लौटाते हैं — क्या वे सभी रिटेल उपयोगकर्ताओं के लिए पूरी तरह बंद हो चुके हैं, यह आधिकारिक रूप से स्पष्ट प्रकाशित नहीं है।',
        'BOI Omni Neo के लॉगिन लैंडिंग पेज पर सटीक दैनिक ट्रांज़ैक्शन सीमाएँ (daily transaction limits) प्रकाशित नहीं हैं।',
      ],
      sources: [
        { href: 'https://bankofindia.bank.in', label: 'Bank of India: आधिकारिक वेबसाइट (bankofindia.bank.in)' },
        { href: 'https://uaibconnect.bankofindia.bank.in/omnineo', label: 'BOI: Retail Omni Neo Internet Banking पोर्टल' },
        { href: 'https://uaibconnect.bankofindia.bank.in/omnineobiz', label: 'BOI: Corporate Omni Neo Internet Banking पोर्टल' },
        { href: 'https://bankofindia.bank.in/online-services-home', label: 'BOI: Online Services व Mobile Omni Neo Bank App' },
        { href: 'https://boiweb.bankofindia.bank.in/internet-banking-global-page', label: 'BOI: Internet Banking Global Page' },
        { href: 'https://bankofindia.bank.in/internet-banking-demo-online-internet-banking-registration', label: 'BOI: Online Internet Banking Registration Demo' },
      ],
      supportCard: {
        heading: '🎧 आधिकारिक Bank of India हेल्पलाइन (uaibconnect.bankofindia.bank.in/omnineo)',
        primaryPhone: '1800-220-229',
        note: 'टोल-फ्री हेल्पलाइन: 1800 220 229 / 1800 103 1906 · मिस्ड-कॉल बैलेंस: 9811255430, 9811255450।',
      },
      evidenceScope: 'BOI phone number record',
      faqs: [
        {
          q: 'Bank of India (BOI) का आधिकारिक Retail Net Banking लॉगिन पोर्टल कौन-सा है?',
          a: 'BOI का आधिकारिक रिटेल पोर्टल BOI Omni Neo Online Banking (https://uaibconnect.bankofindia.bank.in/omnineo) है, जिसे https://bankofindia.bank.in से खोला जा सकता है। कॉर्पोरेट ग्राहकों के लिए अलग पोर्टल https://uaibconnect.bankofindia.bank.in/omnineobiz है।',
        },
        {
          q: 'BOI Omni Neo Internet Banking में पंजीकरण और Transaction Rights सक्रिय कैसे करें?',
          a: 'bankofindia.bank.in के अनुसार ग्राहक Retail Omni Neo पोर्टल पर User/Cust ID या सक्रिय Debit Card से पंजीकरण कर सकते हैं और सक्रिय डेबिट कार्ड के ज़रिए या अपनी BOI शाखा में अनुरोध देकर transaction rights सक्रिय करा सकते हैं। इंटरनेट बैंकिंग सक्रियण के लिए नजदीकी शाखा में Email ID और Mobile Number अपडेट होना आवश्यक है।',
        },
        {
          q: 'क्या पुराने BOI StarConnect पोर्टल या पुराने मोबाइल ऐप अभी उपलब्ध हैं?',
          a: '2026-12-13 की जांच में पुराने StarConnect URLs (istarconnect.bankofindia.bank.in व starconnectcbs.bankofindia.bank.in) ने WAF "Request Rejected" लौटाया और मुख्य वेबसाइट Retail Omni Neo की ओर निर्देशित करती है। मोबाइल बैंकिंग के लिए बैंक ने पुराना ऐप बंद कर दिया है और अब आधिकारिक "BOI Mobile Omni Neo Bank App" उपयोग होता है।',
        },
        {
          q: 'क्या BOI Omni Neo लॉगिन पेज पर सटीक दैनिक ट्रांज़ैक्शन सीमाएँ प्रकाशित हैं?',
          a: 'नहीं। Omni Neo लॉगिन लैंडिंग पेज पर सटीक दैनिक ट्रांज़ैक्शन सीमाएँ प्रकाशित नहीं हैं। अपने खाते के प्रकार के अनुसार वर्तमान सीमाएँ लॉगिन के बाद पोर्टल में या टोल-फ्री 1800 220 229 / 1800 103 1906 से जांचें।',
        },
        {
          q: 'BOI Internet Banking सहायता के लिए आधिकारिक टोल-फ्री नंबर क्या हैं?',
          a: 'आधिकारिक Omni Neo पोर्टल के अनुसार टोल-फ्री हेल्पलाइन नंबर 1800 220 229 और 1800 103 1906 हैं। बैलेंस के लिए मिस्ड-कॉल नंबर 9811255430 व 9811255450 दर्ज हैं। कॉल या अनजान लिंक पर कभी OTP, पासवर्ड या ATM PIN न बताएँ।',
        },
      ],
    };
  }

  if (bank.slug === 'uttarakhand-gramin') {
    // Official public sources verified 2026-12-13 (balcheck-wave5a-verified-20261213.json):
    // - https://inb.ukgb.bank.in/OnlineUTGB/ (portal)
    // - https://inb.ukgb.bank.in/OnlineUTGB/login (Retail login)
    // - https://inb.ukgb.bank.in/OnlineUTGB/loadUserRegistration (User Driven Registration - New User: Account Number, CIF Number, Registered Mobile Number 10 digits, DOB, Captcha, T&C)
    // - https://inb.ukgb.bank.in/OnlineUTGB/corpLogin (Corporate login; Corporate registration modal: contact branch admin)
    // - https://ukgb.bank.in/services/internet-banking (Eligibility: Single, Either and Survivor, Sole proprietors)
    // - https://ukgb.bank.in/mobile-banking (UGB Mobile App)
    // - https://ukgb.bank.in/contact (ATM Toll-Free: 1800-532-7444, 1800-833-1004, 1800-123-6230; Head Office 0135-2710660; email info@ukgb.bank.in)
    // - https://ukgb.bank.in/forms (only generic 'Application Form', no standalone IB registration PDF)
    // Evidence limits:
    // - Daily or per-transaction fund transfer limits for Retail Internet Banking not published.
    // - Whether online self-registration at loadUserRegistration grants view-only or full transaction rights without branch activation not published.
    // - No dedicated standalone Internet Banking registration PDF form on /forms.
    return {
      slug: 'uttarakhand-gramin',
      checkedOn: '2026-12-13',
      description:
        'उत्तराखंड ग्रामीण बैंक (ukgb.bank.in) Net Banking: आधिकारिक पोर्टल inb.ukgb.bank.in/OnlineUTGB/, रिटेल self-registration व हेल्पलाइन 1800-532-7444।',
      heroTitle: 'UKGB OnlineUTGB Net Banking',
      heroSubtitle: 'आधिकारिक पोर्टल inb.ukgb.bank.in/OnlineUTGB/ — Retail लॉगिन व ऑनलाइन पंजीकरण जानकारी',
      heroCtaText: 'आधिकारिक पोर्टल देखें',
      subtitleHindi: 'उत्तराखंड ग्रामीण बैंक — आधिकारिक OnlineUTGB इंटरनेट बैंकिंग जानकारी',
      quickAnswer:
        'Uttarakhand Gramin Bank (UKGB) का आधिकारिक Internet Banking पोर्टल https://inb.ukgb.bank.in/OnlineUTGB/ है (Retail Login: /login, Corporate Login: /corpLogin)। पात्र व्यक्तिगत ग्राहक (Single, Either and Survivor, Sole proprietors) सीधे /loadUserRegistration पेज पर Account Number, CIF Number, 10-अंकीय Registered Mobile Number और Date of Birth के माध्यम से "User Driven Registration - New User" ऑनलाइन पंजीकरण कर सकते हैं। कॉर्पोरेट उपयोगकर्ताओं को branch admin से संपर्क करना होता है।',
      officialEntry: {
        heading: '🔒 आधिकारिक UKGB Internet Banking पोर्टल (OnlineUTGB)',
        intro:
          'उत्तराखंड ग्रामीण बैंक के रिटेल और कॉर्पोरेट इंटरनेट बैंकिंग लॉगिन तथा नए उपयोगकर्ता पंजीकरण के लिए नीचे आधिकारिक OnlineUTGB पोर्टल लिंक है।',
        url: 'https://inb.ukgb.bank.in/OnlineUTGB/',
        label: 'inb.ukgb.bank.in/OnlineUTGB/ — आधिकारिक UKGB Internet Banking पोर्टल',
        note: '⚠️ केवल आधिकारिक ukgb.bank.in / inb.ukgb.bank.in डोमेन पर ही लॉगिन करें। ब्राउज़र में https और सही डोमेन नाम अवश्य जांचें।',
      },
      channelsHeading: 'UKGB Internet Banking पंजीकरण व आधिकारिक डिजिटल चैनल (ukgb.bank.in)',
      channelsIntro:
        '2026-12-13 को ukgb.bank.in और inb.ukgb.bank.in/OnlineUTGB/ से सत्यापित पंजीकरण विकल्प व पात्रता:',
      channels: [
        {
          title: '1. Retail ऑनलाइन Self-Registration (/loadUserRegistration)',
          detail:
            'आधिकारिक OnlineUTGB पोर्टल के "User Driven Registration - New User" पेज पर Account Number, CIF Number, Registered Mobile Number (10 अंक), Date of Birth, Captcha और Terms & Conditions के ज़रिए ऑनलाइन पंजीकरण उपलब्ध है। ukgb.bank.in/services/internet-banking के अनुसार "Single", "Either and Survivor" और "Sole proprietors" प्रकार के सभी व्यक्तिगत खाताधारक पात्र हैं।',
          href: 'https://inb.ukgb.bank.in/OnlineUTGB/loadUserRegistration',
          linkLabel: 'UKGB New User Registration पेज खोलें',
        },
        {
          title: '2. Retail Login व Corporate User Registration',
          detail:
            'पंजीकृत रिटेल ग्राहक https://inb.ukgb.bank.in/OnlineUTGB/login से लॉगिन कर सकते हैं। कॉर्पोरेट लॉगिन के लिए https://inb.ukgb.bank.in/OnlineUTGB/corpLogin है; कॉर्पोरेट पंजीकरण के लिए पोर्टल स्पष्ट निर्देश देता है: "Please contact branch admin and provide the required details for creating new corporate user."',
          href: 'https://inb.ukgb.bank.in/OnlineUTGB/login',
          linkLabel: 'UKGB Retail Login पेज खोलें',
        },
        {
          title: '3. UGB Mobile App व आधिकारिक संपर्क (ukgb.bank.in/contact)',
          detail:
            'मोबाइल बैंकिंग के लिए आधिकारिक "UGB Mobile App" (ukgb.bank.in/mobile-banking) प्रकाशित है। ukgb.bank.in/contact पर ATM टोल-फ्री नंबर 1800-532-7444, 1800-833-1004, 1800-123-6230, Head Office फोन 0135-2710660 और ईमेल info@ukgb.bank.in प्रकाशित हैं। (नोट: /services/internet-banking नेवबार में "1800 523 7444" संभावित टाइपो दिखता है, जबकि /contact पर आधिकारिक 1800-532-7444 दर्ज है।)',
          href: 'https://ukgb.bank.in/mobile-banking',
          linkLabel: 'UKGB Mobile Banking (UGB Mobile App) देखें',
        },
      ],
      stepsHeading: 'UKGB Retail Internet Banking ऑनलाइन पंजीकरण के सत्यापित चरण',
      steps: [
        'सुनिश्चित करें कि आपका खाता पात्र श्रेणी ("Single", "Either and Survivor" या "Sole proprietors") में है और आपका 10-अंकीय मोबाइल नंबर खाते में पंजीकृत है।',
        'आधिकारिक पोर्टल https://inb.ukgb.bank.in/OnlineUTGB/ खोलें और रिटेल पंजीकरण के लिए https://inb.ukgb.bank.in/OnlineUTGB/loadUserRegistration ("User Driven Registration - New User") पर जाएँ।',
        'फॉर्म में अपना Account Number, CIF Number, Registered Mobile Number (10 अंक), Date of Birth और Captcha दर्ज करें, Terms & Conditions स्वीकार करें और पोर्टल पर आगे के सत्यापन चरण पूरे करें।',
        'सफल पंजीकरण के बाद https://inb.ukgb.bank.in/OnlineUTGB/login से लॉगिन करें। कॉर्पोरेट खाते या transaction rights से जुड़े प्रश्नों के लिए अपनी UKGB शाखा या टोल-फ्री 1800-532-7444 / Head Office 0135-2710660 (info@ukgb.bank.in) से संपर्क करें।',
      ],
      evidenceLimits: [
        'Retail Internet Banking के लिए दैनिक या प्रति-लेनदेन फंड ट्रांसफर सीमाएँ (daily/per-transaction limits) आधिकारिक वेबसाइट पर प्रकाशित नहीं हैं।',
        'loadUserRegistration से ऑनलाइन पंजीकरण के तुरंत बाद केवल view-only अधिकार मिलते हैं या बिना शाखा सक्रियण के पूर्ण transaction rights — यह आधिकारिक पेजों पर स्पष्ट प्रकाशित नहीं है।',
        'ukgb.bank.in/forms पर कोई अलग समर्पित Internet Banking पंजीकरण PDF फॉर्म सूचीबद्ध नहीं है (केवल सामान्य "Application Form" सूचीबद्ध है)।',
      ],
      sources: [
        { href: 'https://inb.ukgb.bank.in/OnlineUTGB/', label: 'UKGB: आधिकारिक Internet Banking पोर्टल (OnlineUTGB)' },
        { href: 'https://inb.ukgb.bank.in/OnlineUTGB/login', label: 'UKGB: Retail Internet Banking Login' },
        { href: 'https://inb.ukgb.bank.in/OnlineUTGB/loadUserRegistration', label: 'UKGB: User Driven Registration - New User' },
        { href: 'https://ukgb.bank.in/services/internet-banking', label: 'UKGB: Internet Banking पात्रता व जानकारी' },
        { href: 'https://ukgb.bank.in/mobile-banking', label: 'UKGB: Mobile Banking (UGB Mobile App)' },
        { href: 'https://ukgb.bank.in/contact', label: 'UKGB: Contact Us (1800-532-7444, 0135-2710660, info@ukgb.bank.in)' },
        { href: 'https://ukgb.bank.in/forms', label: 'UKGB: Forms पेज' },
      ],
      supportCard: {
        heading: '🎧 आधिकारिक Uttarakhand Gramin Bank संपर्क (ukgb.bank.in/contact)',
        primaryPhone: '1800-532-7444',
        note: 'ATM टोल-फ्री: 1800-532-7444 / 1800-833-1004 / 1800-123-6230 · Head Office: 0135-2710660 · ईमेल: info@ukgb.bank.in।',
      },
      evidenceScope: 'UKGB phone number record',
      faqs: [
        {
          q: 'Uttarakhand Gramin Bank (UKGB) का आधिकारिक Net Banking लॉगिन पोर्टल कौन-सा है?',
          a: 'UKGB का आधिकारिक Internet Banking पोर्टल https://inb.ukgb.bank.in/OnlineUTGB/ है। रिटेल लॉगिन के लिए /login और कॉर्पोरेट लॉगिन के लिए /corpLogin पेज उपलब्ध हैं।',
        },
        {
          q: 'UKGB Retail Net Banking के लिए ऑनलाइन पंजीकरण कैसे करें और क्या विवरण चाहिए?',
          a: 'आधिकारिक https://inb.ukgb.bank.in/OnlineUTGB/loadUserRegistration ("User Driven Registration - New User") पेज पर ऑनलाइन पंजीकरण के लिए Account Number, CIF Number, 10-अंकीय Registered Mobile Number, Date of Birth, Captcha और Terms & Conditions की आवश्यकता होती है।',
        },
        {
          q: 'UKGB Retail और Corporate Internet Banking की पात्रता व प्रक्रिया क्या है?',
          a: 'ukgb.bank.in/services/internet-banking के अनुसार "Single", "Either and Survivor" और "Sole proprietors" खाताधारक व्यक्तिगत ग्राहक Retail Internet Banking के पात्र हैं। कॉर्पोरेट उपयोगकर्ता पंजीकरण के लिए पोर्टल के अनुसार अपने branch admin से संपर्क कर आवश्यक विवरण देना होता है।',
        },
        {
          q: 'क्या UKGB की दैनिक फंड ट्रांसफर सीमाएँ या ऑनलाइन पंजीकरण के बाद transaction rights की स्थिति प्रकाशित है?',
          a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक पेजों पर दैनिक/प्रति-लेनदेन सीमाएँ, loadUserRegistration के बाद view-only बनाम पूर्ण transaction rights की स्थिति और अलग समर्पित IB पंजीकरण PDF फॉर्म (/forms पर केवल सामान्य Application Form है) प्रकाशित नहीं हैं। इनकी पुष्टि अपनी शाखा से करें।',
        },
        {
          q: 'UKGB सहायता के लिए आधिकारिक हेल्पलाइन नंबर और ईमेल क्या हैं?',
          a: 'ukgb.bank.in/contact के अनुसार ATM टोल-फ्री नंबर 1800-532-7444, 1800-833-1004 और 1800-123-6230, Head Office फोन 0135-2710660 और ईमेल info@ukgb.bank.in हैं। (नोट: /services/internet-banking नेवबार में दिखने वाला 1800 523 7444 संभावित टाइपो है; /contact पर 1800-532-7444 दर्ज है।)',
        },
      ],
    };
  }

  return undefined;
}
