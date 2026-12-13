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

  return undefined;
}
