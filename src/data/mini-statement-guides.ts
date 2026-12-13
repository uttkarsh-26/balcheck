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
