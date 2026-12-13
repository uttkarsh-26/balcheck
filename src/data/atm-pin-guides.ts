// Bank-specific ATM-PIN procedure guides — the two-page pilot.
//
// The audited defect: `/atm-pin/[slug]/` rendered ONE generic 5-step procedure
// plus an unconditional "free" fee claim and a four-channel list (net banking,
// ATM, SMS, customer care) for all 75 banks, with no per-bank source at all.
// On a YMYL procedure surface that is an assertion nobody earned.
//
// This module is the single source of truth for the pilot. A record exists only
// where the bank's own official page or document was actually read on
// `checkedOn`. Every field below is traceable to that source; where the source
// is silent the guide says so in `undocumented` instead of filling the gap.
//
// Adding a third bank is a data change here plus nothing else — the template
// renders whatever `getAtmPinGuide` returns and keeps the generic template for
// everyone else.

/** A single ordered step of the documented procedure. */
export interface AtmPinGuideStep {
  /** Short label rendered beside the step number. */
  label: string;
  /** The instruction itself, traceable to the guide's `sourceUrl`. */
  detail: string;
}

export interface AtmPinGuideFaq {
  q: string;
  a: string;
}

export interface AtmPinGuide {
  slug: string;
  /** The channel the cited official source actually documents. */
  channel: string;
  /** One-line answer to "how do I do it here", in the page's voice. */
  summary: string;
  /** Where the user actually performs the procedure. */
  officialEntry: { label: string; url: string };
  /** The official page or PDF the procedure was read from. */
  sourceUrl: string;
  /** ISO date the official source was read. */
  checkedOn: string;
  /** Short visible label naming the source. */
  sourceLabel: string;
  /** Documented prerequisites. */
  prerequisites: string[];
  /** Ordered procedure steps. */
  steps: AtmPinGuideStep[];
  /** Honest "this source does not cover X" statements. */
  undocumented: string[];
  /** Cause → corrective action, limited to what the source supports. */
  troubleshooting: AtmPinGuideFaq[];
  /** FAQs carrying only source-supported claims. */
  faqs: AtmPinGuideFaq[];
  /** Meta description for this page (the generic one asserted four channels). */
  metaDescription: string;
  /** Optional custom heading for the guide section (defaults to "📌 आधिकारिक तरीका — <channel>"). */
  sectionHeading?: string;
  /** Optional custom heading for the prerequisites/facts list (defaults to "ज़रूरी शर्तें"). */
  prerequisitesHeading?: string;
  /** Additional official URLs cited alongside `sourceUrl`. */
  additionalSources?: { label: string; url: string }[];
  /** Optional bank-context note with its own official source. */
  contextNote?: { text: string; sourceUrl: string; checkedOn: string };
}

/**
 * The one safety line every pilot page must carry. BalCheck publishes no form
 * and asks for no credential, so the warning is about where a PIN/OTP belongs:
 * at the bank's ATM or on the bank's own site, and nowhere else.
 */
export const ATM_PIN_SAFETY_WARNING =
  'कभी भी किसी को अपना PIN/OTP न बताएँ — न किसी कर्मचारी को, न किसी call पर और न किसी website पर। BalCheck पर कोई form नहीं है; PIN/OTP सिर्फ़ बैंक के ATM या बैंक की official website पर ही डालें।';

