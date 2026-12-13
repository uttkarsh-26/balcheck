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

  if (bank.slug === 'cosmos') {
    // Official public sources verified 2026-12-13 (balcheck-final-b-20261213.json, item 11):
    // - https://cosmos.bank.in/ (official .bank.in domain; footer publishes Toll-Free 1800 233 0234)
    // - https://www.cosmos.bank.in/product-services-details?id=6 (CosmoNet Retail Banking; Self Onboarding listed under 'Next Generation Features – Launching soon')
    // - https://www.cosmos.bank.in/product-services-details?id=7 (CosmoNet Corporate Banking; Self Onboarding listed under 'Next Generation Features – Launching soon')
    // - https://www.cosmos.bank.in/product-services-details?id=30 (Mobile Banking app supports 'Self-Onboarding with Net Banking Credentials')
    // - https://www.cosmos.bank.in/form-center ('ebanking Services Final Approval Form' and 'Cosmo Net Mobile Change Mandate Form')
    // - https://www.cosmos.bank.in/contact-us (Toll-Free 1800 233 0234, landline +91-20-67086708; Weekdays 10:30 a.m. to 6:30 p.m., closed 2nd & 4th Saturdays and all Sundays; ibhelp@cosmosbank.in, customercare@cosmos.bank.in, customercare@cosmosbank.in, atmhelp@cosmosbank.in)
    // - Portal URLs: https://online.cosmos.bank.in/RetailCorporate/#/login/retailcorporate, https://online.cosmos.bank.in/, https://online.cosmosbank.in/
    // Evidence limits:
    // - Live self-service online Net Banking registration flow is NOT yet live (explicitly marked 'Launching soon' on CosmoNet Retail/Corporate product pages).
    // - Baseline discrepancy: banks.ts lists 1800-233-3583; live cosmos.bank.in footer and contact pages publish 1800 233 0234.
    return {
      slug: 'cosmos',
      checkedOn: '2026-12-13',
      description:
        'Cosmos Bank net banking login (CosmoNet): आधिकारिक पोर्टल online.cosmos.bank.in, Form Center शाखा पंजीकरण व टोल-फ्री 1800 233 0234।',
      heroTitle: 'Cosmos Bank CosmoNet Login',
      heroSubtitle: 'आधिकारिक पोर्टल online.cosmos.bank.in — Retail & Corporate लॉगिन व पंजीकरण स्थिति',
      heroCtaText: 'CosmoNet पोर्टल खोलें',
      subtitleHindi: 'कॉसमॉस को-ऑपरेटिव बैंक — आधिकारिक CosmoNet (online.cosmos.bank.in) जानकारी',
      quickAnswer:
        'Cosmos Co-operative Bank की आधिकारिक इंटरनेट बैंकिंग सेवा का नाम CosmoNet (Retail & Corporate Banking) है, जिसका लाइव लॉगिन पोर्टल https://online.cosmos.bank.in/RetailCorporate/#/login/retailcorporate (व https://online.cosmos.bank.in/) है। वर्तमान पंजीकरण फॉर्म/शाखा आधारित है (Form Center पर "ebanking Services Final Approval Form" उपलब्ध है); ऑनलाइन Self Onboarding ("Online User creation with first time password generation") CosmoNet पेजों पर "Next Generation Features – Launching soon" के अंतर्गत सूचीबद्ध है। लाइव टोल-फ्री: 1800 233 0234।',
      officialEntry: {
        heading: '🔒 आधिकारिक Cosmos Bank Net Banking पोर्टल — CosmoNet',
        intro:
          'Cosmos Co-operative Bank के Retail और Corporate CosmoNet लॉगिन के लिए आधिकारिक पोर्टल https://online.cosmos.bank.in/RetailCorporate/#/login/retailcorporate (एवं https://online.cosmos.bank.in/ व https://online.cosmosbank.in/) प्रकाशित है।',
        url: 'https://online.cosmos.bank.in/RetailCorporate/#/login/retailcorporate',
        label: 'online.cosmos.bank.in — आधिकारिक CosmoNet Retail & Corporate लॉगिन',
        note: '⚠️ केवल आधिकारिक cosmos.bank.in / online.cosmos.bank.in पर ही लॉगिन करें। OTP, पासवर्ड या ATM PIN किसी से साझा न करें।',
      },
      channelsHeading: 'Cosmos Bank CosmoNet पंजीकरण व आधिकारिक विकल्प (cosmos.bank.in)',
      channelsIntro:
        '2026-12-13 को cosmos.bank.in के आधिकारिक उत्पाद, फॉर्म सेंटर व संपर्क पेजों से सत्यापित जानकारी:',
      channels: [
        {
          title: '1. CosmoNet Retail & Corporate लॉगिन पोर्टल',
          detail:
            'Cosmos Bank की आधिकारिक Retail और Corporate इंटरनेट बैंकिंग सेवा "CosmoNet" है (product-services-details?id=6 व id=7)। आधिकारिक लॉगिन URL https://online.cosmos.bank.in/RetailCorporate/#/login/retailcorporate (और https://online.cosmos.bank.in/ / https://online.cosmosbank.in/) हैं।',
          href: 'https://www.cosmos.bank.in/product-services-details?id=6',
          linkLabel: 'CosmoNet Retail Banking पेज देखें',
        },
        {
          title: '2. वर्तमान पंजीकरण — Form Center व शाखा प्रक्रिया',
          detail:
            'आधिकारिक Form Center (cosmos.bank.in/form-center) पर "ebanking Services Final Approval Form" और "Cosmo Net Mobile Change Mandate Form" उपलब्ध हैं। CosmoNet Retail व Corporate उत्पाद पेजों पर "Self Onboarding – Online User creation with first time password generation" अभी "Next Generation Features – Launching soon" के अंतर्गत सूचीबद्ध है।',
          href: 'https://www.cosmos.bank.in/form-center',
          linkLabel: 'Cosmos Bank Form Center खोलें',
        },
        {
          title: '3. Mobile Banking App व आधिकारिक संपर्क (Discrepancy नोट सहित)',
          detail:
            'Cosmos Mobile Banking ऐप पेज (id=30) "Self-Onboarding with Net Banking Credentials" का समर्थन सूचीबद्ध करता है। लाइव cosmos.bank.in/contact-us पर टोल-फ्री 1800 233 0234, लैंडलाइन +91-20-67086708 (कार्यदिवस 10:30 a.m. से 6:30 p.m.; दूसरे व चौथे शनिवार और सभी रविवार बंद) और ईमेल ibhelp@cosmosbank.in / customercare@cosmos.bank.in / customercare@cosmosbank.in / atmhelp@cosmosbank.in प्रकाशित हैं। (पुराने रिकॉर्ड में दर्ज 1800-233-3583 के बजाय लाइव साइट 1800 233 0234 प्रकाशित करती है।)',
          href: 'https://www.cosmos.bank.in/contact-us',
          linkLabel: 'Cosmos Bank Contact Us देखें',
        },
      ],
      stepsHeading: 'Cosmos Bank CosmoNet शुरू व लॉगिन करने के सत्यापित चरण',
      steps: [
        'नए CosmoNet पंजीकरण के लिए https://www.cosmos.bank.in/form-center से "ebanking Services Final Approval Form" डाउनलोड करें (या शाखा से प्राप्त करें) और अपनी Cosmos Bank शाखा में जमा करें।',
        'यदि मोबाइल नंबर बदलना है तो Form Center पर उपलब्ध "Cosmo Net Mobile Change Mandate Form" के बारे में अपनी शाखा से पुष्टि करें।',
        'पंजीकरण स्वीकृत होने और लॉगिन क्रेडेंशियल मिलने के बाद आधिकारिक पोर्टल https://online.cosmos.bank.in/RetailCorporate/#/login/retailcorporate (या https://online.cosmos.bank.in/) पर लॉगिन करें।',
        'सक्रिय Net Banking क्रेडेंशियल होने पर आप Cosmos Mobile Banking ऐप में "Self-Onboarding with Net Banking Credentials" का उपयोग कर सकते हैं। इंटरनेट/मोबाइल बैंकिंग सहायता के लिए ibhelp@cosmosbank.in या टोल-फ्री 1800 233 0234 (+91-20-67086708) पर संपर्क करें।',
      ],
      evidenceLimits: [
        'ऑनलाइन self-service Net Banking पंजीकरण ("Self Onboarding – Online User creation with first time password generation") अभी लाइव नहीं है — CosmoNet Retail (id=6) व Corporate (id=7) पेजों पर यह स्पष्ट रूप से "Next Generation Features – Launching soon" के अंतर्गत दर्ज है।',
        'हेल्पलाइन अंतर: हमारे पुराने रिकॉर्ड में 1800-233-3583 दर्ज है, लेकिन 2026-12-13 की लाइव जांच में cosmos.bank.in के फुटर और contact-us पेज पर टोल-फ्री 1800 233 0234 (व लैंडलाइन +91-20-67086708) प्रकाशित है।',
        'ग्राहक सेवा समय सीमित है: कार्यदिवस (Weekdays) सुबह 10:30 a.m. से शाम 6:30 p.m. (दूसरे व चौथे शनिवार और सभी रविवार बंद)।',
      ],
      sources: [
        { href: 'https://cosmos.bank.in/', label: 'Cosmos Bank: आधिकारिक वेबसाइट (cosmos.bank.in — टोल-फ्री 1800 233 0234)' },
        { href: 'https://www.cosmos.bank.in/product-services-details?id=6', label: 'Cosmos Bank: CosmoNet Retail Banking (Self Onboarding Launching soon)' },
        { href: 'https://www.cosmos.bank.in/product-services-details?id=7', label: 'Cosmos Bank: CosmoNet Corporate Banking' },
        { href: 'https://www.cosmos.bank.in/product-services-details?id=30', label: 'Cosmos Bank: Mobile Banking (Self-Onboarding with Net Banking Credentials)' },
        { href: 'https://www.cosmos.bank.in/form-center', label: 'Cosmos Bank: Form Center (ebanking Services Final Approval Form)' },
        { href: 'https://www.cosmos.bank.in/contact-us', label: 'Cosmos Bank: Contact Us (1800 233 0234, +91-20-67086708, ibhelp@cosmosbank.in)' },
      ],
      supportCard: {
        heading: '🎧 आधिकारिक Cosmos Co-operative Bank संपर्क (cosmos.bank.in/contact-us)',
        primaryPhone: '1800-233-0234',
        note: 'टोल-फ्री: 1800 233 0234 · लैंडलाइन: +91-20-67086708 (कार्यदिवस 10:30 a.m. – 6:30 p.m.; 2nd/4th शनिवार व रविवार बंद) · IB/MB ईमेल: ibhelp@cosmosbank.in · Customer Care: customercare@cosmos.bank.in / customercare@cosmosbank.in · ATM: atmhelp@cosmosbank.in। (पुराने रिकॉर्ड का 1800-233-3583 लाइव साइट पर 1800 233 0234 से बदल चुका है।)',
      },
      evidenceScope: 'Cosmos Bank phone number record',
      faqs: [
        {
          q: 'Cosmos Bank Net Banking (CosmoNet) का आधिकारिक लॉगिन URL क्या है?',
          a: 'Cosmos Co-operative Bank का आधिकारिक CosmoNet (Retail & Corporate) लॉगिन पोर्टल https://online.cosmos.bank.in/RetailCorporate/#/login/retailcorporate (तथा https://online.cosmos.bank.in/ व https://online.cosmosbank.in/) है।',
        },
        {
          q: 'क्या Cosmos Bank Net Banking का ऑनलाइन self-onboarding अभी उपलब्ध है?',
          a: 'नहीं। CosmoNet Retail (id=6) और Corporate (id=7) पेजों पर "Self Onboarding – Online User creation with first time password generation" को स्पष्ट रूप से "Next Generation Features – Launching soon" के अंतर्गत सूचीबद्ध किया गया है। वर्तमान पंजीकरण Form Center से "ebanking Services Final Approval Form" द्वारा शाखा से होता है।',
        },
        {
          q: 'Cosmos Bank Mobile Banking ऐप और CosmoNet में क्या संबंध है?',
          a: 'आधिकारिक Mobile Banking पेज (product-services-details?id=30) के अनुसार Cosmos Mobile Banking ऐप "Self-Onboarding with Net Banking Credentials" का समर्थन करता है।',
        },
        {
          q: 'Cosmos Bank Internet Banking सहायता का आधिकारिक नंबर, समय और ईमेल क्या है?',
          a: 'लाइव cosmos.bank.in/contact-us पर टोल-फ्री 1800 233 0234 और लैंडलाइन +91-20-67086708 (कार्यदिवस 10:30 a.m. से 6:30 p.m.; दूसरे व चौथे शनिवार और सभी रविवार बंद) प्रकाशित हैं। ईमेल: ibhelp@cosmosbank.in (IB/MB), customercare@cosmos.bank.in / customercare@cosmosbank.in और atmhelp@cosmosbank.in।',
        },
        {
          q: 'पुराने डेटासेट में दर्ज 1800-233-3583 और लाइव 1800 233 0234 में क्या अंतर है?',
          a: 'हमारे पुराने बेसलाइन रिकॉर्ड में 1800-233-3583 दर्ज है, लेकिन 2026-12-13 को जांचे गए लाइव cosmos.bank.in फुटर और contact-us पेज पर आधिकारिक टोल-फ्री नंबर 1800 233 0234 प्रकाशित है — सहायता के लिए लाइव साइट का नंबर उपयोग करें।',
        },
      ],
    };
  }

  if (bank.slug === 'odisha-grameen') {
    // Official public sources verified 2026-12-13 (balcheck-wave5a-verified-20261213.json & mobile-registration-guides.ts):
    // - https://odishabank.bank.in/ (amalgamated Odisha Gramya Bank + Utkal Grameen Bank w.e.f. 2025-05-01, sponsored by Indian Overseas Bank)
    // - https://odishabank.bank.in/net-banking (OGB Net Banking retail portal https://ebank.ogb.bank.in/RetailBanking/; self-registration/activation via Debit Card or Branch, requires already-registered mobile)
    // - https://odishabank.bank.in/mobile-banking (OGB Mobile Banking self-registration/activation via Debit Card or Branch)
    // - https://mycards.ogb.bank.in/ (Card Services portal strictly for Debit Card PIN/services — NOT retail net banking login)
    // - https://odishabank.bank.in/head-office (Toll-Free 18002022505, Nodal Officer 0674-2353008, ATM Disputes/Card Block 18002022505 / 0674-2916147, Head Office 0674-2353001, customerservice@odishabank.bank.in / ogbho@odishabank.bank.in)
    // - Note: older /contactus page (source of 033-69026902 in banks.ts) returned Page Not Found on 2026-12-13.
    // Evidence limits:
    // - Exact daily fund-transfer limits, corporate net banking onboarding workflow, forgotten-password SLA, and downloadable registration PDF are NOT published on odishabank.bank.in/net-banking.
    // - Some automated clients/browsers without intermediate CA chain may encounter TLS warnings on odishabank.bank.in — never bypass a browser privacy/certificate warning.
    return {
      slug: 'odisha-grameen',
      checkedOn: '2026-12-13',
      description:
        'Odisha Grameen Bank (odishabank.bank.in) Net Banking: ebank.ogb.bank.in/RetailBanking/, डेबिट कार्ड/शाखा सक्रियण व टोल-फ्री 18002022505।',
      heroTitle: 'OGB Net Banking गाइड',
      heroSubtitle: 'odishabank.bank.in/net-banking व ebank.ogb.bank.in/RetailBanking/ की सत्यापित जानकारी',
      heroCtaText: 'आधिकारिक पोर्टल जानकारी देखें',
      subtitleHindi: 'ओडिशा ग्रामीण बैंक — रिटेल इंटरनेट बैंकिंग, पोर्टल अंतर व आधिकारिक हेल्पलाइन',
      quickAnswer:
        'Odisha Grameen Bank (OGB — 1 मई 2025 से Odisha Gramya Bank व Utkal Grameen Bank के विलय से गठित, Indian Overseas Bank प्रायोजित) के आधिकारिक नेट बैंकिंग पेज (odishabank.bank.in/net-banking) पर रिटेल पोर्टल https://ebank.ogb.bank.in/RetailBanking/ सूचीबद्ध है। पहले से खाते में पंजीकृत मोबाइल नंबर होने पर ग्राहक Debit Card या अपनी OGB शाखा से self-registration/सक्रियण करा सकते हैं। महत्वपूर्ण: Card Services portal को retail net banking login न मानें (mycards.ogb.bank.in केवल डेबिट कार्ड PIN/सेवाओं के लिए है)। लाइव आधिकारिक टोल-फ्री हेल्पलाइन: 18002022505।',
      officialEntry: {
        heading: '🌐 आधिकारिक OGB Net Banking जानकारी व रिटेल पोर्टल',
        intro:
          'odishabank.bank.in/net-banking पर OGB Retail Net Banking पोर्टल ebank.ogb.bank.in/RetailBanking/ प्रकाशित है। लॉगिन से पहले ब्राउज़र एड्रेस बार में सही .bank.in डोमेन व HTTPS लॉक की जांच करें। यदि किसी डिवाइस पर ब्राउज़र certificate या privacy warning दिखे तो उसे bypass न करें और अपनी शाखा या 18002022505 से संपर्क करें।',
        url: 'https://odishabank.bank.in/net-banking',
        label: 'odishabank.bank.in/net-banking — आधिकारिक OGB पेज',
        note: '⚠️ Card Services portal (mycards.ogb.bank.in) को retail net banking login न मानें — दोनों का उद्देश्य अलग है।',
      },
      channelsHeading: 'Odisha Grameen Bank ऑनलाइन व डिजिटल बैंकिंग के सत्यापित स्रोत (odishabank.bank.in)',
      channelsIntro:
        '2026-12-13 को लाइव odishabank.bank.in पेजों से सत्यापित रिटेल पोर्टल, मोबाइल बैंकिंग और संपर्क विवरण:',
      channels: [
        {
          title: '1. OGB Retail Net Banking (ebank.ogb.bank.in/RetailBanking/)',
          detail:
            'आधिकारिक odishabank.bank.in/net-banking पेज के अनुसार रिटेल इंटरनेट बैंकिंग पोर्टल https://ebank.ogb.bank.in/RetailBanking/ है। इसमें Debit Card या अपनी नजदीकी OGB शाखा के माध्यम से self-registration / activation समर्थित है, बशर्ते आपका मोबाइल नंबर खाते में पहले से पंजीकृत हो।',
          href: 'https://ebank.ogb.bank.in/RetailBanking/',
          linkLabel: 'OGB Retail Net Banking पोर्टल (ebank.ogb.bank.in) खोलें',
        },
        {
          title: '2. OGB Mobile Banking विकल्प (odishabank.bank.in/mobile-banking)',
          detail:
            'मोबाइल फोन से खाता संचालन के लिए odishabank.bank.in/mobile-banking पर आधिकारिक मोबाइल बैंकिंग जानकारी दी गई है, जिसमें भी Debit Card या शाखा के माध्यम से सक्रियण के लिए पहले से पंजीकृत मोबाइल नंबर आवश्यक है।',
          href: 'https://odishabank.bank.in/mobile-banking',
          linkLabel: 'OGB Mobile Banking पेज देखें',
        },
        {
          title: '3. Card Services Portal से स्पष्ट अंतर (mycards.ogb.bank.in)',
          detail:
            'Odisha Grameen Bank का "My Cards" पोर्टल (mycards.ogb.bank.in) केवल डेबिट कार्ड PIN जनरेशन और कार्ड सेवाओं के लिए है। Card Services portal को retail net banking login न मानें — सामान्य खाता लॉगिन के लिए केवल ebank.ogb.bank.in/RetailBanking/ या आधिकारिक वेबसाइट का मार्ग ही चुनें।',
          href: 'https://mycards.ogb.bank.in/',
          linkLabel: 'OGB Card Services पोर्टल (केवल कार्ड PIN)',
        },
        {
          title: '4. विलय संदर्भ (01.05.2025) व लाइव आधिकारिक हेल्पलाइन (18002022505)',
          detail:
            'odishabank.bank.in के अनुसार 1 मई 2025 से Odisha Gramya Bank और Utkal Grameen Bank का विलय होकर Odisha Grameen Bank (Indian Overseas Bank प्रायोजित) बना है। लाइव /head-office पेज पर टोल-फ्री 18002022505, नोडल अधिकारी 0674-2353008, हेड ऑफिस 0674-2353001, ATM विवाद/कार्ड ब्लॉक 18002022505 व 0674-2916147 तथा ईमेल customerservice@odishabank.bank.in व ogbho@odishabank.bank.in प्रकाशित हैं।',
          href: 'https://odishabank.bank.in/head-office',
          linkLabel: 'OGB Head Office व हेल्पलाइन पेज देखें',
        },
      ],
      stepsHeading: 'Odisha Grameen Bank Net Banking शुरू और उपयोग करने के सत्यापित चरण',
      steps: [
        'पहले सुनिश्चित करें कि आपका वर्तमान मोबाइल नंबर आपके Odisha Grameen Bank खाते में शाखा के माध्यम से पंजीकृत है (odishabank.bank.in/sms-alerts के अनुसार मोबाइल नंबर अपडेट केवल नजदीकी शाखा से होता है)।',
        'आधिकारिक odishabank.bank.in/net-banking पेज से रिटेल पोर्टल https://ebank.ogb.bank.in/RetailBanking/ खोलें — ब्राउज़र में HTTPS और सही डोमेन नाम की पुष्टि करें।',
        'आधिकारिक पेज के अनुसार सक्रिय Debit Card या अपनी नजदीकी OGB शाखा के माध्यम से Internet Banking self-registration / सक्रियण पूरा करें।',
        'यदि किसी नेटवर्क या ब्राउज़र पर certificate या privacy warning दिखे तो उसे bypass न करें और उस पेज पर user ID, password, OTP या card details न डालें; सीधे अपनी OGB शाखा या टोल-फ्री 18002022505 से संपर्क करें।',
      ],
      evidenceLimits: [
        'दैनिक व प्रति-लेनदेन फंड ट्रांसफर सीमाएँ, कॉर्पोरेट नेट बैंकिंग पंजीकरण प्रक्रिया, पासवर्ड रीसेट की समय-सीमा (SLA) और डाउनलोड करने योग्य आवेदन PDF फॉर्म odishabank.bank.in/net-banking पर प्रकाशित नहीं मिले — इन विवरणों की पुष्टि अपनी शाखा या 18002022505 से करें।',
        'कुछ पुराने सिस्टम या ऑटोमेटेड क्लाइंट पर odishabank.bank.in के इंटरमीडिएट सर्टिफिकेट चेन के कारण TLS चेतावनी आ सकती है; ब्राउज़र में सुरक्षा चेतावनी दिखने पर कभी भी क्रेडेंशियल दर्ज न करें।',
        `डेटासेट नोट: हमारे पुराने रिकॉर्ड में दर्ज 033-69026902 पुराने /contactus पेज से था जो 2026-12-13 को Page Not Found लौटाता है; वर्तमान लाइव टोल-फ्री नंबर 18002022505 और नोडल अधिकारी 0674-2353008 हैं।`,
      ],
      sources: [
        { href: 'https://odishabank.bank.in/', label: 'OGB: आधिकारिक वेबसाइट (विलय 01.05.2025, IOB प्रायोजित)' },
        { href: 'https://odishabank.bank.in/net-banking', label: 'OGB: Net Banking (ebank.ogb.bank.in/RetailBanking/, Debit Card/Branch सक्रियण)' },
        { href: 'https://odishabank.bank.in/mobile-banking', label: 'OGB: Mobile Banking जानकारी पेज' },
        { href: 'https://odishabank.bank.in/head-office', label: 'OGB: Head Office व हेल्पलाइन (18002022505, नोडल 0674-2353008)' },
        { href: 'https://odishabank.bank.in/sms-alerts', label: 'OGB: SMS Alerts (शाखा द्वारा मोबाइल नंबर पंजीकरण शर्त)' },
      ],
      supportCard: {
        heading: '🎧 आधिकारिक Odisha Grameen Bank संपर्क (odishabank.bank.in/head-office)',
        primaryPhone: '18002022505',
        note: 'टोल-फ्री: 18002022505 · नोडल अधिकारी: 0674-2353008 · ATM विवाद/कार्ड ब्लॉक: 18002022505 / 0674-2916147 · हेड ऑफिस: 0674-2353001 · ईमेल: customerservice@odishabank.bank.in, ogbho@odishabank.bank.in। (पुराना 033-69026902 अब /contactus पर उपलब्ध नहीं है।)',
      },
      evidenceScope: 'Odisha Grameen Bank phone number record',
      faqs: [
        {
          q: 'Odisha Grameen Bank (OGB) का आधिकारिक Retail Net Banking पोर्टल क्या है?',
          a: 'आधिकारिक odishabank.bank.in/net-banking पेज पर रिटेल इंटरनेट बैंकिंग के लिए https://ebank.ogb.bank.in/RetailBanking/ सूचीबद्ध है। ध्यान दें कि Card Services portal (mycards.ogb.bank.in) केवल डेबिट कार्ड PIN/सेवाओं के लिए है — उसे retail net banking login न मानें।',
        },
        {
          q: 'Odisha Grameen Bank Net Banking का पंजीकरण कैसे होता है?',
          a: 'odishabank.bank.in/net-banking के अनुसार पहले से पंजीकृत मोबाइल नंबर वाले ग्राहक अपने Debit Card या अपनी नजदीकी OGB शाखा के माध्यम से Internet Banking सक्रिय कर सकते हैं। यदि मोबाइल नंबर खाते में दर्ज नहीं है तो पहले नजदीकी शाखा से पंजीकरण कराएँ।',
        },
        {
          q: 'यदि ब्राउज़र में certificate या privacy warning दिखे तो क्या करें?',
          a: 'ब्राउज़र की किसी भी certificate या privacy warning को bypass न करें और उस पेज पर user ID, password, OTP या card details न डालें। पेज बंद करके अपनी OGB शाखा या आधिकारिक टोल-फ्री नंबर 18002022505 से संपर्क करें।',
        },
        {
          q: 'क्या OGB Net Banking की दैनिक सीमाएँ और कॉर्पोरेट लॉगिन नियम वेबसाइट पर प्रकाशित हैं?',
          a: '2026-12-13 को जांचे गए odishabank.bank.in/net-banking पेज पर दैनिक लेनदेन सीमा, कॉर्पोरेट नेट बैंकिंग पंजीकरण या पासवर्ड रीसेट समय-सीमा प्रकाशित नहीं मिली। सटीक वर्तमान नियम अपनी नजदीकी शाखा या 18002022505 से पूछें।',
        },
        {
          q: 'Odisha Grameen Bank की वर्तमान टोल-फ्री हेल्पलाइन और नोडल अधिकारी नंबर क्या हैं?',
          a: 'लाइव odishabank.bank.in/head-office पर टोल-फ्री 18002022505, नोडल अधिकारी 0674-2353008, हेड ऑफिस 0674-2353001, ATM कार्ड ब्लॉक/विवाद 18002022505 / 0674-2916147 और ईमेल customerservice@odishabank.bank.in व ogbho@odishabank.bank.in प्रकाशित हैं।',
        },
      ],
    };
  }

  return undefined;
}
