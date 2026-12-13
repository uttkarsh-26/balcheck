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
};

/**
 * The pilot guide for `slug`, or undefined for every other bank. Undefined is
 * the deterministic fallback the template renders as the generic template.
 */
export function getAtmPinGuide(slug: string): AtmPinGuide | undefined {
  return ATM_PIN_GUIDES[slug];
}
