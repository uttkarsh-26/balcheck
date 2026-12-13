import type { Bank } from './banks';

export interface MissedCallChannel {
  title: string;
  detail: string;
  href?: string;
  linkLabel?: string;
}

export interface MissedCallGuide {
  slug: string;
  checkedOn: string;
  description: string;
  heroLead: string;
  statusBannerHeading: string;
  statusBannerBody: string;
  ckycClarification?: {
    heading: string;
    body: string;
    sourceHref: string;
    sourceLabel: string;
  };
  sectionHeading: string;
  summary: string;
  channelsHeading: string;
  channels: MissedCallChannel[];
  evidenceLimits: string[];
  sources: { href: string; label: string }[];
  supportCard: {
    heading: string;
    primaryPhone: string;
    note: string;
  };
  safetyNote: string;
  emitHowTo?: boolean;
  faqs: { q: string; a: string }[];
}

export function getMissedCallGuide(bank: Bank): MissedCallGuide | undefined {
  if (bank.slug === 'boi') {
    // Official public sources verified 2026-12-13 (balcheck-final-a-20261213.json):
    // - https://bankofindia.bank.in/ & https://uaibconnect.bankofindia.bank.in/omnineo
    //   (Candidate paths /missed-call, /missed-call-facility, /sms-banking, /whatsapp-banking on bankofindia.bank.in return HTTP 404;
    //    account balance missed-call numbers 9811255430, 9811255450, 9015135135, 9266135135 are NOT published on live bankofindia.bank.in)
    // - https://bankofindia.bank.in/online-services-home
    //   (7799022129 / 7798922219 are published strictly for CKYC No./CKYC Card retrieval — NOT account balance or mini-statement)
    // - https://bankofindia.bank.in/boi-mobile-omni-neo-bank-app & https://bankofindia.bank.in/mobile-banking-faqs
    //   (BOI Mobile Omni Neo Bank App & mPASSBOOK — official verified balance channels)
    // - https://bankofindia.bank.in/customer-care
    //   (Toll-Free 1800 220 229 / 1800 103 1906; 24x7 Chargeable (022) - 40919191; Debit Card Hotlisting 1800 425 1112;
    //    Emails: BOI.Callcentre@bankofindia.bank.in, cgro.boi@bankofindia.bank.in)
    // Evidence limits:
    // - Account balance missed-call numbers (9811255430, 9811255450, 9015135135, 9266135135) NOT published on live bankofindia.bank.in.
    // - Dedicated mini-statement missed-call number NOT published on live bankofindia.bank.in.
    // - SMS banking balance/mini-statement keywords or shortcodes NOT published on live bankofindia.bank.in.
    return {
      slug: 'boi',
      checkedOn: '2026-12-13',
      description:
        'बैंक ऑफ इंडिया (BOI, bankofindia.bank.in) मिस्ड कॉल स्थिति: लाइव साइट पर /missed-call 404; सक्रिय विकल्प BOI Mobile Omni Neo, uaibconnect व 1800 220 229।',
      heroLead:
        'पारदर्शी सत्यापन अपडेट (2026-12-13): पुराने एग्रीगेटर रिकॉर्ड में दर्ज 9811255430 / 9811255450 लाइव bankofindia.bank.in पर प्रकाशित नहीं हैं (/missed-call, /missed-call-facility, /sms-banking, /whatsapp-banking HTTP 404 लौटाते हैं)। नीचे Bank of India के सक्रिय आधिकारिक बैलेंस व हेल्पलाइन माध्यम दिए गए हैं।',
      statusBannerHeading: '⚠️ लाइव bankofindia.bank.in सत्यापन स्थिति — मिस्ड कॉल बैलेंस नंबर असत्यापित',
      statusBannerBody:
        'हमारे पुराने बेसलाइन रिकॉर्ड में 9811255430 (वैकल्पिक 9811255450) 2026-07-20 को तृतीय-पक्ष एग्रीगेटरों (cleartax.in, biznext.in, bankbazaar.com) से दर्ज किए गए थे क्योंकि उस समय bankofindia.co.in HTTP 403 दे रहा था। 2026-12-13 की लाइव जांच में आधिकारिक bankofindia.bank.in पर /missed-call, /missed-call-facility, /sms-banking और /whatsapp-banking पेज HTTP 404 लौटाते हैं और 9811255430, 9811255450, 9015135135 या 9266135135 प्रकाशित नहीं हैं। इसलिए हम किसी अपुष्ट मिस्ड-कॉल चरण की गारंटी नहीं देते — नीचे दिए सत्यापित आधिकारिक चैनलों का उपयोग करें।',
      ckycClarification: {
        heading: 'ℹ️ महत्वपूर्ण स्पष्टीकरण — 7799022129 व 7798922219 केवल CKYC के लिए हैं',
        body:
          'आधिकारिक bankofindia.bank.in/online-services-home पर प्रकाशित मिस्ड-कॉल नंबर 7799022129 और 7798922219 केवल CKYC नंबर / CKYC कार्ड प्राप्त करने (CKYC retrieval) के लिए हैं — ये खाते का बैलेंस या मिनी स्टेटमेंट देखने के नंबर नहीं हैं।',
        sourceHref: 'https://bankofindia.bank.in/online-services-home',
        sourceLabel: 'BOI Online Services Home (bankofindia.bank.in/online-services-home) देखें',
      },
      sectionHeading: 'Bank of India (BOI) के सक्रिय सत्यापित बैलेंस व कस्टमर केयर माध्यम (bankofindia.bank.in)',
      summary:
        'चूंकि लाइव bankofindia.bank.in और uaibconnect.bankofindia.bank.in/omnineo पर बैलेंस के लिए कोई मिस्ड-कॉल नंबर प्रकाशित नहीं है, Bank of India का खाता बैलेंस और स्टेटमेंट जांचने के लिए निम्नलिखित लाइव-सत्यापित आधिकारिक माध्यमों का उपयोग करें:',
      channelsHeading: 'सक्रिय आधिकारिक बैलेंस व सहायता चैनल (2026-12-13 को सत्यापित)',
      channels: [
        {
          title: '1. BOI Mobile Omni Neo Bank App व mPASSBOOK',
          detail:
            'Bank of India का आधिकारिक मोबाइल बैंकिंग ऐप "BOI Mobile Omni Neo Bank App" और mPASSBOOK खाता बैलेंस व लेनदेन विवरण देखने के लाइव-सत्यापित आधिकारिक माध्यम हैं।',
          href: 'https://bankofindia.bank.in/boi-mobile-omni-neo-bank-app',
          linkLabel: 'BOI Mobile Omni Neo Bank App पेज खोलें',
        },
        {
          title: '2. BOI Retail Omni Neo Internet Banking',
          detail:
            'आधिकारिक Retail Internet Banking पोर्टल https://uaibconnect.bankofindia.bank.in/omnineo पर लॉगिन करके आप खाते का बैलेंस, स्टेटमेंट और अन्य सेवाएँ देख सकते हैं।',
          href: 'https://uaibconnect.bankofindia.bank.in/omnineo',
          linkLabel: 'BOI Retail Omni Neo पोर्टल (uaibconnect.bankofindia.bank.in/omnineo) खोलें',
        },
        {
          title: '3. आधिकारिक BOI कस्टमर केयर व 24×7 हेल्पलाइन',
          detail:
            'bankofindia.bank.in/customer-care के अनुसार टोल-फ्री नंबर 1800 220 229 और 1800 103 1906, 24×7 चार्जेबल नंबर (022) - 40919191, डेबिट कार्ड हॉटलिस्टिंग 1800 425 1112 तथा आधिकारिक ईमेल BOI.Callcentre@bankofindia.bank.in और cgro.boi@bankofindia.bank.in सक्रिय हैं। किसी भी मिस्ड-कॉल नंबर का उपयोग करने से पहले यहीं से वर्तमान स्थिति पुष्टि करें।',
          href: 'https://bankofindia.bank.in/customer-care',
          linkLabel: 'BOI Customer Care पेज (bankofindia.bank.in/customer-care) देखें',
        },
      ],
      evidenceLimits: [
        'लाइव bankofindia.bank.in या uaibconnect.bankofindia.bank.in/omnineo पर खाता बैलेंस मिस्ड-कॉल नंबर (9811255430, 9811255450, 9015135135, 9266135135) प्रकाशित नहीं हैं (/missed-call, /missed-call-facility, /sms-banking, /whatsapp-banking HTTP 404 लौटाते हैं)।',
        'लाइव bankofindia.bank.in पर कोई समर्पित मिनी-स्टेटमेंट मिस्ड-कॉल नंबर प्रकाशित नहीं है।',
        'लाइव bankofindia.bank.in पर बैलेंस या मिनी-स्टेटमेंट के लिए कोई SMS बैंकिंग कीवर्ड या शॉर्टकोड प्रकाशित नहीं है।',
        '7799022129 और 7798922219 केवल CKYC No. / CKYC Card के लिए हैं, अकाउंट बैलेंस या मिनी-स्टेटमेंट के लिए नहीं।',
      ],
      sources: [
        { href: 'https://bankofindia.bank.in/', label: 'BOI: आधिकारिक वेबसाइट (bankofindia.bank.in)' },
        { href: 'https://bankofindia.bank.in/customer-care', label: 'BOI: Customer Care (1800 220 229, 1800 103 1906, (022)-40919191, 1800 425 1112)' },
        { href: 'https://uaibconnect.bankofindia.bank.in/omnineo', label: 'BOI: Retail Omni Neo Internet Banking पोर्टल' },
        { href: 'https://bankofindia.bank.in/online-services-home', label: 'BOI: Online Services Home (7799022129 / 7798922219 केवल CKYC स्पष्टीकरण)' },
        { href: 'https://bankofindia.bank.in/boi-mobile-omni-neo-bank-app', label: 'BOI: BOI Mobile Omni Neo Bank App' },
        { href: 'https://bankofindia.bank.in/mobile-banking-faqs', label: 'BOI: Mobile Banking FAQs व mPASSBOOK जानकारी' },
      ],
      supportCard: {
        heading: '🎧 आधिकारिक Bank of India (BOI) कस्टमर केयर (bankofindia.bank.in/customer-care)',
        primaryPhone: '1800-220-229',
        note: 'टोल-फ्री: 1800 220 229, 1800 103 1906 · 24×7 चार्जेबल: (022) - 40919191 · डेबिट कार्ड हॉटलिस्टिंग: 1800 425 1112 · ईमेल: BOI.Callcentre@bankofindia.bank.in, cgro.boi@bankofindia.bank.in।',
      },
      safetyNote:
        '🔒 सुरक्षा: खाता बैलेंस जांचने के लिए बैंक कभी OTP, ATM PIN, UPI PIN, CVV या नेट-बैंकिंग पासवर्ड नहीं मांगता। किसी भी अनजान नंबर पर कॉल या SMS करने से बचें और केवल आधिकारिक bankofindia.bank.in, BOI Mobile Omni Neo ऐप या टोल-फ्री 1800 220 229 / 1800 103 1906 का उपयोग करें।',
      emitHowTo: false,
      faqs: [
        {
          q: 'क्या Bank of India (BOI) के 9811255430 या 9811255450 मिस्ड कॉल नंबर लाइव bankofindia.bank.in पर सत्यापित हैं?',
          a: 'नहीं। 2026-12-13 की लाइव जांच में bankofindia.bank.in पर /missed-call, /missed-call-facility, /sms-banking और /whatsapp-banking पेज HTTP 404 लौटाते हैं, तथा 9811255430, 9811255450, 9015135135 या 9266135135 लाइव साइट पर प्रकाशित नहीं हैं। ये नंबर पुराने तृतीय-पक्ष एग्रीगेटर रिकॉर्ड से आए थे — उपयोग से पहले BOI कस्टमर केयर 1800 220 229 / 1800 103 1906 से पुष्टि करें।',
        },
        {
          q: 'bankofindia.bank.in पर दिखने वाले 7799022129 और 7798922219 मिस्ड कॉल नंबर किस काम के हैं?',
          a: 'आधिकारिक bankofindia.bank.in/online-services-home के अनुसार 7799022129 और 7798922219 केवल CKYC No. / CKYC Card प्राप्त करने के लिए हैं — इनसे खाते का बैलेंस या मिनी स्टेटमेंट नहीं मिलता।',
        },
        {
          q: 'Bank of India का खाता बैलेंस चेक करने के सक्रिय आधिकारिक तरीके कौन-से हैं?',
          a: 'लाइव bankofindia.bank.in पर सत्यापित सक्रिय माध्यमों में BOI Mobile Omni Neo Bank App व mPASSBOOK (bankofindia.bank.in/boi-mobile-omni-neo-bank-app व /mobile-banking-faqs) तथा BOI Retail Omni Neo Internet Banking (https://uaibconnect.bankofindia.bank.in/omnineo) शामिल हैं।',
        },
        {
          q: 'Bank of India के आधिकारिक कस्टमर केयर, कार्ड हॉटलिस्टिंग और ईमेल संपर्क क्या हैं?',
          a: 'bankofindia.bank.in/customer-care के अनुसार टोल-फ्री नंबर 1800 220 229 व 1800 103 1906, 24×7 चार्जेबल हेल्पलाइन (022) - 40919191, डेबिट कार्ड हॉटलिस्टिंग 1800 425 1112 और आधिकारिक ईमेल BOI.Callcentre@bankofindia.bank.in व cgro.boi@bankofindia.bank.in हैं।',
        },
        {
          q: 'क्या लाइव bankofindia.bank.in पर बैलेंस या मिनी-स्टेटमेंट के लिए कोई SMS बैंकिंग कीवर्ड प्रकाशित है?',
          a: 'नहीं। 2026-12-13 की जांच में लाइव bankofindia.bank.in पर कोई SMS बैंकिंग बैलेंस/मिनी-स्टेटमेंट कीवर्ड, शॉर्टकोड या समर्पित मिनी-स्टेटमेंट मिस्ड-कॉल नंबर प्रकाशित नहीं मिला।',
        },
      ],
    };
  }

  return undefined;
}
