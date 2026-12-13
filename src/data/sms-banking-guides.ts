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

  return undefined;
}
