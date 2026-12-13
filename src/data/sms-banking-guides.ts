import type { Bank } from './banks';

export interface SmsBankingChannel {
  title: string;
  detail: string;
  href?: string;
  linkLabel?: string;
}

export interface SmsBankingGuide {
  slug: string;
  checkedOn: string;
  description: string;
  subtitleHindi: string;
  quickAnswer: string;
  datasetNumberNote?: string;
  portalCta: {
    heading: string;
    intro: string;
    url: string;
    label: string;
    note: string;
  };
  channelsHeading: string;
  channelsIntro: string;
  channels: SmsBankingChannel[];
  servicesListedHeading: string;
  servicesListed: string[];
  checklist: string[];
  evidenceLimits: string[];
  sources: { href: string; label: string }[];
  faqs: { q: string; a: string }[];
}

export function getSmsBankingGuide(bank: Bank): SmsBankingGuide | undefined {
  if (bank.slug === 'punjab-gramin') {
    // Official public sources verified 2026-12-13 (balcheck-wave5b-verified-20261213.json):
    // - https://mbs.pgb.bank.in/ (accessible official subdomain publishing FAQs and Terms & Conditions for
    //   "SMS alerts/ Mobile Banking Services": branch application form OR debit-card holders online via
    //   "New Users" on login page; services: View account balance, Account Statement, Self transfer of funds,
    //   NEFT, IMPS, SMS alerts; mobile number change FAQ: "Yes. Please contact the concerned branch.")
    // - https://pgb.bank.in/ (CrowdSec Challenge / bot protection)
    // - https://pgb.bank.in/e-services/mobile-banking (HTTP 403)
    // - https://ibanking.pgb.bank.in/ (timed out)
    // Evidence limits:
    // - NO SMS Banking keywords, shortcodes, or long-code numbers published on mbs.pgb.bank.in (and pgb.bank.in is CrowdSec-blocked).
    // - NO missed-call balance enquiry number published on mbs.pgb.bank.in (dedicated missed-call service verified नहीं है).
    // - NO official toll-free customer care / helpline number displayed on mbs.pgb.bank.in (18001807777 / 1800-180-7777 in banks.ts is aggregator-sourced and unconfirmed on accessible official pages).
    return {
      slug: 'punjab-gramin',
      checkedOn: '2026-12-13',
      // Must stay <= 155 chars and include both bank.missedCall (18001807777) and 'customer care/IVR' (tests/sms-banking-pages.spec.ts).
      description:
        'Punjab Gramin Bank (mbs.pgb.bank.in) SMS Alerts व Mobile Banking पंजीकरण। 18001807777 (customer care/IVR), SMS keywords आधिकारिक साइट पर असत्यापित।',
      subtitleHindi: 'पंजाब ग्रामीण बैंक — आधिकारिक mbs.pgb.bank.in SMS Alerts, Mobile Banking व सत्यापन स्थिति',
      quickAnswer:
        'Punjab Gramin Bank (पंजाब ग्रामीण बैंक) के लिए dedicated missed-call service verified नहीं है और न ही कोई सार्वजनिक SMS Banking keyword या shortcode सत्यापित है। आधिकारिक सुलभ सबडोमेन https://mbs.pgb.bank.in/ पर "SMS alerts/ Mobile Banking Services" के FAQ व नियम प्रकाशित हैं — पंजीकरण किसी भी PGB शाखा में आवेदन फॉर्म देकर या डेबिट कार्ड से login पेज के "New Users" विकल्प से किया जा सकता है। ध्यान दें: मुख्य वेबसाइट https://pgb.bank.in (CrowdSec Challenge) और /e-services/mobile-banking (HTTP 403) स्वचालित जांच में अवरुद्ध रहे; रिकॉर्ड में दर्ज 18001807777 / 1800-180-7777 (customer care/IVR) को mbs.pgb.bank.in पर स्वतंत्र रूप से सत्यापित नहीं किया जा सका।',
      portalCta: {
        heading: '📱 आधिकारिक PGB Mobile Banking / SMS Alerts पोर्टल (mbs.pgb.bank.in)',
        intro:
          '2026-12-13 की लाइव जांच में https://pgb.bank.in (CrowdSec Challenge) और https://pgb.bank.in/e-services/mobile-banking (HTTP 403) अवरुद्ध रहे, तथा https://ibanking.pgb.bank.in/ टाइम-आउट हुआ। आधिकारिक सबडोमेन https://mbs.pgb.bank.in/ सुलभ है और "SMS alerts/ Mobile Banking Services" के पंजीकरण व FAQ प्रकाशित करता है।',
        url: 'https://mbs.pgb.bank.in/',
        label: 'mbs.pgb.bank.in — आधिकारिक PGB Mobile Banking / SMS Alerts पोर्टल',
        note: '⚠️ किसी अनजान या तीसरे पक्ष के SMS keyword/shortcode का उपयोग न करें। OTP, ATM PIN, MPIN या पासवर्ड किसी से साझा न करें।',
      },
      channelsHeading: 'Punjab Gramin Bank SMS Alerts व Mobile Banking की सत्यापित स्थिति (mbs.pgb.bank.in)',
      channelsIntro:
        'नीचे केवल 2026-12-13 को आधिकारिक सबडोमेन mbs.pgb.bank.in पर सत्यापित तथ्य और मुख्य साइट की सीमाएँ दर्ज हैं:',
      channels: [
        {
          title: '1. शाखा फॉर्म या डेबिट कार्ड "New Users" पंजीकरण (mbs.pgb.bank.in)',
          detail:
            'mbs.pgb.bank.in के आधिकारिक FAQ और "SMS alerts/ Mobile Banking Services" Terms & Conditions के अनुसार ग्राहक किसी भी Punjab Gramin Bank शाखा में आवेदन फॉर्म जमा करके Mobile Banking / SMS Alerts के लिए पंजीकरण करा सकते हैं, या सक्रिय डेबिट कार्ड धारक login पेज पर "New Users" विकल्प से ऑनलाइन पंजीकरण कर सकते हैं।',
          href: 'https://mbs.pgb.bank.in/',
          linkLabel: 'mbs.pgb.bank.in पोर्टल खोलें',
        },
        {
          title: '2. मोबाइल नंबर बदलने पर नियम (mbs.pgb.bank.in FAQ)',
          detail:
            'आधिकारिक mbs.pgb.bank.in FAQ में स्पष्ट लिखा है: "I have changed my mobile number. Should I update bank? Yes. Please contact the concerned branch." अर्थात् मोबाइल नंबर बदलने पर अपनी संबंधित Punjab Gramin Bank शाखा से संपर्क करना आवश्यक है।',
          href: 'https://mbs.pgb.bank.in/',
          linkLabel: 'mbs.pgb.bank.in FAQ संदर्भ देखें',
        },
        {
          title: '3. मुख्य वेबसाइट pgb.bank.in व दर्ज हेल्पलाइन 18001807777 की पारदर्शी स्थिति',
          detail:
            'इस Regional Rural Bank की मुख्य वेबसाइट https://pgb.bank.in CrowdSec Challenge (बॉट सुरक्षा) के पीछे है और /e-services/mobile-banking HTTP 403 लौटाता है। हमारे डेटासेट में दर्ज नंबर 18001807777 / 1800-180-7777 (2026-07-20 को चार एग्रीगेटर स्रोतों से दर्ज) mbs.pgb.bank.in पर प्रदर्शित नहीं है, और न ही कोई dedicated missed-call service verified नहीं है। सटीक वर्तमान हेल्पलाइन या SMS सेवा स्थिति के लिए अपनी नजदीकी PGB शाखा से पुष्टि करें।',
        },
      ],
      servicesListedHeading: 'mbs.pgb.bank.in पर सूचीबद्ध आधिकारिक सेवाएँ (SMS alerts / Mobile Banking)',
      servicesListed: [
        'View account balance (खाते का बैलेंस देखना)',
        'Account Statement (खाता विवरण / स्टेटमेंट)',
        'Self transfer of funds (स्वयं के खातों में फंड ट्रांसफर)',
        'NEFT फंड ट्रांसफर',
        'IMPS फंड ट्रांसफर',
        'SMS alerts (mbs.pgb.bank.in के आधिकारिक Terms & Conditions के अनुसार)',
      ],
      checklist: [
        '✓ SMS Alerts या Mobile Banking पंजीकरण के लिए वही मोबाइल नंबर उपयोग करें जो आपके Punjab Gramin Bank खाते में पंजीकृत है।',
        '✓ मोबाइल नंबर बदलने की स्थिति में अपनी संबंधित PGB शाखा (concerned branch) में अपडेट कराएँ — mbs.pgb.bank.in FAQ के अनुसार यह आवश्यक है।',
        '✓ किसी भी अनजान वेबसाइट या तीसरे पक्ष द्वारा बताए गए अनुमानित SMS keyword (जैसे BAL/MINI) या अपुष्ट missed-call नंबर पर संदेश या कॉल न भेजें।',
        '✓ बैलेंस या SMS Alerts के नाम पर कभी भी OTP, ATM PIN, UPI PIN, MPIN या CVV किसी कॉल, SMS या लिंक पर साझा न करें।',
      ],
      evidenceLimits: [
        'मुख्य वेबसाइट https://pgb.bank.in/ CrowdSec Challenge (WAF/bot protection) के कारण अवरुद्ध है, https://pgb.bank.in/e-services/mobile-banking HTTP 403 लौटाता है और https://ibanking.pgb.bank.in/ टाइम-आउट हुआ।',
        'mbs.pgb.bank.in पर कोई सार्वजनिक SMS Banking keyword, shortcode या long-code नंबर प्रकाशित नहीं है (और अवरुद्ध pgb.bank.in से इनकी पुष्टि नहीं हो सकी)।',
        'mbs.pgb.bank.in पर कोई missed-call balance enquiry नंबर प्रकाशित नहीं है — Punjab Gramin Bank के लिए dedicated missed-call service verified नहीं है।',
        'mbs.pgb.bank.in पर कोई आधिकारिक टोल-फ्री कस्टमर केयर या हेल्पलाइन नंबर प्रदर्शित नहीं है — डेटासेट में दर्ज 18001807777 (1800-180-7777) को सुलभ आधिकारिक पेजों पर सत्यापित नहीं किया जा सका।',
      ],
      sources: [
        {
          href: 'https://mbs.pgb.bank.in/',
          label: 'Punjab Gramin Bank: आधिकारिक Mobile Banking / SMS Alerts पोर्टल व FAQ (mbs.pgb.bank.in)',
        },
        {
          href: 'https://pgb.bank.in',
          label: 'Punjab Gramin Bank: मुख्य आधिकारिक वेबसाइट (pgb.bank.in — 2026-12-13 को CrowdSec Challenge से अवरुद्ध)',
        },
      ],
      faqs: [
        {
          q: 'Punjab Gramin Bank SMS Alerts और Mobile Banking के लिए पंजीकरण कैसे करें?',
          a: 'आधिकारिक पोर्टल mbs.pgb.bank.in के FAQ के अनुसार ग्राहक किसी भी Punjab Gramin Bank शाखा में आवेदन फॉर्म जमा करके पंजीकरण करा सकते हैं, या डेबिट कार्ड धारक mbs.pgb.bank.in के लॉगिन पेज पर "New Users" विकल्प से ऑनलाइन पंजीकरण कर सकते हैं।',
        },
        {
          q: 'क्या Punjab Gramin Bank के कोई सार्वजनिक SMS Banking keywords या shortcodes सत्यापित हैं?',
          a: 'नहीं। 2026-12-13 की जांच में आधिकारिक पोर्टल mbs.pgb.bank.in पर कोई SMS Banking keyword, shortcode या long-code नंबर प्रकाशित नहीं मिला, और मुख्य वेबसाइट pgb.bank.in CrowdSec Challenge के कारण अवरुद्ध रही। BalCheck अनुमान से कोई SMS command या shortcode प्रकाशित नहीं करता।',
        },
        {
          q: 'क्या Punjab Gramin Bank (18001807777) में dedicated missed-call balance सुविधा सत्यापित है?',
          a: 'नहीं, Punjab Gramin Bank के लिए dedicated missed-call service verified नहीं है। mbs.pgb.bank.in पर न तो कोई missed-call balance नंबर और न ही टोल-फ्री हेल्पलाइन प्रदर्शित है; डेटासेट में दर्ज 18001807777 / 1800-180-7777 (customer care/IVR) को सुलभ आधिकारिक पेजों पर सत्यापित नहीं किया जा सका। बैलेंस देखने के लिए mbs.pgb.bank.in (Mobile Banking), ATM, पासबुक या अपनी शाखा का उपयोग करें।',
        },
        {
          q: 'mbs.pgb.bank.in पर कौन-सी सेवाएँ सूचीबद्ध हैं?',
          a: 'आधिकारिक mbs.pgb.bank.in के अनुसार सूचीबद्ध सेवाओं में View account balance, Account Statement, Self transfer of funds, NEFT, IMPS और Terms & Conditions के अंतर्गत SMS alerts शामिल हैं।',
        },
        {
          q: 'मोबाइल नंबर बदलने पर Punjab Gramin Bank में क्या करना होता है?',
          a: 'mbs.pgb.bank.in के आधिकारिक FAQ के अनुसार यदि आपने अपना मोबाइल नंबर बदला है, तो बैंक रिकॉर्ड अपडेट कराने के लिए अपनी संबंधित PGB शाखा (concerned branch) से संपर्क करना आवश्यक है।',
        },
      ],
    };
  }

  if (bank.slug === 'chhattisgarh-rajya') {
    // Official public sources verified 2026-12-13 (balcheck-final-b-20261213.json, item 12):
    // - https://cgb.bank.in/ (official .bank.in domain; Toll-Free 1800-233-2300, ATM Toll-Free 1800 123 6230 / 1800 833 1004, care@cgb.bank.in / care@cgbank.in)
    // - https://cgb.bank.in/Home/Page/IT (M-Tej Mobile Banking App on Google Play / Apple App Store: balance enquiry, mini statement, NEFT/IMPS, Green PIN, debit card hotlisting; Retail & Corporate Internet Banking)
    // - https://cgb.bank.in/Home/Page/Privacy-Policy
    // - https://cgb.bank.in/assets/csp.pdf (Compensation Policy 2025-26 §4.5.1: mandatory push SMS alerts for electronic banking transactions once mobile number is registered/seeded with the branch)
    // - https://cgb.bank.in/assets/AB2324.pdf (Annual Report 2023-24: push SMS alerts, WhatsApp Banking 'Banking at fingertips', Missed Call Alert for balance enquiry)
    // Evidence limits:
    // - NO pull-based SMS Banking keyword commands (e.g. BAL/MINSTMT) or dedicated SMS Banking shortcode number published on cgb.bank.in.
    // - NO dedicated WhatsApp Banking phone number published on cgb.bank.in/Home/Page/IT.
    return {
      slug: 'chhattisgarh-rajya',
      checkedOn: '2026-12-13',
      description:
        'Chhattisgarh Rajya Gramin Bank (cgb.bank.in) SMS Alerts (push alerts), M-Tej व मिस्ड कॉल 9289221579। Pull SMS keywords/shortcode प्रकाशित नहीं।',
      subtitleHindi: 'छत्तीसगढ़ राज्य ग्रामीण बैंक — आधिकारिक cgb.bank.in SMS Alerts, M-Tej व सत्यापित डिजिटल चैनल',
      datasetNumberNote: 'मिस्ड कॉल बैलेंस रिकॉर्ड (cgb.bank.in)',
      quickAnswer:
        'Chhattisgarh Rajya Gramin Bank (छत्तीसगढ़ राज्य ग्रामीण बैंक / CRGB, आधिकारिक डोमेन https://cgb.bank.in/) की Compensation Policy 2025-26 (§4.5.1) और Annual Report 2023-24 के अनुसार शाखा में registered mobile नंबर सीड/पंजीकृत होने पर इलेक्ट्रॉनिक बैंकिंग लेनदेन के लिए अनिवार्य push SMS alerts मिलते हैं। हालांकि cgb.bank.in पर कोई pull-based SMS Banking keyword (जैसे BAL/MINSTMT) या समर्पित SMS Banking shortcode प्रकाशित नहीं है। बैलेंस पूछताछ के लिए Annual Report 2023-24 में Missed Call Alert (रिकॉर्ड: 9289221579) तथा आधिकारिक IT पेज पर M-Tej Mobile Banking App और Retail & Corporate Internet Banking प्रकाशित हैं। टोल-फ्री हेल्पलाइन: 1800-233-2300।',
      portalCta: {
        heading: '📱 आधिकारिक CRGB IT व डिजिटल बैंकिंग पेज (cgb.bank.in/Home/Page/IT)',
        intro:
          'Chhattisgarh Rajya Gramin Bank की वर्तमान आधिकारिक वेबसाइट https://cgb.bank.in/ है (पुराने डेटासेट में https://www.cgbank.in दर्ज है)। M-Tej मोबाइल बैंकिंग, Internet Banking और आधिकारिक सेवाओं की ताज़ा जानकारी नीचे दिए लिंक पर देखें।',
        url: 'https://cgb.bank.in/Home/Page/IT',
        label: 'cgb.bank.in/Home/Page/IT — आधिकारिक CRGB डिजिटल सेवा पेज',
        note: '⚠️ किसी अनजान या तीसरे पक्ष द्वारा बताए गए अनुमानित SMS keyword या shortcode पर संदेश न भेजें। OTP, ATM PIN, MPIN या पासवर्ड किसी से साझा न करें।',
      },
      channelsHeading: 'Chhattisgarh Rajya Gramin Bank SMS Alerts व अन्य सत्यापित डिजिटल चैनल (cgb.bank.in)',
      channelsIntro:
        'नीचे केवल 2026-12-13 को आधिकारिक cgb.bank.in पेजों, Compensation Policy 2025-26 (§4.5.1) और Annual Report 2023-24 से सत्यापित तथ्य दिए गए हैं:',
      channels: [
        {
          title: '1. Push SMS Alerts — Compensation Policy 2025-26 (§4.5.1)',
          detail:
            'आधिकारिक Compensation Policy 2025-26 (cgb.bank.in/assets/csp.pdf, §4.5.1) और Annual Report 2023-24 (AB2324.pdf) के अनुसार शाखा में मोबाइल नंबर पंजीकृत/सीड होने पर इलेक्ट्रॉनिक बैंकिंग लेनदेन के लिए अनिवार्य push SMS alerts भेजे जाते हैं। यह push-alert व्यवस्था है — वेबसाइट पर कोई pull-based SMS कीवर्ड या शॉर्टकोड प्रकाशित नहीं है।',
          href: 'https://cgb.bank.in/assets/csp.pdf',
          linkLabel: 'CRGB Compensation Policy 2025-26 PDF (§4.5.1) देखें',
        },
        {
          title: '2. M-Tej Mobile Banking App व Retail/Corporate Internet Banking',
          detail:
            'आधिकारिक cgb.bank.in/Home/Page/IT के अनुसार "M-Tej" (Google Play Store व Apple App Store) पर balance enquiry, mini statement, NEFT/IMPS, Green PIN और debit card hotlisting जैसी सेवाएँ उपलब्ध हैं। इसके साथ ही Retail & Corporate Internet Banking भी सूचीबद्ध है।',
          href: 'https://cgb.bank.in/Home/Page/IT',
          linkLabel: 'cgb.bank.in/Home/Page/IT खोलें',
        },
        {
          title: '3. Missed Call Alert (9289221579), WhatsApp Banking व आधिकारिक हेल्पलाइन',
          detail:
            'Annual Report 2023-24 (cgb.bank.in/assets/AB2324.pdf) में बैलेंस पूछताछ के लिए Missed Call Alert (registered mobile से 9289221579) और WhatsApp Banking ("Banking at fingertips") उपलब्ध होने का उल्लेख है, हालांकि cgb.bank.in/Home/Page/IT पर अलग WhatsApp Banking फोन नंबर प्रकाशित नहीं है। सहायता के लिए टोल-फ्री 1800-233-2300, ATM टोल-फ्री 1800 123 6230 / 1800 833 1004 और ईमेल care@cgb.bank.in / care@cgbank.in प्रकाशित हैं।',
          href: 'https://cgb.bank.in/assets/AB2324.pdf',
          linkLabel: 'CRGB Annual Report 2023-24 PDF देखें',
        },
      ],
      servicesListedHeading: 'cgb.bank.in पर सत्यापित डिजिटल सेवाएँ (M-Tej, Internet Banking व Push SMS Alerts)',
      servicesListed: [
        'अनिवार्य Push SMS Alerts — शाखा में registered mobile सीड होने पर इलेक्ट्रॉनिक लेनदेन अलर्ट (Compensation Policy 2025-26 §4.5.1)',
        'M-Tej Mobile Banking App (Google Play / Apple App Store): Balance enquiry, Mini statement, NEFT/IMPS, Green PIN, Debit card hotlisting',
        'CRGB Retail & Corporate Internet Banking (cgb.bank.in/Home/Page/IT)',
        'Missed Call Alert for balance enquiry (registered mobile से 9289221579; Annual Report 2023-24 में उल्लिखित)',
        'आधिकारिक सहायता: टोल-फ्री 1800-233-2300 · ATM टोल-फ्री 1800 123 6230 / 1800 833 1004 · ईमेल care@cgb.bank.in / care@cgbank.in',
      ],
      checklist: [
        '✓ इलेक्ट्रॉनिक लेनदेन पर अनिवार्य push SMS alerts और Missed Call Alert (9289221579) पाने के लिए अपनी CRGB शाखा में अपना वर्तमान registered mobile नंबर सीड/अपडेट कराएँ।',
        '✓ cgb.bank.in पर कोई pull-based SMS कीवर्ड या शॉर्टकोड प्रकाशित नहीं है — किसी तीसरे पक्ष की साइट पर बताए गए अनुमानित BAL/MINSTMT कोड या नंबर पर SMS न भेजें।',
        '✓ बैलेंस, मिनी स्टेटमेंट, NEFT/IMPS, Green PIN या कार्ड हॉटलिस्टिंग के लिए आधिकारिक M-Tej ऐप या CRGB Internet Banking का उपयोग करें।',
        '✓ कभी भी किसी कॉल, SMS या लिंक पर OTP, ATM PIN, UPI PIN, MPIN या पासवर्ड साझा न करें।',
      ],
      evidenceLimits: [
        'cgb.bank.in पर कोई pull-based SMS Banking keyword command (जैसे BAL या MINSTMT) या समर्पित SMS Banking shortcode नंबर प्रकाशित नहीं है।',
        'cgb.bank.in/Home/Page/IT पर कोई समर्पित WhatsApp Banking फोन नंबर प्रकाशित नहीं है (Annual Report 2023-24 में केवल सेवा उपलब्ध होने का उल्लेख है)।',
        'वर्तमान लाइव आधिकारिक डोमेन https://cgb.bank.in/ है (पुराने बेसलाइन रिकॉर्ड में https://www.cgbank.in दर्ज है)।',
      ],
      sources: [
        { href: 'https://cgb.bank.in/', label: 'CRGB: आधिकारिक वेबसाइट व हेल्पलाइन (cgb.bank.in — 1800-233-2300)' },
        { href: 'https://cgb.bank.in/Home/Page/IT', label: 'CRGB: IT सेवाएँ — M-Tej Mobile App व Internet Banking' },
        { href: 'https://cgb.bank.in/Home/Page/Privacy-Policy', label: 'CRGB: Privacy Policy (cgb.bank.in/Home/Page/Privacy-Policy)' },
        { href: 'https://cgb.bank.in/assets/csp.pdf', label: 'CRGB: Compensation Policy 2025-26 PDF (§4.5.1 Push SMS Alerts)' },
        { href: 'https://cgb.bank.in/assets/AB2324.pdf', label: 'CRGB: Annual Report 2023-24 PDF (SMS Alerts, Missed Call & WhatsApp Banking उल्लेख)' },
      ],
      faqs: [
        {
          q: 'क्या Chhattisgarh Rajya Gramin Bank (CRGB) के कोई pull-based SMS Banking keywords या shortcodes प्रकाशित हैं?',
          a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक cgb.bank.in पेजों और नीति दस्तावेज़ों पर कोई pull-based SMS Banking keyword (जैसे BAL/MINSTMT) या समर्पित SMS Banking shortcode प्रकाशित नहीं है। BalCheck अनुमान से कोई SMS command या shortcode प्रकाशित नहीं करता।',
        },
        {
          q: 'CRGB में SMS Alerts कैसे सक्रिय होते हैं?',
          a: 'आधिकारिक Compensation Policy 2025-26 (cgb.bank.in/assets/csp.pdf, §4.5.1) के अनुसार शाखा में आपका registered mobile नंबर पंजीकृत/सीड होने पर इलेक्ट्रॉनिक बैंकिंग लेनदेन के लिए अनिवार्य push SMS alerts मिलते हैं।',
        },
        {
          q: 'Chhattisgarh Rajya Gramin Bank में बैलेंस और मिनी स्टेटमेंट देखने के सत्यापित तरीके कौन-से हैं?',
          a: 'आधिकारिक cgb.bank.in/Home/Page/IT के अनुसार M-Tej Mobile Banking App (Google Play / Apple App Store) में balance enquiry, mini statement, NEFT/IMPS, Green PIN और debit card hotlisting उपलब्ध हैं, साथ ही Retail & Corporate Internet Banking भी है। Annual Report 2023-24 में बैलेंस पूछताछ हेतु Missed Call Alert (रिकॉर्ड: 9289221579) का उल्लेख है।',
        },
        {
          q: 'क्या cgb.bank.in/Home/Page/IT पर WhatsApp Banking का अलग फोन नंबर प्रकाशित है?',
          a: 'नहीं। Annual Report 2023-24 में WhatsApp Banking ("Banking at fingertips") का उल्लेख है, लेकिन 2026-12-13 की जांच में cgb.bank.in/Home/Page/IT पर कोई समर्पित WhatsApp Banking फोन नंबर प्रकाशित नहीं मिला।',
        },
        {
          q: 'CRGB के आधिकारिक हेल्पलाइन नंबर और ईमेल क्या हैं?',
          a: 'cgb.bank.in के अनुसार सामान्य टोल-फ्री हेल्पलाइन 1800-233-2300, ATM टोल-फ्री 1800 123 6230 व 1800 833 1004, तथा आधिकारिक ईमेल care@cgb.bank.in व care@cgbank.in हैं।',
        },
      ],
    };
  }

  if (bank.slug === 'rajasthan-gramin') {
    // Official public sources verified 2026-12-13 (balcheck-final-c-20261213.json, item 20):
    // - https://rgb.bank.in/ (e-BRKGB migration SMS 'ONRF <Old A/c No>' from registered mobile to 9257044793; RGB WhatsApp Banking 8750187504 wa.me/918750187504?text=Hii)
    // - https://rgb.bank.in/Documents/servicecharges.pdf ('SMS alert charges per quarter: ₹15/- + GST')
    // - https://rgb.bank.in/mobile-solutions (RMGB Mobile App, IMPS, UPI)
    // - https://rgb.bank.in/internet-banking (links to https://netbanking.rmgb.in, branch registration + OTP)
    // - https://rgb.bank.in/atm (24x7 balance enquiry and mini statement at ATMs)
    // - Helplines: RuPay/ATM Toll-Free 1800-532-7444 / 1800-833-1004 / 1800-123-6230; e-BRKGB card loss 1800-229-779; Head Office +91 291 259 3100; Amalgamation +91 0291-3504567; contactus@rgb.bank.in / grievanceredressal@rgb.bank.in; Nodal officers 0291-2593115 (gm_vigilance@rmgb.in) & 0291-2593190 (cco@rmgb.in)
    // Evidence limits:
    // - NO keyword-based SMS banking shortcodes (e.g. balance enquiry or mini statement via SMS) published on rgb.bank.in.
    // - NO dedicated missed-call balance enquiry number published on rgb.bank.in (8750187504 in banks.ts is explicitly labeled RGB WhatsApp Banking, NOT missed-call).
    // - NO online self-registration steps for SMS alerts published on rgb.bank.in.
    return {
      slug: 'rajasthan-gramin',
      checkedOn: '2026-12-13',
      description:
        'Rajasthan Gramin Bank (RGB, rgb.bank.in) SMS Banking: e-BRKGB SMS ONRF→9257044793, SMS अलर्ट ₹15+GST/तिमाही, WhatsApp 8750187504। Pull SMS keywords नहीं।',
      subtitleHindi: 'राजस्थान ग्रामीण बैंक — आधिकारिक rgb.bank.in SMS अलर्ट शुल्क, ONRF माइग्रेशन SMS व WhatsApp Banking',
      datasetNumberNote: 'आधिकारिक rgb.bank.in पर RGB WhatsApp Banking नंबर (मिस्ड-कॉल बैलेंस नंबर नहीं)',
      quickAnswer:
        'Rajasthan Gramin Bank (राजस्थान ग्रामीण बैंक / RGB, आधिकारिक पोर्टल https://rgb.bank.in) पर बैलेंस या मिनी स्टेटमेंट के लिए कोई pull-based SMS कीवर्ड/शॉर्टकोड या समर्पित मिस्ड-कॉल नंबर प्रकाशित नहीं है। महत्वपूर्ण स्पष्टीकरण: हमारे रिकॉर्ड में दर्ज 8750187504 वास्तव में RGB WhatsApp Banking नंबर है (wa.me/918750187504 — अपने registered mobile से "Hi" भेजें), मिस्ड-कॉल बैलेंस नंबर नहीं। प्रकाशित SMS तथ्य: (1) पूर्व BRKGB ग्राहक नया खाता नंबर पाने के लिए registered mobile से 9257044793 पर "ONRF <Old A/c No>" SMS भेज सकते हैं, और (2) सेवा शुल्क सूची के अनुसार SMS अलर्ट शुल्क ₹15 + GST प्रति तिमाही है।',
      portalCta: {
        heading: '📱 आधिकारिक Rajasthan Gramin Bank पोर्टल (rgb.bank.in)',
        intro:
          'RGB की ताज़ा SMS अलर्ट शुल्क सूची (servicecharges.pdf), WhatsApp Banking (8750187504), RMGB Mobile App, Internet Banking और ATM सेवाओं के लिए नीचे आधिकारिक वेबसाइट खोलें।',
        url: 'https://rgb.bank.in/',
        label: 'rgb.bank.in — आधिकारिक Rajasthan Gramin Bank वेबसाइट',
        note: '⚠️ किसी अनजान या तीसरे पक्ष के SMS बैलेंस कीवर्ड (जैसे BAL/MINI) का उपयोग न करें। OTP, ATM PIN, MPIN या पासवर्ड किसी से साझा न करें।',
      },
      channelsHeading: 'Rajasthan Gramin Bank (RGB) की सत्यापित SMS व डिजिटल सेवाएँ (rgb.bank.in)',
      channelsIntro:
        '2026-12-13 को live rgb.bank.in पेजों और servicecharges.pdf से सत्यापित तथ्य नीचे दिए गए हैं:',
      channels: [
        {
          title: '1. e-BRKGB माइग्रेशन SMS सुविधा — "ONRF <Old A/c No>" → 9257044793',
          detail:
            'आधिकारिक rgb.bank.in होमपेज के अनुसार पूर्व Baroda Rajasthan Kshetriya Gramin Bank (e-BRKGB) के ग्राहक अपने registered mobile नंबर से 9257044793 पर "ONRF <Old A/c No>" SMS भेजकर अपना नया Rajasthan Gramin Bank खाता नंबर प्राप्त कर सकते हैं।',
          href: 'https://rgb.bank.in/',
          linkLabel: 'rgb.bank.in होमपेज पर ONRF SMS सूचना देखें',
        },
        {
          title: '2. RGB WhatsApp Banking — 8750187504 (मिस्ड-कॉल नंबर नहीं)',
          detail:
            'rgb.bank.in होमपेज लिंक (https://wa.me/918750187504?text=Hii) और टिकर स्पष्ट रूप से 8750187504 को RGB WhatsApp Banking के रूप में पहचानते हैं — अपने खाते में registered mobile से 8750187504 पर "Hi" भेजें। इसे मिस्ड-कॉल बैलेंस नंबर न समझें।',
          href: 'https://rgb.bank.in/',
          linkLabel: 'RGB WhatsApp Banking जानकारी देखें',
        },
        {
          title: '3. SMS Alerts सेवा शुल्क — ₹15/- + GST प्रति तिमाही (servicecharges.pdf)',
          detail:
            'आधिकारिक rgb.bank.in/Documents/servicecharges.pdf शुल्क सूची में "SMS alert charges per quarter: ₹15/- + GST" दर्ज है। वेबसाइट पर SMS अलर्ट के लिए ऑनलाइन self-registration चरण प्रकाशित नहीं हैं — सक्रियण अपनी RGB शाखा से कराएँ।',
          href: 'https://rgb.bank.in/Documents/servicecharges.pdf',
          linkLabel: 'RGB Service Charges PDF (₹15 + GST/तिमाही) देखें',
        },
        {
          title: '4. अन्य डिजिटल व ATM माध्यम (RMGB Mobile App, Internet Banking व ATM)',
          detail:
            'rgb.bank.in/mobile-solutions पर RMGB Mobile App, IMPS और UPI; rgb.bank.in/internet-banking पर https://netbanking.rmgb.in (शाखा पंजीकरण + OTP); और rgb.bank.in/atm पर ATM से 24×7 बैलेंस पूछताछ व मिनी स्टेटमेंट सूचीबद्ध हैं। संपर्क: Head Office +91 291 259 3100, Amalgamation +91 0291-3504567, ATM/RuPay टोल-फ्री 1800-532-7444 / 1800-833-1004 / 1800-123-6230, e-BRKGB कार्ड लॉस 1800-229-779, ईमेल contactus@rgb.bank.in / grievanceredressal@rgb.bank.in।',
          href: 'https://rgb.bank.in/mobile-solutions',
          linkLabel: 'RGB Mobile Solutions पेज देखें',
        },
      ],
      servicesListedHeading: 'rgb.bank.in पर सत्यापित SMS, WhatsApp व डिजिटल सेवाएँ',
      servicesListed: [
        'e-BRKGB Migration SMS: registered mobile से 9257044793 पर "ONRF <Old A/c No>" (नया खाता नंबर जानने हेतु)',
        'RGB WhatsApp Banking: registered mobile से 8750187504 पर "Hi" भेजें (wa.me/918750187504)',
        'SMS Alerts शुल्क: ₹15/- + GST प्रति तिमाही (rgb.bank.in/Documents/servicecharges.pdf)',
        'RMGB Mobile App, IMPS, UPI (mobile-solutions), Internet Banking (netbanking.rmgb.in) व 24×7 ATM बैलेंस/मिनी स्टेटमेंट (rgb.bank.in/atm)',
        'संपर्क: ATM/RuPay टोल-फ्री 1800-532-7444 / 1800-833-1004 / 1800-123-6230 · HO +91 291 259 3100 · Amalgamation +91 0291-3504567 · नोडल 0291-2593115 (gm_vigilance@rmgb.in) / 0291-2593190 (cco@rmgb.in)',
      ],
      checklist: [
        '✓ e-BRKGB माइग्रेशन SMS ("ONRF <Old A/c No>" → 9257044793) और RGB WhatsApp Banking (8750187504) के लिए वही registered mobile उपयोग करें जो आपके खाते में दर्ज है।',
        '✓ 8750187504 को मिस्ड-कॉल बैलेंस नंबर न मानें — rgb.bank.in पर यह स्पष्ट रूप से RGB WhatsApp Banking नंबर है।',
        '✓ rgb.bank.in पर बैलेंस या मिनी स्टेटमेंट के लिए कोई pull-based SMS कीवर्ड प्रकाशित नहीं है — किसी तीसरे पक्ष के अनुमानित कोड पर SMS न भेजें।',
        '✓ SMS अलर्ट (₹15 + GST/तिमाही) सक्रिय कराने या मोबाइल अपडेट के लिए अपनी RGB शाखा से संपर्क करें; कभी भी OTP, ATM PIN या पासवर्ड साझा न करें।',
      ],
      evidenceLimits: [
        'rgb.bank.in पर बैलेंस पूछताछ या मिनी स्टेटमेंट के लिए कोई pull-based SMS banking कीवर्ड या शॉर्टकोड प्रकाशित नहीं है।',
        'rgb.bank.in पर कोई समर्पित मिस्ड-कॉल बैलेंस पूछताछ नंबर प्रकाशित नहीं है — डेटासेट में दर्ज 8750187504 लाइव rgb.bank.in पर स्पष्ट रूप से RGB WhatsApp Banking नंबर है।',
        'rgb.bank.in पर SMS अलर्ट के लिए ऑनलाइन self-registration चरण प्रकाशित नहीं हैं।',
        'डेटासेट नोट: रिकॉर्ड में दर्ज 18005327444 विशेष रूप से ATM / RuPay Debit Card टोल-फ्री हेल्पलाइन है (1800-833-1004 व 1800-123-6230 के साथ), जबकि सामान्य Head Office संपर्क +91 291 259 3100 है।',
      ],
      sources: [
        { href: 'https://rgb.bank.in/', label: 'RGB: आधिकारिक वेबसाइट (ONRF → 9257044793 व WhatsApp Banking 8750187504)' },
        { href: 'https://rgb.bank.in/Documents/servicecharges.pdf', label: 'RGB: Service Charges PDF (SMS Alert ₹15/- + GST प्रति तिमाही)' },
        { href: 'https://rgb.bank.in/mobile-solutions', label: 'RGB: Mobile Solutions (RMGB Mobile App, IMPS, UPI)' },
        { href: 'https://rgb.bank.in/internet-banking', label: 'RGB: Internet Banking (netbanking.rmgb.in)' },
        { href: 'https://rgb.bank.in/atm', label: 'RGB: ATM सेवाएँ (24×7 Balance Enquiry व Mini Statement)' },
      ],
      faqs: [
        {
          q: 'क्या Rajasthan Gramin Bank (RGB) में बैलेंस या मिनी स्टेटमेंट के लिए कोई SMS कीवर्ड प्रकाशित है?',
          a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक rgb.bank.in पेजों पर बैलेंस या मिनी स्टेटमेंट के लिए कोई pull-based SMS कीवर्ड/शॉर्टकोड प्रकाशित नहीं है। वेबसाइट पर केवल पूर्व BRKGB ग्राहकों हेतु माइग्रेशन SMS "ONRF <Old A/c No>" (9257044793 पर) प्रकाशित है।',
        },
        {
          q: '8750187504 मिस्ड-कॉल नंबर है या RGB WhatsApp Banking नंबर?',
          a: 'आधिकारिक rgb.bank.in होमपेज (https://wa.me/918750187504?text=Hii) स्पष्ट रूप से 8750187504 को RGB WhatsApp Banking नंबर के रूप में पहचानता है — खाते में registered mobile से "Hi" भेजें। rgb.bank.in पर कोई समर्पित मिस्ड-कॉल बैलेंस नंबर प्रकाशित नहीं है।',
        },
        {
          q: 'Rajasthan Gramin Bank में SMS Alert का शुल्क कितना है?',
          a: 'आधिकारिक rgb.bank.in/Documents/servicecharges.pdf के अनुसार SMS alert charges ₹15/- + GST प्रति तिमाही (per quarter) हैं। ऑनलाइन self-registration चरण प्रकाशित न होने के कारण सक्रियण हेतु अपनी RGB शाखा से संपर्क करें।',
        },
        {
          q: 'e-BRKGB ग्राहक SMS से अपना नया Rajasthan Gramin Bank खाता नंबर कैसे जानें?',
          a: 'rgb.bank.in के अनुसार पूर्व BRKGB ग्राहक अपने खाते में registered mobile नंबर से 9257044793 पर "ONRF <Old A/c No>" लिखकर SMS भेजें, जिससे नया RGB खाता नंबर प्राप्त होता है।',
        },
        {
          q: 'RGB में बैलेंस व मिनी स्टेटमेंट देखने के अन्य आधिकारिक माध्यम और हेल्पलाइन क्या हैं?',
          a: 'आप RGB WhatsApp Banking (8750187504), RMGB Mobile App (mobile-solutions), Internet Banking (netbanking.rmgb.in) या 24×7 ATM का उपयोग कर सकते हैं। ATM/RuPay टोल-फ्री: 1800-532-7444 / 1800-833-1004 / 1800-123-6230, e-BRKGB कार्ड लॉस: 1800-229-779, Head Office: +91 291 259 3100 और ईमेल contactus@rgb.bank.in हैं।',
        },
      ],
    };
  }

  if (bank.slug === 'mp-gramin') {
    // Official public sources verified 2026-12-13 (balcheck-final-c-20261213.json, item 22):
    // - https://mpgb.bank.in/index.php ('MISSED CALL FACILITY HAS BEEN LAUNCHED..(Dial 8010968293)')
    // - https://mpgb.bank.in/inner-pages/activate_deaf_acc.pdf (confirms missed call on 8010968293 when linked with valid mobile number)
    // - https://mpgb.bank.in/downloads/Citizen_Charter_File_30-05-2026.pdf (Internet Banking / Mobile Banking, RuPay ATM Debit Card, Passbook)
    // - https://mpgbib.mpgb.bank.in/ (Retail Internet Banking portal)
    // - https://mpgb.bank.in/contactus.php (24x7 Toll-Free 1800 233 6295, Head Office 0731-2445333, Digital Payments 1800 123 3313, Debit Card Hotlisting 1800 425 1112, helpline@mpgb.bank.in)
    // Evidence limits:
    // - NO dedicated SMS banking page, SMS keywords/shortcodes, SMS alert enrollment form, or quarterly SMS alert fee schedule published on mpgb.bank.in.
    // - Baseline drift: banks.ts stores customerCare='8010968293' (same as missedCall), whereas mpgb.bank.in/contactus.php publishes 1800 233 6295 / 1800 123 3313.
    return {
      slug: 'mp-gramin',
      checkedOn: '2026-12-13',
      // Must stay <= 155 chars and include both bank.missedCall (8010968293) and 'missed call' (tests/sms-banking-pages.spec.ts).
      description:
        'MPGB (mpgb.bank.in) balance check: 8010968293 (missed call), mpgbib.mpgb.bank.in व 1800 233 6295। समर्पित SMS banking पेज/keywords प्रकाशित नहीं।',
      subtitleHindi: 'मध्य प्रदेश ग्रामीण बैंक — आधिकारिक mpgb.bank.in मिस्ड कॉल 8010968293, डिजिटल चैनल व SMS सीमाएँ',
      datasetNumberNote: 'आधिकारिक mpgb.bank.in मिस्ड-कॉल बैलेंस नंबर (कस्टमर केयर: 1800 233 6295)',
      quickAnswer:
        'Madhya Pradesh Gramin Bank (मध्य प्रदेश ग्रामीण बैंक / MPGB, आधिकारिक वेबसाइट https://mpgb.bank.in) पर कोई समर्पित SMS Banking पेज, pull-based SMS कीवर्ड/शॉर्टकोड, SMS अलर्ट पंजीकरण फॉर्म या तिमाही SMS शुल्क सूची प्रकाशित नहीं है। बैलेंस जांचने के लिए आधिकारिक प्रकाशित विकल्प: अपने खाते में linked registered mobile से 8010968293 पर मिस्ड कॉल दें (mpgb.bank.in/index.php व activate_deaf_acc.pdf में सत्यापित), Retail Internet Banking (https://mpgbib.mpgb.bank.in/), Mobile Banking या RuPay ATM Debit Card का उपयोग करें। 24×7 टोल-फ्री हेल्पलाइन: 1800 233 6295 / डिजिटल भुगतान: 1800 123 3313।',
      portalCta: {
        heading: '📱 आधिकारिक MPGB वेबसाइट व Retail Internet Banking (mpgbib.mpgb.bank.in)',
        intro:
          'चूंकि mpgb.bank.in पर कोई समर्पित SMS Banking पेज या शॉर्टकोड प्रकाशित नहीं है, बैलेंस व खाता सेवाओं के लिए सीधे MPGB की आधिकारिक वेबसाइट या Retail Internet Banking पोर्टल उपयोग करें।',
        url: 'https://mpgbib.mpgb.bank.in/',
        label: 'mpgbib.mpgb.bank.in — आधिकारिक MPGB Retail Internet Banking',
        note: '⚠️ किसी अनजान या तीसरे पक्ष द्वारा बताए गए अनुमानित SMS कीवर्ड/शॉर्टकोड पर संदेश न भेजें। OTP, ATM PIN, UPI PIN या पासवर्ड किसी से साझा न करें।',
      },
      channelsHeading: 'Madhya Pradesh Gramin Bank (MPGB) की सत्यापित SMS स्थिति व वैकल्पिक आधिकारिक चैनल',
      channelsIntro:
        '2026-12-13 को live mpgb.bank.in, Citizen Charter (30-05-2026) और contactus.php से सत्यापित तथ्य:',
      channels: [
        {
          title: '1. SMS Banking पारदर्शी स्थिति — कोई समर्पित SMS पेज/कीवर्ड प्रकाशित नहीं',
          detail:
            '2026-12-13 की जांच में mpgb.bank.in पर न तो कोई समर्पित SMS Banking पेज मिला, न कोई pull-based SMS कीवर्ड/शॉर्टकोड, न SMS अलर्ट पंजीकरण फॉर्म और न ही तिमाही SMS अलर्ट शुल्क सूची प्रकाशित मिली। इसलिए हम कोई अनुमानित SMS कोड प्रकाशित नहीं करते।',
          href: 'https://mpgb.bank.in/index.php',
          linkLabel: 'MPGB आधिकारिक होमपेज (mpgb.bank.in) देखें',
        },
        {
          title: '2. सत्यापित Missed Call बैलेंस सुविधा — 8010968293',
          detail:
            'mpgb.bank.in/index.php ("MISSED CALL FACILITY HAS BEEN LAUNCHED..(Dial 8010968293)") और activate_deaf_acc.pdf पुष्टि करते हैं कि खाते में वैध registered mobile लिंक होने पर 8010968293 पर मिस्ड कॉल से बैलेंस जानकारी प्राप्त की जा सकती है।',
          href: 'https://mpgb.bank.in/inner-pages/activate_deaf_acc.pdf',
          linkLabel: 'MPGB Missed Call 8010968293 पुष्टि PDF देखें',
        },
        {
          title: '3. Retail Internet Banking, Mobile Banking, RuPay ATM व आधिकारिक हेल्पलाइन',
          detail:
            'Citizen Charter (30-05-2026) में Internet Banking (https://mpgbib.mpgb.bank.in/), Mobile Banking, RuPay ATM Debit Card और शाखा Passbook सूचीबद्ध हैं। आधिकारिक contactus.php हेल्पलाइन: 24×7 टोल-फ्री 1800 233 6295, Head Office 0731-2445333, Digital Payments टोल-फ्री 1800 123 3313, Debit Card Hotlisting 1800 425 1112 और ईमेल helpline@mpgb.bank.in।',
          href: 'https://mpgb.bank.in/downloads/Citizen_Charter_File_30-05-2026.pdf',
          linkLabel: 'MPGB Citizen Charter PDF (30-05-2026) देखें',
        },
      ],
      servicesListedHeading: 'mpgb.bank.in पर सत्यापित बैलेंस व सहायता माध्यम',
      servicesListed: [
        'Missed Call Balance Facility: registered mobile से 8010968293 (mpgb.bank.in/index.php व activate_deaf_acc.pdf)',
        'Retail Internet Banking: https://mpgbib.mpgb.bank.in/ (शाखा में Retail e-Banking Form द्वारा पंजीकरण)',
        'Mobile Banking, RuPay ATM Debit Card और शाखा Passbook (Citizen Charter 30-05-2026)',
        '24×7 टोल-फ्री हेल्पलाइन: 1800 233 6295 · Digital Payments टोल-फ्री: 1800 123 3313 · Head Office: 0731-2445333 · कार्ड हॉटलिस्टिंग: 1800 425 1112 · ईमेल: helpline@mpgb.bank.in',
      ],
      checklist: [
        '✓ 8010968293 पर मिस्ड कॉल देने के लिए वही registered mobile उपयोग करें जो आपके MPGB खाते में लिंक है।',
        '✓ mpgb.bank.in पर कोई SMS कीवर्ड या शॉर्टकोड प्रकाशित नहीं है — किसी भी तीसरे पक्ष की वेबसाइट पर बताए गए अनुमानित BAL/MINI कोड पर SMS न भेजें।',
        '✓ SMS अलर्ट या मोबाइल नंबर लिंकिंग की ताज़ा स्थिति के लिए अपनी MPGB शाखा या 24×7 टोल-फ्री 1800 233 6295 / 1800 123 3313 से संपर्क करें।',
        '✓ कभी भी किसी कॉल, SMS या लिंक पर OTP, ATM PIN, UPI PIN या इंटरनेट बैंकिंग पासवर्ड साझा न करें।',
      ],
      evidenceLimits: [
        'mpgb.bank.in पर कोई समर्पित SMS Banking पेज, pull-based SMS कीवर्ड या शॉर्टकोड प्रकाशित नहीं है।',
        'mpgb.bank.in पर SMS अलर्ट पंजीकरण फॉर्म या तिमाही SMS अलर्ट शुल्क सूची प्रकाशित नहीं है।',
        'डेटासेट नोट: हमारे पुराने रिकॉर्ड में customerCare के स्थान पर भी 8010968293 दर्ज है (जो मिस्ड-कॉल बैलेंस नंबर है), जबकि लाइव mpgb.bank.in/contactus.php पर आधिकारिक 24×7 टोल-फ्री 1800 233 6295, Head Office 0731-2445333 और Digital Payments 1800 123 3313 प्रकाशित हैं।',
      ],
      sources: [
        { href: 'https://mpgb.bank.in/index.php', label: 'MPGB: आधिकारिक होमपेज (Missed Call Facility 8010968293)' },
        { href: 'https://mpgb.bank.in/inner-pages/activate_deaf_acc.pdf', label: 'MPGB: Missed Call Balance 8010968293 पुष्टि PDF' },
        { href: 'https://mpgb.bank.in/downloads/Citizen_Charter_File_30-05-2026.pdf', label: 'MPGB: Citizen Charter PDF (30-05-2026 — डिजिटल व शाखा चैनल)' },
        { href: 'https://mpgbib.mpgb.bank.in/', label: 'MPGB: Retail Internet Banking पोर्टल (mpgbib.mpgb.bank.in)' },
        { href: 'https://mpgb.bank.in/contactus.php', label: 'MPGB: Contact Us (1800 233 6295, 1800 123 3313, 0731-2445333, 1800 425 1112)' },
      ],
      faqs: [
        {
          q: 'क्या Madhya Pradesh Gramin Bank (MPGB) के कोई SMS Banking keywords या shortcodes प्रकाशित हैं?',
          a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक mpgb.bank.in पेजों पर कोई समर्पित SMS Banking पेज, SMS कीवर्ड/शॉर्टकोड, SMS अलर्ट पंजीकरण फॉर्म या तिमाही SMS शुल्क सूची प्रकाशित नहीं है। BalCheck अनुमान से कोई SMS कमांड प्रकाशित नहीं करता।',
        },
        {
          q: 'MPGB का आधिकारिक मिस्ड कॉल बैलेंस चेक नंबर क्या है?',
          a: 'mpgb.bank.in/index.php और activate_deaf_acc.pdf के अनुसार अपने MPGB खाते में लिंक वैध registered mobile से 8010968293 पर मिस्ड कॉल देकर खाता बैलेंस जाना जा सकता है।',
        },
        {
          q: 'MPGB में मिस्ड कॉल के अलावा कौन-से आधिकारिक चैनल उपलब्ध हैं?',
          a: 'mpgb.bank.in और Citizen Charter (30-05-2026) के अनुसार Retail Internet Banking (https://mpgbib.mpgb.bank.in/), Mobile Banking, RuPay ATM Debit Card और शाखा Passbook सत्यापित आधिकारिक माध्यम हैं।',
        },
        {
          q: 'MPGB के आधिकारिक 24×7 कस्टमर केयर और कार्ड हॉटलिस्टिंग नंबर क्या हैं?',
          a: 'mpgb.bank.in/contactus.php पर 24×7 टोल-फ्री 1800 233 6295, Head Office 0731-2445333, Digital Payments टोल-फ्री 1800 123 3313, Debit Card Hotlisting 1800 425 1112 और ईमेल helpline@mpgb.bank.in प्रकाशित हैं। (8010968293 मिस्ड-कॉल बैलेंस नंबर है, कस्टमर केयर नहीं।)',
        },
        {
          q: 'MPGB में SMS अलर्ट या मोबाइल नंबर पंजीकरण कैसे पुष्टि करें?',
          a: 'चूंकि वेबसाइट पर अलग SMS अलर्ट फॉर्म प्रकाशित नहीं है, अपनी MPGB शाखा या 24×7 टोल-फ्री हेल्पलाइन 1800 233 6295 से मोबाइल नंबर लिंकिंग व SMS अलर्ट स्थिति की पुष्टि करें।',
        },
      ],
    };
  }

  return undefined;
}