export const ATM_PIN_GUIDES: Record<string, AtmPinGuide> = {
  psb: {
    slug: 'psb',
    channel: 'PSB ATM — Green PIN',
    summary:
      'पंजाब एंड सिंध बैंक के आधिकारिक Green PIN poster के अनुसार, PSB के Debit Card का PIN किसी भी PSB ATM पर खुद generate किया जा सकता है। Poster के अनुसार यह सुविधा बैंक के सभी मौजूदा और नए ग्राहकों के लिए उपलब्ध है।',
    officialEntry: {
      label: 'Punjab & Sind Bank — official website',
      url: 'https://punjabandsind.bank.in',
    },
    sourceUrl: 'https://punjabandsind.bank.in/document/Debit_Card_Green_PIN_poster.pdf',
    checkedOn: '2026-10-31',
    sourceLabel: 'Punjab & Sind Bank — Debit Card Green PIN poster (आधिकारिक PDF)',
    prerequisites: [
      'आपके पास PSB का Debit Card होना चाहिए।',
      'OTP के लिए card से जुड़ा registered mobile number होना चाहिए।',
      'कोई भी PSB ATM — यह प्रक्रिया किसी भी PSB ATM पर चलती है।',
      'Poster के अनुसार यह सुविधा बैंक के सभी मौजूदा और नए ग्राहकों के लिए उपलब्ध है।',
    ],
    steps: [
      {
        label: 'Card डालें',
        detail: 'अपना PSB Debit Card ATM में डालें और "Green PIN" option select करें।',
      },
      {
        label: 'OTP generation',
        detail: '"Green PIN" के बाद "OTP generation" option select करें।',
      },
      {
        label: 'OTP प्राप्त करें',
        detail:
          '"OTP generation" के बाद transaction समाप्त हो जाएगी और आपके registered mobile number पर 6 अंकों की OTP आएगी, जो आधे घंटे (30 मिनट) तक मान्य रहती है।',
      },
      {
        label: 'Card दोबारा डालें',
        detail: 'अपना PSB Debit Card दोबारा ATM में डालें और "Green PIN" option select करें।',
      },
      {
        label: 'OTP validation',
        detail: '"Green PIN" के बाद "OTP validation" option select करें।',
      },
      {
        label: 'OTP दर्ज करें',
        detail:
          'ATM आपसे registered mobile number पर आई 6 अंकों की OTP दर्ज करने के लिए कहेगा — OTP सिर्फ़ इसी ATM पर डालें, किसी को न बताएँ।',
      },
      {
        label: 'OTP verify',
        detail: 'OTP डालने के बाद ATM उसे validate करता है।',
      },
      {
        label: 'नया PIN चुनें',
        detail: 'अपनी पसंद का नया 4 अंकों का Personal Identification Number (PIN) ATM पर डालें।',
      },
      {
        label: 'पुष्टि',
        detail:
          'PIN सफलतापूर्वक बनने पर ATM screen पर संदेश दिखेगा और वही receipt पर भी छपेगा।',
      },
    ],
    undocumented: [
      'इस poster में net banking, mobile app, SMS या branch से Green PIN का तरीका उल्लेख नहीं है। इसका मतलब यह नहीं कि वे विकल्प मौजूद नहीं हैं — बस इस आधिकारिक स्रोत में वे documented नहीं हैं।',
      'PIN generation का कोई charge इस poster में नहीं दिया गया है, इसलिए हम कोई राशि नहीं बता सकते। Charge की जानकारी बैंक की official website या base branch से लें।',
    ],
    troubleshooting: [
      {
        q: 'OTP नहीं आई तो क्या करें?',
        a: 'Poster के अनुसार OTP registered mobile number पर जाती है। दोबारा OTP भेजने का तरीका इस दस्तावेज़ में नहीं लिखा है, इसलिए अनुमान नहीं लगाते — सहायता के लिए अपनी base branch से संपर्क करें।',
      },
      {
        q: 'Card दो बार क्यों डालना पड़ता है?',
        a: 'क्योंकि "OTP generation" और "OTP validation" दो अलग-अलग transactions हैं। पहली transaction में OTP बनती है, दूसरी में वही OTP डालकर नया PIN set होता है।',
      },
      {
        q: 'OTP 30 मिनट बाद काम नहीं कर रही?',
        a: 'Poster के अनुसार OTP आधे घंटे तक मान्य रहती है। इसके बाद का प्रवाह इस दस्तावेज़ में उल्लेख नहीं है — base branch से पूछें।',
      },
    ],
    faqs: [
      {
        q: 'PSB ATM PIN कैसे generate करें?',
        a: 'PSB के आधिकारिक Green PIN poster के अनुसार: ATM में Debit Card डालें → "Green PIN" → "OTP generation" → registered mobile number पर 6 अंकों की OTP (30 मिनट मान्य) → card दोबारा डालें → "Green PIN" → "OTP validation" → OTP डालें → नया 4 अंकों का PIN set करें। कुल 9 चरण।',
      },
      {
        q: 'PSB Green PIN के लिए क्या ज़रूरी है?',
        a: 'PSB Debit Card, card से जुड़ा registered mobile number (OTP के लिए) और कोई भी PSB ATM। Poster के अनुसार यह सुविधा बैंक के सभी मौजूदा और नए ग्राहकों के लिए उपलब्ध है।',
      },
      {
        q: 'PSB Green PIN का charge कितना लगता है?',
        a: 'इस आधिकारिक poster में PIN generation का charge उल्लेख नहीं है, इसलिए हम कोई राशि या मुफ़्त होने का दावा नहीं कर सकते। Charge की सही जानकारी बैंक की official website या base branch से लें।',
      },
      {
        q: 'PSB Green PIN में OTP कितने समय तक चलती है?',
        a: 'Poster के अनुसार registered mobile number पर आई 6 अंकों की OTP आधे घंटे (30 मिनट) तक मान्य रहती है।',
      },
      {
        q: 'क्या PSB Green PIN net banking या app से भी हो सकता है?',
        a: 'हमने जो आधिकारिक दस्तावेज़ पढ़ा है उसमें सिर्फ़ ATM का तरीका दिया गया है। net banking, app, SMS या branch के विकल्पों के बारे में इस स्रोत से कुछ नहीं कह सकते — बैंक की official website देखें।',
      },
    ],
    metaDescription:
      'पंजाब एंड सिंध बैंक (Punjab & Sind Bank) ATM PIN generate — PSB ATM पर Green PIN के 9 चरण, OTP 30 मिनट मान्य। आधिकारिक poster के अनुसार।',
  },

  'odisha-grameen': {
    slug: 'odisha-grameen',
    channel: 'Odisha Grameen Bank Card Services portal',
    summary:
      'ओडिशा ग्रामीण बैंक की official website के "My Cards" से जुड़ा Card Services portal (mycards.ogb.bank.in) "Generate PIN" सेवा देता है, जिसे वहाँ "Card Instant PIN Re-generation" भी कहा गया है।',
    officialEntry: {
      label: 'Odisha Grameen Bank — Card Services portal (Generate PIN)',
      url: 'https://mycards.ogb.bank.in/',
    },
    sourceUrl: 'https://mycards.ogb.bank.in/',
    checkedOn: '2026-11-12',
    sourceLabel: 'Odisha Grameen Bank — Card Services portal, Generate PIN (आधिकारिक portal)',
    prerequisites: [
      'आप Resident Individual या Senior Citizen होने चाहिए और Savings Account होना चाहिए।',
      'आपका Savings Account operational होना चाहिए।',
      'यह सेवा उन accounts के लिए है जिनका holding pattern SB या CA है।',
      'आपके account से जुड़ा Debit Card होना चाहिए — active या inactive, दोनों के लिए सेवा है।',
    ],
    steps: [
      {
        label: 'Bank website खोलें',
        detail:
          'ओडिशा ग्रामीण बैंक की official website odishabank.bank.in पर जाएँ और "My Cards" पर जाएँ — यह mycards.ogb.bank.in खोलेगा।',
      },
      {
        label: 'Generate PIN चुनें',
        detail:
          'Card Services page पर Function में "Generate PIN" (Card Instant PIN Re-generation) चुनें।',
      },
      {
        label: 'Mobile Number',
        detail: 'Portal के Mobile Number field में अपना मोबाइल नंबर भरें और वहीं दिखने वाले सत्यापन निर्देश मानें।',
      },
      {
        label: 'Date of Birth',
        detail: 'फिर अपनी Date of Birth डालें।',
      },
      {
        label: 'Account के आख़िर 4 अंक',
        detail: 'फिर Account number के आख़िर 4 अंक डालें।',
      },
      {
        label: 'Captcha',
        detail: 'Captcha भरें (यह case sensitive है) और Continue दबाएँ।',
      },
      {
        label: 'आगे के निर्देश',
        detail:
          'Portal के अगले screens के निर्देश follow करें। यह सब कुछ आप बैंक की official portal पर ही करें — BalCheck पर कोई form नहीं है और हम कोई विवरण नहीं मांगते।',
      },
    ],
    undocumented: [
      'इस card portal के landing page पर ATM, net banking या mobile app से Green PIN का कोई मेन्यू पथ उल्लेख नहीं है। इसका मतलब यह नहीं कि वे विकल्प मौजूद नहीं हैं — बस यहाँ documented नहीं हैं।',
      'Form submit करने के बाद का प्रवाह (OTP आएगी या कोई और verification होगा, PIN कैसे set होगा) हमने नहीं पढ़ा है, इसलिए उस बारे में कुछ नहीं कह सकते।',
      'PIN generation का कोई charge इस portal पर उल्लेख नहीं है, इसलिए कोई राशि नहीं बता सकते।',
    ],
    troubleshooting: [
      {
        q: 'OTP आएगी या नहीं?',
        a: 'Card Services portal के landing page से यह स्पष्ट नहीं होता कि form submit करने के बाद OTP आएगी या कोई और verification होगी। हमने वह प्रवाह नहीं पढ़ा है, इसलिए अनुमान नहीं लगाते।',
      },
      {
        q: 'Net banking से Green PIN कैसे करें?',
        a: 'इस card portal के landing page पर net banking का कोई मेन्यू पथ उल्लेख नहीं है। इसका मतलब यह नहीं कि वह विकल्प मौजूद नहीं है — बैंक की official website या customer care से पूछें।',
      },
      {
        q: 'Portal पर विवरण नहीं भर पा रहे?',
        a: 'यह form बैंक की official portal पर है, इसलिए सहायता बैंक से लेनी होगी। BalCheck पर कोई form नहीं है और हम आपका कोई विवरण नहीं लेते।',
      },
    ],
    faqs: [
      {
        q: 'ओडिशा ग्रामीण बैंक ATM PIN कैसे generate करें?',
        a: 'बैंक की official website odishabank.bank.in के "My Cards" से खुलने वाले Card Services portal (mycards.ogb.bank.in) पर "Generate PIN" सेवा है। Portal Mobile Number, Date of Birth, Account number के आख़िर 4 अंक और Captcha मांगता है।',
      },
      {
        q: 'Odisha Gramya Bank के लिए यह page सही है?',
        a: 'Odisha Grameen Bank की स्थापना 1 मई 2025 को Odisha Gramya Bank और Utkal Grameen Bank के amalgamation से हुई थी। पुराने बैंक का ग्राहक होना अपने-आप इस PIN सेवा की पात्रता नहीं बताता; पोर्टल पर खाता और कार्ड संबंधी शर्तें जाँचें।',
      },
      {
        q: 'OGB Card Instant PIN Re-generation के लिए क्या ज़रूरी है?',
        a: 'Portal के अनुसार: Resident Individual या Senior Citizen होना चाहिए, operational Savings Account होना चाहिए, account का holding pattern SB या CA होना चाहिए, और account से जुड़ा Debit Card (active या inactive) होना चाहिए।',
      },
      {
        q: 'OGB Green PIN का charge कितना लगता है?',
        a: 'इस card portal पर PIN generation का कोई charge उल्लेख नहीं है, इसलिए हम कोई राशि या मुफ़्त होने का दावा नहीं कर सकते। Charge की जानकारी बैंक की official website पर देखें।',
      },
    ],
    metaDescription:
      'ओडिशा ग्रामीण बैंक (Odisha Grameen Bank) ATM PIN — official Card Services portal से Generate PIN। पहले पोर्टल की खाता व कार्ड पात्रता देखें।',
    contextNote: {
      text: 'नाम बदला है: इस बैंक की स्थापना 1 मई 2025 को ओडिशा ग्राम्य बैंक (Odisha Gramya Bank) और उत्कल ग्रामीण बैंक (Utkal Grameen Bank) के amalgamation से हुई — Government of India, Department of Financial Services, Ministry of Finance, Notification No. CG-DL-E-07042025-262329 (05/04/2025)। पुराने बैंक के ग्राहक हों, तो इस PIN सेवा की खाता व कार्ड पात्रता बैंक के पोर्टल पर जाँचें।',
      sourceUrl: 'https://odishabank.bank.in/',
      checkedOn: '2026-10-31',
    },
  },

  'rajasthan-gramin': {
    slug: 'rajasthan-gramin',
    channel: 'आधिकारिक ATM व Debit Card जानकारी (Green PIN चरण प्रकाशित नहीं)',
    sectionHeading: '📌 आधिकारिक जानकारी — Rajasthan Gramin Bank ATM व Debit Card PIN',
    prerequisitesHeading: 'आधिकारिक स्रोतों में सत्यापित तथ्य',
    summary:
      'राजस्थान ग्रामीण बैंक की आधिकारिक वेबसाइट rgb.bank.in (और inb.rgb.bank.in) पर ATM/Debit Card Green PIN generate करने की चरण-दर-चरण प्रक्रिया प्रकाशित नहीं है। इसलिए हम ATM, SMS, IVR या Internet Banking के कोई काल्पनिक चरण नहीं देते। नीचे केवल बैंक के आधिकारिक पेजों और CBS माइग्रेशन FAQ से सत्यापित जानकारी दी गई है।',
    officialEntry: {
      label: 'Rajasthan Gramin Bank — आधिकारिक ATM जानकारी पेज',
      url: 'https://rgb.bank.in/atm',
    },
    sourceUrl: 'https://rgb.bank.in/atm',
    checkedOn: '2026-12-12',
    sourceLabel: 'Rajasthan Gramin Bank — ATM पेज (rgb.bank.in/atm) व CBS Migration FAQ PDF',
    additionalSources: [
      {
        label: 'RGB: Customer CBS Migration FAQ PDF (27.08.2025 Debit Card/PIN निरंतरता)',
        url: 'https://rgb.bank.in/Documents/FAQ_For_Customers_cbs.pdf',
      },
      {
        label: 'RGB: Contact Us — ATM/RuPay टोल-फ्री 1800-532-7444, 1800-833-1004, 1800-123-6230',
        url: 'https://rgb.bank.in/contact-us',
      },
      {
        label: 'RGB: Loss of Card — ATM कार्ड ब्लॉक टोल-फ्री नंबर',
        url: 'https://rgb.bank.in/losscard',
      },
    ],
    prerequisites: [
      'Easy PIN व ATM निकासी सीमा (rgb.bank.in/atm): आधिकारिक ATM पेज पर "Easy PIN" के तहत गोपनीयता बनाए रखने के लिए 4-अंकों का PIN नियमित बदलने का उल्लेख है, और 01-11-2018 से लागू Debit/KCC निकासी सीमा ₹10,000 प्रति लेनदेन व ₹20,000 दैनिक बताई गई है।',
      '27.08.2025 CBS माइग्रेशन के बाद मौजूदा कार्ड व PIN (FAQ_For_Customers_cbs.pdf, Q5): 27 अगस्त 2025 से सभी ATM/Debit Card सेवाएँ पहले की तरह उपलब्ध हैं, और e-RMGB व e-BRKGB ग्राहक अपने मौजूदा डेबिट कार्ड और PIN से लेनदेन जारी रख सकते हैं।',
      'ATM/RuPay टोल-फ्री सहायता (rgb.bank.in/contact-us व rgb.bank.in/losscard): ATM/RuPay डेबिट कार्ड के लिए टोल-फ्री नंबर 1800-532-7444, 1800-833-1004 और 1800-123-6230 प्रकाशित हैं (e-BRKGB कार्ड गुम होने पर पंजीकृत मोबाइल से 1800-229-779 भी losscard पेज पर दर्ज है)।',
    ],
    // rgb.bank.in does NOT publish step-by-step Green PIN generation instructions;
    // keep steps empty so no invented ATM/SMS/IVR/INB HowTo schema is emitted.
    steps: [],
    undocumented: [
      'rgb.bank.in या inb.rgb.bank.in पर ATM/Debit Card Green PIN generate करने की कोई चरण-दर-चरण प्रक्रिया (ATM, SMS, IVR, Internet Banking या Mobile App के steps) प्रकाशित नहीं है। नया PIN सेट करने या भूलने पर अपनी RGB शाखा या टोल-फ्री 1800-532-7444 / 1800-833-1004 / 1800-123-6230 से ताज़ा प्रक्रिया पूछें।',
      'OTP की वैधता अवधि (OTP validity), PIN generation का शुल्क (fee) या लगने वाला समय (turnaround time) इन आधिकारिक स्रोतों में प्रकाशित नहीं है — इसलिए हम कोई शुल्क या समय-सीमा नहीं बताते।',
    ],
    troubleshooting: [
      {
        q: 'नया RGB डेबिट कार्ड मिला है या PIN भूल गए हैं तो क्या करें?',
        a: 'चूंकि rgb.bank.in पर Green PIN बनाने के चरण प्रकाशित नहीं हैं, इसलिए किसी अनजान वेबसाइट या कॉल पर जानकारी न दें। अपनी RGB शाखा में संपर्क करें या आधिकारिक ATM/RuPay टोल-फ्री 1800-532-7444, 1800-833-1004, 1800-123-6230 से सही प्रक्रिया पूछें।',
      },
      {
        q: 'क्या 27 अगस्त 2025 के CBS माइग्रेशन के बाद नया ATM PIN बनाना ज़रूरी है?',
        a: 'आधिकारिक FAQ_For_Customers_cbs.pdf (Q5) के अनुसार 27 अगस्त 2025 से सभी ATM/Debit Card सेवाएँ पहले की तरह उपलब्ध हैं और मौजूदा e-RMGB व e-BRKGB ग्राहक अपने मौजूदा डेबिट कार्ड और PIN से लेनदेन जारी रख सकते हैं। किसी समस्या पर शाखा या टोल-फ्री नंबर से संपर्क करें।',
      },
      {
        q: 'ATM कार्ड खो जाने या चोरी होने पर किस नंबर पर कॉल करें?',
        a: 'rgb.bank.in/losscard और rgb.bank.in/contact-us के अनुसार तुरंत कार्ड ब्लॉक करने के लिए टोल-फ्री नंबर 1800-532-7444, 1800-833-1004 या 1800-123-6230 पर कॉल करें (e-BRKGB के लिए losscard पेज पर पंजीकृत मोबाइल से 1800-229-779 भी दिया गया है)।',
      },
    ],
    faqs: [
      {
        q: 'क्या rgb.bank.in पर Rajasthan Gramin Bank ATM Green PIN बनाने के चरण दिए गए हैं?',
        a: 'नहीं। 2026-12-12 को जांचे गए आधिकारिक स्रोतों (rgb.bank.in/atm, FAQ_For_Customers_cbs.pdf, inb.rgb.bank.in/OnlineRGB/) में ATM/Debit Card Green PIN generate करने की चरण-दर-चरण प्रक्रिया प्रकाशित नहीं है। नया PIN सेट करने के लिए अपनी RGB शाखा या टोल-फ्री 1800-532-7444, 1800-833-1004, 1800-123-6230 से पूछें।',
      },
      {
        q: 'क्या 27.08.2025 के माइग्रेशन के बाद पुराने e-RMGB / e-BRKGB कार्ड और PIN चलेंगे?',
        a: 'आधिकारिक CBS Migration FAQ (FAQ_For_Customers_cbs.pdf, Q5) के अनुसार 27 अगस्त 2025 से सभी ATM/Debit Card सेवाएँ पहले की तरह उपलब्ध हैं और ग्राहक अपने मौजूदा डेबिट कार्ड तथा PIN से लेनदेन जारी रख सकते हैं।',
      },
      {
        q: 'rgb.bank.in/atm पर Easy PIN और निकासी सीमा के बारे में क्या बताया गया है?',
        a: 'आधिकारिक rgb.bank.in/atm पेज पर "Easy PIN" के अंतर्गत सुरक्षा के लिए 4-अंकों का PIN नियमित बदलने का सुझाव है और 01-11-2018 से लागू Debit/KCC ATM निकासी सीमा ₹10,000 प्रति लेनदेन व ₹20,000 प्रतिदिन प्रकाशित है।',
      },
      {
        q: 'RGB ATM/RuPay डेबिट कार्ड के लिए आधिकारिक टोल-फ्री नंबर क्या हैं?',
        a: 'rgb.bank.in/contact-us और rgb.bank.in/losscard पर ATM/RuPay डेबिट कार्ड के लिए टोल-फ्री नंबर 1800-532-7444, 1800-833-1004 और 1800-123-6230 प्रकाशित हैं। सामान्य पूछताछ के लिए +91 291 259 3100 भी दिया गया है। कभी भी किसी को अपना PIN या OTP न बताएं।',
      },
    ],
    metaDescription:
      'राजस्थान ग्रामीण बैंक (Rajasthan Gramin Bank) ATM PIN: rgb.bank.in पर Green PIN चरण प्रकाशित नहीं। Easy PIN, 27.08.2025 माइग्रेशन व टोल-फ्री जानकारी।',
    contextNote: {
      text: 'CBS माइग्रेशन नोट (27.08.2025): आधिकारिक Customer CBS Migration FAQ PDF (Q5) के अनुसार 27 अगस्त 2025 से e-RMGB और e-BRKGB के मौजूदा डेबिट कार्ड और PIN पूर्ववत काम करते हैं।',
      sourceUrl: 'https://rgb.bank.in/Documents/FAQ_For_Customers_cbs.pdf',
      checkedOn: '2026-12-12',
    },
  },

  'up-gramin': {
    slug: 'up-gramin',
    channel: 'UPGB / Bank of Baroda ATM, M-Tarang व शाखा (मेन्यू चरण प्रकाशित नहीं)',
    sectionHeading: '📌 आधिकारिक जानकारी — Uttar Pradesh Gramin Bank ATM / Green PIN',
    prerequisitesHeading: 'आधिकारिक स्रोतों में सत्यापित चैनल और तथ्य',
    summary:
      'उत्तर प्रदेश ग्रामीण बैंक के आधिकारिक FAQ (upgb.bank.in/faq.php, Q12) के अनुसार डेबिट कार्ड का Green PIN तीन माध्यमों से बनाया जा सकता है: ATM मशीन (UPGB या Bank of Baroda ATM), UPGB M-Tarang मोबाइल बैंकिंग और शाखा सहायता। हालांकि इन आधिकारिक पेजों पर स्क्रीन-दर-स्क्रीन मेन्यू चरण, IVR प्रक्रिया, शुल्क या OTP वैधता अवधि प्रकाशित नहीं है — इसलिए हम कोई काल्पनिक चरण नहीं देते।',
    officialEntry: {
      label: 'Uttar Pradesh Gramin Bank — आधिकारिक FAQ (Green PIN चैनल)',
      url: 'https://upgb.bank.in/faq.php',
    },
    sourceUrl: 'https://upgb.bank.in/faq.php',
    checkedOn: '2026-12-13',
    sourceLabel: 'Uttar Pradesh Gramin Bank — आधिकारिक FAQ (upgb.bank.in/faq.php, Q12) व RuPay / Mobile Banking पेज',
    additionalSources: [
      {
        label: 'UPGB: RuPay Debit Card जानकारी (upgb.bank.in/Rupay-Card.php)',
        url: 'https://upgb.bank.in/Rupay-Card.php',
      },
      {
        label: 'UPGB: M-Tarang Mobile Banking (upgb.bank.in/mobile-banking.php)',
        url: 'https://upgb.bank.in/mobile-banking.php',
      },
      {
        label: 'UPGB: ATM Onboarding PDF संदर्भ (upgb.bank.in/webdata/pdf/ATM%20Onboarding.pdf)',
        url: 'https://upgb.bank.in/webdata/pdf/ATM%20Onboarding.pdf',
      },
      {
        label: 'UPGB: Internet Banking पोर्टल (ibanking.upgb.bank.in)',
        url: 'https://ibanking.upgb.bank.in/',
      },
    ],
    prerequisites: [
      'ATM मशीन (upgb.bank.in/faq.php Q12 व ATM Onboarding PDF संदर्भ): UPGB या Bank of Baroda (BoB) ATM मशीन से Green PIN बनाया जा सकता है।',
      'UPGB M-Tarang मोबाइल बैंकिंग (upgb.bank.in/faq.php Q12 व upgb.bank.in/mobile-banking.php): बैंक का आधिकारिक M-Tarang मोबाइल बैंकिंग ऐप Green PIN के माध्यम के रूप में दर्ज है।',
      'शाखा सहायता (upgb.bank.in/faq.php Q12): यदि ATM या M-Tarang से PIN सेट न हो पाए, तो अपनी UPGB शाखा से सहायता ली जा सकती है।',
      'आधिकारिक हेल्पलाइन व कार्ड सुरक्षा: टोल-फ्री सहायता के लिए 1800-180-0225 व 1800-102-0304 और डेबिट कार्ड ब्लॉक करने के लिए टोल-फ्री 1800-229-779 प्रकाशित है। UPGB का इंटरनेट बैंकिंग पोर्टल ibanking.upgb.bank.in है।',
    ],
    // upgb.bank.in/faq.php Q12 lists the 3 official channels only and ATM Onboarding.pdf
    // returned HTTP 403 to non-browser fetch — keep steps empty so no invented screen-by-screen
    // ATM/M-Tarang HowTo schema is emitted.
    steps: [],
    undocumented: [
      'IVR फोन-कॉल से Green PIN generation: upgb.bank.in/faq.php (Q12) में IVR या कॉल-आधारित Green PIN प्रक्रिया सूचीबद्ध नहीं है — केवल ATM (UPGB या Bank of Baroda), M-Tarang मोबाइल बैंकिंग और शाखा सहायता दर्ज हैं।',
      'स्क्रीन-दर-स्क्रीन ATM या M-Tarang मेन्यू विकल्प: upgb.bank.in/faq.php में केवल तीन माध्यमों की सूची दी गई है और लिंक की गई ATM Onboarding.pdf फ़ाइल non-browser fetch पर HTTP 403 लौटाती है — इसलिए हम कोई अनुमानित मेन्यू पथ नहीं लिखते।',
      'PIN generation शुल्क (fee) या Green PIN OTP की वैधता अवधि (OTP validity window) जांचे गए आधिकारिक स्रोतों में प्रकाशित नहीं है।',
    ],
    troubleshooting: [
      {
        q: 'UPGB या Bank of Baroda ATM या M-Tarang ऐप पर सटीक मेन्यू विकल्प कहाँ से जानें?',
        a: 'चूंकि upgb.bank.in/faq.php (Q12) केवल तीनों माध्यमों की सूची देता है और ATM Onboarding.pdf non-browser अनुरोध पर उपलब्ध नहीं थी, इसलिए किसी अनजान वेबसाइट पर भरोसा न करें। ATM स्क्रीन के निर्देश देखें या अपनी UPGB शाखा व टोल-फ्री 1800-180-0225 / 1800-102-0304 से सहायता लें।',
      },
      {
        q: 'क्या UPGB में फोन कॉल (IVR) से Green PIN बनाया जा सकता है?',
        a: 'upgb.bank.in/faq.php (Q12) में IVR फोन-कॉल Green PIN प्रक्रिया सूचीबद्ध नहीं है। आधिकारिक FAQ केवल UPGB/Bank of Baroda ATM, M-Tarang मोबाइल बैंकिंग और शाखा सहायता का उल्लेख करता है। कॉल पर कभी भी अपना PIN या OTP किसी को न बताएँ।',
      },
      {
        q: 'UPGB डेबिट कार्ड गुम या चोरी हो जाए तो तुरंत किस नंबर पर कॉल करें?',
        a: 'आधिकारिक स्रोतों के अनुसार डेबिट कार्ड ब्लॉक करने के लिए टोल-फ्री नंबर 1800-229-779 प्रकाशित है। अन्य सहायता के लिए टोल-फ्री 1800-180-0225 या 1800-102-0304 पर संपर्क करें।',
      },
    ],
    faqs: [
      {
        q: 'Uttar Pradesh Gramin Bank (UPGB) ATM Green PIN बनाने के आधिकारिक तरीके कौन-से हैं?',
        a: 'upgb.bank.in/faq.php (Q12) के अनुसार UPGB डेबिट कार्ड का Green PIN तीन आधिकारिक माध्यमों से बनाया जा सकता है: (1) UPGB या Bank of Baroda ATM मशीन, (2) UPGB M-Tarang मोबाइल बैंकिंग ऐप (upgb.bank.in/mobile-banking.php), और (3) अपनी UPGB शाखा से सहायता लेकर।',
      },
      {
        q: 'क्या upgb.bank.in पर IVR Green PIN या स्क्रीन-दर-स्क्रीन ATM/M-Tarang चरण प्रकाशित हैं?',
        a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक स्रोतों में IVR फोन-कॉल Green PIN प्रक्रिया सूचीबद्ध नहीं है। साथ ही upgb.bank.in/faq.php केवल तीन माध्यमों के नाम देता है और ATM Onboarding.pdf non-browser fetch पर HTTP 403 लौटाती है — इसलिए हम कोई अनुमानित स्क्रीन-दर-स्क्रीन चरण नहीं देते।',
      },
      {
        q: 'UPGB Green PIN का शुल्क और OTP वैधता अवधि कितनी है?',
        a: 'जांचे गए आधिकारिक स्रोतों (upgb.bank.in/faq.php, Rupay-Card.php, mobile-banking.php) में PIN generation का कोई शुल्क या Green PIN OTP की वैधता अवधि प्रकाशित नहीं है। सटीक जानकारी अपनी UPGB शाखा या टोल-फ्री 1800-180-0225 / 1800-102-0304 से पुष्टि करें।',
      },
      {
        q: 'UPGB ATM/डेबिट कार्ड सहायता और कार्ड ब्लॉक करने के आधिकारिक टोल-फ्री नंबर क्या हैं?',
        a: 'UPGB के आधिकारिक टोल-फ्री हेल्पलाइन नंबर 1800-180-0225 और 1800-102-0304 हैं, तथा डेबिट कार्ड ब्लॉक करने के लिए टोल-फ्री नंबर 1800-229-779 प्रकाशित है। कभी भी किसी को अपना PIN, OTP या CVV न बताएँ।',
      },
    ],
    metaDescription:
      'उत्तर प्रदेश ग्रामीण बैंक (Uttar Pradesh Gramin Bank) ATM PIN: UPGB/BoB ATM, M-Tarang व शाखा। IVR व सटीक मेन्यू चरण प्रकाशित नहीं।',
  },

  'bihar-gramin': {
    slug: 'bihar-gramin',
    channel: 'ATM Green PIN (NIL शुल्क) व शाखा Duplicate PIN (₹50)',
    sectionHeading: '📌 आधिकारिक जानकारी — Bihar Gramin Bank ATM / Green PIN',
    prerequisitesHeading: 'आधिकारिक स्रोतों में सत्यापित चैनल, शुल्क और तथ्य',
    summary:
      'बिहार ग्रामीण बैंक के आधिकारिक सेवा शुल्क परिपत्र (Circular 18_2025_ACNTS, दिनांक 14.07.2025) में "Green Pin at ATMs: NIL" और "Duplicate PIN/ Regeneration of PIN through Branch: ₹50/-" (सरकारी प्रायोजित योजनाओं के लिए छूट) प्रकाशित है। हालांकि bgb.bank.in पर ATM Green PIN के स्क्रीन-दर-स्क्रीन मेन्यू चरण, SMS कीवर्ड या IVR नंबर प्रकाशित नहीं हैं — इसलिए हम कोई काल्पनिक चरण नहीं देते।',
    officialEntry: {
      label: 'Bihar Gramin Bank — आधिकारिक RuPay Debit Card पेज',
      url: 'https://bgb.bank.in/rupay-debit-card',
    },
    sourceUrl: 'https://bgb.bank.in/services-charge',
    checkedOn: '2026-12-13',
    sourceLabel: 'Bihar Gramin Bank — Service Charges (Circular 18_2025_ACNTS, 14.07.2025) व आधिकारिक bgb.bank.in पेज',
    additionalSources: [
      {
        label: 'BGB: Digital Banking Charges PDF (Circular 18_2025_ACNTS — ATM Green PIN NIL, Branch ₹50)',
        url: 'https://bgb.bank.in/public/assets/assets_web/images/225131027Digital%20Banking%20Charges.pdf',
      },
      {
        label: 'BGB: RuPay Debit Card जानकारी (bgb.bank.in/rupay-debit-card)',
        url: 'https://bgb.bank.in/rupay-debit-card',
      },
      {
        label: 'BGB: PMJDY Debit Card जानकारी — PNB ATM व भारत के सभी ATM (bgb.bank.in/pmjdy-debit-card)',
        url: 'https://bgb.bank.in/pmjdy-debit-card',
      },
      {
        label: 'BGB: Mobile Banking — BGB mBanking App सुविधाएँ (bgb.bank.in/mobile-banking)',
        url: 'https://bgb.bank.in/mobile-banking',
      },
      {
        label: 'BGB: About Us — 1 मई 2025 विलय व PNB प्रायोजन (bgb.bank.in/welcome/aboutus/1)',
        url: 'https://bgb.bank.in/welcome/aboutus/1',
      },
      {
        label: 'BGB: Contact Us — टोल-फ्री हेल्पलाइन 18001807777 (bgb.bank.in/contact)',
        url: 'https://bgb.bank.in/contact',
      },
    ],
    prerequisites: [
      'ATM पर Green PIN शुल्क (Circular 18_2025_ACNTS, 14.07.2025): आधिकारिक डिजिटल बैंकिंग सेवा शुल्क सूची में "Green Pin at ATMs: NIL" (₹0 शुल्क) दर्ज है। PMJDY Debit Card पेज (bgb.bank.in/pmjdy-debit-card) के अनुसार BGB RuPay Debit Card, PNB ATM और भारत भर के किसी भी ATM पर काम करते हैं।',
      'शाखा से Duplicate PIN / PIN Regeneration शुल्क (Circular 18_2025_ACNTS, 14.07.2025): शाखा के माध्यम से Duplicate PIN / PIN Regeneration का शुल्क ₹50/- निर्धारित है (सरकारी प्रायोजित योजनाओं / Govt. Sponsored Scheme के खातों के लिए छूट)।',
      'BGB mBanking App (bgb.bank.in/mobile-banking): SMS Alert सक्रिय होने पर Debit Card से स्वयं पंजीकरण संभव है (पासबुक पर छपा Customer ID ही User ID है)। इस पेज पर Balance enquiry, Mini Statement, Fund transfer (Self, Within bank, NEFT, IMPS), Mobile/DTH recharge, Cheque Status / Stop payment Request और Online registration / Password reset सूचीबद्ध हैं — Debit Card Green PIN generation सूचीबद्ध नहीं है।',
      'आधिकारिक टोल-फ्री हेल्पलाइन (bgb.bank.in/contact): सहायता के लिए 18001807777 (1800-180-7777) पर संपर्क करें।',
    ],
    // bgb.bank.in does NOT publish step-by-step ATM Green PIN menu prompts/flow;
    // keep steps empty so no invented HowTo schema is emitted.
    steps: [],
    undocumented: [
      'ATM Green PIN के स्क्रीन-दर-स्क्रीन मेन्यू चरण या विकल्प (step-by-step ATM Green PIN menu prompts/flow) bgb.bank.in पर प्रकाशित नहीं हैं। सटीक प्रक्रिया के लिए ATM स्क्रीन निर्देश देखें या अपनी BGB शाखा / टोल-फ्री 18001807777 से पुष्टि करें।',
      'Green PIN OTP के लिए कोई SMS कीवर्ड या IVR फोन नंबर bgb.bank.in पर प्रकाशित नहीं है।',
      'BGB mBanking App पेज (bgb.bank.in/mobile-banking) पर उपलब्ध सुविधाओं की सूची में Debit Card Green PIN generation सूचीबद्ध नहीं है।',
    ],
    troubleshooting: [
      {
        q: 'ATM पर BGB Green PIN बनाने के सटीक मेन्यू विकल्प कहाँ से जानें?',
        a: 'bgb.bank.in पर ATM Green PIN के स्क्रीन-दर-स्क्रीन मेन्यू चरण प्रकाशित नहीं हैं (केवल Circular 18_2025_ACNTS में "Green Pin at ATMs: NIL" दर्ज है)। किसी अनजान वेबसाइट या कॉल पर जानकारी न दें — PNB/BGB ATM पर स्क्रीन निर्देश देखें या अपनी BGB शाखा व टोल-फ्री 18001807777 से सहायता लें।',
      },
      {
        q: 'यदि ATM से Green PIN न बने तो शाखा से PIN कैसे बनवाएँ और शुल्क कितना है?',
        a: 'आधिकारिक Circular 18_2025_ACNTS (दिनांक 14.07.2025) के अनुसार "Duplicate PIN/ Regeneration of PIN through Branch" सुविधा उपलब्ध है, जिसका शुल्क ₹50/- है (Govt. Sponsored Scheme खातों के लिए शुल्क से छूट है)। अपनी BGB शाखा से संपर्क करें।',
      },
      {
        q: 'क्या BGB mBanking App या SMS/IVR से Debit Card Green PIN बन सकता है?',
        a: 'bgb.bank.in/mobile-banking पर BGB mBanking App की सूचीबद्ध सुविधाओं में Debit Card Green PIN generation शामिल नहीं है, और bgb.bank.in पर Green PIN OTP के लिए कोई SMS कीवर्ड या IVR नंबर प्रकाशित नहीं है। ताज़ा विकल्पों की पुष्टि 18001807777 या अपनी शाखा से करें।',
      },
    ],
    faqs: [
      {
        q: 'Bihar Gramin Bank (BGB) ATM Green PIN और शाखा PIN regeneration का शुल्क कितना है?',
        a: 'आधिकारिक सेवा शुल्क परिपत्र Circular 18_2025_ACNTS (दिनांक 14.07.2025, bgb.bank.in/services-charge) के अनुसार "Green Pin at ATMs" का शुल्क NIL (शून्य) है। शाखा से Duplicate PIN / PIN Regeneration का शुल्क ₹50/- है, जिसमें Govt. Sponsored Scheme के खातों को छूट दी गई है।',
      },
      {
        q: 'क्या bgb.bank.in पर BGB ATM Green PIN के चरण, SMS कीवर्ड या IVR नंबर प्रकाशित हैं?',
        a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक bgb.bank.in पेजों पर ATM Green PIN के स्क्रीन-दर-स्क्रीन मेन्यू चरण तथा Green PIN OTP के लिए कोई SMS कीवर्ड या IVR नंबर प्रकाशित नहीं है। सटीक सहायता के लिए अपनी BGB शाखा या टोल-फ्री 18001807777 से संपर्क करें।',
      },
      {
        q: 'क्या BGB mBanking App में Debit Card Green PIN generation सूचीबद्ध है?',
        a: 'नहीं। bgb.bank.in/mobile-banking पर BGB mBanking App की सूचीबद्ध सुविधाओं में Balance enquiry, Mini Statement, Fund transfer (Self, Within bank, NEFT, IMPS), Mobile/DTH recharge, Cheque Status / Stop payment Request और Online registration / Password reset शामिल हैं — Debit Card Green PIN generation वहाँ सूचीबद्ध नहीं है।',
      },
      {
        q: 'क्या पुराने DBGB और UBGB ग्राहक अब Bihar Gramin Bank का हिस्सा हैं और RuPay कार्ड किन ATM पर चलते हैं?',
        a: 'bgb.bank.in/welcome/aboutus/1 के अनुसार 1 मई 2025 को Dakshin Bihar Gramin Bank (DBGB) और Uttar Bihar Gramin Bank (UBGB) के विलय से Bihar Gramin Bank की स्थापना हुई (प्रायोजक: Punjab National Bank, प्रधान कार्यालय: पटना, बिहार)। bgb.bank.in/pmjdy-debit-card के अनुसार BGB RuPay Debit Card, PNB ATM और भारत के किसी भी ATM पर काम करते हैं।',
      },
    ],
    metaDescription:
      'बिहार ग्रामीण बैंक (Bihar Gramin Bank) ATM PIN: Circular 18_2025_ACNTS में ATM Green PIN NIL, शाखा Duplicate PIN ₹50। टोल-फ्री 18001807777।',
    contextNote: {
      text: 'स्थापना और विलय संदर्भ: Bihar Gramin Bank की स्थापना 1 मई 2025 को Dakshin Bihar Gramin Bank (DBGB) और Uttar Bihar Gramin Bank (UBGB) के विलय से हुई (प्रायोजक बैंक: Punjab National Bank; प्रधान कार्यालय: पटना, बिहार)।',
      sourceUrl: 'https://bgb.bank.in/welcome/aboutus/1',
      checkedOn: '2026-12-13',
    },
  },

  'haryana-gramin': {
    slug: 'haryana-gramin',
    channel: 'SMS Banking (+91-8750711119) व SHGB Mobile Banking App',
    sectionHeading: '📌 आधिकारिक तरीका — Haryana Gramin Bank (SHGB) Green PIN (SMS + Mobile App)',
    prerequisitesHeading: 'आधिकारिक स्रोतों में सत्यापित शर्तें और तथ्य (hgb.bank.in)',
    summary:
      'हरियाणा ग्रामीण बैंक (पूर्व में सर्व हरियाणा ग्रामीण बैंक / SHGB) के आधिकारिक SMS Banking परिपत्र (Circular 01/2023, दिनांक 03.01.2023) और Mobile Banking पेज के अनुसार डेबिट कार्ड Green PIN के लिए पंजीकृत मोबाइल से +91-8750711119 पर "DCPIN <space> DEBCARDNUMBER" SMS भेजकर OTP प्राप्त किया जाता है और उसके बाद SHGB Mobile Banking App में Green PIN प्रक्रिया पूरी की जाती है।',
    officialEntry: {
      label: 'Haryana Gramin Bank — आधिकारिक SMS Banking (Green PIN) पेज',
      url: 'https://hgb.bank.in/e-services/sms-banking',
    },
    sourceUrl: 'https://hgb.bank.in/e-services/sms-banking',
    checkedOn: '2026-12-13',
    sourceLabel: 'Haryana Gramin Bank — SMS Banking (Circular 01/2023, 03.01.2023) व Mobile / WhatsApp Banking पेज',
    additionalSources: [
      {
        label: 'HGB: आधिकारिक वेबसाइट — Haryana Gramin Bank (hgb.bank.in)',
        url: 'https://hgb.bank.in/',
      },
      {
        label: 'HGB: E-Services पोर्टल (hgb.bank.in/e-services)',
        url: 'https://hgb.bank.in/e-services',
      },
      {
        label: 'HGB: Mobile Banking — SHGB Mobile Banking App Android/iOS (hgb.bank.in/e-services/mobile-banking)',
        url: 'https://hgb.bank.in/e-services/mobile-banking',
      },
      {
        label: 'HGB: WhatsApp Banking — Circular 21/2024 (Green PIN WhatsApp पर उपलब्ध नहीं)',
        url: 'https://hgb.bank.in/e-services/whatsapp-banking',
      },
      {
        label: 'HGB: Contact Us — टोल-फ्री हेल्पलाइन 1800 180 7777 (hgb.bank.in/Contact/)',
        url: 'https://hgb.bank.in/Contact/',
      },
    ],
    prerequisites: [
      'पंजीकृत मोबाइल नंबर: SMS बैंक में पंजीकृत मोबाइल नंबर से भेजना आवश्यक है। मोबाइल नंबर पंजीकृत करने या बदलने के लिए वैध KYC दस्तावेज़ों के साथ अपनी नजदीकी शाखा में जाएँ।',
      'अलग SMS Banking पंजीकरण आवश्यक नहीं (Circular 01/2023, दिनांक 03.01.2023): hgb.bank.in/e-services/sms-banking के अनुसार इस SMS सेवा के लिए अलग से SMS banking registration कराने की आवश्यकता नहीं है।',
      'SHGB Mobile Banking App (Android व iOS): OTP मिलने के बाद Green PIN बनाने की प्रक्रिया SHGB Mobile Banking App में पूरी करनी होती है। ऐप में डेबिट कार्ड block/unblock करने, ट्रांज़ैक्शन लिमिट सेट करने और कार्ड PIN बदलने की सुविधा भी दर्ज है।',
      'WhatsApp Banking सीमा (Circular 21/2024, दिनांक 28.11.2024): यद्यपि WhatsApp Banking नंबर भी +91-8750711119 है, बैंक स्पष्ट करता है कि Green PIN, फंड ट्रांसफर और डेबिट कार्ड हॉटलिस्टिंग WhatsApp पर उपलब्ध नहीं हैं — ये SMS Banking की सुविधाएँ हैं।',
      'आधिकारिक टोल-फ्री हेल्पलाइन (hgb.bank.in/Contact/): सहायता के लिए 1800 180 7777 (18001807777) पर कॉल करें।',
    ],
    steps: [
      {
        label: 'Green PIN OTP के लिए SMS भेजें',
        detail:
          'अपने खाते में पंजीकृत मोबाइल नंबर से +91-8750711119 पर "DCPIN <space> DEBCARDNUMBER" लिखकर SMS भेजें (Circular 01/2023 दिनांक 03.01.2023 के अनुसार अलग SMS banking registration आवश्यक नहीं है)।',
      },
      {
        label: 'SHGB Mobile Banking App में Green PIN पूरा करें',
        detail:
          'OTP प्राप्त होने के बाद आधिकारिक SHGB Mobile Banking App (Android/iOS, hgb.bank.in/e-services/mobile-banking) में Green PIN बनाने की प्रक्रिया पूरी करें। OTP या PIN किसी को न बताएँ।',
      },
    ],
    undocumented: [
      'केवल ATM मशीन से Green PIN बनाने के स्क्रीन-दर-स्क्रीन मेन्यू चरण hgb.bank.in पर प्रकाशित नहीं हैं (/e-services/atm और /e-services/debit-card पेज HTTP 404 लौटाते हैं)।',
      'IVR या कॉल-सेंटर से Green PIN बनाने की कोई प्रक्रिया hgb.bank.in पर प्रकाशित नहीं है।',
      'शाखा से PIN regeneration या Green PIN से जुड़ा कोई शुल्क अनुसूची (fee schedule) hgb.bank.in पर प्रकाशित नहीं है।',
    ],
    troubleshooting: [
      {
        q: 'क्या +91-8750711119 पर WhatsApp संदेश भेजकर SHGB Green PIN बनाया जा सकता है?',
        a: 'नहीं। Circular 21/2024 (दिनांक 28.11.2024, hgb.bank.in/e-services/whatsapp-banking) स्पष्ट करता है कि Green PIN, फंड ट्रांसफर और डेबिट कार्ड हॉटलिस्टिंग WhatsApp पर उपलब्ध नहीं हैं — ये केवल SMS Banking सुविधाएँ हैं। Green PIN के लिए WhatsApp नहीं, बल्कि साधारण SMS ("DCPIN <space> DEBCARDNUMBER") +91-8750711119 पर भेजें।',
      },
      {
        q: 'मोबाइल नंबर पंजीकृत नहीं है या बदलना है तो क्या करें?',
        a: 'आधिकारिक निर्देश के अनुसार मोबाइल नंबर पंजीकृत करने या बदलने के लिए वैध KYC दस्तावेज़ों के साथ अपनी नजदीकी Haryana Gramin Bank शाखा में जाएँ।',
      },
      {
        q: 'SMS या SHGB Mobile Banking App में समस्या आने पर किस नंबर पर सहायता लें?',
        a: 'सहायता के लिए hgb.bank.in/Contact/ पर प्रकाशित आधिकारिक टोल-फ्री हेल्पलाइन 1800 180 7777 (18001807777) पर कॉल करें या अपनी नजदीकी शाखा से संपर्क करें। कॉल पर कभी भी अपना OTP या PIN न बताएँ।',
      },
    ],
    faqs: [
      {
        q: 'Haryana Gramin Bank (SHGB) ATM Green PIN बनाने का आधिकारिक तरीका क्या है?',
        a: 'आधिकारिक Circular 01/2023 (03.01.2023, hgb.bank.in/e-services/sms-banking) के अनुसार पंजीकृत मोबाइल नंबर से +91-8750711119 पर "DCPIN <space> DEBCARDNUMBER" SMS भेजें (अलग SMS banking registration की ज़रूरत नहीं) और OTP मिलने के बाद SHGB Mobile Banking App (Android/iOS) में Green PIN प्रक्रिया पूरी करें।',
      },
      {
        q: 'क्या WhatsApp Banking (+91-8750711119) से Haryana Gramin Bank Green PIN बन सकता है?',
        a: 'नहीं। Circular 21/2024 (28.11.2024, hgb.bank.in/e-services/whatsapp-banking) के अनुसार Green PIN, फंड ट्रांसफर और डेबिट कार्ड हॉटलिस्टिंग WhatsApp पर उपलब्ध नहीं हैं — ये SMS Banking की सुविधाएँ हैं।',
      },
      {
        q: 'SHGB Mobile Banking App में डेबिट कार्ड से जुड़ी और कौन-सी सुविधाएँ हैं?',
        a: 'hgb.bank.in/e-services/mobile-banking के अनुसार SHGB Mobile Banking App (Android व iOS) में डेबिट कार्ड block/unblock करने, ट्रांज़ैक्शन लिमिट सेट करने और कार्ड PIN बदलने की सुविधाएँ उपलब्ध हैं।',
      },
      {
        q: 'क्या hgb.bank.in पर ATM-only Green PIN चरण, IVR प्रक्रिया या शाखा PIN शुल्क प्रकाशित है?',
        a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक पेजों पर ATM-only Green PIN मेन्यू चरण (/e-services/atm व /e-services/debit-card HTTP 404 लौटाते हैं), IVR/call-center Green PIN प्रक्रिया या शाखा PIN regeneration शुल्क सूची प्रकाशित नहीं है। सहायता के लिए टोल-फ्री 1800 180 7777 या अपनी शाखा से पुष्टि करें।',
      },
    ],
    metaDescription:
      'हरियाणा ग्रामीण बैंक (SHGB) ATM Green PIN: +91-8750711119 पर DCPIN SMS भेजें व SHGB Mobile Banking App से पूरा करें (Circular 01/2023)।',
    contextNote: {
      text: 'आधिकारिक ब्रांडिंग: Haryana Gramin Bank (IFSC: PUNB0HGB001, प्रधान कार्यालय: रोहतक; पूर्व में Sarva Haryana Gramin Bank / SHGB)।',
      sourceUrl: 'https://hgb.bank.in/',
      checkedOn: '2026-12-13',
    },
  },

  iob: {
    // Official public sources verified 2026-12-13 (balcheck-wave5b-verified-20261213.json):
    // - https://www.iob.bank.in/en/Steps-to-Activate-E-Com-and-International-Transactions
    //   (3 detailed flows: IOB ATM OTP 5 steps, IOB Mobile Banking App Cards -> Activate -> Set PIN,
    //    IOB Internet Banking Cards -> Debit cards / IOB Cards -> IOB Debit Card Pin -> Set Green Pin)
    // - https://www.iob.bank.in/en/contact-centre-information
    //   (IVRS Sr. No. 40 Debit Card Green Pin Generation & Sr. No. 39 Change Pin on 1800 890 4445 / 1800 425 4445)
    // - https://www.iob.bank.in/en/debit-card
    // - https://www.iob.bank.in/en/contact-us (1800 425 4445, 1800 890 4445, 044-24371120, atmcard@iob.bank.in)
    // Evidence limits:
    // - NO SMS-based Debit Card Green PIN keyword or number published on iob.bank.in.
    // - Step-by-step IVRS menu prompt tree for Debit Card Green PIN generation is not published.
    // - Fee/charges for Green PIN generation are not stated on these procedure pages.
    slug: 'iob',
    channel: 'IOB ATM, Mobile App, Internet Banking व IVRS',
    sectionHeading: '📌 आधिकारिक तरीका — Indian Overseas Bank (IOB) ATM / Green PIN',
    prerequisitesHeading: 'आधिकारिक iob.bank.in पर सत्यापित माध्यम व शर्तें',
    summary:
      'Indian Overseas Bank की आधिकारिक वेबसाइट (iob.bank.in) डेबिट कार्ड ATM / Green PIN बनाने के लिए IOB ATM (OTP आधारित), IOB Mobile Banking App (Cards → Activate → Set PIN), IOB Internet Banking (Cards → Debit cards → Set Green PIN) और Contact Centre IVRS (1800 890 4445 / 1800 425 4445, Sr. No. 40) का उल्लेख करती है। नीचे IOB ATM का आधिकारिक 5-चरणीय क्रम और बाकी माध्यमों का सत्यापित विवरण दिया गया है।',
    officialEntry: {
      label: 'Indian Overseas Bank — आधिकारिक Debit Card Activation व Green PIN गाइड',
      url: 'https://www.iob.bank.in/en/Steps-to-Activate-E-Com-and-International-Transactions',
    },
    sourceUrl: 'https://www.iob.bank.in/en/Steps-to-Activate-E-Com-and-International-Transactions',
    checkedOn: '2026-12-13',
    sourceLabel: 'Indian Overseas Bank — Steps to Activate Debit Card / Green PIN व Contact Centre IVRS पेज (iob.bank.in)',
    additionalSources: [
      {
        label: 'IOB: Contact Centre IVRS सेवाएँ — Sr. No. 40 Green PIN व Sr. No. 39 Change PIN (iob.bank.in)',
        url: 'https://www.iob.bank.in/en/contact-centre-information',
      },
      {
        label: 'IOB: Debit Card जानकारी पेज (iob.bank.in/en/debit-card)',
        url: 'https://www.iob.bank.in/en/debit-card',
      },
      {
        label: 'IOB: Contact Us — टोल-फ्री 1800 425 4445 / 1800 890 4445 व 24×7 कार्ड हेल्पलाइन (iob.bank.in)',
        url: 'https://www.iob.bank.in/en/contact-us',
      },
    ],
    prerequisites: [
      'पंजीकृत मोबाइल नंबर व सक्रिय IOB डेबिट कार्ड: IOB ATM पर OTP प्राप्त करने तथा Mobile App / Internet Banking में प्रमाणीकरण के लिए खाते में पंजीकृत मोबाइल नंबर आवश्यक है।',
      'IOB Mobile Banking App से PIN सेट करना: ऐप में लॉगिन करें → Cards चुनें और अपना कार्ड चुनें → Activate चुनकर MPIN और OTP से प्रमाणित करें → Set PIN चुनकर नया Debit Card PIN बनाएं और MPIN व OTP से पुष्टि करें।',
      'IOB Internet Banking से Green PIN: लॉगिन करें → Cards → Debit cards (या IOB Cards → IOB Debit Card Pin → Set Green Pin) चुनें → खाता और कार्ड नंबर चुनें → Activate New Debit card पर क्लिक करें → कार्ड चुनकर Set Green PIN पर क्लिक करें → Debit Card expiry date व नया PIN दर्ज कर Transaction PIN और OTP से पुष्टि करें।',
      'Contact Centre IVRS (1800 890 4445 / 1800 425 4445): iob.bank.in/en/contact-centre-information के अनुसार IVRS पर Debit Card Green Pin Generation (Sr. No. 40) और Change Pin of Debit Card (Sr. No. 39) उपलब्ध हैं।',
      'आधिकारिक IOB हेल्पलाइन: टोल-फ्री 1800 425 4445 / 1800 890 4445 · 24×7 Debit Card हेल्पलाइन 044-24371120 · ईमेल atmcard@iob.bank.in · Overseas 24×7 (+91-44-35000124, +91-44-24371140, +91-040-35293602, +91-040-24787010)।',
    ],
    steps: [
      {
        label: 'IOB ATM में Debit Card डालें',
        detail: 'किसी भी Indian Overseas Bank (IOB) ATM मशीन में अपना Debit Card डालें।',
      },
      {
        label: 'पंजीकृत मोबाइल पर OTP प्राप्त करें',
        detail: 'कार्ड डालने पर आपके खाते में पंजीकृत मोबाइल नंबर पर एक OTP भेजा जाएगा।',
      },
      {
        label: 'Debit Card निकालकर दोबारा डालें',
        detail: 'आधिकारिक निर्देश के अनुसार ATM मशीन से अपना Debit Card निकालें और फिर से डालें।',
      },
      {
        label: 'प्राप्त OTP दर्ज करें',
        detail: 'पंजीकृत मोबाइल नंबर पर प्राप्त OTP को ATM स्क्रीन पर सावधानी से दर्ज करें।',
      },
      {
        label: 'नया 4-अंकीय ATM PIN बनाएं और पुष्टि करें',
        detail: 'अपना नया 4-अंकीय ATM PIN दर्ज करें और पुष्टि करें। PIN सफलतापूर्वक बनते ही आपका Debit Card सक्रिय (activated) होकर उपयोग के लिए तैयार हो जाता है।',
      },
    ],
    undocumented: [
      'SMS के ज़रिए Debit Card Green PIN बनाने का कोई कीवर्ड या नंबर iob.bank.in के जांचे गए पेजों (Steps-to-Activate-E-Com-and-International-Transactions व contact-centre-information) पर प्रकाशित नहीं है।',
      'Contact Centre IVRS (1800 890 4445 / 1800 425 4445) पर Green PIN Generation (Sr. No. 40) के लिए चरण-दर-चरण IVRS मेन्यू प्रॉम्प्ट क्रम प्रकाशित नहीं है।',
      'जांचे गए इन प्रक्रिया पेजों पर Green PIN generation शुल्क (fee) या OTP की समय-सीमा का उल्लेख नहीं है।',
    ],
    troubleshooting: [
      {
        q: 'क्या IOB ATM के अलावा मोबाइल ऐप या इंटरनेट बैंकिंग से भी Green PIN सेट कर सकते हैं?',
        a: 'हाँ। iob.bank.in के अनुसार IOB Mobile Banking App में Cards → कार्ड चुनें → Activate (MPIN + OTP) → Set PIN (MPIN + OTP) से, और IOB Internet Banking में Cards → Debit cards (या IOB Cards → IOB Debit Card Pin → Set Green Pin) → Activate New Debit card → Set Green PIN (expiry date + transaction PIN + OTP) से PIN सेट किया जा सकता है।',
      },
      {
        q: 'क्या IOB Contact Centre IVRS से Debit Card Green PIN या PIN Change उपलब्ध है?',
        a: 'iob.bank.in/en/contact-centre-information के अनुसार टोल-फ्री नंबर 1800 890 4445 या 1800 425 4445 के IVRS पर Debit Card Green Pin Generation (Sr. No. 40) और Change Pin of Debit Card (Sr. No. 39) सूचीबद्ध हैं। चूंकि सटीक IVRS कुंजी क्रम प्रकाशित नहीं है, कॉल पर सुनाए जाने वाले निर्देशों का पालन करें।',
      },
      {
        q: 'OTP न आए या कार्ड सक्रियण में समस्या हो तो कहाँ संपर्क करें?',
        a: 'टोल-फ्री 1800 425 4445 / 1800 890 4445, 24×7 Debit Card हेल्पलाइन 044-24371120 या ईमेल atmcard@iob.bank.in पर संपर्क करें। कॉल या ईमेल पर कभी भी OTP, PIN या CVV साझा न करें।',
      },
    ],
    faqs: [
      {
        q: 'Indian Overseas Bank (IOB) ATM मशीन पर Debit Card Green PIN कैसे बनाएं?',
        a: 'आधिकारिक iob.bank.in गाइड के अनुसार किसी भी IOB ATM में Debit Card डालें → पंजीकृत मोबाइल पर OTP आएगा → कार्ड निकालकर दोबारा डालें → प्राप्त OTP दर्ज करें → नया 4-अंकीय ATM PIN बनाएं और पुष्टि करें। PIN बनते ही कार्ड सक्रिय हो जाता है।',
      },
      {
        q: 'IOB Mobile Banking App और Internet Banking से Debit Card PIN कैसे सेट करें?',
        a: 'IOB Mobile Banking App में Cards → कार्ड चुनें → Activate (MPIN व OTP) → Set PIN (MPIN व OTP) विकल्प का उपयोग करें। IOB Internet Banking में Cards → Debit cards (या IOB Cards → IOB Debit Card Pin → Set Green Pin) में जाकर Activate New Debit card और फिर Set Green PIN (expiry date, Transaction PIN व OTP) पूरा करें।',
      },
      {
        q: 'क्या IOB IVRS से Green PIN बनाया या बदला जा सकता है?',
        a: 'हाँ, iob.bank.in/en/contact-centre-information के अनुसार टोल-फ्री 1800 890 4445 / 1800 425 4445 पर IVRS के माध्यम से Debit Card Green Pin Generation (Sr. No. 40) और Change Pin of Debit Card (Sr. No. 39) उपलब्ध हैं। सटीक IVRS मेन्यू प्रॉम्प्ट क्रम वेबसाइट पर प्रकाशित नहीं है।',
      },
      {
        q: 'क्या IOB में SMS के माध्यम से Debit Card Green PIN बनाने का कोई नंबर या कीवर्ड प्रकाशित है?',
        a: 'नहीं। 2026-12-13 को जांचे गए iob.bank.in के आधिकारिक पेजों पर SMS-आधारित Debit Card Green PIN कीवर्ड या नंबर प्रकाशित नहीं है। सहायता के लिए 1800 425 4445, 1800 890 4445 या 044-24371120 (atmcard@iob.bank.in) पर संपर्क करें।',
      },
    ],
    metaDescription:
      'इंडियन ओवरसीज बैंक (IOB) ATM PIN: IOB ATM OTP, Mobile App, Internet Banking व IVRS (1800 425 4445 / 1800 890 4445) से Green PIN।',
  },

  'jio-payments': {
    // Official public sources verified 2026-12-13 (balcheck-wave5b-verified-20261213.json):
    // - https://www.jiopayments.bank.in/docs/key-policy/debit-card-issuance-policy-updated.pdf
    //   (Debit Card Issuance Policy V2.1, last reviewed Apr 11, 2026, Section 3.1.5: 4-digit PIN via
    //    Mobile App (JioFinance / MyJio App), Internet Banking, and Interactive Voice Response (IVR) Mode)
    // - https://www.jiopayments.bank.in/docs/interest-rates-and-service-charges/new-schedule-of-charges-and-transaction-limits-01-sep-2025.pdf
    //   (Schedule of Charges w.e.f. 01 Sep 2025: "Pin Generation - Mobile Banking: Nil" across Physical RuPay Platinum Debit Card variants)
    // - https://www.jiopayments.bank.in/faqs/ (card details under 'profile', limits under 'card preferences' -> 'card controls', block/unblock under 'Card preferences' -> 'service requests' on JioFinance or MyJio App; balance checked via MyJio/JioFinance App with MPIN/biometric)
    // - https://www.jiopayments.bank.in/cards/
    // - https://www.jiopayments.bank.in/contact-us/ (Toll-Free 1800 890 7070, we.care@jiopayments.bank.in)
    // - https://www.jiopayments.bank.in/grievance-redressal/
    // Evidence limits:
    // - Step-by-step UI screen clicks inside JioFinance/MyJio App are not published.
    // - Step-by-step IVR menu flow/prompt sequence is not published.
    // - Whether Virtual RuPay Platinum Debit Card requires a separate ATM PIN is not specified.
    // - No missed-call balance enquiry number is published (1800 890 7070 is toll-free customer care; 1800-889-1000 is not published on jiopayments.bank.in).
    slug: 'jio-payments',
    channel: 'JioFinance / MyJio App, Internet Banking व IVR (नीति V2.1)',
    sectionHeading: '📌 आधिकारिक जानकारी — Jio Payments Bank Debit Card ATM PIN',
    prerequisitesHeading: 'आधिकारिक jiopayments.bank.in नीति व शुल्क सूची में सत्यापित तथ्य',
    summary:
      'Jio Payments Bank की आधिकारिक Debit Card Issuance Policy V2.1 (अंतिम समीक्षा 11 अप्रैल 2026, Section 3.1.5) के अनुसार ग्राहक 4-अंकीय Debit Card PIN को Mobile App (JioFinance / MyJio App), Internet Banking या Interactive Voice Response (IVR) माध्यम से बना सकते हैं। 1 सितंबर 2025 से प्रभावी Schedule of Charges में Physical RuPay Platinum Debit Card के लिए "Pin Generation - Mobile Banking: Nil" दर्ज है। हालांकि ऐप के अंदर के स्क्रीन-दर-स्क्रीन क्लिक और IVR मेन्यू प्रॉम्प्ट प्रकाशित नहीं हैं, इसलिए हम कोई काल्पनिक चरण नहीं देते।',
    officialEntry: {
      label: 'Jio Payments Bank — आधिकारिक Cards पेज (jiopayments.bank.in)',
      url: 'https://www.jiopayments.bank.in/cards/',
    },
    sourceUrl: 'https://www.jiopayments.bank.in/docs/key-policy/debit-card-issuance-policy-updated.pdf',
    checkedOn: '2026-12-13',
    sourceLabel: 'Jio Payments Bank — Debit Card Issuance Policy V2.1 (Section 3.1.5) व Schedule of Charges (01 Sep 2025)',
    additionalSources: [
      {
        label: 'Jio Payments Bank: Schedule of Charges w.e.f. 01 Sep 2025 (Mobile Banking PIN Generation: Nil)',
        url: 'https://www.jiopayments.bank.in/docs/interest-rates-and-service-charges/new-schedule-of-charges-and-transaction-limits-01-sep-2025.pdf',
      },
      {
        label: 'Jio Payments Bank: Debit Cards जानकारी (jiopayments.bank.in/cards/)',
        url: 'https://www.jiopayments.bank.in/cards/',
      },
      {
        label: 'Jio Payments Bank: आधिकारिक FAQs — JioFinance / MyJio App कार्ड नियंत्रण (jiopayments.bank.in/faqs/)',
        url: 'https://www.jiopayments.bank.in/faqs/',
      },
      {
        label: 'Jio Payments Bank: Contact Us — टोल-फ्री 1800 890 7070 व we.care@jiopayments.bank.in',
        url: 'https://www.jiopayments.bank.in/contact-us/',
      },
      {
        label: 'Jio Payments Bank: Grievance Redressal (jiopayments.bank.in/grievance-redressal/)',
        url: 'https://www.jiopayments.bank.in/grievance-redressal/',
      },
    ],
    prerequisites: [
      'Debit Card Issuance Policy V2.1 (Section 3.1.5, समीक्षा 11 अप्रैल 2026): डेबिट कार्ड के उपयोग के लिए 4-अंकीय गोपनीय PIN ग्राहक द्वारा Mobile App (JioFinance / MyJio App), Internet Banking या Interactive Voice Response (IVR) माध्यम से जनरेट किया जा सकता है।',
      'Schedule of Charges (w.e.f. 01 Sep 2025): Physical RuPay Platinum Debit Card वेरिएंट्स के लिए आधिकारिक शुल्क सूची में "Pin Generation - Mobile Banking: Nil" दर्ज है।',
      'JioFinance / MyJio App कार्ड नियंत्रण (jiopayments.bank.in/faqs/): आधिकारिक FAQs के अनुसार डेबिट कार्ड विवरण "profile" के अंतर्गत, ट्रांज़ैक्शन सीमाएँ "card preferences" → "card controls" के अंतर्गत और कार्ड block/unblock "Card preferences" → "service requests" के अंतर्गत उपलब्ध हैं।',
      'आधिकारिक वेबसाइट व हेल्पलाइन स्पष्टीकरण (jiopayments.bank.in/contact-us/): बैंक की वर्तमान आधिकारिक वेबसाइट https://www.jiopayments.bank.in/ है, टोल-फ्री हेल्पलाइन 1800 890 7070 (18008907070) और ईमेल we.care@jiopayments.bank.in है। (ध्यान दें: 1800 890 7070 कस्टमर केयर हेल्पलाइन है, मिस्ड-कॉल बैलेंस नंबर नहीं; पुराना 1800-889-1000 jiopayments.bank.in पर प्रकाशित नहीं है।)',
    ],
    // jiopayments.bank.in does NOT publish step-by-step JioFinance/MyJio App UI clicks or IVR prompt trees;
    // keep steps empty so no fabricated HowTo schema is emitted.
    steps: [],
    undocumented: [
      'JioFinance या MyJio App के अंदर Debit Card PIN सेट/रीसेट करने के स्क्रीन-दर-स्क्रीन UI क्लिक आधिकारिक FAQs या नीति PDF में प्रकाशित नहीं हैं।',
      'IVR मोड से Debit Card PIN जनरेट करने का चरण-दर-चरण फोन प्रॉम्प्ट क्रम प्रकाशित नहीं है।',
      'Virtual RuPay Platinum Debit Card के लिए अलग ATM PIN आवश्यक है या नहीं, यह आधिकारिक पेजों पर स्पष्ट नहीं किया गया है।',
      'jiopayments.bank.in पर कोई missed-call balance enquiry नंबर प्रकाशित नहीं है — FAQs के अनुसार बैलेंस MyJio App या JioFinance App (MPIN/biometric) से देखा जाता है, और 1800 890 7070 आधिकारिक टोल-फ्री हेल्पलाइन है (1800-889-1000 jiopayments.bank.in पर प्रकाशित नहीं है)।',
    ],
    troubleshooting: [
      {
        q: 'JioFinance या MyJio App में Debit Card विकल्प कहाँ दिखते हैं?',
        a: 'jiopayments.bank.in/faqs/ के अनुसार JioFinance या MyJio App में डेबिट कार्ड विवरण "profile" के अंतर्गत, ट्रांज़ैक्शन सीमाएँ "card preferences" → "card controls" में और कार्ड block/unblock "Card preferences" → "service requests" में मिलते हैं। PIN सेटअप के सटीक इन-ऐप स्क्रीन विकल्प प्रकाशित न होने पर ऐप में दिए निर्देश देखें या 1800 890 7070 पर सहायता लें।',
      },
      {
        q: 'Jio Payments Bank Mobile Banking से PIN जनरेट करने का आधिकारिक शुल्क क्या है?',
        a: '1 सितंबर 2025 से प्रभावी आधिकारिक Schedule of Charges में Physical RuPay Platinum Debit Card वेरिएंट्स के लिए "Pin Generation - Mobile Banking: Nil" दर्ज है। अन्य किसी माध्यम के शुल्क के लिए आधिकारिक शुल्क सूची या 1800 890 7070 से पुष्टि करें।',
      },
      {
        q: 'सहायता के लिए Jio Payments Bank का सही टोल-फ्री नंबर और ईमेल क्या है?',
        a: 'jiopayments.bank.in/contact-us/ के अनुसार आधिकारिक टोल-फ्री हेल्पलाइन 1800 890 7070 और ईमेल we.care@jiopayments.bank.in है। (डेटासेट में पुराना 1800-889-1000 लाइव jiopayments.bank.in पर प्रकाशित नहीं है।) कॉल या ईमेल पर कभी OTP, MPIN या ATM PIN साझा न करें।',
      },
    ],
    faqs: [
      {
        q: 'Jio Payments Bank Debit Card PIN किन माध्यमों से बनाया जा सकता है?',
        a: 'Jio Payments Bank की Debit Card Issuance Policy V2.1 (Section 3.1.5, अंतिम समीक्षा 11 अप्रैल 2026) के अनुसार ग्राहक Mobile App (JioFinance / MyJio App), Internet Banking और Interactive Voice Response (IVR) माध्यम से 4-अंकीय गोपनीय PIN जनरेट कर सकते हैं।',
      },
      {
        q: 'Jio Payments Bank में Mobile Banking से Debit Card PIN बनाने का शुल्क क्या है?',
        a: 'आधिकारिक Schedule of Charges (w.e.f. 01 Sep 2025) में Physical RuPay Platinum Debit Card वेरिएंट्स के लिए "Pin Generation - Mobile Banking: Nil" प्रकाशित है। अन्य किसी शुल्क या अपडेट के लिए jiopayments.bank.in पर ताज़ा शुल्क सूची देखें।',
      },
      {
        q: 'क्या jiopayments.bank.in पर JioFinance / MyJio App या IVR के चरण-दर-चरण PIN स्टेप्स प्रकाशित हैं?',
        a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक पेजों व PDF पर JioFinance/MyJio App के अंदर के सटीक PIN सेटअप क्लिक, IVR प्रॉम्प्ट क्रम या Virtual RuPay Platinum Debit Card के लिए अलग ATM PIN की आवश्यकता प्रकाशित नहीं है। सहायता के लिए आधिकारिक टोल-फ्री 1800 890 7070 या we.care@jiopayments.bank.in पर संपर्क करें।',
      },
      {
        q: 'Jio Payments Bank की आधिकारिक वेबसाइट और हेल्पलाइन क्या है — क्या 1800 890 7070 मिस्ड-कॉल नंबर है?',
        a: 'वर्तमान आधिकारिक वेबसाइट https://www.jiopayments.bank.in/ है। 1800 890 7070 आधिकारिक टोल-फ्री कस्टमर केयर हेल्पलाइन है (ईमेल: we.care@jiopayments.bank.in), न कि मिस्ड-कॉल बैलेंस नंबर — FAQs के अनुसार बैलेंस MyJio App या JioFinance App से MPIN/biometric द्वारा देखा जाता है।',
      },
    ],
    metaDescription:
      'जियो पेमेंट्स बैंक (Jio Payments Bank) ATM PIN: नीति V2.1 में JioFinance/MyJio App, Net Banking व IVR, शुल्क Nil (Sep 2025); 1800 890 7070।',
    contextNote: {
      text: 'आधिकारिक डोमेन व हेल्पलाइन स्पष्टीकरण: Jio Payments Bank की वर्तमान आधिकारिक वेबसाइट https://www.jiopayments.bank.in/ है और टोल-फ्री हेल्पलाइन 1800 890 7070 है (पुराना 1800-889-1000 लाइव साइट पर प्रकाशित नहीं है)।',
      sourceUrl: 'https://www.jiopayments.bank.in/contact-us/',
      checkedOn: '2026-12-13',
    },
  },

  'assam-gramin': {
    // Official public sources verified 2026-12-13 (balcheck-wave6a-verified-20261213.json):
    // - https://agvb.bank.in/sub-content/banking-product/digital-and-online-banking/mobile-banking (Android/iOS app: Debit Card Hotlist / PIN Generation / Set Limit)
    // - https://agvb.bank.in/menu-content/get-content/services/atm (RuPay ATM cum Debit Card at any NFS ATM in India; Change of PIN)
    // - https://mbs.agvb.bank.in/ (branch form or onscreen/device-binding registration)
    // - https://agvb.bank.in/sub-content/banking-product/digital-and-online-banking/sms-banking (9278365450 lists BAL, MINSTMT, HOT only — no PIN keyword)
    // - https://agvb.bank.in/sub-content/banking-product/digital-and-online-banking/missed-call-banking (1800-202-3006)
    // - https://agvb.bank.in/menu-content/get-content/others/important-forms (EMV ATM Application Form)
    // - https://agvb.bank.in/ (Toll-Free 1800-180-7777, Mobile Banking support 9957183639 / mbanking@agvb.co.in, hoagb@agvb.bank.in)
    slug: 'assam-gramin',
    channel: 'AGVB Mobile Banking App (PIN Generation) व NFS ATM (PIN Change)',
    sectionHeading: '📌 आधिकारिक जानकारी — Assam Gramin Vikash Bank (AGVB) ATM / Debit Card PIN',
    prerequisitesHeading: 'आधिकारिक agvb.bank.in पर सत्यापित माध्यम और तथ्य',
    summary:
      'Assam Gramin Vikash Bank (AGVB) की आधिकारिक वेबसाइट agvb.bank.in के Mobile Banking पेज पर Android और iOS ऐप की सुविधाओं में "Debit Card Hotlist / PIN Generation / Set Limit" सूचीबद्ध है, और ATM सेवा पेज पर भारत के किसी भी NFS नेटवर्क ATM पर "Change of PIN" की सुविधा दर्ज है। हालांकि agvb.bank.in पर कोई SMS/IVR Green PIN प्रक्रिया या स्क्रीन-दर-स्क्रीन OTP चरण प्रकाशित नहीं हैं — इसलिए हम कोई काल्पनिक चरण नहीं देते।',
    officialEntry: {
      label: 'Assam Gramin Vikash Bank — Mobile Banking व PIN Generation पेज',
      url: 'https://agvb.bank.in/sub-content/banking-product/digital-and-online-banking/mobile-banking',
    },
    sourceUrl: 'https://agvb.bank.in/sub-content/banking-product/digital-and-online-banking/mobile-banking',
    checkedOn: '2026-12-13',
    sourceLabel: 'Assam Gramin Vikash Bank — Mobile Banking व ATM सेवा पेज (agvb.bank.in)',
    additionalSources: [
      {
        label: 'AGVB: ATM सेवाएँ — NFS नेटवर्क ATM व Change of PIN (agvb.bank.in)',
        url: 'https://agvb.bank.in/menu-content/get-content/services/atm',
      },
      {
        label: 'AGVB: Mobile Banking पंजीकरण पोर्टल (mbs.agvb.bank.in)',
        url: 'https://mbs.agvb.bank.in/',
      },
      {
        label: 'AGVB: SMS Banking — 9278365450 पर केवल BAL, MINSTMT, HOT (agvb.bank.in)',
        url: 'https://agvb.bank.in/sub-content/banking-product/digital-and-online-banking/sms-banking',
      },
      {
        label: 'AGVB: Important Forms — EMV ATM Application Form (agvb.bank.in)',
        url: 'https://agvb.bank.in/menu-content/get-content/others/important-forms',
      },
      {
        label: 'AGVB: आधिकारिक वेबसाइट व टोल-फ्री हेल्पलाइन 1800-180-7777 (agvb.bank.in)',
        url: 'https://agvb.bank.in/',
      },
    ],
    prerequisites: [
      'AGVB Mobile Banking App (Android — Google Play Store व iOS — App Store): आधिकारिक mobile-banking पेज पर "Debit Card Hotlist / PIN Generation / Set Limit" सुविधा सूचीबद्ध है। ATM कार्ड धारक ऑन-स्क्रीन निर्देशों व डिवाइस बाइंडिंग (या mbs.agvb.bank.in के अनुसार शाखा फॉर्म) से ऐप पंजीकृत कर सकते हैं।',
      'NFS नेटवर्क ATM (agvb.bank.in/menu-content/get-content/services/atm): AGVB का RuPay ATM cum Debit Card भारत में किसी भी NFS नेटवर्क ATM पर काम करता है और ATM पर "Change of PIN" सुविधा समर्थित है।',
      'शाखा फॉर्म (important-forms): नए/संबंधित ATM कार्ड अनुरोध के लिए वेबसाइट पर "EMV ATM Application Form" उपलब्ध है।',
      'आधिकारिक AGVB हेल्पलाइन: टोल-फ्री 1800-180-7777 · मोबाइल बैंकिंग सहायता 9957183639 / mbanking@agvb.co.in · हेड ऑफिस ईमेल hoagb@agvb.bank.in · मिस्ड-कॉल बैलेंस 1800-202-3006।',
    ],
    steps: [],
    undocumented: [
      'agvb.bank.in पर "Green PIN" नाम से या OTP-आधारित ATM मशीन Green PIN के चरण-दर-स्क्रीन निर्देश प्रकाशित नहीं हैं।',
      'SMS के ज़रिए ATM PIN बनाने का कोई कीवर्ड प्रकाशित नहीं है — agvb.bank.in के SMS Banking पेज (9278365450) पर केवल BAL, MINSTMT और HOT कमांड सूचीबद्ध हैं।',
      'टोल-फ्री 1800-180-7777 पर कोई IVR-आधारित ATM PIN जनरेशन मेन्यू प्रकाशित नहीं है।',
      'mobile-banking उप-पेज पर AGVB Mobile Banking ऐप का सटीक ब्रांड नाम, इन-ऐप क्लिक क्रम या PIN जनरेशन शुल्क/OTP वैधता प्रकाशित नहीं है।',
    ],
    troubleshooting: [
      {
        q: 'AGVB Mobile Banking ऐप में Debit Card PIN Generation कैसे सक्रिय करें?',
        a: 'agvb.bank.in और mbs.agvb.bank.in के अनुसार ATM कार्ड धारक ऑन-स्क्रीन निर्देशों व डिवाइस बाइंडिंग अथवा शाखा फॉर्म द्वारा Mobile Banking पंजीकृत कर सकते हैं। तकनीकी सहायता के लिए 9957183639 या mbanking@agvb.co.in पर संपर्क करें।',
      },
      {
        q: 'क्या AGVB में SMS या IVR से Green PIN बनाया जा सकता है?',
        a: 'नहीं। 2026-12-13 को जांचे गए agvb.bank.in पेजों पर कोई SMS PIN कीवर्ड (9278365450 पर केवल BAL, MINSTMT और HOT हैं) या 1800-180-7777 पर IVR Green PIN मेन्यू प्रकाशित नहीं है।',
      },
      {
        q: 'नए कार्ड का PIN न बन पाए तो कहाँ संपर्क करें?',
        a: 'अपनी AGVB शाखा में संपर्क करें या आधिकारिक टोल-फ्री हेल्पलाइन 1800-180-7777 (या मोबाइल बैंकिंग सहायता 9957183639 / mbanking@agvb.co.in) से मार्गदर्शन लें। कभी भी OTP या PIN किसी को न बताएँ।',
      },
    ],
    faqs: [
      {
        q: 'Assam Gramin Vikash Bank (AGVB) Debit Card PIN बनाने या बदलने के आधिकारिक माध्यम क्या हैं?',
        a: '2026-12-13 को जांचे गए आधिकारिक agvb.bank.in पेजों के अनुसार AGVB Mobile Banking ऐप (Android व iOS) में "Debit Card Hotlist / PIN Generation / Set Limit" सुविधा सूचीबद्ध है, और भारत के किसी भी NFS नेटवर्क ATM पर RuPay Debit Card के लिए "Change of PIN" उपलब्ध है।',
      },
      {
        q: 'क्या agvb.bank.in पर SMS या IVR से Green PIN बनाने की प्रक्रिया दी गई है?',
        a: 'नहीं। AGVB के SMS Banking पेज (9278365450) पर केवल BAL, MINSTMT और HOT कमांड दर्ज हैं — कोई PIN जनरेशन SMS कीवर्ड या 1800-180-7777 पर IVR Green PIN मेन्यू प्रकाशित नहीं है।',
      },
      {
        q: 'क्या AGVB के ATM पेज पर OTP-आधारित ATM Green PIN के चरण प्रकाशित हैं?',
        a: 'नहीं। agvb.bank.in/menu-content/get-content/services/atm पर NFS नेटवर्क ATM पर Change of PIN का उल्लेख है, लेकिन स्क्रीन-दर-स्क्रीन OTP Green PIN चरण प्रकाशित नहीं हैं। सटीक सहायता के लिए अपनी शाखा या 1800-180-7777 से पूछें।',
      },
      {
        q: 'AGVB ATM/Debit Card और Mobile Banking सहायता के आधिकारिक नंबर क्या हैं?',
        a: 'agvb.bank.in के अनुसार टोल-फ्री हेल्पलाइन 1800-180-7777, मोबाइल बैंकिंग सहायता 9957183639 / mbanking@agvb.co.in और हेड ऑफिस ईमेल hoagb@agvb.bank.in है (मिस्ड-कॉल बैलेंस: 1800-202-3006)। कॉल या ईमेल पर कभी OTP या PIN न बताएँ।',
      },
    ],
    metaDescription:
      'असम ग्रामीण विकाश बैंक (AGVB) ATM PIN: Mobile Banking ऐप में PIN Generation व NFS ATM पर PIN Change। SMS/IVR Green PIN प्रकाशित नहीं; 1800-180-7777।',
  },

  nainital: {
    // Official public sources verified 2026-12-13 (balcheck-wave6a-verified-20261213.json):
    // - https://nainitalbank.bank.in/en/debit-card (Official Green PIN via Sarvatra CardSafe app Android/iOS; 24x7 helpline 1800 180 4031 / 05946 250152 / atmhelpdesk@nainitalbank.co.in)
    // - https://www.nainitalbank.bank.in/ (General queries 8069840140, 10 AM - 6 PM)
    // - https://nainitalbank.bank.in/en/pages/faq (NAINI NEO mobile banking app does not list Debit Card PIN generation)
    slug: 'nainital',
    channel: 'Sarvatra CardSafe App (Android / iOS) — Green PIN',
    sectionHeading: '📌 आधिकारिक तरीका — Nainital Bank Green PIN (Sarvatra CardSafe App)',
    prerequisitesHeading: 'आधिकारिक nainitalbank.bank.in पर सत्यापित शर्तें व नियंत्रण',
    summary:
      'Nainital Bank के आधिकारिक Debit Card पेज (nainitalbank.bank.in/en/debit-card) के अनुसार Debit Card का Green PIN "Sarvatra CardSafe" मोबाइल ऐप (Google Play Store व App Store) के माध्यम से सेट किया जाता है। नीचे आधिकारिक 11-चरणीय प्रक्रिया और 24×7 डेबिट कार्ड हेल्पलाइन विवरण दिया गया है। ATM मशीन, SMS या IVR से Green PIN की प्रक्रिया आधिकारिक पेज पर प्रकाशित नहीं है।',
    officialEntry: {
      label: 'Nainital Bank — आधिकारिक Debit Card व Green PIN पेज (nainitalbank.bank.in)',
      url: 'https://nainitalbank.bank.in/en/debit-card',
    },
    sourceUrl: 'https://nainitalbank.bank.in/en/debit-card',
    checkedOn: '2026-12-13',
    sourceLabel: 'Nainital Bank — Debit Card & Green PIN (Sarvatra CardSafe) गाइड (nainitalbank.bank.in/en/debit-card)',
    additionalSources: [
      {
        label: 'Nainital Bank: आधिकारिक वेबसाइट व संपर्क (www.nainitalbank.bank.in)',
        url: 'https://www.nainitalbank.bank.in/',
      },
      {
        label: 'Nainital Bank: आधिकारिक FAQs — NAINI NEO ऐप विवरण (nainitalbank.bank.in/en/pages/faq)',
        url: 'https://nainitalbank.bank.in/en/pages/faq',
      },
    ],
    prerequisites: [
      'Sarvatra CardSafe ऐप (Google Play Store Android / App Store iOS): Nainital Bank का आधिकारिक Debit Card Green PIN इसी ऐप से सेट होता है।',
      'आवश्यक विवरण: बैंक खाते में पंजीकृत मोबाइल नंबर (OTP हेतु), सक्रिय Nainital Bank डेबिट कार्ड (अंतिम 4 अंक, एक्सपायरी MM/YYYY, CVV) और खाता संख्या (Account Number)।',
      'Sarvatra CardSafe में अतिरिक्त कार्ड नियंत्रण: इस ऐप से ATM, POS और ECOM चैनल चालू/बंद (enable/disable) करना, चैनल-वार दैनिक लेनदेन सीमा तय करना और कार्ड block/unblock करना भी उपलब्ध है।',
      '24×7 डेबिट कार्ड व ATM हेल्पलाइन (nainitalbank.bank.in/en/debit-card): टोल-फ्री 1800 180 4031, लैंडलाइन 05946 250152 और ईमेल atmhelpdesk@nainitalbank.co.in। सामान्य पूछताछ: 8069840140 (0 या +91 जोड़ें; सुबह 10 से शाम 6 बजे; 2रे/4थे शनिवार, रविवार व बैंक अवकाश को बंद)।',
    ],
    steps: [
      {
        label: 'Sarvatra CardSafe ऐप डाउनलोड करें',
        detail: 'Google Play Store (Android) या App Store (iOS) से आधिकारिक "Sarvatra CardSafe" मोबाइल ऐप डाउनलोड व इंस्टॉल करें।',
      },
      {
        label: 'पंजीकृत मोबाइल नंबर से लॉगिन शुरू करें',
        detail: 'Sarvatra CardSafe ऐप खोलें और अपने Nainital Bank खाते में पंजीकृत मोबाइल नंबर से लॉगिन शुरू करें।',
      },
      {
        label: 'लॉगिन OTP सत्यापित करें',
        detail: 'पंजीकृत मोबाइल नंबर पर प्राप्त OTP को ऐप में दर्ज करके मोबाइल नंबर सत्यापित करें।',
      },
      {
        label: '4-अंकीय ऐप पासवर्ड सेट करें',
        detail: 'Sarvatra CardSafe ऐप को सुरक्षित रखने के लिए अपना 4-अंकीय ऐप लॉगिन पासवर्ड सेट करें।',
      },
      {
        label: 'डेबिट कार्ड के अंतिम 4 अंक सत्यापित करें',
        detail: 'ऐप में दिखने वाले अपने Nainital Bank डेबिट कार्ड के अंतिम 4 अंक (last 4 digits) जांचकर सत्यापित करें।',
      },
      {
        label: '"Set PIN" विकल्प पर क्लिक करें',
        detail: 'अपना कार्ड चुनने के बाद स्क्रीन पर दिए "Set PIN" विकल्प पर क्लिक करें।',
      },
      {
        label: 'खाता संख्या, एक्सपायरी व CVV भरें',
        detail: 'मांगे गए विवरण — अपना Account Number, कार्ड की Expiry Date (MM/YYYY) और 3-अंकीय CVV — केवल आधिकारिक Sarvatra CardSafe ऐप में दर्ज करें।',
      },
      {
        label: '"Generate OTP" पर टैप करें',
        detail: 'कार्ड विवरण भरने के बाद PIN सेटअप की पुष्टि के लिए "Generate OTP" विकल्प चुनें।',
      },
      {
        label: 'प्राप्त OTP दर्ज करें',
        detail: 'आपके पंजीकृत मोबाइल नंबर पर प्राप्त Green PIN OTP को ऐप में सावधानी से दर्ज करें।',
      },
      {
        label: 'पसंदीदा Debit Card PIN दर्ज करें',
        detail: 'अपने Nainital Bank डेबिट कार्ड के लिए अपनी पसंद का नया ATM / Debit Card PIN दर्ज करें।',
      },
      {
        label: 'PIN पुष्टि कर सेटअप पूरा करें',
        detail: 'नए PIN की पुष्टि कर सबमिट करें; प्रक्रिया पूरी होते ही आप Sarvatra CardSafe से ATM/POS/ECOM सीमाएँ भी नियंत्रित कर सकते हैं।',
      },
    ],
    undocumented: [
      'nainitalbank.bank.in/en/debit-card पर ATM मशीन से Green PIN बनाने के चरण प्रकाशित नहीं हैं।',
      'SMS या IVR के माध्यम से Green PIN जनरेट करने की कोई प्रक्रिया आधिकारिक साइट पर प्रकाशित नहीं है।',
      'NAINI NEO मोबाइल बैंकिंग ऐप (nainitalbank.bank.in/en/pages/faq) की सुविधाओं में Debit Card PIN जनरेशन सूचीबद्ध नहीं है — इसके लिए Sarvatra CardSafe ऐप ही प्रकाशित है।',
      'हमारे डेटासेट में दर्ज 1800-345-4500 वर्तमान nainitalbank.bank.in फ़ुटर पर नहीं दिखता (लाइव साइट पर 24×7 डेबिट कार्ड टोल-फ्री 1800 180 4031, 05946 250152 व atmhelpdesk@nainitalbank.co.in प्रकाशित हैं)। PIN शुल्क व OTP वैधता भी इस पेज पर निर्दिष्ट नहीं है।',
    ],
    troubleshooting: [
      {
        q: 'क्या NAINI NEO ऐप से Nainital Bank ATM PIN बनाया जा सकता है?',
        a: 'nainitalbank.bank.in/en/pages/faq में NAINI NEO मोबाइल बैंकिंग ऐप के अंतर्गत Debit Card PIN जनरेशन सूचीबद्ध नहीं है। आधिकारिक debit-card पेज के अनुसार Green PIN के लिए Sarvatra CardSafe ऐप का उपयोग किया जाता है।',
      },
      {
        q: 'Sarvatra CardSafe में OTP न आए या कार्ड न दिखे तो क्या करें?',
        a: 'सुनिश्चित करें कि आप बैंक खाते में पंजीकृत मोबाइल नंबर का ही उपयोग कर रहे हैं। समस्या होने पर 24×7 डेबिट कार्ड हेल्पलाइन 1800 180 4031, 05946 250152 या ईमेल atmhelpdesk@nainitalbank.co.in पर संपर्क करें।',
      },
      {
        q: 'क्या Nainital Bank ATM मशीन, SMS या IVR से Green PIN की सुविधा है?',
        a: '2026-12-13 को जांचे गए nainitalbank.bank.in/en/debit-card पेज पर ATM मशीन, SMS या IVR से Green PIN बनाने के चरण प्रकाशित नहीं हैं — केवल Sarvatra CardSafe ऐप की प्रक्रिया प्रकाशित है।',
      },
    ],
    faqs: [
      {
        q: 'Nainital Bank Debit Card का Green PIN कैसे बनाएं?',
        a: 'nainitalbank.bank.in/en/debit-card के अनुसार Sarvatra CardSafe ऐप (Android/iOS) डाउनलोड करें → पंजीकृत मोबाइल + OTP से लॉगिन करें → 4-अंकीय ऐप पासवर्ड सेट करें → कार्ड के अंतिम 4 अंक सत्यापित करें → "Set PIN" पर क्लिक करें → खाता नंबर, एक्सपायरी (MM/YYYY) व CVV भरें → Generate OTP → OTP दर्ज करें → नया Debit Card PIN सेट करें।',
      },
      {
        q: 'क्या Nainital Bank में ATM मशीन, SMS या IVR से Green PIN बनाने के चरण प्रकाशित हैं?',
        a: 'नहीं। nainitalbank.bank.in/en/debit-card पर ATM मशीन, SMS या IVR Green PIN प्रक्रिया प्रकाशित नहीं है और न ही NAINI NEO ऐप के FAQ में यह सूचीबद्ध है — आधिकारिक प्रक्रिया Sarvatra CardSafe ऐप के माध्यम से है।',
      },
      {
        q: 'Sarvatra CardSafe ऐप में PIN सेट करने के अलावा और क्या सुविधाएँ हैं?',
        a: 'आधिकारिक debit-card पेज के अनुसार Sarvatra CardSafe ऐप से आप ATM, POS और ECOM चैनलों को चालू/बंद (enable/disable) कर सकते हैं, चैनल-वार दैनिक लेनदेन सीमा तय कर सकते हैं और कार्ड को block/unblock कर सकते हैं।',
      },
      {
        q: 'Nainital Bank की 24×7 डेबिट कार्ड हेल्पलाइन और आधिकारिक वेबसाइट क्या है?',
        a: 'वर्तमान आधिकारिक वेबसाइट https://www.nainitalbank.bank.in/ है। 24×7 डेबिट कार्ड/ATM सहायता के लिए टोल-फ्री 1800 180 4031, लैंडलाइन 05946 250152 और ईमेल atmhelpdesk@nainitalbank.co.in प्रकाशित हैं (सामान्य पूछताछ: 8069840140, सुबह 10 से शाम 6 बजे)। 1800-345-4500 वर्तमान साइट फ़ुटर पर नहीं दिखता।',
      },
    ],
    metaDescription:
      'नैनीताल बैंक (Nainital Bank) ATM Green PIN: Sarvatra CardSafe ऐप की आधिकारिक 11-चरणीय प्रक्रिया व 24×7 हेल्पलाइन 1800 180 4031।',
    contextNote: {
      text: 'आधिकारिक डोमेन व हेल्पलाइन स्पष्टीकरण: लाइव वेबसाइट https://www.nainitalbank.bank.in/ पर 24×7 डेबिट कार्ड टोल-फ्री 1800 180 4031, 05946 250152 और atmhelpdesk@nainitalbank.co.in प्रकाशित हैं (पुराना 1800-345-4500 वर्तमान फ़ुटर पर नहीं दिखता)।',
      sourceUrl: 'https://nainitalbank.bank.in/en/debit-card',
      checkedOn: '2026-12-13',
    },
  },

  'himachal-pradesh-gramin': {
    // Official public sources verified 2026-12-13 (balcheck-wave6b-verified-20261213.json):
    // - https://ibanking.hpgb.bank.in/ret/AuthenticationController?ACTION.LOAD=Y&AuthenticationFG.LOGIN_FLAG=1&BANK_ID=HPGB&FORMSGROUP_ID__=AuthenticationFG&__FG_BUTTONS__=LOAD&__START_TRAN_FLAG__=Y
    //   (Pre-login link: "Generate Debit Card PIN (existing card holders only)" with Green PIN icon, plus "Debit Card Enable/ Disable")
    // - https://ibanking.hpgb.bank.in/ & https://www.hpgb.bank.in/ (HPGB M-Banking lists "Debit card management", Android com.HPGBGBMobileBankingApp / iOS id1449110914; Toll-Free 1800-180-7777, contacthpgb@hpgb.bank.in)
    // - http://hpgb.bank.in/assets/uploads/Non-Credit_Service_Charges.pdf (Rs. 25/- duplicate PIN; nil if unused due to printing error)
    slug: 'himachal-pradesh-gramin',
    channel: 'HPGB Internet Banking Pre-Login Green PIN लिंक (ibanking.hpgb.bank.in)',
    sectionHeading: '📌 आधिकारिक जानकारी — Himachal Pradesh Gramin Bank (HPGB) ATM / Green PIN',
    prerequisitesHeading: 'आधिकारिक hpgb.bank.in व ibanking.hpgb.bank.in पर सत्यापित तथ्य',
    summary:
      'Himachal Pradesh Gramin Bank (HPGB) के आधिकारिक Retail Internet Banking लॉगिन पेज (ibanking.hpgb.bank.in) पर प्री-लॉगिन विकल्प "Generate Debit Card PIN (existing card holders only)" (Green PIN आइकन सहित) प्रकाशित है। हालांकि hpgb.bank.in पर इस लिंक के भीतर के चरण, कोई SMS DCPIN कीवर्ड या ATM-कियोस्क मेन्यू चरण प्रकाशित नहीं हैं — इसलिए हम कोई काल्पनिक चरण नहीं देते।',
    officialEntry: {
      label: 'HPGB Retail Internet Banking — Generate Debit Card PIN (Pre-Login)',
      url: 'https://ibanking.hpgb.bank.in/ret/AuthenticationController?ACTION.LOAD=Y&AuthenticationFG.LOGIN_FLAG=1&BANK_ID=HPGB&FORMSGROUP_ID__=AuthenticationFG&__FG_BUTTONS__=LOAD&__START_TRAN_FLAG__=Y',
    },
    sourceUrl: 'https://ibanking.hpgb.bank.in/ret/AuthenticationController?ACTION.LOAD=Y&AuthenticationFG.LOGIN_FLAG=1&BANK_ID=HPGB&FORMSGROUP_ID__=AuthenticationFG&__FG_BUTTONS__=LOAD&__START_TRAN_FLAG__=Y',
    checkedOn: '2026-12-13',
    sourceLabel: 'Himachal Pradesh Gramin Bank — Retail Internet Banking Pre-Login (Generate Debit Card PIN) व hpgb.bank.in',
    additionalSources: [
      {
        label: 'HPGB: e-Banking व M-Banking लैंडिंग पेज (ibanking.hpgb.bank.in)',
        url: 'https://ibanking.hpgb.bank.in/',
      },
      {
        label: 'HPGB: आधिकारिक वेबसाइट व टोल-फ्री हेल्पलाइन 1800-180-7777 (www.hpgb.bank.in)',
        url: 'https://www.hpgb.bank.in/',
      },
      {
        label: 'HPGB: Non-Credit Service Charges PDF (Duplicate PIN ₹25/-)',
        url: 'http://hpgb.bank.in/assets/uploads/Non-Credit_Service_Charges.pdf',
      },
    ],
    prerequisites: [
      'HPGB Retail Internet Banking प्री-लॉगिन Green PIN लिंक (ibanking.hpgb.bank.in): आधिकारिक लॉगिन पेज पर मौजूदा कार्डधारकों के लिए "Generate Debit Card PIN (existing card holders only)" (Green PIN आइकन) और "Debit Card Enable/ Disable" विकल्प प्रकाशित हैं।',
      'HPGB M-Banking App (Android: com.HPGBGBMobileBankingApp, iOS: id1449110914): ibanking.hpgb.bank.in पर ऐप सुविधाओं में "Debit card management" सूचीबद्ध है, पर Green PIN चरण अलग से निर्दिष्ट नहीं हैं।',
      'Duplicate PIN शुल्क संदर्भ (Non-Credit_Service_Charges.pdf): पुराने सेवा शुल्क दस्तावेज़ में "issue of duplicate PIN" का शुल्क ₹25/- दर्ज है (PIN printing error के कारण कार्ड एक भी बार उपयोग न होने पर कोई शुल्क नहीं)।',
      'आधिकारिक HPGB हेल्पलाइन: टोल-फ्री 1800-180-7777 (डेबिट कार्ड शिकायत सहित) और ईमेल contacthpgb@hpgb.bank.in।',
    ],
    steps: [],
    undocumented: [
      'www.hpgb.bank.in पर कोई समर्पित Green PIN या ATM PIN चरण-दर-चरण गाइड पेज प्रकाशित नहीं है।',
      'ibanking.hpgb.bank.in पर "Generate Debit Card PIN (existing card holders only)" लिंक के अंदर के स्क्रीन-दर-स्क्रीन चरण सार्वजनिक रूप से प्रकाशित नहीं हैं।',
      'HPGB के लिए कोई SMS DCPIN कीवर्ड या शॉर्टकोड/मोबाइल नंबर तथा ATM-कियोस्क Green PIN मेन्यू चरण hpgb.bank.in पर प्रकाशित नहीं हैं।',
      'क्या HPGB M-Banking ऐप के "Debit card management" में Green PIN जनरेशन समर्थित है, यह आधिकारिक लैंडिंग पेज पर स्पष्ट नहीं है।',
    ],
    troubleshooting: [
      {
        q: 'ibanking.hpgb.bank.in पर Generate Debit Card PIN लिंक का उपयोग कैसे करें?',
        a: 'आधिकारिक Retail Internet Banking लॉगिन पेज खोलें और प्री-लॉगिन विकल्प "Generate Debit Card PIN (existing card holders only)" चुनकर केवल बैंक के आधिकारिक पोर्टल पर दिखने वाले निर्देशों का पालन करें। BalCheck पर कोई फॉर्म नहीं है।',
      },
      {
        q: 'क्या HPGB में SMS (DCPIN) या ATM मशीन के Green PIN चरण वेबसाइट पर उपलब्ध हैं?',
        a: 'नहीं। 2026-12-13 को जांचे गए hpgb.bank.in पेजों पर कोई SMS DCPIN कीवर्ड/नंबर या ATM-कियोस्क Green PIN मेन्यू चरण प्रकाशित नहीं हैं। सटीक सहायता के लिए टोल-फ्री 1800-180-7777 या अपनी शाखा से पूछें।',
      },
      {
        q: 'डेबिट कार्ड PIN समस्या या शिकायत के लिए HPGB से कैसे संपर्क करें?',
        a: 'आधिकारिक टोल-फ्री हेल्पलाइन 1800-180-7777 पर कॉल करें या contacthpgb@hpgb.bank.in पर ईमेल करें। कॉल या ईमेल पर कभी OTP, PIN या CVV साझा न करें।',
      },
    ],
    faqs: [
      {
        q: 'Himachal Pradesh Gramin Bank (HPGB) Debit Card PIN बनाने का सत्यापित आधिकारिक विकल्प क्या है?',
        a: 'HPGB के आधिकारिक Retail Internet Banking लॉगिन पेज (ibanking.hpgb.bank.in) पर मौजूदा कार्डधारकों के लिए प्री-लॉगिन लिंक "Generate Debit Card PIN (existing card holders only)" (Green PIN आइकन सहित) प्रकाशित है।',
      },
      {
        q: 'क्या hpgb.bank.in पर SMS DCPIN कीवर्ड या ATM-कियोस्क Green PIN के चरण प्रकाशित हैं?',
        a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक hpgb.bank.in स्रोतों में कोई SMS DCPIN कीवर्ड/शॉर्टकोड, ATM-कियोस्क मेन्यू चरण या प्री-लॉगिन लिंक के अंदर के चरण प्रकाशित नहीं हैं। सहायता के लिए 1800-180-7777 या अपनी शाखा से संपर्क करें।',
      },
      {
        q: 'क्या HPGB M-Banking ऐप से Debit Card Green PIN बनाया जा सकता है?',
        a: 'ibanking.hpgb.bank.in पर HPGB M-Banking ऐप (Android/iOS) की सुविधाओं में "Debit card management" सूचीबद्ध है, लेकिन इसमें Green PIN जनरेशन समर्थित है या नहीं, यह आधिकारिक पेज पर स्पष्ट नहीं किया गया है।',
      },
      {
        q: 'HPGB में Duplicate PIN शुल्क और आधिकारिक हेल्पलाइन नंबर क्या है?',
        a: 'HPGB की Non-Credit Service Charges PDF में Duplicate PIN जारी करने का शुल्क ₹25/- दर्ज है (PIN printing error के कारण कार्ड एक भी बार उपयोग न होने पर कोई शुल्क नहीं)। आधिकारिक टोल-फ्री हेल्पलाइन 1800-180-7777 और ईमेल contacthpgb@hpgb.bank.in है।',
      },
    ],
    metaDescription:
      'हिमाचल प्रदेश ग्रामीण बैंक (HPGB) ATM PIN: ibanking.hpgb.bank.in पर प्री-लॉगिन Generate Debit Card PIN। SMS/ATM चरण प्रकाशित नहीं; 1800-180-7777।',
  },

  'gujarat-gramin': {
    // Official public sources verified 2026-12-13 (balcheck-wave6b-verified-20261213.json):
    // - https://www.ggb.bank.in/webdata/pdf/FAQ%20for%20Customers%2029-09-2025_Final.pdf (Q22b & Q23: e-SGB active debit cards continue, reset PIN via BOB ATM, Mobile Banking or Internet Banking; Q46: Call Centre 07968271260)
    // - https://www.ggb.bank.in/rupay-card.php (RuPay Debit Card, card block toll-free 1800229779, SMS BLOCK ALL to 7397288242)
    // - https://www.ggb.bank.in/download-form.php
    // - https://www.ggb.bank.in/webdata/pdf/ATM%20CARD%20REQUEST%20FORM%20GGB.pdf
    // - https://www.ggb.bank.in/webdata/pdf/MULTIPURPOSE%20APPLICATION%20FORM.pdf
    // - https://ggb.bank.in/
    slug: 'gujarat-gramin',
    channel: 'BOB ATM, Mobile Banking या Internet Banking (विलय FAQ Q22b/Q23)',
    sectionHeading: '📌 आधिकारिक जानकारी — Gujarat Gramin Bank (GGB) ATM / Debit Card PIN',
    prerequisitesHeading: 'आधिकारिक ggb.bank.in व विलय FAQ (29-09-2025) में सत्यापित तथ्य',
    summary:
      'Gujarat Gramin Bank के आधिकारिक Customer Amalgamation FAQ (29-09-2025, Q22b व Q23) में पूर्व Saurashtra Gramin Bank (e-SGB) ग्राहकों के लिए पुष्टि है कि सक्रिय डेबिट कार्ड चलते रहेंगे और ग्राहक अपना PIN "BOB ATM, Mobile Banking or Internet banking" से रीसेट कर सकते हैं। हालांकि ggb.bank.in पर स्क्रीन-दर-स्क्रीन Green PIN मेन्यू चरण, SMS कीवर्ड या IVR विकल्प प्रकाशित नहीं हैं — इसलिए हम कोई काल्पनिक चरण नहीं देते।',
    officialEntry: {
      label: 'Gujarat Gramin Bank — Customer Amalgamation FAQ PDF (29-09-2025)',
      url: 'https://www.ggb.bank.in/webdata/pdf/FAQ%20for%20Customers%2029-09-2025_Final.pdf',
    },
    sourceUrl: 'https://www.ggb.bank.in/webdata/pdf/FAQ%20for%20Customers%2029-09-2025_Final.pdf',
    checkedOn: '2026-12-13',
    sourceLabel: 'Gujarat Gramin Bank — Customer Amalgamation FAQ (29-09-2025, Q22b/Q23/Q46) व RuPay Card पेज (ggb.bank.in)',
    additionalSources: [
      {
        label: 'GGB: RuPay Debit Card जानकारी (www.ggb.bank.in/rupay-card.php)',
        url: 'https://www.ggb.bank.in/rupay-card.php',
      },
      {
        label: 'GGB: Download Forms — ATM Card व Multipurpose Form (www.ggb.bank.in/download-form.php)',
        url: 'https://www.ggb.bank.in/download-form.php',
      },
      {
        label: 'GGB: ATM Card Request Form PDF (ATM CARD REQUEST FORM GGB.pdf)',
        url: 'https://www.ggb.bank.in/webdata/pdf/ATM%20CARD%20REQUEST%20FORM%20GGB.pdf',
      },
      {
        label: 'GGB: Multipurpose Application Form PDF (कार्ड/PIN ब्लॉकिंग सहित)',
        url: 'https://www.ggb.bank.in/webdata/pdf/MULTIPURPOSE%20APPLICATION%20FORM.pdf',
      },
      {
        label: 'GGB: आधिकारिक वेबसाइट (ggb.bank.in)',
        url: 'https://ggb.bank.in/',
      },
    ],
    prerequisites: [
      'विलय FAQ (29-09-2025, Q22b व Q23 — e-SGB PIN रीसेट): आधिकारिक FAQ स्पष्ट करता है कि पूर्व Saurashtra Gramin Bank (e-SGB) के सक्रिय डेबिट कार्ड काम करते रहेंगे, तथा ग्राहक BOB ATM, Mobile Banking या Internet Banking के माध्यम से अपना PIN रीसेट कर सकते हैं।',
      'शाखा फॉर्म (download-form.php): नए RuPay डेबिट कार्ड अनुरोध के लिए "ATM CARD REQUEST FORM GGB.pdf" और गुम/खोए डेबिट कार्ड या PIN ब्लॉकिंग के लिए "MULTIPURPOSE APPLICATION FORM.pdf" उपलब्ध हैं।',
      'आधिकारिक कार्ड ब्लॉक व कॉल सेंटर नंबर: कार्ड ब्लॉक करने के लिए टोल-फ्री 1800229779 या पंजीकृत मोबाइल से 7397288242 पर "BLOCK ALL" SMS; सामान्य ग्राहक सहायता के लिए GGB कॉल सेंटर 07968271260 (Amalgamation FAQ Q46)।',
    ],
    steps: [],
    undocumented: [
      'rupay-card.php, mconnect.php या e-banking.php पर Debit Card Green PIN / ATM PIN बनाने के चरण-दर-चरण निर्देश प्रकाशित नहीं हैं।',
      'BOB ATM, GGB MConnect मोबाइल ऐप या GGB Connect Internet Banking के भीतर सटीक PIN सेट/रीसेट मेन्यू पथ प्रकाशित नहीं है।',
      'Debit Card Green PIN जनरेट करने के लिए कोई SMS कीवर्ड/शॉर्टकोड या IVR विकल्प प्रकाशित नहीं है (7397288242 पर "BLOCK ALL" केवल कार्ड ब्लॉक करने के लिए है)।',
      'क्या e-BGGB डेबिट कार्डधारकों के लिए भी वही BOB ATM / Mobile / Internet Banking PIN रीसेट प्रक्रिया लागू है, तथा PIN शुल्क/OTP वैधता, आधिकारिक पेजों पर स्पष्ट नहीं है।',
    ],
    troubleshooting: [
      {
        q: 'BOB ATM, Mobile Banking या Internet Banking में सटीक मेन्यू न दिखे तो क्या करें?',
        a: 'चूंकि ggb.bank.in पर स्क्रीन-दर-स्क्रीन मेन्यू चरण प्रकाशित नहीं हैं, किसी अनजान वेबसाइट या कॉल पर जानकारी न दें। अपनी बेस शाखा या आधिकारिक GGB कॉल सेंटर 07968271260 से ताज़ा प्रक्रिया पूछें।',
      },
      {
        q: 'GGB डेबिट कार्ड गुम या चोरी होने पर तुरंत कैसे ब्लॉक करें?',
        a: 'आधिकारिक स्रोतों के अनुसार तुरंत टोल-फ्री 1800229779 पर कॉल करें या पंजीकृत मोबाइल नंबर से 7397288242 पर "BLOCK ALL" SMS भेजें, अथवा बेस शाखा में MULTIPURPOSE APPLICATION FORM.pdf जमा करें।',
      },
      {
        q: 'क्या GGB में SMS या IVR से नया ATM Green PIN बनाया जा सकता है?',
        a: 'नहीं। 2026-12-13 को जांचे गए ggb.bank.in स्रोतों में Green PIN के लिए कोई SMS कीवर्ड या IVR विकल्प प्रकाशित नहीं है।',
      },
    ],
    faqs: [
      {
        q: 'Gujarat Gramin Bank (GGB) Debit Card PIN रीसेट के किन माध्यमों की पुष्टि विलय FAQ में है?',
        a: '29-09-2025 के आधिकारिक Customer Amalgamation FAQ (Q22b व Q23) के अनुसार पूर्व Saurashtra Gramin Bank (e-SGB) के सक्रिय डेबिट कार्ड काम करते रहेंगे और ग्राहक BOB ATM, Mobile Banking या Internet Banking से अपना PIN रीसेट कर सकते हैं।',
      },
      {
        q: 'क्या ggb.bank.in पर ATM Green PIN के स्क्रीन-दर-स्क्रीन चरण, SMS या IVR प्रक्रिया प्रकाशित है?',
        a: 'नहीं। rupay-card.php, mconnect.php और e-banking.php पर स्क्रीन-दर-स्क्रीन Green PIN मेन्यू चरण, SMS कीवर्ड या IVR विकल्प प्रकाशित नहीं हैं। सटीक मार्गदर्शन के लिए अपनी बेस शाखा या कॉल सेंटर 07968271260 से संपर्क करें।',
      },
      {
        q: 'GGB डेबिट कार्ड ब्लॉक करने और कॉल सेंटर के आधिकारिक नंबर क्या हैं?',
        a: 'कार्ड ब्लॉक करने के लिए टोल-फ्री नंबर 1800229779 या पंजीकृत मोबाइल से 7397288242 पर "BLOCK ALL" SMS है। Amalgamation FAQ Q46 के अनुसार GGB कॉल सेंटर नंबर 07968271260 है। (पुराने e-SGB फॉर्म के नंबरों के बजाय वर्तमान कॉल सेंटर 07968271260 उपयोग करें।)',
      },
      {
        q: 'नए GGB RuPay डेबिट कार्ड के लिए कौन-सा फॉर्म डाउनलोड किया जा सकता है?',
        a: 'www.ggb.bank.in/download-form.php पर नए RuPay डेबिट कार्ड हेतु "ATM CARD REQUEST FORM GGB.pdf" और कार्ड/PIN ब्लॉकिंग हेतु "MULTIPURPOSE APPLICATION FORM.pdf" उपलब्ध हैं।',
      },
    ],
    metaDescription:
      'गुजरात ग्रामीण बैंक (GGB) ATM PIN: विलय FAQ Q22b/Q23 में BOB ATM/MB/IB से PIN रीसेट; कार्ड ब्लॉक 1800229779; कॉल सेंटर 07968271260।',
    contextNote: {
      text: 'विलय संदर्भ (29-09-2025 FAQ Q22b/Q23 व Q46): e-SGB सक्रिय डेबिट कार्ड चलते रहेंगे और ग्राहक BOB ATM, Mobile Banking या Internet Banking से PIN रीसेट कर सकते हैं; वर्तमान कॉल सेंटर 07968271260 है।',
      sourceUrl: 'https://www.ggb.bank.in/webdata/pdf/FAQ%20for%20Customers%2029-09-2025_Final.pdf',
      checkedOn: '2026-12-13',
    },
  },

  'jk-bank': {
    // Official public sources verified 2026-12-13 (balcheck-final-a-20261213.json):
    // - https://jkb.bank.in/transactions/services/debit-cards
    //   (J&K Bank ATMs 2-step Green PIN: Step 1 Generate OTP -> card auto-ejected; Step 2 Re-insert card -> Validate OTP -> new 4-digit PIN.
    //    mPay Delight+ App: Services and Requests -> Debit Card -> Set/Reset PIN -> new 4-digit PIN -> validate via TPIN)
    // - https://jkb.bank.in/mobile-banking (mPay Delight+ App)
    // - https://jkb.bank.in/contactUs (Toll-free 1800 890 2122, Debit/Credit Cards landline 0194-2482463 / 0194-2486424, ATM Helpdesk +91-194-2713333, Card Loss 24x7 1800-890-2922 / helpdesk@jkbmail.com)
    // - https://www.jkbank.com/pdfs/policy/IVR_Functionality.pdf (covers T-PIN, card block, balance, statement only — NOT Debit Card Green PIN)
    // Evidence limits:
    // - No e-Banking / Internet Banking self-service Debit Card Green PIN generation published on live jkb.bank.in/internet-banking or /debit-cards.
    // - No IVR self-service Debit Card Green PIN generation published on live jkb.bank.in (IVR_Functionality.pdf covers T-PIN, card block, balance, and statement only).
    slug: 'jk-bank',
    channel: 'J&K Bank ATM और mPay Delight+ App (Green PIN)',
    sectionHeading: '📌 आधिकारिक तरीका — J&K Bank ATM और mPay Delight+ App Green PIN',
    prerequisitesHeading: 'आधिकारिक jkb.bank.in पर सत्यापित माध्यम व शर्तें',
    summary:
      'आधिकारिक jkb.bank.in/transactions/services/debit-cards के अनुसार Jammu & Kashmir Bank (J&K Bank) डेबिट कार्ड का 4-अंकीय Green PIN दो सत्यापित माध्यमों से बनाया जा सकता है: (1) J&K Bank ATM पर दो-चरणीय OTP प्रवाह से, या (2) J&K Bank mPay Delight+ मोबाइल ऐप (Services and Requests → Debit Card → Set/Reset PIN → TPIN सत्यापन) से।',
    officialEntry: {
      label: 'J&K Bank — आधिकारिक Debit Cards व Green PIN पेज (jkb.bank.in)',
      url: 'https://jkb.bank.in/transactions/services/debit-cards',
    },
    sourceUrl: 'https://jkb.bank.in/transactions/services/debit-cards',
    checkedOn: '2026-12-13',
    sourceLabel: 'J&K Bank — Debit Cards Green PIN निर्देश (jkb.bank.in/transactions/services/debit-cards)',
    additionalSources: [
      {
        label: 'J&K Bank: mPay Delight+ Mobile Banking (jkb.bank.in/mobile-banking)',
        url: 'https://jkb.bank.in/mobile-banking',
      },
      {
        label: 'J&K Bank: Contact Us व ATM Helpdesk (jkb.bank.in/contactUs)',
        url: 'https://jkb.bank.in/contactUs',
      },
      {
        label: 'J&K Bank: IVR Functionality PDF (T-PIN, कार्ड ब्लॉक, बैलेंस व स्टेटमेंट दायरा)',
        url: 'https://www.jkbank.com/pdfs/policy/IVR_Functionality.pdf',
      },
    ],
    prerequisites: [
      'सक्रिय J&K Bank Debit Card और खाते में पंजीकृत मोबाइल नंबर (OTP प्राप्त करने के लिए; OTP न मिलने पर शाखा में मोबाइल नंबर अपडेट कराएँ)।',
      'विकल्प 1 — J&K Bank ATM: नीचे दिए दो आधिकारिक ATM चरणों (Generate OTP व Validate OTP) से नया 4-अंकीय PIN सेट करें।',
      'विकल्प 2 — J&K Bank mPay Delight+ App: ऐप में लॉगिन करें → "Services and Requests" → "Debit Card" → "Set/Reset PIN" चुनें → नया 4-अंकीय PIN दर्ज व कन्फ़र्म करें → Transaction PIN (TPIN) से सत्यापित करें → Green PIN तैयार हो जाता है।',
      'आधिकारिक सहायता (jkb.bank.in/contactUs): टोल-फ्री 1800 890 2122 · Debit/Credit Cards लैंडलाइन 0194-2482463 / 0194-2486424 · ATM हेल्पडेस्क +91-194-2713333 · 24×7 कार्ड लॉस 1800-890-2922 / helpdesk@jkbmail.com।',
    ],
    steps: [
      {
        label: 'ATM चरण 1 — Generate OTP',
        detail:
          'J&K Bank ATM में अपना Debit Card डालें → भाषा चुनें (English, Hindi या Urdu) → "Generate PIN" चुनें → "Generate OTP" चुनें। आपके पंजीकृत मोबाइल नंबर पर OTP भेजा जाएगा और कार्ड अपने-आप बाहर (auto-ejected) आ जाएगा।',
      },
      {
        label: 'ATM चरण 2 — Validate OTP और नया 4-अंकीय PIN सेट करें',
        detail:
          'Debit Card को ATM में दोबारा डालें → भाषा चुनें → "Generate PIN" चुनें → "Validate OTP" चुनें → पंजीकृत मोबाइल पर आया OTP दर्ज करें → अपना नया 4-अंकीय PIN दर्ज कर दोबारा कन्फ़र्म करें।',
      },
    ],
    undocumented: [
      'लाइव jkb.bank.in/internet-banking या /debit-cards पर e-Banking / Internet Banking के ज़रिए self-service Debit Card Green PIN बनाने की प्रक्रिया प्रकाशित नहीं है।',
      'लाइव jkb.bank.in पर IVR से self-service Debit Card Green PIN बनाने की सुविधा प्रकाशित नहीं है (आधिकारिक IVR_Functionality.pdf केवल T-PIN, कार्ड ब्लॉक, बैलेंस और स्टेटमेंट कवर करता है)।',
      'SMS के ज़रिए Green PIN OTP जनरेशन या OTP की सटीक वैधता अवधि jkb.bank.in/transactions/services/debit-cards पर प्रकाशित नहीं है।',
    ],
    troubleshooting: [
      {
        q: 'J&K Bank ATM पर Generate OTP चुनने पर OTP नहीं आ रहा है तो क्या करें?',
        a: 'jkb.bank.in/transactions/services/debit-cards के अनुसार यदि OTP नहीं मिलता, तो खाते में वर्तमान मोबाइल नंबर पंजीकृत/अपडेट कराने के लिए अपनी J&K Bank शाखा से संपर्क करें।',
      },
      {
        q: 'ATM जाए बिना J&K Bank डेबिट कार्ड PIN कैसे सेट/रीसेट करें?',
        a: 'यदि आपका J&K Bank mPay Delight+ ऐप सक्रिय है, तो लॉगिन करके Services and Requests → Debit Card → Set/Reset PIN में जाकर नया 4-अंकीय PIN दर्ज करें और Transaction PIN (TPIN) से सत्यापित करें।',
      },
      {
        q: 'डेबिट कार्ड गुम होने या ATM समस्या पर किस आधिकारिक नंबर पर कॉल करें?',
        a: 'कार्ड गुम होने पर 24×7 नंबर 1800-890-2922 (ईमेल helpdesk@jkbmail.com), सामान्य सहायता के लिए टोल-फ्री 1800 890 2122, ATM हेल्पडेस्क +91-194-2713333 या Debit/Credit Cards लैंडलाइन 0194-2482463 / 0194-2486424 पर संपर्क करें।',
      },
    ],
    faqs: [
      {
        q: 'J&K Bank ATM पर Debit Card Green PIN कैसे जनरेट करें?',
        a: 'आधिकारिक jkb.bank.in/transactions/services/debit-cards के अनुसार चरण 1 में J&K Bank ATM में कार्ड डालकर भाषा (English/Hindi/Urdu) चुनें → Generate PIN → Generate OTP (पंजीकृत मोबाइल पर OTP आएगा व कार्ड बाहर आ जाएगा)। चरण 2 में कार्ड दोबारा डालकर Generate PIN → Validate OTP चुनें, OTP डालें और नया 4-अंकीय PIN सेट करें।',
      },
      {
        q: 'mPay Delight+ ऐप से J&K Bank ATM PIN कैसे सेट या रीसेट करें?',
        a: 'J&K Bank mPay Delight+ ऐप में लॉगिन करें → Services and Requests → Debit Card → Set/Reset PIN चुनें → नया 4-अंकीय PIN दर्ज व कन्फ़र्म करें → Transaction PIN (TPIN) डालकर सत्यापित करें, जिससे Green PIN तैयार हो जाता है।',
      },
      {
        q: 'क्या J&K Bank Internet Banking या IVR से Debit Card Green PIN बन सकता है?',
        a: 'नहीं। 2026-12-13 को जांचे गए लाइव jkb.bank.in पेजों पर Internet Banking या IVR के ज़रिए Debit Card Green PIN जनरेशन प्रकाशित नहीं है (IVR_Functionality.pdf केवल T-PIN, कार्ड ब्लॉक, बैलेंस और स्टेटमेंट कवर करता है)।',
      },
      {
        q: 'J&K Bank ATM PIN सहायता और कार्ड लॉस के आधिकारिक हेल्पलाइन नंबर क्या हैं?',
        a: 'jkb.bank.in/contactUs के अनुसार टोल-फ्री 1800 890 2122, ATM हेल्पडेस्क +91-194-2713333, Debit/Credit Cards लैंडलाइन 0194-2482463 / 0194-2486424 और 24×7 कार्ड लॉस नंबर 1800-890-2922 (helpdesk@jkbmail.com) हैं।',
      },
    ],
    metaDescription:
      'J&K Bank (jkb.bank.in) ATM Green PIN: J&K Bank ATM (Generate/Validate OTP) व mPay Delight+ App (Set/Reset PIN + TPIN)। टोल-फ्री 1800 890 2122।',
  },

  'chhattisgarh-rajya': {
    // Official public sources verified 2026-12-13 (balcheck-final-a-20261213.json):
    // - https://cgb.bank.in/Home/Page/IT (CGB Mobile Banking App 'M-Tej' lists 'Green PIN Generation'; CRGB Internet Banking Retail & Corporate lists 'Green PIN Generation')
    // - https://cgb.bank.in/Home/Page/Download
    // - https://cgb.bank.in/ (Toll-free 1800-233-2300, ATM Toll-Free 1800 123 6230 / 1800 833 1004, care@cgb.bank.in, Corporate Office Sector 24, Atal Nagar, Naya Raipur, Chhattisgarh)
    // Evidence limits:
    // - No step-by-step ATM-machine Green PIN instructions published on cgb.bank.in.
    // - No IVR or SMS Green PIN generation channel published on cgb.bank.in.
    // - No OTP validity duration or daily PIN-reset attempt limits published on cgb.bank.in.
    slug: 'chhattisgarh-rajya',
    channel: 'M-Tej Mobile App व CRGB Internet Banking (cgb.bank.in)',
    sectionHeading: '📌 आधिकारिक जानकारी — Chhattisgarh Rajya Gramin Bank (CRGB) Green PIN',
    prerequisitesHeading: 'आधिकारिक cgb.bank.in पर सत्यापित Green PIN चैनल व संपर्क',
    summary:
      'Chhattisgarh Rajya Gramin Bank (CRGB / CGB) के आधिकारिक IT सेवा पेज (cgb.bank.in/Home/Page/IT) पर "Green PIN Generation" दो डिजिटल माध्यमों के अंतर्गत सूचीबद्ध है: (1) CGB Mobile Banking App ("M-Tej", Google Play Store व Apple App Store) और (2) CRGB Internet Banking (Retail & Corporate)। हालांकि cgb.bank.in पर ATM मशीन के चरण-दर-चरण निर्देश, SMS या IVR प्रक्रिया प्रकाशित नहीं है — इसलिए हम कोई काल्पनिक चरण नहीं देते।',
    officialEntry: {
      label: 'CRGB — आधिकारिक IT व डिजिटल सेवा पेज (cgb.bank.in/Home/Page/IT)',
      url: 'https://cgb.bank.in/Home/Page/IT',
    },
    sourceUrl: 'https://cgb.bank.in/Home/Page/IT',
    checkedOn: '2026-12-13',
    sourceLabel: 'Chhattisgarh Rajya Gramin Bank — IT / डिजिटल बैंकिंग सेवाएँ (cgb.bank.in/Home/Page/IT)',
    additionalSources: [
      {
        label: 'CRGB: Download पेज (cgb.bank.in/Home/Page/Download)',
        url: 'https://cgb.bank.in/Home/Page/Download',
      },
      {
        label: 'CRGB: आधिकारिक वेबसाइट व हेल्पलाइन (cgb.bank.in)',
        url: 'https://cgb.bank.in/',
      },
    ],
    prerequisites: [
      'CGB Mobile Banking App ("M-Tej"): cgb.bank.in/Home/Page/IT के अनुसार Google Play Store और Apple App Store पर उपलब्ध M-Tej ऐप की सुविधाओं में "Green PIN Generation" सूचीबद्ध है।',
      'CRGB Internet Banking (Retail & Corporate): cgb.bank.in/Home/Page/IT पर Internet Banking सुविधाओं में भी "Green PIN Generation" सूचीबद्ध है।',
      'आधिकारिक हेल्पलाइन (cgb.bank.in): टोल-फ्री 1800-233-2300 · ATM टोल-फ्री 1800 123 6230 / 1800 833 1004 · ईमेल care@cgb.bank.in · कॉर्पोरेट कार्यालय: Sector 24, Atal Nagar, Naya Raipur, Chhattisgarh।',
    ],
    steps: [],
    undocumented: [
      'cgb.bank.in पर ATM मशीन से Green PIN बनाने के चरण-दर-चरण निर्देश प्रकाशित नहीं हैं।',
      'cgb.bank.in पर IVR या SMS के माध्यम से Green PIN जनरेशन चैनल प्रकाशित नहीं है।',
      'cgb.bank.in पर Green PIN OTP की वैधता अवधि (validity duration) या प्रतिदिन PIN रीसेट प्रयास सीमा प्रकाशित नहीं है।',
    ],
    troubleshooting: [
      {
        q: 'M-Tej ऐप या CRGB Internet Banking सक्रिय नहीं है तो Green PIN कैसे बनाएँ?',
        a: 'चूंकि cgb.bank.in पर ATM मशीन के चरण-दर-चरण Green PIN निर्देश प्रकाशित नहीं हैं, अपनी CRGB शाखा या ATM टोल-फ्री 1800 123 6230 / 1800 833 1004 (या सामान्य टोल-फ्री 1800-233-2300) से वर्तमान प्रक्रिया पुष्टि करें।',
      },
      {
        q: 'क्या CRGB में SMS या IVR से ATM Green PIN बनाया जा सकता है?',
        a: '2026-12-13 को जांचे गए आधिकारिक cgb.bank.in पेजों पर कोई SMS या IVR Green PIN चैनल प्रकाशित नहीं है। किसी अनजान नंबर पर SMS या कॉल न करें।',
      },
      {
        q: 'कार्ड या PIN सहायता के लिए CRGB के आधिकारिक संपर्क कौन-से हैं?',
        a: 'टोल-फ्री 1800-233-2300, ATM टोल-फ्री 1800 123 6230 व 1800 833 1004 और ईमेल care@cgb.bank.in का उपयोग करें। कभी भी OTP या PIN किसी को न बताएँ।',
      },
    ],
    faqs: [
      {
        q: 'Chhattisgarh Rajya Gramin Bank (CRGB) में Green PIN Generation किन आधिकारिक चैनलों पर सूचीबद्ध है?',
        a: 'आधिकारिक cgb.bank.in/Home/Page/IT के अनुसार "Green PIN Generation" सुविधा CGB Mobile Banking App ("M-Tej", Google Play Store व Apple App Store) और CRGB Internet Banking (Retail & Corporate) दोनों के अंतर्गत सूचीबद्ध है।',
      },
      {
        q: 'क्या cgb.bank.in पर ATM मशीन के चरण-दर-चरण Green PIN निर्देश प्रकाशित हैं?',
        a: 'नहीं। 2026-12-13 की जांच में cgb.bank.in पर ATM मशीन के चरण-दर-चरण Green PIN निर्देश, SMS/IVR चैनल, OTP वैधता अवधि या दैनिक प्रयास सीमा प्रकाशित नहीं मिली। सटीक मार्गदर्शन के लिए शाखा या ATM टोल-फ्री से संपर्क करें।',
      },
      {
        q: 'CRGB ATM सहायता व सामान्य कस्टमर केयर नंबर क्या हैं?',
        a: 'cgb.bank.in के अनुसार सामान्य टोल-फ्री 1800-233-2300, ATM टोल-फ्री 1800 123 6230 व 1800 833 1004 और आधिकारिक ईमेल care@cgb.bank.in हैं। कॉर्पोरेट कार्यालय Sector 24, Atal Nagar, Naya Raipur, Chhattisgarh में है।',
      },
      {
        q: 'क्या CRGB में Green PIN के लिए SMS या IVR नंबर दिया गया है?',
        a: 'नहीं। cgb.bank.in पर Green PIN के लिए कोई SMS कीवर्ड/शॉर्टकोड या IVR चैनल प्रकाशित नहीं है। केवल आधिकारिक M-Tej ऐप, Internet Banking या शाखा का उपयोग करें।',
      },
    ],
    metaDescription:
      'Chhattisgarh Rajya Gramin Bank (CRGB, cgb.bank.in) ATM Green PIN: M-Tej ऐप व Internet Banking में सूचीबद्ध। ATM/SMS चरण प्रकाशित नहीं; 1800-233-2300।',
  },

  'uttarakhand-gramin': {
    // Official public sources verified 2026-12-13 (balcheck-final-b-20261213.json, item 10):
    // - https://ukgb.bank.in/personal/cards/rupay-debit-card (RuPay Debit Card ATM/PoS/E-commerce)
    // - https://ukgb.bank.in/mobile-banking (UGB Mobile App / UTGB Mobile Banking; homepage lists Debit Card Management)
    // - https://ukgb.bank.in/services/internet-banking (Internet Banking portal https://inb.ukgb.bank.in/OnlineUTGB/)
    // - https://ukgb.bank.in/docs/AnnualReportFY25-26_UttarakhandGraminBank1-61-90.pdf (references Green PIN generation under card/digital services, no standalone step-by-step guide)
    // - https://ukgb.bank.in/contact (ATM Toll-Free 1800-532-7444, 1800-833-1004, 1800-123-6230; Head Office 0135-2710660; info@ukgb.bank.in)
    // Evidence limits:
    // - Step-by-step Debit Card Green PIN generation instructions (ATM, SMS shortcode, IVR, Mobile App, or Internet Banking flow) are NOT published on ukgb.bank.in/personal/cards/rupay-debit-card or ukgb.bank.in/mobile-banking.
    slug: 'uttarakhand-gramin',
    channel: 'UKGB RuPay Debit Card व UGB Mobile App / OnlineUTGB (ukgb.bank.in)',
    sectionHeading: '📌 आधिकारिक जानकारी — Uttarakhand Gramin Bank (UKGB) ATM / Debit Card PIN',
    prerequisitesHeading: 'आधिकारिक ukgb.bank.in व Annual Report FY25-26 में सत्यापित तथ्य',
    summary:
      'Uttarakhand Gramin Bank (UKGB) की Annual Report FY25-26 में कार्ड/डिजिटल सेवाओं के अंतर्गत Green PIN generation का संदर्भ है और ukgb.bank.in होमपेज पर UGB Mobile App / UTGB Mobile Banking के अंतर्गत Debit Card Management सूचीबद्ध है। हालांकि ukgb.bank.in/personal/cards/rupay-debit-card या /mobile-banking पर चरण-दर-चरण Green PIN निर्देश प्रकाशित नहीं हैं — इसलिए हम कोई काल्पनिक चरण नहीं देते।',
    officialEntry: {
      label: 'UKGB — आधिकारिक RuPay Debit Card पेज (ukgb.bank.in)',
      url: 'https://ukgb.bank.in/personal/cards/rupay-debit-card',
    },
    sourceUrl: 'https://ukgb.bank.in/personal/cards/rupay-debit-card',
    checkedOn: '2026-12-13',
    sourceLabel: 'Uttarakhand Gramin Bank — RuPay Debit Card पेज (ukgb.bank.in/personal/cards/rupay-debit-card)',
    additionalSources: [
      {
        label: 'UKGB: आधिकारिक वेबसाइट (ukgb.bank.in)',
        url: 'https://ukgb.bank.in/',
      },
      {
        label: 'UKGB: Mobile Banking — UGB Mobile App / UTGB Mobile Banking (ukgb.bank.in/mobile-banking)',
        url: 'https://ukgb.bank.in/mobile-banking',
      },
      {
        label: 'UKGB: Internet Banking — OnlineUTGB पोर्टल (ukgb.bank.in/services/internet-banking)',
        url: 'https://ukgb.bank.in/services/internet-banking',
      },
      {
        label: 'UKGB: Contact Us — ATM टोल-फ्री व Head Office संपर्क (ukgb.bank.in/contact)',
        url: 'https://ukgb.bank.in/contact',
      },
      {
        label: 'UKGB: Annual Report FY25-26 PDF (Green PIN संदर्भ)',
        url: 'https://ukgb.bank.in/docs/AnnualReportFY25-26_UttarakhandGraminBank1-61-90.pdf',
      },
    ],
    prerequisites: [
      'डेबिट कार्ड उत्पाद (rupay-debit-card): UKGB ATM, PoS और E-commerce उपयोग के लिए RuPay Debit Card जारी करता है।',
      'मोबाइल व इंटरनेट बैंकिंग: आधिकारिक होमपेज पर UGB Mobile App / UTGB Mobile Banking के अंतर्गत "Debit Card Management" सूचीबद्ध है; इंटरनेट बैंकिंग पोर्टल https://inb.ukgb.bank.in/OnlineUTGB/ है।',
      'Annual Report FY25-26 संदर्भ: रिपोर्ट में कार्ड/डिजिटल सेवाओं के तहत Green PIN generation का उल्लेख है, लेकिन वेबसाइट पर कोई अलग चरण-दर-चरण गाइड प्रकाशित नहीं है।',
      'आधिकारिक सहायता (ukgb.bank.in/contact): ATM टोल-फ्री 1800-532-7444, 1800-833-1004, 1800-123-6230 · Head Office फोन 0135-2710660 · ईमेल info@ukgb.bank.in।',
    ],
    steps: [],
    undocumented: [
      'ukgb.bank.in/personal/cards/rupay-debit-card या ukgb.bank.in/mobile-banking पर Debit Card Green PIN बनाने के चरण-दर-चरण निर्देश (ATM, SMS शॉर्टकोड, IVR, Mobile App या Internet Banking प्रवाह) प्रकाशित नहीं हैं।',
      'OTP वैधता अवधि, दैनिक प्रयास सीमा या डुप्लिकेट PIN शुल्क आधिकारिक कार्ड पेज पर प्रकाशित नहीं हैं।',
    ],
    troubleshooting: [
      {
        q: 'UKGB RuPay Debit Card का नया PIN बनाने की सही प्रक्रिया कहाँ से पुष्टि करें?',
        a: 'चूंकि ukgb.bank.in पर चरण-दर-चरण Green PIN निर्देश प्रकाशित नहीं हैं, अपनी UKGB शाखा या आधिकारिक ATM टोल-फ्री 1800-532-7444 / 1800-833-1004 / 1800-123-6230 (Head Office: 0135-2710660) से ताज़ा प्रक्रिया पूछें।',
      },
      {
        q: 'क्या UKGB में SMS शॉर्टकोड या IVR से ATM PIN जनरेट करने की प्रक्रिया प्रकाशित है?',
        a: 'नहीं। 2026-12-13 की जांच में ukgb.bank.in पर कोई SMS शॉर्टकोड या IVR Green PIN प्रक्रिया प्रकाशित नहीं मिली। किसी अपुष्ट शॉर्टकोड पर SMS न भेजें।',
      },
      {
        q: 'UGB Mobile App या OnlineUTGB में डेबिट कार्ड विकल्प न मिले तो क्या करें?',
        a: 'आधिकारिक संपर्क info@ukgb.bank.in, 0135-2710660 या अपनी नजदीकी UKGB शाखा से सहायता लें। कभी भी OTP, PIN या पासवर्ड किसी से साझा न करें।',
      },
    ],
    faqs: [
      {
        q: 'क्या Uttarakhand Gramin Bank (UKGB) ने वेबसाइट पर ATM Green PIN के चरण-दर-चरण निर्देश प्रकाशित किए हैं?',
        a: 'नहीं। UKGB की Annual Report FY25-26 में कार्ड/डिजिटल सेवाओं के तहत Green PIN generation का संदर्भ है, लेकिन ukgb.bank.in/personal/cards/rupay-debit-card या /mobile-banking पर ATM, SMS, IVR, Mobile App या Internet Banking के चरण-दर-चरण निर्देश प्रकाशित नहीं हैं।',
      },
      {
        q: 'UKGB के आधिकारिक डिजिटल चैनल कौन-से हैं?',
        a: 'ukgb.bank.in के अनुसार UGB Mobile App / UTGB Mobile Banking (होमपेज पर Debit Card Management सूचीबद्ध) और Internet Banking पोर्टल https://inb.ukgb.bank.in/OnlineUTGB/ आधिकारिक डिजिटल माध्यम हैं।',
      },
      {
        q: 'UKGB ATM और Debit Card सहायता के आधिकारिक हेल्पलाइन नंबर क्या हैं?',
        a: 'ukgb.bank.in/contact के अनुसार ATM टोल-फ्री नंबर 1800-532-7444, 1800-833-1004 और 1800-123-6230, Head Office फोन 0135-2710660 और ईमेल info@ukgb.bank.in हैं।',
      },
      {
        q: 'UKGB RuPay Debit Card का उपयोग किन माध्यमों पर होता है?',
        a: 'ukgb.bank.in/personal/cards/rupay-debit-card के अनुसार UKGB का RuPay Debit Card ATM, PoS और E-commerce लेनदेन के लिए जारी किया जाता है।',
      },
    ],
    metaDescription:
      'Uttarakhand Gramin Bank (UKGB, ukgb.bank.in) ATM PIN: RuPay कार्ड, UGB App व OnlineUTGB जानकारी। चरण-दर-चरण Green PIN प्रकाशित नहीं; 1800-532-7444।',
  },

  'mp-gramin': {
    // Official public sources verified 2026-12-13 (balcheck-final-b-20261213.json, item 14):
    // - https://mpgb.bank.in/cards.php (RuPay Debit Card, Kisan Credit Card)
    // - https://mpgb.bank.in/downloads/MPGB_ATM.pdf (RuPay Debit Card application form)
    // - https://mpgb.bank.in/contactus.php (24x7 General Enquiries 1800 233 6295 / (0731) 244 5333; Digital Payments Queries 1800 123 3313; Debit Card Hotlisting 1800 425 1112; helpline@mpgb.bank.in)
    // - https://mpgb.bank.in/ & https://mpgb.bank.in/index.php?amg=1
    // Evidence limits:
    // - Official Debit Card Green PIN / ATM PIN generation or reset steps (ATM, SMS, IVR, Mobile Banking, or Internet Banking) are NOT published on mpgb.bank.in/cards.php or mpgb.bank.in/contactus.php.
    slug: 'mp-gramin',
    channel: 'MPGB RuPay Debit Card व आधिकारिक हेल्पलाइन (mpgb.bank.in)',
    sectionHeading: '📌 आधिकारिक जानकारी — Madhya Pradesh Gramin Bank (MPGB) ATM / Debit Card PIN',
    prerequisitesHeading: 'आधिकारिक mpgb.bank.in पर सत्यापित डेबिट कार्ड व हेल्पलाइन विवरण',
    summary:
      'आधिकारिक mpgb.bank.in/cards.php पर Madhya Pradesh Gramin Bank (MPGB) RuPay Debit Card (आवेदन फॉर्म MPGB_ATM.pdf) और Kisan Credit Card प्रकाशित हैं, तथा /contactus.php पर 24×7 हेल्पलाइन, डिजिटल भुगतान सहायता व कार्ड हॉटलिस्टिंग नंबर दिए गए हैं। हालांकि mpgb.bank.in/cards.php या /contactus.php पर Debit Card Green PIN / ATM PIN बनाने या रीसेट करने के आधिकारिक चरण प्रकाशित नहीं हैं — इसलिए हम कोई काल्पनिक चरण नहीं देते।',
    officialEntry: {
      label: 'MPGB — आधिकारिक Cards पेज (mpgb.bank.in/cards.php)',
      url: 'https://mpgb.bank.in/cards.php',
    },
    sourceUrl: 'https://mpgb.bank.in/cards.php',
    checkedOn: '2026-12-13',
    sourceLabel: 'Madhya Pradesh Gramin Bank — Cards पेज (mpgb.bank.in/cards.php)',
    additionalSources: [
      {
        label: 'MPGB: आधिकारिक वेबसाइट (mpgb.bank.in)',
        url: 'https://mpgb.bank.in/',
      },
      {
        label: 'MPGB: Contact Us — 24×7 हेल्पलाइन व कार्ड हॉटलिस्टिंग (mpgb.bank.in/contactus.php)',
        url: 'https://mpgb.bank.in/contactus.php',
      },
      {
        label: 'MPGB: Amalgamation व बैंक संदर्भ (mpgb.bank.in/index.php?amg=1)',
        url: 'https://mpgb.bank.in/index.php?amg=1',
      },
      {
        label: 'MPGB: RuPay Debit Card आवेदन फॉर्म PDF (MPGB_ATM.pdf)',
        url: 'https://mpgb.bank.in/downloads/MPGB_ATM.pdf',
      },
    ],
    prerequisites: [
      'डेबिट कार्ड उत्पाद (mpgb.bank.in/cards.php): MPGB RuPay Debit Card (डाउनलोड योग्य आवेदन फॉर्म https://mpgb.bank.in/downloads/MPGB_ATM.pdf) और Kisan Credit Card जारी करता है।',
      '24×7 सामान्य पूछताछ हेल्पलाइन (contactus.php): 1800 233 6295 और (0731) 244 5333 · ईमेल: helpline@mpgb.bank.in।',
      'डिजिटल भुगतान पूछताछ व कार्ड हॉटलिस्टिंग (contactus.php): Digital Payments Queries के लिए 1800 123 3313 और Debit Card Hotlisting के लिए 1800 425 1112। (नोट: डेटासेट में दर्ज 8010968293 मिस्ड-कॉल बैलेंस नंबर है, कार्ड सहायता के लिए उपरोक्त contactus.php नंबर उपयोग करें।)',
    ],
    steps: [],
    undocumented: [
      'mpgb.bank.in/cards.php या mpgb.bank.in/contactus.php पर Debit Card Green PIN / ATM PIN जनरेट या रीसेट करने के आधिकारिक चरण (ATM, SMS, IVR, Mobile Banking या Internet Banking) प्रकाशित नहीं हैं।',
      'PIN रीजनरेशन शुल्क, OTP वैधता अवधि या दैनिक प्रयास सीमा आधिकारिक पेजों पर प्रकाशित नहीं हैं।',
    ],
    troubleshooting: [
      {
        q: 'MPGB RuPay Debit Card का नया PIN या PIN रीसेट कैसे कराएँ?',
        a: 'चूंकि mpgb.bank.in पर आधिकारिक Green PIN चरण प्रकाशित नहीं हैं, सटीक प्रक्रिया के लिए अपनी MPGB शाखा, 24×7 हेल्पलाइन 1800 233 6295 / (0731) 244 5333 या Digital Payments हेल्पलाइन 1800 123 3313 से पुष्टि करें।',
      },
      {
        q: 'MPGB डेबिट कार्ड गुम या चोरी होने पर तुरंत कहाँ कॉल करें?',
        a: 'आधिकारिक mpgb.bank.in/contactus.php के अनुसार Debit Card Hotlisting के लिए तुरंत 1800 425 1112 पर कॉल करें।',
      },
      {
        q: 'क्या MPGB में SMS या IVR से ATM Green PIN बनाने की प्रक्रिया वेबसाइट पर उपलब्ध है?',
        a: 'नहीं। 2026-12-13 की जांच में mpgb.bank.in पर कोई SMS या IVR Green PIN प्रक्रिया प्रकाशित नहीं मिली। किसी अपुष्ट नंबर पर SMS या कॉल न करें।',
      },
    ],
    faqs: [
      {
        q: 'क्या Madhya Pradesh Gramin Bank (MPGB) की वेबसाइट पर ATM / Green PIN जनरेट करने के चरण प्रकाशित हैं?',
        a: 'नहीं। 2026-12-13 को जांचे गए mpgb.bank.in/cards.php और /contactus.php पर ATM, SMS, IVR, Mobile Banking या Internet Banking के ज़रिए Debit Card Green PIN जनरेट या रीसेट करने के आधिकारिक चरण प्रकाशित नहीं हैं। सही प्रक्रिया के लिए अपनी शाखा या हेल्पलाइन 1800 233 6295 से पूछें।',
      },
      {
        q: 'MPGB के आधिकारिक Debit Card और Digital Payments हेल्पलाइन नंबर क्या हैं?',
        a: 'mpgb.bank.in/contactus.php के अनुसार 24×7 सामान्य पूछताछ 1800 233 6295 / (0731) 244 5333, Digital Payments Queries 1800 123 3313, Debit Card Hotlisting 1800 425 1112 और ईमेल helpline@mpgb.bank.in हैं।',
      },
      {
        q: 'MPGB RuPay Debit Card का आवेदन फॉर्म कहाँ से डाउनलोड करें?',
        a: 'आधिकारिक MPGB RuPay Debit Card आवेदन फॉर्म https://mpgb.bank.in/downloads/MPGB_ATM.pdf पर प्रकाशित है और कार्ड जानकारी mpgb.bank.in/cards.php पर उपलब्ध है।',
      },
      {
        q: 'क्या 8010968293 से MPGB ATM PIN जनरेट होता है?',
        a: 'नहीं। 8010968293 होमपेज पर मिस्ड-कॉल सुविधा के रूप में दर्ज है, ATM PIN जनरेशन के लिए नहीं। कार्ड सहायता के लिए 1800 233 6295, 1800 123 3313 या कार्ड हॉटलिस्टिंग हेतु 1800 425 1112 का उपयोग करें।',
      },
    ],
    metaDescription:
      'Madhya Pradesh Gramin Bank (MPGB, mpgb.bank.in) ATM PIN: आधिकारिक Green PIN चरण प्रकाशित नहीं; 24×7 हेल्पलाइन 1800 233 6295, कार्ड ब्लॉक 1800 425 1112।',
  },

  'punjab-gramin': {
    // Official public sources verified 2026-12-13 (balcheck-final-b-20261213.json, item 16):
    // - https://mbs.pgb.bank.in/ (directly readable official subdomain; PGB Mobile Banking App -> Debit Card -> Generate Green PIN)
    // - https://pgb.bank.in/e-services/green-pin & https://pgb.bank.in/greenpin/ (CrowdSec bot-protected on direct fetch; verified via Exa-indexed official pgb.bank.in pages:
    //   Step 1 OTP Generation [72h validity]: SMS 'DCPIN <16-digit Debit Card Number>' from registered mobile to 8512011115 OR PNB ATM Generate PIN -> OTP Generation;
    //   Step 2 Set 4-digit PIN: PNB ATM Generate PIN -> OTP Validation OR PGB Mobile Banking App Debit Card -> Generate Green PIN)
    // - https://pgb.bank.in/e-services/sms-banking
    // - https://pgb.bank.in/support & https://pgb.bank.in/customer-care/ (24x7 Toll-Free 1800-180-7777, Direct 01822-230237, WhatsApp Banking +91 85120 11115, email pgb@pgb.bank.in)
    // Evidence limits:
    // - Internet Banking Green PIN generation is NOT listed on pgb.bank.in/e-services/green-pin (only SMS + PNB ATM + PGB Mobile Banking App are published).
    // - pgb.bank.in enforces CrowdSec bot protection (verified via Exa-indexed official pgb.bank.in pages; mbs.pgb.bank.in is directly readable).
    slug: 'punjab-gramin',
    channel: 'SMS (8512011115), PNB ATM और PGB Mobile Banking App (Green PIN)',
    sectionHeading: '📌 आधिकारिक तरीका — Punjab Gramin Bank (PGB) Green PIN',
    prerequisitesHeading: 'आधिकारिक pgb.bank.in व mbs.pgb.bank.in पर सत्यापित शर्तें व संपर्क',
    summary:
      'आधिकारिक pgb.bank.in/e-services/green-pin और mbs.pgb.bank.in के अनुसार Punjab Gramin Bank (PGB) डेबिट कार्ड का Green PIN दो चरणों में बनता है: चरण 1 में पंजीकृत मोबाइल से 8512011115 पर "DCPIN <16-digit Debit Card Number>" SMS भेजकर या प्रायोजक बैंक (PNB) ATM से 6-अंकीय OTP (72 घंटे मान्य) प्राप्त करें, और चरण 2 में PNB ATM (OTP Validation) या PGB Mobile Banking App (mbs.pgb.bank.in) से नया 4-अंकीय PIN सेट करें।',
    officialEntry: {
      label: 'PGB — आधिकारिक Mobile Banking पोर्टल (mbs.pgb.bank.in)',
      url: 'https://mbs.pgb.bank.in/',
    },
    sourceUrl: 'https://pgb.bank.in/e-services/green-pin',
    checkedOn: '2026-12-13',
    sourceLabel: 'Punjab Gramin Bank — Green PIN निर्देश (pgb.bank.in/e-services/green-pin व mbs.pgb.bank.in)',
    additionalSources: [
      {
        label: 'PGB: आधिकारिक Mobile Banking पोर्टल (mbs.pgb.bank.in)',
        url: 'https://mbs.pgb.bank.in/',
      },
      {
        label: 'PGB: Green PIN जानकारी पेज (pgb.bank.in/greenpin/)',
        url: 'https://pgb.bank.in/greenpin/',
      },
      {
        label: 'PGB: SMS Banking सेवाएँ (pgb.bank.in/e-services/sms-banking)',
        url: 'https://pgb.bank.in/e-services/sms-banking',
      },
      {
        label: 'PGB: Support पेज (pgb.bank.in/support)',
        url: 'https://pgb.bank.in/support',
      },
      {
        label: 'PGB: Customer Care (1800-180-7777, 01822-230237, pgb@pgb.bank.in)',
        url: 'https://pgb.bank.in/customer-care/',
      },
    ],
    prerequisites: [
      'सक्रिय PGB 16-अंकीय Debit Card और बैंक खाते में पंजीकृत मोबाइल नंबर (6-अंकीय OTP प्राप्त करने के लिए)।',
      'चरण 1 (OTP जनरेशन — 72 घंटे वैधता): पंजीकृत मोबाइल से 8512011115 पर SMS भेजें "DCPIN <16-digit Debit Card Number>" या किसी प्रायोजक बैंक (PNB) ATM पर Generate PIN → OTP Generation चुनें।',
      'चरण 2 (PIN सेट करना): 72 घंटे के भीतर किसी PNB ATM पर OTP Validation से या PGB Mobile Banking App (mbs.pgb.bank.in) में Debit Card → Generate Green PIN से नया 4-अंकीय PIN सेट करें।',
      'आधिकारिक सहायता (pgb.bank.in/customer-care/): 24×7 टोल-फ्री 1800-180-7777 · सीधी लाइन 01822-230237 · WhatsApp Banking +91 85120 11115 · ईमेल pgb@pgb.bank.in।',
    ],
    steps: [
      {
        label: 'चरण 1 — 6-अंकीय Green PIN OTP प्राप्त करें (72 घंटे मान्य)',
        detail:
          'अपने पंजीकृत मोबाइल नंबर से 8512011115 पर "DCPIN <16-digit Debit Card Number>" SMS भेजें, अथवा किसी प्रायोजक बैंक (PNB) ATM में PGB Debit Card डालें → भाषा चुनें → "Generate PIN" → "OTP Generation" चुनें। पंजीकृत मोबाइल पर 6-अंकीय OTP आएगा जो 72 घंटे तक मान्य रहता है।',
      },
      {
        label: 'चरण 2 — PNB ATM या PGB Mobile Banking App से 4-अंकीय PIN सेट करें',
        detail:
          'PNB ATM विकल्प: कार्ड डालें → भाषा चुनें → "Generate PIN" → "OTP Validation" → 6-अंकीय OTP दर्ज करें → "Yes" चुनें → नया 4-अंकीय PIN दर्ज व कन्फ़र्म करें। अथवा PGB Mobile Banking App (mbs.pgb.bank.in) में लॉगिन करें → "Debit Card" → "Generate Green PIN" → खाता चुनें → कार्ड नंबर, एक्सपायरी माह/वर्ष और 6-अंकीय OTP दर्ज करें → नया 4-अंकीय PIN दर्ज व कन्फ़र्म कर Submit करें।',
      },
    ],
    undocumented: [
      'pgb.bank.in/e-services/green-pin पर Internet Banking के माध्यम से Green PIN जनरेट करने की सुविधा सूचीबद्ध नहीं है — केवल SMS (8512011115), PNB ATM और PGB Mobile Banking App प्रकाशित हैं।',
      'pgb.bank.in मुख्य वेबसाइट पर CrowdSec बॉट सुरक्षा लागू है (उपर्युक्त आधिकारिक pgb.bank.in पेज इंडेक्स्ड आधिकारिक स्रोतों से और mbs.pgb.bank.in सीधे सत्यापित किए गए हैं)।',
      'Green PIN या डुप्लिकेट PIN के किसी शुल्क या दैनिक प्रयास सीमा का विवरण इन पेजों पर प्रकाशित नहीं है।',
    ],
    troubleshooting: [
      {
        q: '8512011115 पर DCPIN SMS भेजने पर 6-अंकीय OTP नहीं आ रहा तो क्या करें?',
        a: 'सुनिश्चित करें कि SMS उसी मोबाइल नंबर से भेजा गया है जो PGB खाते में पंजीकृत है और प्रारूप सही है ("DCPIN <16-digit Debit Card Number>")। विकल्प के रूप में PNB ATM पर Generate PIN → OTP Generation आज़माएँ या 1800-180-7777 / अपनी PGB शाखा से मोबाइल नंबर पंजीकरण जांचें।',
      },
      {
        q: '72 घंटे के भीतर Green PIN OTP इस्तेमाल नहीं कर पाए तो क्या करें?',
        a: '6-अंकीय OTP की वैधता 72 घंटे है। समय समाप्त होने पर चरण 1 (8512011115 पर DCPIN SMS या PNB ATM पर OTP Generation) दोहराकर नया OTP प्राप्त करें।',
      },
      {
        q: 'PGB Debit Card PIN सहायता के आधिकारिक संपर्क नंबर क्या हैं?',
        a: '24×7 टोल-फ्री 1800-180-7777, सीधी लाइन 01822-230237, WhatsApp Banking +91 85120 11115 या ईमेल pgb@pgb.bank.in पर संपर्क करें। कभी भी OTP या PIN किसी से साझा न करें।',
      },
    ],
    faqs: [
      {
        q: 'Punjab Gramin Bank (PGB) Green PIN के लिए SMS कैसे भेजें और OTP कितने समय तक मान्य रहता है?',
        a: 'आधिकारिक pgb.bank.in/e-services/green-pin के अनुसार अपने पंजीकृत मोबाइल नंबर से 8512011115 पर "DCPIN <16-digit Debit Card Number>" SMS भेजें (या PNB ATM पर Generate PIN → OTP Generation चुनें)। प्राप्त 6-अंकीय OTP 72 घंटे तक मान्य रहता है।',
      },
      {
        q: 'OTP मिलने के बाद PGB डेबिट कार्ड का 4-अंकीय PIN कैसे सेट करें?',
        a: 'दो सत्यापित तरीके हैं: (1) PNB ATM में कार्ड डालकर भाषा → Generate PIN → OTP Validation → 6-अंकीय OTP → Yes → नया 4-अंकीय PIN सेट करें, या (2) PGB Mobile Banking App (mbs.pgb.bank.in) में Debit Card → Generate Green PIN में खाता, कार्ड नंबर, एक्सपायरी व OTP डालकर नया PIN सबमिट करें।',
      },
      {
        q: 'क्या Punjab Gramin Bank में Internet Banking से Green PIN बनाया जा सकता है?',
        a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक pgb.bank.in/e-services/green-pin पर Internet Banking Green PIN सूचीबद्ध नहीं है — केवल SMS (8512011115), प्रायोजक बैंक PNB ATM और PGB Mobile Banking App प्रकाशित हैं।',
      },
      {
        q: 'Punjab Gramin Bank के आधिकारिक कस्टमर केयर और सहायता संपर्क क्या हैं?',
        a: 'pgb.bank.in/customer-care/ के अनुसार 24×7 टोल-फ्री हेल्पलाइन 1800-180-7777, सीधी लाइन 01822-230237, WhatsApp Banking +91 85120 11115 और ईमेल pgb@pgb.bank.in हैं।',
      },
    ],
    metaDescription:
      'Punjab Gramin Bank (PGB, pgb.bank.in) ATM Green PIN: SMS "DCPIN <Card>" → 8512011115 (72h OTP) या PNB ATM, फिर PNB ATM / PGB App से PIN सेट करें। 1800-180-7777।',
  },

  'baroda-up-gramin': {
    // Official public sources verified 2026-12-13 (balcheck-final-c-20261213.json, item 26):
    // - Amalgamation: Baroda UP Bank amalgamated with Aryavart Bank and Prathama UP Gramin Bank into
    //   Uttar Pradesh Gramin Bank (UPGB) w.e.f. 2025-05-01 per Gazette CG-DL-E-07042025-262329 (sponsored by Bank of Baroda, IFSC BARB0BUPGBX; confirmed on upgb.bank.in/faq.php Q2).
    // - https://upgb.bank.in/faq.php (Q12 'How can I generate or reset ATM PIN?': ATM machine, Mobile banking, Branch assistance; Q15 official app UPGB M-Tarang)
    // - https://upgb.bank.in/debit-card.php (advises changing branch-issued ATM PIN at nearest ATM)
    // - https://upgb.bank.in/mobile-banking.php (UPGB M-Tarang app: registration via base branch + Google Play / App Store)
    // - https://upgb.bank.in/ (Toll-Free 1800-180-0225 / 1800-102-0304, non-toll-free 0120-682-5325, 24x7 card blocking 1800-229-779 / 09323990644 / 022-26776701 / 022-26776702 / 022-26763671, Missed Call 9986454440, HO@upgb.bank.in)
    // Evidence limits:
    // - NO SMS-based or IVR-based Green PIN generation flow published on upgb.bank.in (Q12 lists only ATM machine, Mobile banking, and Branch assistance).
    // - NO screen-by-screen ATM/app menu steps published on upgb.bank.in/faq.php (steps kept empty so no fabricated HowTo is emitted).
    // - Baseline drift: banks.ts lists legacy name 'Baroda UP Gramin Bank', legacy website https://www.barodaupbank.in (now https://upgb.bank.in), and customerCare 1800-180-7700 (vs live UPGB 1800-180-0225 / 1800-102-0304).
    slug: 'baroda-up-gramin',
    channel: 'ATM मशीन, UPGB M-Tarang ऐप व शाखा (upgb.bank.in/faq.php Q12)',
    sectionHeading: '📌 आधिकारिक जानकारी — Baroda UP Bank / UPGB ATM PIN Generate व Reset',
    prerequisitesHeading: 'आधिकारिक upgb.bank.in/faq.php (Q12) पर सत्यापित चैनल व संपर्क',
    summary:
      '1 मई 2025 से Baroda UP Bank का विलय Uttar Pradesh Gramin Bank (UPGB) में हो चुका है। आधिकारिक upgb.bank.in/faq.php (Q12: "How can I generate or reset ATM PIN?") के अनुसार ATM PIN जनरेट या रीसेट करने के तीन प्रकाशित माध्यम हैं: (1) ATM मशीन (debit-card.php शाखा-जारी PIN को नजदीकी ATM पर बदलने का निर्देश देता है), (2) UPGB M-Tarang मोबाइल बैंकिंग ऐप (Q15), और (3) शाखा सहायता (Branch assistance)। चूंकि स्क्रीन-दर-स्क्रीन ATM/ऐप चरण या SMS/IVR Green PIN प्रवाह प्रकाशित नहीं हैं, हम कोई काल्पनिक चरण नहीं देते।',
    officialEntry: {
      label: 'UPGB — आधिकारिक FAQ पेज (upgb.bank.in/faq.php)',
      url: 'https://upgb.bank.in/faq.php',
    },
    contextNote: {
      text: 'विलय सूचना (upgb.bank.in/faq.php Q2): भारत सरकार की राजपत्र अधिसूचना CG-DL-E-07042025-262329 के अनुसार 01.05.2025 से Baroda UP Bank, Aryavart Bank और Prathama UP Gramin Bank का विलय होकर Bank of Baroda के प्रायोजन में Uttar Pradesh Gramin Bank (UPGB, IFSC: BARB0BUPGBX) बन गया है। पुरानी साइट barodaupbank.in के बजाय वर्तमान आधिकारिक वेबसाइट https://upgb.bank.in है।',
      sourceUrl: 'https://upgb.bank.in/faq.php',
      checkedOn: '2026-12-13',
    },
    sourceUrl: 'https://upgb.bank.in/faq.php',
    checkedOn: '2026-12-13',
    sourceLabel: 'Uttar Pradesh Gramin Bank (UPGB) — आधिकारिक FAQ Q2/Q12/Q15 (upgb.bank.in/faq.php)',
    additionalSources: [
      {
        label: 'UPGB: Debit Card निर्देश (upgb.bank.in/debit-card.php)',
        url: 'https://upgb.bank.in/debit-card.php',
      },
      {
        label: 'UPGB: M-Tarang Mobile Banking (upgb.bank.in/mobile-banking.php)',
        url: 'https://upgb.bank.in/mobile-banking.php',
      },
      {
        label: 'UPGB: आधिकारिक वेबसाइट व हेल्पलाइन (upgb.bank.in)',
        url: 'https://upgb.bank.in/',
      },
    ],
    prerequisites: [
      'ATM मशीन (upgb.bank.in/faq.php Q12 व debit-card.php): ATM PIN जनरेट या रीसेट के लिए ATM मशीन प्रमुख प्रकाशित माध्यम है; debit-card.php शाखा द्वारा जारी PIN को नजदीकी ATM पर बदलने की सलाह देता है।',
      'UPGB M-Tarang Mobile Banking App (Q12 व Q15): आधिकारिक मोबाइल बैंकिंग ऐप "UPGB M-Tarang" है (बेस शाखा से पंजीकरण + Google Play / App Store से डाउनलोड) जिसे Q12 में PIN जनरेशन/रीसेट चैनल के रूप में सूचीबद्ध किया गया है।',
      'शाखा सहायता (Branch assistance — Q12): यदि डिजिटल या ATM विकल्प में दिक्कत हो तो अपनी UPGB शाखा से PIN जनरेशन/रीसेट सहायता लें।',
      'आधिकारिक UPGB हेल्पलाइन (upgb.bank.in): टोल-फ्री 1800-180-0225 / 1800-102-0304 · गैर-टोल-फ्री 0120-682-5325 · 24×7 कार्ड ब्लॉक 1800-229-779, 09323990644, 022-26776701, 022-26776702, 022-26763671 · ईमेल HO@upgb.bank.in · मिस्ड कॉल बैलेंस 9986454440।',
    ],
    steps: [],
    undocumented: [
      'upgb.bank.in पर SMS-आधारित या IVR-आधारित Green PIN जनरेशन प्रवाह प्रकाशित नहीं है (Q12 केवल ATM मशीन, Mobile banking और Branch assistance सूचीबद्ध करता है)।',
      'upgb.bank.in/faq.php या debit-card.php पर ATM स्क्रीन के मेन्यू-दर-मेन्यू चरण, OTP वैधता अवधि या डुप्लिकेट PIN शुल्क प्रकाशित नहीं हैं।',
      'डेटासेट नोट: हमारे बेसलाइन रिकॉर्ड में पुराना नाम "Baroda UP Gramin Bank", पुरानी वेबसाइट https://www.barodaupbank.in और पुराना नंबर 1800-180-7700 दर्ज हैं, जबकि विलय के बाद लाइव UPGB वेबसाइट https://upgb.bank.in और टोल-फ्री नंबर 1800-180-0225 / 1800-102-0304 हैं।',
    ],
    troubleshooting: [
      {
        q: 'क्या Baroda UP Bank के पुराने ग्राहक UPGB चैनलों से ATM PIN रीसेट कर सकते हैं?',
        a: 'हाँ। 01.05.2025 के विलय (Gazette CG-DL-E-07042025-262329, IFSC BARB0BUPGBX) के बाद Baroda UP Bank अब UPGB (upgb.bank.in) है। Q12 के अनुसार ATM मशीन, UPGB M-Tarang ऐप या अपनी शाखा से PIN जनरेट/रीसेट किया जाता है; सहायता के लिए 1800-180-0225 / 1800-102-0304 पर संपर्क करें।',
      },
      {
        q: 'क्या Baroda UP / UPGB में SMS या IVR से ATM Green PIN जनरेट होता है?',
        a: 'नहीं। 2026-12-13 की जांच में upgb.bank.in पर कोई SMS या IVR Green PIN प्रवाह प्रकाशित नहीं मिला (Q12 में केवल ATM मशीन, Mobile banking और Branch assistance दर्ज हैं)।',
      },
      {
        q: 'UPGB / पूर्व Baroda UP डेबिट कार्ड गुम या चोरी होने पर तुरंत कहाँ कॉल करें?',
        a: '24×7 डेबिट कार्ड ब्लॉकिंग के लिए आधिकारिक UPGB नंबर 1800-229-779, 09323990644, 022-26776701, 022-26776702 या 022-26763671 पर तुरंत कॉल करें। कभी भी OTP या PIN साझा न करें।',
      },
    ],
    faqs: [
      {
        q: 'Baroda UP Bank (अब UPGB) का ATM PIN जनरेट या रीसेट करने के आधिकारिक तरीके क्या हैं?',
        a: 'आधिकारिक upgb.bank.in/faq.php (Q12) के अनुसार ATM PIN जनरेट या रीसेट करने के तीन माध्यम प्रकाशित हैं: (1) ATM मशीन (debit-card.php शाखा-जारी PIN को नजदीकी ATM पर बदलने का निर्देश देता है), (2) UPGB M-Tarang मोबाइल बैंकिंग ऐप (Q15), और (3) शाखा सहायता (Branch assistance)।',
      },
      {
        q: 'Baroda UP Bank का UPGB में विलय कब हुआ और नया IFSC / वेबसाइट क्या है?',
        a: 'राजपत्र अधिसूचना CG-DL-E-07042025-262329 के अनुसार 01.05.2025 से Baroda UP Bank, Aryavart Bank और Prathama UP Gramin Bank का विलय होकर Bank of Baroda के प्रायोजन में Uttar Pradesh Gramin Bank (UPGB, IFSC: BARB0BUPGBX) बना है और आधिकारिक वेबसाइट https://upgb.bank.in है।',
      },
      {
        q: 'क्या UPGB में SMS या IVR से Green PIN बनाने की प्रक्रिया upgb.bank.in पर प्रकाशित है?',
        a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक upgb.bank.in/faq.php (Q12) में कोई SMS या IVR Green PIN प्रवाह प्रकाशित नहीं है — केवल ATM मशीन, UPGB M-Tarang ऐप और शाखा सहायता सूचीबद्ध हैं।',
      },
      {
        q: 'UPGB की वर्तमान आधिकारिक हेल्पलाइन और कार्ड ब्लॉकिंग नंबर क्या हैं?',
        a: 'upgb.bank.in के अनुसार लाइव टोल-फ्री नंबर 1800-180-0225 और 1800-102-0304 (तथा 0120-682-5325), 24×7 कार्ड ब्लॉक नंबर 1800-229-779 / 09323990644 / 022-26776701 / 022-26776702 / 022-26763671 और ईमेल HO@upgb.bank.in हैं (पुराना 1800-180-7700 विलय-पूर्व रिकॉर्ड है)।',
      },
    ],
    metaDescription:
      'Baroda UP Bank (अब UPGB, upgb.bank.in/faq.php Q12) ATM PIN: ATM मशीन, UPGB M-Tarang ऐप व शाखा सहायता। SMS/IVR Green PIN प्रकाशित नहीं; 1800-180-0225।',
  },

  'maharashtra-gramin': {
    // Official public sources verified 2026-12-13 (balcheck-final-c-20261213.json, item 27):
    // - https://www.mahagramin.bank.in/rupay-debit-cards ('First Time Activation': visit any ATM in RuPay network to activate Debit Card & change the PIN received from the Bank; FAQ: 3 successive incorrect PINs -> card auto-unblocks next day; forgotten PIN -> approach Branch)
    // - https://www.mahagramin.bank.in/ (Debit card hotlist toll-free: 18005327444, 18008331004, 18001236230; amalgamation toll-free 18002331765; customer support landline +91 0240-2590050; email crm@mahagramin.bank.in)
    // Evidence limits:
    // - NO OTP-based Green PIN facility (via ATM, SMS, IVR, Mobile Banking, or Internet Banking) published on mahagramin.bank.in (published process uses bank-provided PIN changed at any RuPay ATM, and branch visit for forgotten PIN).
    // - Baseline drift: banks.ts stores missedCall='9549224443' & customerCare='9549224443', neither of which appears on the inspected mahagramin.bank.in pages.
    slug: 'maharashtra-gramin',
    channel: 'RuPay ATM (बैंक-प्रदत्त PIN बदलें) व शाखा विज़िट (mahagramin.bank.in)',
    sectionHeading: '📌 आधिकारिक जानकारी — Maharashtra Gramin Bank (MGB) RuPay ATM PIN',
    prerequisitesHeading: 'आधिकारिक mahagramin.bank.in/rupay-debit-cards पर सत्यापित नियम व संपर्क',
    summary:
      'आधिकारिक www.mahagramin.bank.in/rupay-debit-cards के अनुसार Maharashtra Gramin Bank (MGB) में OTP-आधारित Green PIN सुविधा प्रकाशित नहीं है। प्रकाशित आधिकारिक प्रक्रिया के तहत: (1) पहली बार कार्ड सक्रिय करने व PIN बदलने के लिए बैंक से प्राप्त PIN लेकर किसी भी RuPay नेटवर्क ATM पर जाएँ, और (2) यदि आप PIN भूल गए हैं तो अपनी होम / नजदीकी MGB शाखा जाएँ। (लगातार 3 बार गलत PIN डालने पर कार्ड अगले दिन अपने-आप अनब्लॉक हो जाता है।)',
    officialEntry: {
      label: 'MGB — आधिकारिक RuPay Debit Cards पेज (mahagramin.bank.in)',
      url: 'https://www.mahagramin.bank.in/rupay-debit-cards',
    },
    sourceUrl: 'https://www.mahagramin.bank.in/rupay-debit-cards',
    checkedOn: '2026-12-13',
    sourceLabel: 'Maharashtra Gramin Bank — RuPay Debit Cards व FAQ (www.mahagramin.bank.in/rupay-debit-cards)',
    additionalSources: [
      {
        label: 'MGB: आधिकारिक वेबसाइट व संपर्क (www.mahagramin.bank.in)',
        url: 'https://www.mahagramin.bank.in/',
      },
    ],
    prerequisites: [
      'पहली बार सक्रियण व PIN परिवर्तन (First Time Activation): www.mahagramin.bank.in/rupay-debit-cards के अनुसार कार्ड सक्रिय करने और बैंक से प्राप्त प्रारंभिक PIN बदलने के लिए RuPay नेटवर्क के किसी भी ATM पर जाएँ।',
      'PIN भूल जाने पर (Forgotten PIN): आधिकारिक FAQ के अनुसार यदि आप अपना ATM PIN भूल गए हैं, तो अपनी होम / नजदीकी MGB शाखा (Branch) से संपर्क करें।',
      '3 बार गलत PIN पर नियम: आधिकारिक FAQ स्पष्ट करता है कि लगातार 3 बार गलत PIN डालने पर कार्ड ब्लॉक हो जाता है और अगले दिन (next day) अपने-आप अनब्लॉक हो जाता है।',
      'आधिकारिक कार्ड हॉटलिस्टिंग व सहायता: Debit Card Hotlist टोल-फ्री 18005327444, 18008331004, 18001236230 · Amalgamation टोल-फ्री 18002331765 · ग्राहक सहायता लैंडलाइन +91 0240-2590050 · ईमेल crm@mahagramin.bank.in।',
    ],
    steps: [],
    undocumented: [
      'www.mahagramin.bank.in पर ATM, SMS, IVR, Mobile Banking या Internet Banking के ज़रिए कोई OTP-आधारित Green PIN सुविधा प्रकाशित नहीं है (प्रकाशित तरीका बैंक-प्रदत्त PIN को RuPay ATM पर बदलना और PIN भूलने पर शाखा जाना है)।',
      'डुप्लिकेट PIN रीइश्यू का शुल्क या शाखा में नया PIN मिलने का सटीक समय (TAT) rupay-debit-cards पेज पर प्रकाशित नहीं है।',
      'डेटासेट नोट: हमारे बेसलाइन रिकॉर्ड में 9549224443 दर्ज है, लेकिन जांचे गए mahagramin.bank.in पेजों पर यह नंबर प्रकाशित नहीं है — कार्ड हॉटलिस्टिंग के लिए 18005327444 / 18008331004 / 18001236230 और ग्राहक सहायता के लिए +91 0240-2590050 / crm@mahagramin.bank.in प्रकाशित हैं।',
    ],
    troubleshooting: [
      {
        q: 'MGB RuPay Debit Card का PIN भूल गए हैं तो क्या करें?',
        a: 'आधिकारिक www.mahagramin.bank.in/rupay-debit-cards FAQ के अनुसार यदि आप PIN भूल गए हैं, तो अपनी MGB शाखा (Branch) जाएँ। वेबसाइट पर कोई OTP-आधारित ऑनलाइन या SMS Green PIN रीसेट सुविधा प्रकाशित नहीं है।',
      },
      {
        q: 'लगातार 3 बार गलत ATM PIN डालने से MGB कार्ड ब्लॉक हो गया हो तो क्या करें?',
        a: 'rupay-debit-cards FAQ के अनुसार लगातार 3 बार गलत PIN डालने पर कार्ड ब्लॉक हो जाता है और अगले दिन अपने-आप अनब्लॉक (auto-unblocks the next day) हो जाता है।',
      },
      {
        q: 'MGB RuPay डेबिट कार्ड गुम या चोरी होने पर तुरंत कहाँ कॉल करें?',
        a: 'डेबिट कार्ड हॉटलिस्ट करने के लिए आधिकारिक टोल-फ्री नंबर 18005327444, 18008331004 या 18001236230 पर तुरंत कॉल करें। सामान्य सहायता के लिए +91 0240-2590050 या crm@mahagramin.bank.in पर संपर्क करें।',
      },
    ],
    faqs: [
      {
        q: 'क्या Maharashtra Gramin Bank (MGB) में OTP-आधारित Green PIN सुविधा प्रकाशित है?',
        a: 'नहीं। 2026-12-13 को जांचे गए www.mahagramin.bank.in/rupay-debit-cards पर ATM, SMS, IVR, Mobile Banking या Internet Banking के ज़रिए कोई OTP-आधारित Green PIN सुविधा प्रकाशित नहीं है। प्रकाशित प्रक्रिया बैंक से प्राप्त PIN को किसी भी RuPay ATM पर बदलने की है।',
      },
      {
        q: 'नए MGB RuPay Debit Card का पहली बार PIN कैसे सक्रिय करें और बदलें?',
        a: 'www.mahagramin.bank.in/rupay-debit-cards ("First Time Activation") के अनुसार अपने नए डेबिट कार्ड को सक्रिय करने और बैंक से प्राप्त प्रारंभिक PIN को बदलने के लिए RuPay नेटवर्क के किसी भी ATM पर जाएँ।',
      },
      {
        q: 'MGB ATM PIN भूल जाने या 3 बार गलत PIN डालने पर क्या होता है?',
        a: 'आधिकारिक rupay-debit-cards FAQ के अनुसार यदि लगातार 3 बार गलत PIN डालने से कार्ड ब्लॉक हो जाए, तो वह अगले दिन अपने-आप अनब्लॉक हो जाता है। यदि आप अपना PIN भूल गए हैं, तो अपनी MGB शाखा से संपर्क करें।',
      },
      {
        q: 'MGB डेबिट कार्ड हॉटलिस्टिंग और ग्राहक सहायता के आधिकारिक नंबर क्या हैं?',
        a: 'mahagramin.bank.in के अनुसार डेबिट कार्ड हॉटलिस्टिंग टोल-फ्री नंबर 18005327444, 18008331004 व 18001236230, Amalgamation टोल-फ्री 18002331765, ग्राहक सहायता लैंडलाइन +91 0240-2590050 और ईमेल crm@mahagramin.bank.in हैं (डेटासेट का 9549224443 जांचे गए पेजों पर प्रकाशित नहीं है)।',
      },
    ],
    metaDescription:
      'Maharashtra Gramin Bank (MGB, mahagramin.bank.in) ATM PIN: RuPay ATM पर बैंक-प्रदत्त PIN बदलें; PIN भूलने पर शाखा जाएँ। OTP Green PIN प्रकाशित नहीं; हॉटलिस्ट 18005327444।',
  },
};

/**
 * The pilot guide for `slug`, or undefined for every other bank. Undefined is
 * the deterministic fallback the template renders as the generic template.
 */
export function getAtmPinGuide(slug: string): AtmPinGuide | undefined {
  return ATM_PIN_GUIDES[slug];
}
