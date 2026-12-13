import type { Bank } from './banks';

// BOI grievance portal, registered-mobile notice (read 2026-11-12):
// https://grievances.bankofindia.bank.in:8443/OnlineGrievance.aspx
// “Incase of change in Mobile Number/ Email Id : Please visit your BOI branch.”
// This notice concerns grievance communications; it does not rule out other channels.
// BOI mobile banking page describes app onboarding, not changing the account's mobile number:
// https://bankofindia.bank.in/smart-banking/mobile-banking-payment
interface MobileRegistrationGuide {
  description: string;
  quickAnswer: string;
  context: string;
  steps: { name: string; text: string }[];
  faqs: { q: string; a: string }[];
  sources: { href: string; label: string }[];
  benefits?: string[];
  showMoreServices?: boolean;
  evidenceDisclosure?: string;
  evidenceScope?: string;
  supportCard?: {
    heading: string;
    primaryPhone?: string;
    note?: string;
    link?: { href: string; label: string };
  };
}

export function getMobileRegistrationGuide(bank: Bank): MobileRegistrationGuide | undefined {
  if (bank.slug === 'chhattisgarh-rajya') {
    // Official public sources verified 2026-12-13 (balcheck-wave4-verified-20261213.json):
    // - https://www.cgb.bank.in/ (official domain; SBI-sponsored; customer care 1800-233-2300; ATM toll-free 1800 123 6230 / 1800 833 1004; email care@cgb.bank.in; WhatsApp Banking 9289221579)
    // - https://www.cgb.bank.in/Home/Page/Download (Re-KYC Annexure 01 & 02 forms in Hindi & English; no standalone Mobile Number Change Form PDF)
    // - https://cgb.bank.in/Home/Page/IT (CGB Mobile Banking 'M-Tej', Internet Banking, WhatsApp Banking — no self-service mobile number update flow)
    // - https://www.cgb.bank.in/assets/sc.pdf (Service Charges w.e.f. 01/04/2025, item 24: SMS alert charges ₹0.25 per SMS on actual usage basis, waived for staff; no specific fee listed for mobile number update)
    // Evidence limits:
    // - NO online, Internet Banking, M-Tej mobile app, WhatsApp, SMS, or ATM self-service flow for mobile number registration or update is published on cgb.bank.in.
    // - NO standalone 'Mobile Number Change Form' PDF is published on cgb.bank.in/Home/Page/Download (only Re-KYC Annexures 01 & 02).
    // - NO specific fee for mobile number update is listed in https://www.cgb.bank.in/assets/sc.pdf (and no turnaround time is published).
    const steps = [
      {
        name: 'KYC दस्तावेज़ों के साथ अपनी होम या नजदीकी CRGB शाखा जाएँ',
        text: 'छत्तीसगढ़ राज्य ग्रामीण बैंक (SBI प्रायोजित, आधिकारिक डोमेन cgb.bank.in) पर ऑनलाइन, M-Tej ऐप, इंटरनेट बैंकिंग, WhatsApp या ATM से मोबाइल नंबर बदलने की कोई self-service प्रक्रिया प्रकाशित नहीं है। मोबाइल नंबर पंजीकरण या अपडेट के लिए KYC दस्तावेज़ों के साथ अपनी होम या नजदीकी शाखा में जाएँ।',
      },
      {
        name: 'Download पेज पर उपलब्ध Re-KYC Annexure 01/02 फॉर्म देखें',
        text: 'cgb.bank.in/Home/Page/Download पर कोई अलग "Mobile Number Change Form" PDF प्रकाशित नहीं है, लेकिन हिंदी और अंग्रेज़ी में Re-KYC Annexure 01 और Annexure 02 फॉर्म उपलब्ध हैं। अपनी स्थिति के अनुसार आवश्यक फॉर्म और दस्तावेज़ की पुष्टि शाखा काउंटर से करें।',
      },
      {
        name: 'आधिकारिक CRGB हेल्पलाइन व SMS Alert शुल्क की जानकारी रखें',
        text: 'मार्गदर्शन के लिए टोल-फ्री कस्टमर केयर 1800-233-2300 या ईमेल care@cgb.bank.in पर संपर्क करें (ATM टोल-फ्री: 1800 123 6230, 1800 833 1004)। आधिकारिक Service Charges (01/04/2025 से लागू, मद 24, cgb.bank.in/assets/sc.pdf) में SMS अलर्ट शुल्क वास्तविक उपयोग पर ₹0.25 प्रति SMS (स्टाफ के लिए माफ) दर्ज है, जबकि मोबाइल नंबर अपडेट का कोई अलग शुल्क सूचीबद्ध नहीं है।',
      },
    ];
    const faqs = [
      {
        q: 'Chhattisgarh Rajya Gramin Bank (CRGB) में मोबाइल नंबर कैसे रजिस्टर या अपडेट करें?',
        a: '2026-12-13 को जांचे गए आधिकारिक cgb.bank.in पेजों के अनुसार मोबाइल नंबर पंजीकरण या बदलाव के लिए KYC दस्तावेज़ों के साथ अपनी होम या नजदीकी CRGB शाखा में जाना होता है। Download पेज (cgb.bank.in/Home/Page/Download) पर हिंदी व अंग्रेज़ी में Re-KYC Annexure 01/02 फॉर्म उपलब्ध हैं। सहायता के लिए 1800-233-2300 पर कॉल करें।',
      },
      {
        q: 'क्या CRGB में ऑनलाइन, M-Tej ऐप, इंटरनेट बैंकिंग, WhatsApp या ATM से मोबाइल नंबर बदला जा सकता है?',
        a: 'नहीं। cgb.bank.in और cgb.bank.in/Home/Page/IT पर CGB Mobile Banking (M-Tej), Internet Banking, WhatsApp Banking (9289221579), SMS या ATM के ज़रिए मोबाइल नंबर जोड़ने या बदलने की कोई self-service प्रक्रिया प्रकाशित नहीं है। इसके लिए शाखा से संपर्क करें।',
      },
      {
        q: 'क्या cgb.bank.in पर अलग से Mobile Number Change Form PDF उपलब्ध है?',
        a: 'नहीं। cgb.bank.in/Home/Page/Download पर कोई समर्पित "Mobile Number Change Form" PDF प्रकाशित नहीं है — वहाँ केवल हिंदी और अंग्रेज़ी में Re-KYC Annexures 01 व 02 उपलब्ध हैं। सही आवेदन फॉर्म की पुष्टि अपनी शाखा से करें।',
      },
      {
        q: 'CRGB में मोबाइल नंबर अपडेट और SMS अलर्ट का शुल्क कितना है?',
        a: 'आधिकारिक Service Charges PDF (01/04/2025 से लागू, cgb.bank.in/assets/sc.pdf) में मोबाइल नंबर अपडेट के लिए कोई अलग शुल्क सूचीबद्ध नहीं है। हालांकि इसी दस्तावेज़ की मद 24 में SMS अलर्ट शुल्क वास्तविक उपयोग के आधार पर ₹0.25 प्रति SMS (स्टाफ के लिए माफ) दर्ज है। लगने वाले समय (turnaround time) की कोई समय-सीमा प्रकाशित नहीं है।',
      },
      {
        q: 'क्या 9289221579 WhatsApp Banking से CRGB खाते का मोबाइल नंबर अपडेट हो सकता है?',
        a: 'नहीं। cgb.bank.in पर 9289221579 को WhatsApp Banking नंबर के रूप में दर्ज किया गया है, लेकिन WhatsApp के माध्यम से मोबाइल नंबर पंजीकरण या बदलाव की कोई self-service प्रक्रिया प्रकाशित नहीं है।',
      },
      {
        q: 'Chhattisgarh Rajya Gramin Bank के आधिकारिक हेल्पलाइन नंबर और ईमेल क्या हैं?',
        a: 'आधिकारिक वेबसाइट https://www.cgb.bank.in/ (SBI प्रायोजित) के अनुसार कस्टमर केयर 1800-233-2300, ATM टोल-फ्री 1800 123 6230 व 1800 833 1004, और ईमेल care@cgb.bank.in है। कभी भी किसी को OTP, PIN या पासवर्ड न बताएँ।',
      },
    ];
    return {
      description: 'छत्तीसगढ़ राज्य ग्रामीण बैंक (cgb.bank.in) में मोबाइल नंबर अपडेट के लिए KYC दस्तावेज़ों के साथ शाखा जाएँ। ऑनलाइन/ATM सुविधा प्रकाशित नहीं।',
      quickAnswer: 'Chhattisgarh Rajya Gramin Bank (CRGB, SBI प्रायोजित, आधिकारिक डोमेन cgb.bank.in) पर ऑनलाइन, Internet Banking, M-Tej ऐप, WhatsApp Banking (9289221579), SMS या ATM से मोबाइल नंबर बदलने की कोई self-service प्रक्रिया प्रकाशित नहीं है। मोबाइल नंबर पंजीकरण या अपडेट के लिए KYC दस्तावेज़ों के साथ अपनी होम या नजदीकी शाखा जाएँ (Download पेज पर Re-KYC Annexure 01/02 उपलब्ध हैं)। कस्टमर केयर: 1800-233-2300।',
      context: 'Chhattisgarh Rajya Gramin Bank की आधिकारिक वेबसाइट https://www.cgb.bank.in/ है (SBI प्रायोजित)। cgb.bank.in/Home/Page/IT पर M-Tej, Internet Banking और WhatsApp Banking दर्ज हैं, लेकिन इनमें मोबाइल नंबर अपडेट का विकल्प प्रकाशित नहीं है। 01/04/2025 से लागू Service Charges (sc.pdf, मद 24) में SMS अलर्ट ₹0.25 प्रति SMS है, और मोबाइल नंबर अपडेट के लिए कोई अलग शुल्क सूचीबद्ध नहीं है। स्रोत जांचे गए: 2026-12-13।',
      steps,
      faqs,
      benefits: [
        'खाते में सही मोबाइल नंबर दर्ज होने पर बैंक की SMS अलर्ट सेवा (₹0.25 प्रति SMS, sc.pdf मद 24) और डिजिटल सेवाओं की पात्रता के लिए शाखा से जानकारी मिल सकती है।',
        'cgb.bank.in/Home/Page/Download पर हिंदी व अंग्रेज़ी में Re-KYC Annexure 01 और 02 फॉर्म उपलब्ध हैं।',
      ],
      evidenceDisclosure: 'cgb.bank.in पर ऑनलाइन, Internet Banking, M-Tej मोबाइल ऐप, WhatsApp Banking, SMS या ATM से मोबाइल नंबर पंजीकरण या अपडेट की कोई self-service प्रक्रिया प्रकाशित नहीं है। Download पेज पर कोई अलग "Mobile Number Change Form" PDF नहीं है (केवल Re-KYC Annexures 01 व 02 हैं), और sc.pdf में मोबाइल नंबर अपडेट का कोई अलग शुल्क या लगने वाला समय प्रकाशित नहीं है। OTP, PIN और password किसी को न बताएँ।',
      evidenceScope: 'CRGB phone number record',
      supportCard: {
        heading: '🎧 आधिकारिक CRGB कस्टमर केयर व Download पेज (cgb.bank.in)',
        primaryPhone: '1800-233-2300',
        link: {
          href: 'https://www.cgb.bank.in/Home/Page/Download',
          label: 'cgb.bank.in/Home/Page/Download — Re-KYC Annexure 01/02 फॉर्म देखें',
        },
        note: 'कस्टमर केयर: 1800-233-2300 · ATM टोल-फ्री: 1800 123 6230, 1800 833 1004 · ईमेल: care@cgb.bank.in · WhatsApp Banking: 9289221579 (WhatsApp से मोबाइल नंबर बदलाव उपलब्ध नहीं)।',
      },
      sources: [
        { href: 'https://www.cgb.bank.in/', label: 'CRGB: आधिकारिक वेबसाइट (cgb.bank.in)' },
        { href: 'https://www.cgb.bank.in/Home/Page/Download', label: 'CRGB: Download पेज (Re-KYC Annexure 01 व 02 — हिंदी व अंग्रेज़ी)' },
        { href: 'https://cgb.bank.in/Home/Page/IT', label: 'CRGB: IT व डिजिटल चैनल (M-Tej, Internet Banking, WhatsApp Banking)' },
        { href: 'https://www.cgb.bank.in/assets/sc.pdf', label: 'CRGB: Service Charges w.e.f. 01/04/2025 (मद 24: ₹0.25 प्रति SMS)' },
      ],
    };
  }

  if (bank.slug === 'ubi') {
    // Official public sources verified 2026-12-13 (balcheck-wave4-verified-20261213.json):
    // - https://www.unionbankofindia.bank.in/en/common/services-available-at-non-home-branches ('Changes of address, mobile number etc. as per customer mandate')
    // - https://www.unionbankofindia.bank.in/pdf/service%20request%20form%20(srf-1).pdf (SRF-1 — Section 2: 'Change of Contact Details: Mobile Number')
    // - https://www.unionbankofindia.bank.in/pdf/service-charges-on-inland-services-other-than-advances-01apr2023.pdf (Free at account opening / first-time registration in legacy accounts & once per FY; subsequent changes ₹50.00 + 18% GST ₹9.00 = ₹59.00 for SB/CD/CC/OD w.e.f. 01.04.2023)
    // - https://www.unionbankofindia.bank.in/en/details/self-atm-pin-generation-through-ivr (FAQ explicitly excludes phone number registration/updates from Self-IVR)
    // - https://www.unionbankofindia.bank.in/en/listing/app-banking
    // - https://www.unionbankofindia.bank.in/en/details/union-ease (Union ease rebranded from VYOM on 11 November 2025; no mobile number change published)
    // - https://www.unionbankofindia.bank.in/en/details/call-center-24x7 (SMS Banking toll-free 1800 2333; 24x7 Call Center 1800 208 2244, 1800 425 1515, 1800 425 3555; Fraud 1800 2222 43; Charged/NRI 080-61817110; WhatsApp UVConn 9666606060)
    // - https://ubicards.unionbankofindia.bank.in/access/securityMeasures!go.action (Intimation sent to both new and old mobile number)
    // Evidence limits:
    // - NO ATM self-service mobile number registration or change workflow is published on unionbankofindia.bank.in/en/details/atm-banking-faq.
    // - NO Union ease (formerly Vyom) app or Retail Internet Banking (unionbankonline.bank.in) self-service mobile number change workflow is published on unionbankofindia.bank.in.
    const steps = [
      {
        name: 'होम या नॉन-होम Union Bank शाखा में SRF-1 (Section 2) जमा करें',
        text: 'आधिकारिक Non-Home Branches पेज (unionbankofindia.bank.in/en/common/services-available-at-non-home-branches) के अनुसार ग्राहक के मैंडेट पर पता और मोबाइल नंबर बदलवाने की सेवा होम शाखा के साथ नॉन-होम शाखाओं में भी उपलब्ध है। इसके लिए आधिकारिक Service Request Form (SRF-1) के Section 2 ("Change of Contact Details: Mobile Number") को भरकर जमा करें।',
      },
      {
        name: 'लागू सेवा शुल्क और सुरक्षा सूचना नियम समझें',
        text: '01.04.2023 से लागू आधिकारिक Service Charges अनुसूची के अनुसार खाता खोलते समय, पुराने (legacy) खाते में पहली बार पंजीकरण पर और एक वित्त वर्ष (Financial Year) में एक बार मोबाइल नंबर बदलवाना निशुल्क है; इसके बाद के बदलाव पर ₹50.00 + 18% GST (₹9.00) = ₹59.00 (SB/CD/CC/OD खातों के लिए) शुल्क लागू है। ubicards सुरक्षा निर्देश के अनुसार UBI मोबाइल नंबर अपडेट की सूचना नए और पुराने दोनों मोबाइल नंबरों पर भेजता है।',
      },
      {
        name: 'Self-IVR, Union ease (पूर्व VYOM) और ATM की सीमाएँ ध्यान रखें',
        text: 'Self ATM PIN Generation Through IVR FAQ स्पष्ट रूप से बताता है कि फोन नंबर पंजीकरण या अपडेट Self-IVR से नहीं होते — ये शाखा या निर्धारित चैनलों से ही होते हैं। Union ease (11 नवंबर 2025 को VYOM से रीब्रांड), Retail Internet Banking (unionbankonline.bank.in) या ATM पर मोबाइल नंबर बदलने की कोई self-service प्रक्रिया unionbankofindia.bank.in पर प्रकाशित नहीं है। सहायता के लिए 1800 2333 या 24×7 कॉल सेंटर 1800 208 2244 / 1800 425 1515 / 1800 425 3555 पर कॉल करें।',
      },
    ];
    const faqs = [
      {
        q: 'Union Bank of India (UBI) में मोबाइल नंबर कैसे रजिस्टर या अपडेट करें?',
        a: 'आधिकारिक unionbankofindia.bank.in पेजों के अनुसार आप अपनी होम या नॉन-होम Union Bank शाखा में आधिकारिक Service Request Form (SRF-1) का Section 2 ("Change of Contact Details: Mobile Number") भरकर मोबाइल नंबर पंजीकृत या अपडेट करा सकते हैं। Non-Home Branches पेज पर मोबाइल नंबर बदलाव स्पष्ट रूप से सूचीबद्ध है।',
      },
      {
        q: 'क्या Union Bank में Union ease (पूर्व VYOM) ऐप, Internet Banking, ATM या Self-IVR से मोबाइल नंबर बदल सकते हैं?',
        a: 'नहीं। Self-IVR FAQ स्पष्ट रूप से कहता है कि फोन नंबर पंजीकरण या अपडेट IVR से नहीं होते बल्कि शाखा या निर्धारित चैनलों से होते हैं। इसके अलावा unionbankofindia.bank.in पर Union ease ऐप (11 नवंबर 2025 को VYOM से रीब्रांड), Retail Internet Banking (unionbankonline.bank.in) या ATM (atm-banking-faq) से मोबाइल नंबर बदलने की कोई self-service प्रक्रिया प्रकाशित नहीं है।',
      },
      {
        q: 'Union Bank of India में मोबाइल नंबर बदलने का शुल्क कितना लगता है?',
        a: '01.04.2023 से लागू आधिकारिक Service Charges अनुसूची के अनुसार खाता खोलते समय, पुराने खातों में पहली बार पंजीकरण पर और एक वित्त वर्ष (Financial Year) में एक बार बदलाव निशुल्क है। इसके बाद प्रत्येक बदलाव पर ₹50.00 + 18% GST (₹9.00) = ₹59.00 (SB/CD/CC/OD खातों के लिए) शुल्क लागू है।',
      },
      {
        q: 'क्या Union Bank में मोबाइल नंबर अपडेट करने पर पुराने नंबर पर भी अलर्ट आता है?',
        a: 'हाँ। आधिकारिक सुरक्षा दिशानिर्देश (ubicards.unionbankofindia.bank.in) के अनुसार Union Bank of India मोबाइल नंबर अपडेट/बदलाव की सूचना (intimation) नए और पुराने दोनों मोबाइल नंबरों पर भेजता है।',
      },
      {
        q: 'क्या Union Bank की नॉन-होम शाखा (Non-Home Branch) से भी मोबाइल नंबर बदलवाया जा सकता है?',
        a: 'हाँ। आधिकारिक unionbankofindia.bank.in/en/common/services-available-at-non-home-branches पेज पर स्पष्ट रूप से दर्ज है कि ग्राहक के मैंडेट के अनुसार पता और मोबाइल नंबर बदलवाने की सेवा नॉन-होम शाखाओं में भी उपलब्ध है।',
      },
      {
        q: 'Union Bank of India के आधिकारिक हेल्पलाइन और WhatsApp नंबर क्या हैं?',
        a: 'call-center-24x7 पेज के अनुसार SMS Banking टोल-फ्री 1800 2333, 24×7 कॉल सेंटर 1800 208 2244 / 1800 425 1515 / 1800 425 3555, फ्रॉड हेल्पलाइन 1800 2222 43, Charged/NRI नंबर 080-61817110 और WhatsApp UVConn 9666606060 प्रकाशित हैं। कॉल पर कभी भी OTP, PIN या पासवर्ड न बताएँ।',
      },
    ];
    return {
      description: 'यूनियन बैंक (UBI) में होम या नॉन-होम शाखा से SRF-1 (Section 2) द्वारा मोबाइल नंबर बदलवाएँ। शुल्क: पहली बार व वर्ष में एक बार निशुल्क, बाद में ₹59।',
      quickAnswer: 'Union Bank of India (UBI) में मोबाइल नंबर पंजीकरण या बदलाव के लिए होम या नॉन-होम शाखा में आधिकारिक Service Request Form (SRF-1, Section 2: "Change of Contact Details: Mobile Number") जमा किया जाता है। Self-IVR फोन नंबर अपडेट का समर्थन नहीं करता, और Union ease (11 नवंबर 2025 को VYOM से रीब्रांड), Retail Internet Banking या ATM पर self-service प्रक्रिया प्रकाशित नहीं है। शुल्क: पहली बार व वित्त वर्ष में एक बार निशुल्क, इसके बाद ₹50 + 18% GST = ₹59।',
      context: 'Union Bank of India के आधिकारिक Non-Home Branches पेज के अनुसार मोबाइल नंबर बदलाव होम व नॉन-होम दोनों शाखाओं में उपलब्ध है। बदलाव की सूचना नए और पुराने दोनों नंबरों पर भेजी जाती है। ध्यान दें: VYOM ऐप का नाम 11 नवंबर 2025 को बदलकर Union ease हो गया है, और इस पर या ATM/Internet Banking पर मोबाइल नंबर बदलाव की self-service प्रक्रिया प्रकाशित नहीं है। स्रोत जांचे गए: 2026-12-13।',
      steps,
      faqs,
      benefits: [
        'ubicards सुरक्षा नीति के अनुसार मोबाइल नंबर अपडेट होने पर बैंक नए और पुराने दोनों मोबाइल नंबरों पर सूचना (intimation) भेजता है।',
        'आधिकारिक Service Charges (01.04.2023 से लागू) के अनुसार पहली बार पंजीकरण और वित्त वर्ष में एक बदलाव निशुल्क है (आगे बदलाव पर ₹50 + 18% GST = ₹59)।',
      ],
      evidenceDisclosure: 'unionbankofindia.bank.in/en/details/atm-banking-faq पर कोई ATM self-service मोबाइल नंबर पंजीकरण/बदलाव प्रक्रिया प्रकाशित नहीं है, और Union ease (पूर्व VYOM) ऐप या Retail Internet Banking (unionbankonline.bank.in) पर भी self-service मोबाइल नंबर बदलाव प्रक्रिया प्रकाशित नहीं है। Self-IVR FAQ स्पष्ट रूप से फोन नंबर अपडेट को IVR से बाहर रखता है। OTP, PIN और password किसी को न बताएँ।',
      evidenceScope: 'UBI phone number record',
      supportCard: {
        heading: '🎧 आधिकारिक Union Bank हेल्पलाइन व SRF-1 फॉर्म (unionbankofindia.bank.in)',
        primaryPhone: '1800-2333',
        link: {
          href: 'https://www.unionbankofindia.bank.in/pdf/service%20request%20form%20(srf-1).pdf',
          label: 'Service Request Form (SRF-1) PDF डाउनलोड करें (Section 2: Mobile Number)',
        },
        note: 'SMS Banking टोल-फ्री: 1800 2333 · 24×7 कॉल सेंटर: 1800 208 2244, 1800 425 1515, 1800 425 3555 · फ्रॉड हेल्पलाइन: 1800 2222 43 · Charged/NRI: 080-61817110 · WhatsApp UVConn: 9666606060।',
      },
      sources: [
        { href: 'https://www.unionbankofindia.bank.in/en/common/services-available-at-non-home-branches', label: 'UBI: Non-Home Branches सेवाएँ (मोबाइल नंबर व पता बदलाव)' },
        { href: 'https://www.unionbankofindia.bank.in/pdf/service%20request%20form%20(srf-1).pdf', label: 'UBI: Service Request Form (SRF-1) PDF — Section 2' },
        { href: 'https://www.unionbankofindia.bank.in/pdf/service-charges-on-inland-services-other-than-advances-01apr2023.pdf', label: 'UBI: Inland Service Charges (01.04.2023 — निशुल्क / ₹50 + 18% GST = ₹59)' },
        { href: 'https://www.unionbankofindia.bank.in/en/details/self-atm-pin-generation-through-ivr', label: 'UBI: Self-IVR FAQ (फोन नंबर अपडेट IVR से बाहर)' },
        { href: 'https://www.unionbankofindia.bank.in/en/listing/app-banking', label: 'UBI: App Banking सूची' },
        { href: 'https://www.unionbankofindia.bank.in/en/details/union-ease', label: 'UBI: Union ease ऐप (11 नवंबर 2025 को VYOM से रीब्रांड)' },
        { href: 'https://www.unionbankofindia.bank.in/en/details/call-center-24x7', label: 'UBI: 24×7 Call Centre व हेल्पलाइन नंबर' },
        { href: 'https://ubicards.unionbankofindia.bank.in/access/securityMeasures!go.action', label: 'UBI: सुरक्षा दिशानिर्देश (नए व पुराने दोनों नंबर पर सूचना)' },
      ],
    };
  }

  if (bank.slug === 'jharkhand-gramin') {
    // Official public sources verified 2026-12-13 (balcheck-wave4-verified-20261213.json):
    // - https://jrgbank.bank.in/index (SBI-sponsored; Head Office: 3rd Floor, Zila Parishad Market Complex, Kutchery Road, Ranchi)
    // - https://jrgbank.bank.in/faq (Exact FAQ text: "To update your personal information (address, phone number, email, etc.), you have visit your home branch.")
    // - https://jrgbank.bank.in/complaint_form (Official toll-free helplines: 18005327444, 18008331004, 18001236230)
    // - https://jrgbank.bank.in/administrative_offices
    // - https://inb.jrgbank.bank.in/JRGBOnline/ (Internet Banking; also Jharkhand Rajya Mobile Banking app Android/iOS & Digital Account Opening via V-KYC)
    // Evidence limits:
    // - NO online, Internet Banking, Mobile Banking app, SMS, or ATM self-service flow for mobile number registration or update is published on jrgbank.bank.in.
    // - NO downloadable mobile number or KYC update form PDF is published on jrgbank.bank.in.
    // - NO service charge for mobile number update is published on jrgbank.bank.in (nor turnaround time).
    // - NO separate missed-call balance enquiry number is published on jrgbank.bank.in (consistent with banks.ts).
    const steps = [
      {
        name: 'आधिकारिक FAQ के अनुसार अपनी Home Branch में जाएँ',
        text: 'Jharkhand Gramin Bank (SBI प्रायोजित) के आधिकारिक FAQ पेज (jrgbank.bank.in/faq) में स्पष्ट लिखा है: "To update your personal information (address, phone number, email, etc.), you have visit your home branch." इसलिए मोबाइल नंबर जोड़ने या बदलने के लिए अपनी होम शाखा (home branch) जाएँ।',
      },
      {
        name: 'आवश्यक फॉर्म, दस्तावेज़, शुल्क और समय शाखा से पूछें',
        text: 'jrgbank.bank.in पर कोई downloadable मोबाइल नंबर या KYC अपडेट फॉर्म PDF, मोबाइल नंबर अपडेट शुल्क या लगने वाला समय (turnaround time) प्रकाशित नहीं है। शाखा जाने से पहले या काउंटर पर अपनी स्थिति के अनुसार आवश्यक फॉर्म और दस्तावेज़ की पुष्टि करें।',
      },
      {
        name: 'आधिकारिक टोल-फ्री हेल्पलाइन से मार्गदर्शन लें',
        text: 'किसी भी प्रश्न के लिए आधिकारिक टोल-फ्री नंबर 18005327444, 18008331004 या 18001236230 (jrgbank.bank.in/complaint_form) पर संपर्क करें। ध्यान दें कि Internet Banking (inb.jrgbank.bank.in/JRGBOnline/) और Jharkhand Rajya Mobile Banking ऐप (Android/iOS) डिजिटल चैनल हैं, लेकिन इन पर मोबाइल नंबर खुद बदलने की कोई प्रक्रिया प्रकाशित नहीं है।',
      },
    ];
    const faqs = [
      {
        q: 'Jharkhand Gramin Bank (JRGB) में मोबाइल नंबर कैसे रजिस्टर या अपडेट करें?',
        a: 'आधिकारिक FAQ (jrgbank.bank.in/faq) के अनुसार व्यक्तिगत विवरण (पता, फोन नंबर, ईमेल आदि) अपडेट करने के लिए ग्राहक को अपनी होम शाखा (home branch) जाना आवश्यक है। सहायता के लिए आधिकारिक टोल-फ्री 18005327444, 18008331004 या 18001236230 पर संपर्क करें।',
      },
      {
        q: 'क्या Jharkhand Gramin Bank में ऑनलाइन, ऐप, SMS या ATM से मोबाइल नंबर बदला जा सकता है?',
        a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक jrgbank.bank.in पेजों पर ऑनलाइन, Internet Banking (inb.jrgbank.bank.in/JRGBOnline/), Jharkhand Rajya Mobile Banking ऐप, SMS या ATM से मोबाइल नंबर खुद पंजीकृत करने या बदलने की कोई self-service प्रक्रिया प्रकाशित नहीं है। आधिकारिक FAQ सीधे होम शाखा जाने का निर्देश देता है।',
      },
      {
        q: 'क्या jrgbank.bank.in पर मोबाइल नंबर या KYC अपडेट का कोई फॉर्म PDF डाउनलोड के लिए उपलब्ध है?',
        a: 'नहीं। jrgbank.bank.in पर मोबाइल नंबर या KYC अपडेट का कोई downloadable फॉर्म PDF प्रकाशित नहीं है। आवश्यक आवेदन फॉर्म अपनी होम शाखा में ही प्राप्त करें।',
      },
      {
        q: 'Jharkhand Gramin Bank में मोबाइल नंबर अपडेट का शुल्क और समय कितना है?',
        a: 'jrgbank.bank.in पर मोबाइल नंबर अपडेट का कोई सेवा शुल्क या लगने वाला समय (turnaround time) प्रकाशित नहीं है। हम किसी शुल्क या अवधि का अनुमान नहीं लगाते — सही जानकारी अपनी होम शाखा या टोल-फ्री 18005327444 से पुष्टि करें।',
      },
      {
        q: 'क्या Jharkhand Gramin Bank का कोई अलग मिस्ड कॉल बैलेंस नंबर प्रकाशित है?',
        a: 'नहीं। jrgbank.bank.in पर कोई अलग मिस्ड कॉल बैलेंस पूछताछ नंबर प्रकाशित नहीं है। बैंक के आधिकारिक टोल-फ्री नंबर 18005327444, 18008331004 और 18001236230 हैं, तथा डिजिटल माध्यमों में Internet Banking (inb.jrgbank.bank.in/JRGBOnline/), Jharkhand Rajya Mobile Banking ऐप (Android/iOS) और V-KYC से डिजिटल खाता खोलना शामिल हैं।',
      },
      {
        q: 'Jharkhand Gramin Bank का प्रधान कार्यालय और आधिकारिक हेल्पलाइन क्या हैं?',
        a: 'Jharkhand Gramin Bank (प्रायोजक: State Bank of India) का प्रधान कार्यालय 3rd Floor, Zila Parishad Market Complex, Kutchery Road, Ranchi में स्थित है (jrgbank.bank.in/administrative_offices)। आधिकारिक टोल-फ्री हेल्पलाइन 18005327444, 18008331004 और 18001236230 हैं। कॉल पर OTP, PIN या पासवर्ड कभी न बताएँ।',
      },
    ];
    return {
      description: 'झारखंड ग्रामीण बैंक (jrgbank.bank.in/faq) में मोबाइल नंबर अपडेट के लिए होम शाखा जाना आवश्यक है। ऑनलाइन/ATM प्रक्रिया प्रकाशित नहीं।',
      quickAnswer: 'Jharkhand Gramin Bank (SBI प्रायोजित) के आधिकारिक FAQ (jrgbank.bank.in/faq) के अनुसार फोन नंबर, पता या ईमेल अपडेट करने के लिए ग्राहक को अपनी होम शाखा (home branch) जाना आवश्यक है ("To update your personal information (address, phone number, email, etc.), you have visit your home branch.")। jrgbank.bank.in पर ऑनलाइन, ऐप, SMS या ATM से self-service बदलाव प्रकाशित नहीं है। टोल-फ्री: 18005327444।',
      context: 'Jharkhand Gramin Bank (प्रायोजक: State Bank of India, प्रधान कार्यालय: Ranchi) की आधिकारिक वेबसाइट jrgbank.bank.in पर Internet Banking (inb.jrgbank.bank.in/JRGBOnline/), Jharkhand Rajya Mobile Banking ऐप (Android/iOS) और V-KYC से डिजिटल खाता खोलने की जानकारी है, लेकिन मोबाइल नंबर पंजीकरण/अपडेट के लिए कोई ऑनलाइन, ऐप, SMS या ATM self-service प्रक्रिया, फॉर्म PDF या शुल्क प्रकाशित नहीं है। स्रोत जांचे गए: 2026-12-13।',
      steps,
      faqs,
      benefits: [
        'jrgbank.bank.in/faq के अनुसार फोन नंबर, पता और ईमेल जैसे व्यक्तिगत विवरण अपनी होम शाखा (home branch) से अपडेट कराए जा सकते हैं।',
        'आधिकारिक सहायता के लिए टोल-फ्री नंबर 18005327444, 18008331004 और 18001236230 प्रकाशित हैं।',
      ],
      evidenceDisclosure: 'jrgbank.bank.in पर ऑनलाइन, Internet Banking, Mobile Banking ऐप, SMS या ATM से मोबाइल नंबर पंजीकरण या अपडेट की कोई self-service प्रक्रिया, downloadable फॉर्म PDF, सेवा शुल्क, लगने वाला समय या अलग मिस्ड कॉल बैलेंस नंबर प्रकाशित नहीं है। OTP, PIN और password किसी को न बताएँ।',
      evidenceScope: 'Jharkhand Gramin customer care record',
      supportCard: {
        heading: '🎧 आधिकारिक Jharkhand Gramin Bank हेल्पलाइन व FAQ (jrgbank.bank.in)',
        primaryPhone: '18005327444',
        link: {
          href: 'https://jrgbank.bank.in/faq',
          label: 'jrgbank.bank.in/faq — आधिकारिक FAQ (Home Branch निर्देश)',
        },
        note: 'आधिकारिक टोल-फ्री हेल्पलाइन: 18005327444, 18008331004, 18001236230 · प्रायोजक बैंक: SBI · प्रधान कार्यालय: 3rd Floor, Zila Parishad Market Complex, Kutchery Road, Ranchi।',
      },
      sources: [
        { href: 'https://jrgbank.bank.in/index', label: 'JRGB: आधिकारिक वेबसाइट (jrgbank.bank.in)' },
        { href: 'https://jrgbank.bank.in/faq', label: 'JRGB: आधिकारिक FAQ (Home Branch मोबाइल नंबर अपडेट निर्देश)' },
        { href: 'https://jrgbank.bank.in/complaint_form', label: 'JRGB: Complaint Form व टोल-फ्री हेल्पलाइन (18005327444, 18008331004, 18001236230)' },
        { href: 'https://jrgbank.bank.in/administrative_offices', label: 'JRGB: प्रशासनिक कार्यालय व प्रधान कार्यालय (Ranchi)' },
        { href: 'https://inb.jrgbank.bank.in/JRGBOnline/', label: 'JRGB: Internet Banking पोर्टल (inb.jrgbank.bank.in/JRGBOnline/)' },
      ],
    };
  }

  if (bank.slug === 'mp-gramin') {
    // Official public sources verified 2026-12-13 (balcheck-wave3-verified-20261213.json):
    // - https://mpgb.bank.in/
    // - https://mpgb.bank.in/contactus.php (24x7 general: 1800 233 6295 / 0731-244 5333; digital payments: 1800 123 3313 / helpline@mpgb.bank.in)
    // - https://mpgb.bank.in/branchlist.php (official branch list for base branch visit / KYC update)
    // - https://mpgb.bank.in/sitemap.php
    // - https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=11040 (RBI mandate for SMS alerts on electronic banking transactions)
    // Evidence limits:
    // - NO online / Internet Banking / Mobile App / ATM / SMS self-service flow for mobile number registration or change is published on mpgb.bank.in.
    // - NO downloadable Mobile Number Change Form PDF, exact KYC document checklist, service fee, or turnaround time is published on mpgb.bank.in.
    const steps = [
      {
        name: 'अपनी MPGB शाखा (Base Branch) में KYC / मोबाइल नंबर अपडेट अनुरोध दें',
        text: 'mpgb.bank.in पर ऑनलाइन या ATM से मोबाइल नंबर खुद बदलने की कोई self-service प्रक्रिया प्रकाशित नहीं है। खाते में मोबाइल नंबर जोड़ने या बदलने के लिए अपनी MPGB बेस शाखा जाएँ — नजदीकी शाखा का विवरण आधिकारिक Branch List (mpgb.bank.in/branchlist.php) पर देख सकते हैं।',
      },
      {
        name: 'आवश्यक फॉर्म, KYC दस्तावेज़, शुल्क और समय शाखा से पहले पूछें',
        text: 'mpgb.bank.in पर कोई समर्पित downloadable Mobile Number Change Form PDF, सटीक KYC दस्तावेज़ सूची, सेवा शुल्क या लगने वाला समय (turnaround time) प्रकाशित नहीं है। शाखा जाने से पहले या काउंटर पर अपनी स्थिति के अनुसार आवश्यक दस्तावेज़ और अपेक्षित समय की पुष्टि करें।',
      },
      {
        name: 'मार्गदर्शन के लिए आधिकारिक MPGB हेल्पलाइन का उपयोग करें',
        text: 'किसी भी प्रश्न के लिए 24×7 सामान्य पूछताछ नंबर 1800 233 6295 या 0731-244 5333 पर कॉल करें, या डिजिटल भुगतान हेल्पलाइन 1800 123 3313 / helpline@mpgb.bank.in (mpgb.bank.in/contactus.php) से संपर्क करें। OTP, ATM PIN या पासवर्ड किसी को न बताएँ।',
      },
    ];
    const faqs = [
      {
        q: 'Madhya Pradesh Gramin Bank (MPGB) में मोबाइल नंबर कैसे रजिस्टर या अपडेट करें?',
        a: '2026-12-13 को जांचे गए mpgb.bank.in पेजों पर कोई ऑनलाइन, ऐप, ATM या SMS self-service प्रक्रिया प्रकाशित नहीं है। मोबाइल नंबर पंजीकरण या बदलाव के लिए अपनी MPGB बेस शाखा जाएँ (शाखा खोजने के लिए mpgb.bank.in/branchlist.php देखें) या मार्गदर्शन के लिए 1800 233 6295 / 0731-244 5333 पर संपर्क करें।',
      },
      {
        q: 'क्या MPGB में ऑनलाइन, Internet Banking, Mobile App, ATM या SMS से मोबाइल नंबर बदला जा सकता है?',
        a: 'नहीं, mpgb.bank.in पर ऑनलाइन, Internet Banking, Mobile App, ATM या SMS से खुद मोबाइल नंबर जोड़ने या बदलने के कोई चरण प्रकाशित नहीं हैं। इसके लिए अपनी बेस शाखा से संपर्क करें।',
      },
      {
        q: 'क्या mpgb.bank.in पर Mobile Number Change Form PDF डाउनलोड करने के लिए उपलब्ध है?',
        a: 'नहीं, mpgb.bank.in (और mpgb.bank.in/sitemap.php) पर कोई समर्पित downloadable Mobile Number Change Form PDF प्रकाशित नहीं है। शाखा से ही आवश्यक आवेदन फॉर्म और KYC दस्तावेज़ की सूची पूछें।',
      },
      {
        q: 'MPGB मोबाइल नंबर अपडेट के लिए क्या दस्तावेज़, शुल्क और कितना समय लगता है?',
        a: 'mpgb.bank.in पर मोबाइल नंबर अपडेट के लिए सटीक KYC दस्तावेज़ सूची, कोई सेवा शुल्क (यदि लागू हो) या लगने वाला समय (turnaround time) प्रकाशित नहीं है। हम किसी तय समय-सीमा या शुल्क का अनुमान नहीं लगाते — सही जानकारी अपनी शाखा या 1800 233 6295 से पुष्टि करें।',
      },
      {
        q: 'बैंक खाते में मोबाइल नंबर रजिस्टर कराना क्यों ज़रूरी है (RBI नियम)?',
        a: 'भारतीय रिज़र्व बैंक की अधिसूचना (rbi.org.in/scripts/FS_Notification.aspx?Id=11040) के अनुसार बैंकों के लिए इलेक्ट्रॉनिक बैंकिंग लेनदेन हेतु ग्राहकों को SMS अलर्ट के लिए पंजीकृत करना अनिवार्य है। अपने खाते में सही मोबाइल नंबर अपडेट रखने के लिए शाखा से संपर्क करें।',
      },
      {
        q: 'MPGB के आधिकारिक हेल्पलाइन नंबर क्या हैं (और 8010968293 किस काम के लिए है)?',
        a: 'mpgb.bank.in/contactus.php के अनुसार 24×7 सामान्य पूछताछ के लिए 1800 233 6295 व 0731-244 5333, और डिजिटल भुगतान सहायता के लिए 1800 123 3313 व helpline@mpgb.bank.in प्रकाशित हैं। वहीं 8010968293 केवल मिस्ड कॉल बैलेंस सुविधा के लिए है। कॉल पर कभी भी OTP, PIN या पासवर्ड साझा न करें।',
      },
    ];
    return {
      description: 'मध्य प्रदेश ग्रामीण बैंक (MPGB) में मोबाइल नंबर बदलने के लिए बेस शाखा जाएँ। mpgb.bank.in पर ऑनलाइन/ATM प्रक्रिया प्रकाशित नहीं।',
      quickAnswer: 'Madhya Pradesh Gramin Bank (MPGB) की आधिकारिक वेबसाइट mpgb.bank.in पर मोबाइल नंबर जोड़ने या बदलने के लिए कोई ऑनलाइन, Internet Banking, Mobile App, ATM या SMS self-service प्रक्रिया प्रकाशित नहीं है। नंबर पंजीकरण या बदलाव के लिए अपनी MPGB बेस शाखा जाएँ (mpgb.bank.in/branchlist.php) या 24×7 हेल्पलाइन 1800 233 6295 / 0731-244 5333 व डिजिटल भुगतान हेल्पलाइन 1800 123 3313 से मार्गदर्शन लें।',
      context: 'Madhya Pradesh Gramin Bank में ऑनलाइन/ATM मोबाइल नंबर अपडेट प्रक्रिया, downloadable फॉर्म PDF, सटीक KYC दस्तावेज़ सूची, शुल्क या लगने वाला समय mpgb.bank.in पर प्रकाशित नहीं है। RBI अधिसूचना (Id=11040) के तहत इलेक्ट्रॉनिक बैंकिंग लेनदेन पर SMS अलर्ट के लिए मोबाइल पंजीकरण आवश्यक है — सही प्रक्रिया अपनी बेस शाखा से पूरी करें। स्रोत जांचे गए: 2026-12-13।',
      steps,
      faqs,
      benefits: [
        'RBI अधिसूचना (rbi.org.in/scripts/FS_Notification.aspx?Id=11040) के अनुसार इलेक्ट्रॉनिक बैंकिंग लेनदेन के लिए SMS अलर्ट पंजीकरण अनिवार्य है।',
        'नजदीकी MPGB शाखा खोजने के लिए mpgb.bank.in/branchlist.php और सहायता के लिए 1800 233 6295 / 1800 123 3313 उपलब्ध हैं।',
      ],
      evidenceDisclosure: 'mpgb.bank.in पर मोबाइल नंबर जोड़ने या बदलने के लिए ऑनलाइन, Internet Banking, Mobile App, ATM या SMS self-service चरण, समर्पित downloadable फॉर्म PDF, सटीक KYC दस्तावेज़ सूची, सेवा शुल्क या लगने वाला समय (turnaround time) प्रकाशित नहीं है। OTP, PIN और password किसी को न बताएँ।',
      evidenceScope: 'MPGB missed-call record',
      supportCard: {
        heading: '🎧 आधिकारिक MPGB हेल्पलाइन व Branch List (mpgb.bank.in/contactus.php)',
        primaryPhone: '1800-233-6295',
        link: {
          href: 'https://mpgb.bank.in/branchlist.php',
          label: 'mpgb.bank.in/branchlist.php — नजदीकी MPGB शाखा खोजें',
        },
        note: '24×7 सामान्य पूछताछ: 1800 233 6295 / 0731-244 5333 · डिजिटल भुगतान हेल्पलाइन: 1800 123 3313 (helpline@mpgb.bank.in)। (नोट: 8010968293 केवल मिस्ड कॉल बैलेंस सुविधा के लिए है।)',
      },
      sources: [
        { href: 'https://mpgb.bank.in/', label: 'MPGB: आधिकारिक वेबसाइट (mpgb.bank.in)' },
        { href: 'https://mpgb.bank.in/contactus.php', label: 'MPGB: Contact Us (1800 233 6295, 0731-244 5333, 1800 123 3313)' },
        { href: 'https://mpgb.bank.in/branchlist.php', label: 'MPGB: आधिकारिक Branch List' },
        { href: 'https://mpgb.bank.in/sitemap.php', label: 'MPGB: वेबसाइट Sitemap' },
        { href: 'https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=11040', label: 'RBI Notification: इलेक्ट्रॉनिक बैंकिंग SMS अलर्ट पंजीकरण निर्देश' },
      ],
    };
  }

  if (bank.slug === 'canara') {
    // Official public sources verified 2026-12-13 (balcheck-wave3-verified-20261213.json):
    // - https://www.canarabank.bank.in/documents/d/guest/11-kyc-aml-cft-policy-2024-25 (3.2.8 Aadhaar OTP e-KYC update in Aadhaar first; 3.2.9 written request + identity verification)
    // - https://www.canarabank.bank.in/documents/d/guest/debit-card-policy-2025_26 (9.2 branches update mobile numbers in CBS; register with branch for SMS alerts)
    // - https://www.canarabank.bank.in/documents/d/guest/faq-on-atm_1 (Q3 ATM/CR services do NOT list mobile number change)
    // - https://www.canarabank.bank.in/pages/non-credit-and-non-forex-service-charges (first time / account opening NIL; further change Rs. 50 + GST per instance for SB/CA/OD/OCC)
    // - https://www.canarabank.bank.in/pages/mobile-banking
    // - https://www.canarabank.bank.in/how-to-register-for-mobile-banking (Canara ai1 requires mobile already registered in CBS)
    // - https://www.canarabank.bank.in/pages/nri-forms (Form NF1069 for NRI mobile number change by self-declaration)
    // - https://www.canarabank.bank.in/documents/d/guest/nri-request-letter1803024 (NRI request letter PDF)
    // - https://www.canarabank.bank.in/pages/contactus (24x7 toll-free 18001030; NRI +91-080-22064232, +91-080-68212121)
    // Evidence limits:
    // - NO online / Canara ai1 / Net Banking / ATM self-service flow for changing or registering a mobile number is published.
    // - NO downloadable domestic Customer Request Form PDF on /pages/forms or /pages/download-center (only NRI form NF1069 is published online).
    // - NO exact turnaround time (TAT) for CBS mobile number update is published.
    const steps = [
      {
        name: 'लिखित अनुरोध और पहचान सत्यापन के साथ Canara Bank शाखा में जाएँ',
        text: 'Canara Bank KYC/AML/CFT Policy 2024-25 (खंड 3.2.9) के अनुसार मोबाइल नंबर पंजीकरण या संशोधन के लिए ग्राहक का लिखित अनुरोध (written request) और पहचान सत्यापन (identity verification) आवश्यक है। Debit Card Policy 2025-26 (खंड 9.2) के अनुसार शाखाएँ CBS में मोबाइल नंबर अपडेट करती हैं। यदि खाता Aadhaar OTP e-KYC (non-face-to-face) से खुला है, तो खंड 3.2.8 के अनुसार पहले Aadhaar में मोबाइल नंबर अपडेट कराना आवश्यक है, उसके बाद शाखा बैंक खाते में अपडेट करेगी।',
      },
      {
        name: 'लागू शुल्क और NRI फॉर्म (NF1069) की जानकारी रखें',
        text: 'आधिकारिक Non-Credit Service Charges पेज के अनुसार पहली बार या खाता खोलते समय मोबाइल नंबर पंजीकरण पर शुल्क NIL है, जबकि बाद में किसी भी बदलाव पर ₹50 + GST प्रति अनुरोध (SB/CA/OD/OCC खातों के लिए) लागू है। NRI ग्राहक आधिकारिक Form NF1069 ("NRI Customer Change Request Letter for Personal Details", canarabank.bank.in/pages/nri-forms) से self-declaration द्वारा मोबाइल नंबर बदलवा सकते हैं। घरेलू ग्राहकों के लिए वेबसाइट पर downloadable फॉर्म PDF प्रकाशित नहीं है — फॉर्म शाखा में ही लें।',
      },
      {
        name: 'ATM, Canara ai1 और Net Banking की सीमाएँ समझें',
        text: 'आधिकारिक FAQ on ATM/CR (Q3) में ATM/CR पर Balance Enquiry, Mini Statement, Green PIN generation, PIN change, Cheque book request, Card-to-Card transfer और Re-KYC सूचीबद्ध हैं — मोबाइल नंबर बदलना सूचीबद्ध नहीं है। Canara ai1 पंजीकरण के लिए मोबाइल नंबर पहले से CBS में दर्ज होना आवश्यक है; Canara ai1 व Net Banking पर Re-KYC (कोई KYC बदलाव न होने या केवल पता बदलने पर) उपलब्ध है, मोबाइल नंबर बदलना नहीं। सहायता के लिए 24×7 टोल-फ्री 18001030 (NRI: +91-080-22064232 / +91-080-68212121) पर संपर्क करें।',
      },
    ];
    const faqs = [
      {
        q: 'Canara Bank में मोबाइल नंबर रजिस्टर या बदलने की आधिकारिक प्रक्रिया क्या है?',
        a: 'KYC/AML/CFT Policy 2024-25 (3.2.9) और Debit Card Policy 2025-26 (9.2) के अनुसार मोबाइल नंबर पंजीकरण या संशोधन के लिए ग्राहक को लिखित अनुरोध और पहचान सत्यापन के साथ अपनी Canara Bank शाखा में संपर्क करना होता है, जहाँ शाखा CBS में नंबर अपडेट करती है। Aadhaar OTP e-KYC (non-face-to-face) से खुले खातों में (3.2.8) पहले Aadhaar में मोबाइल नंबर अपडेट कराना आवश्यक है।',
      },
      {
        q: 'क्या Canara Bank में ऑनलाइन, Canara ai1, Net Banking या ATM से मोबाइल नंबर बदला जा सकता है?',
        a: 'नहीं, canarabank.bank.in पर ऑनलाइन, Canara ai1, Net Banking या ATM से खुद मोबाइल नंबर पंजीकृत करने या बदलने की कोई self-service प्रक्रिया प्रकाशित नहीं है। FAQ on ATM/CR (Q3) में मोबाइल नंबर बदलाव सूचीबद्ध नहीं है, और Canara ai1 / Net Banking केवल Re-KYC (बिना KYC बदलाव या केवल पता बदलाव) देते हैं, मोबाइल नंबर बदलना नहीं।',
      },
      {
        q: 'Canara Bank में मोबाइल नंबर रजिस्टर या बदलने का शुल्क कितना है?',
        a: 'canarabank.bank.in/pages/non-credit-and-non-forex-service-charges के अनुसार पहली बार या खाता खोलते समय मोबाइल नंबर पंजीकरण का शुल्क NIL है। इसके बाद मोबाइल नंबर में हर बदलाव पर ₹50 + GST प्रति अनुरोध (SB/CA/OD/OCC खातों के लिए) शुल्क लागू है।',
      },
      {
        q: 'क्या Canara Bank का मोबाइल नंबर बदलाव फॉर्म ऑनलाइन PDF में उपलब्ध है?',
        a: 'घरेलू (domestic) ग्राहकों के लिए /pages/forms या /pages/download-center पर कोई downloadable Customer Request Form PDF प्रकाशित नहीं है — घरेलू ग्राहक अपनी शाखा में लिखित अनुरोध दें। NRI ग्राहकों के लिए canarabank.bank.in/pages/nri-forms पर आधिकारिक Form NF1069 ("NRI Customer Change Request Letter for Personal Details") प्रकाशित है।',
      },
      {
        q: 'Canara Bank CBS में मोबाइल नंबर अपडेट होने में कितना समय (TAT) लगता है?',
        a: '2026-12-13 को जांचे गए आधिकारिक Canara Bank नीतियों और पेजों में CBS मोबाइल नंबर अपडेट के लिए कोई सटीक समय-सीमा (turnaround time / TAT) प्रकाशित नहीं है। हम किसी तय अवधि का अनुमान नहीं लगाते — अनुरोध जमा करते समय शाखा या 18001030 से अपेक्षित समय पूछें।',
      },
      {
        q: 'Canara Bank के आधिकारिक Call Centre और NRI हेल्पलाइन नंबर क्या हैं?',
        a: 'canarabank.bank.in/pages/contactus के अनुसार 24×7 टोल-फ्री कॉल सेंटर नंबर 18001030 है, और NRI ग्राहकों के लिए +91-080-22064232 तथा +91-080-68212121 प्रकाशित हैं। कॉल पर कभी भी OTP, ATM PIN, MPIN या पासवर्ड साझा न करें।',
      },
    ];
    return {
      description: 'केनरा बैंक में मोबाइल नंबर अपडेट के लिए लिखित अनुरोध व पहचान सत्यापन के साथ शाखा जाएँ। शुल्क: पहली बार NIL, बाद में ₹50+GST।',
      quickAnswer: 'Canara Bank की आधिकारिक KYC/AML/CFT Policy 2024-25 (3.2.9) और Debit Card Policy 2025-26 (9.2) के अनुसार मोबाइल नंबर पंजीकरण या बदलाव शाखा में लिखित अनुरोध और पहचान सत्यापन से CBS में किया जाता है। ऑनलाइन, Canara ai1, Net Banking या ATM से self-service बदलाव प्रकाशित नहीं है। शुल्क: पहली बार / खाता खोलते समय NIL, बाद में बदलाव पर ₹50 + GST प्रति अनुरोध (SB/CA/OD/OCC)। 24×7 टोल-फ्री: 18001030।',
      context: 'Canara Bank के आधिकारिक दस्तावेजों के अनुसार Canara ai1 पंजीकरण पहले से CBS में दर्ज मोबाइल नंबर पर निर्भर करता है, और ATM/CR (FAQ Q3) या Net Banking में मोबाइल नंबर बदलने का विकल्प सूचीबद्ध नहीं है। Aadhaar OTP e-KYC खातों में (3.2.8) पहले Aadhaar में नंबर अपडेट कराना आवश्यक है। NRI ग्राहक Form NF1069 का उपयोग कर सकते हैं। स्रोत जांचे गए: 2026-12-13।',
      steps,
      faqs,
      benefits: [
        'Debit Card Policy 2025-26 (9.2) के अनुसार शाखा में मोबाइल नंबर दर्ज कराने पर SMS अलर्ट मिलते हैं और CBS में नंबर पंजीकृत होने के बाद Canara ai1 पंजीकरण संभव होता है।',
        'Non-Credit Service Charges के अनुसार पहली बार / खाता खोलते समय पंजीकरण शुल्क NIL है (आगे बदलाव पर ₹50 + GST प्रति अनुरोध)।',
      ],
      evidenceDisclosure: 'canarabank.bank.in पर ऑनलाइन, Canara ai1, Net Banking या ATM से खुद मोबाइल नंबर पंजीकृत करने/बदलने की कोई self-service प्रक्रिया प्रकाशित नहीं है। घरेलू ग्राहकों के लिए downloadable फॉर्म PDF (/pages/forms या /pages/download-center पर) और CBS अपडेट का सटीक समय (TAT) भी प्रकाशित नहीं है (ऑनलाइन केवल NRI Form NF1069 उपलब्ध है)। OTP, PIN और password किसी को न बताएँ।',
      evidenceScope: 'Canara phone number record',
      supportCard: {
        heading: '🎧 आधिकारिक Canara Bank Call Centre (canarabank.bank.in/pages/contactus)',
        primaryPhone: '18001030',
        note: '24×7 टोल-फ्री: 18001030 · NRI Call Centre: +91-080-22064232, +91-080-68212121 · शुल्क: पहली बार / खाता खोलते समय NIL; आगे बदलाव पर ₹50 + GST प्रति अनुरोध (SB/CA/OD/OCC)।',
      },
      sources: [
        { href: 'https://www.canarabank.bank.in/documents/d/guest/11-kyc-aml-cft-policy-2024-25', label: 'Canara Bank: KYC/AML/CFT Policy 2024-25 (खंड 3.2.8 व 3.2.9)' },
        { href: 'https://www.canarabank.bank.in/documents/d/guest/debit-card-policy-2025_26', label: 'Canara Bank: Debit Card Policy 2025-26 (खंड 9.2 CBS मोबाइल अपडेट)' },
        { href: 'https://www.canarabank.bank.in/documents/d/guest/faq-on-atm_1', label: 'Canara Bank: FAQ on ATM/CR (Q3 उपलब्ध ATM सेवाएँ)' },
        { href: 'https://www.canarabank.bank.in/pages/non-credit-and-non-forex-service-charges', label: 'Canara Bank: Non-Credit & Non-Forex Service Charges (NIL / ₹50+GST)' },
        { href: 'https://www.canarabank.bank.in/pages/mobile-banking', label: 'Canara Bank: Mobile Banking (Canara ai1)' },
        { href: 'https://www.canarabank.bank.in/how-to-register-for-mobile-banking', label: 'Canara Bank: How to Register for Mobile Banking (CBS मोबाइल शर्त)' },
        { href: 'https://www.canarabank.bank.in/pages/nri-forms', label: 'Canara Bank: NRI Forms (Form NF1069)' },
        { href: 'https://www.canarabank.bank.in/documents/d/guest/nri-request-letter1803024', label: 'Canara Bank: NRI Change Request Letter PDF (NF1069)' },
        { href: 'https://www.canarabank.bank.in/pages/contactus', label: 'Canara Bank: Contact Us (18001030 व NRI Call Centre)' },
      ],
    };
  }

  if (bank.slug === 'maharashtra-gramin') {
    // Official public sources verified 2026-12-12 (wave2-official-sources-20261212.json):
    // - https://mahagramin.bank.in/sms-alerts (enroll at account opening or existing customers register by submitting application to the branch)
    // - https://mahagramin.bank.in/mobile-banking (MGB Mobile Banking App on Google Play & Apple App Store)
    // - https://mahagramin.bank.in/email-alerts (registration at account opening or by submitting application to the branch)
    // - https://mahagramin.bank.in/locate-us (official branch locator listing 748 entries)
    // Evidence limits:
    // - NO online, ATM, or SMS self-registration workflow, fee, or turnaround time is published on mahagramin.bank.in.
    // - 9549224443 on www.mahagramin.bank.in/ is explicitly labeled "For any loan enquiry" only — NOT general customer care or mobile registration.
    const steps = [
      {
        name: 'खाता खोलते समय या अपनी MGB शाखा में आवेदन दें',
        text: 'आधिकारिक SMS Alerts पेज (mahagramin.bank.in/sms-alerts) के अनुसार नए ग्राहक खाता खोलते समय SMS Alerts के लिए नामांकन कर सकते हैं, और मौजूदा ग्राहक अपनी शाखा (branch) में आवेदन जमा करके पंजीकरण करा सकते हैं। नजदीकी शाखा का पता और कोड देखने के लिए आधिकारिक Branch Locator (mahagramin.bank.in/locate-us, 748 शाखाएँ) का उपयोग करें।',
      },
      {
        name: 'दस्तावेज़, शुल्क और समय की पुष्टि शाखा से करें',
        text: 'mahagramin.bank.in पर खाते का मोबाइल नंबर जोड़ने या बदलने के लिए कोई online, ATM या SMS self-registration प्रक्रिया, दस्तावेज़ सूची, शुल्क (fee) या लगने वाला समय (turnaround time) प्रकाशित नहीं है। अपनी स्थिति के अनुसार आवश्यक फॉर्म, पहचान विवरण, शुल्क और अपेक्षित समय सीधे शाखा से पूछें।',
      },
      {
        name: 'Mobile Banking App व Email Alerts सेवाएँ अलग से जांचें',
        text: 'mahagramin.bank.in/mobile-banking पर MGB Mobile Banking App (Google Play Store व Apple App Store) की जानकारी दी गई है, और mahagramin.bank.in/email-alerts पर Email Alerts/Statements के लिए भी खाता खोलते समय या शाखा में आवेदन देने का निर्देश है। खाते में मोबाइल नंबर अपडेट होने के बाद इन सेवाओं की सक्रियता शाखा से पुष्टि करें। OTP, PIN या password किसी को न बताएं।',
      },
    ];
    const faqs = [
      {
        q: 'Maharashtra Gramin Bank (MGB) में मोबाइल नंबर कैसे रजिस्टर या अपडेट करें?',
        a: 'आधिकारिक SMS Alerts पेज (mahagramin.bank.in/sms-alerts) के अनुसार नए ग्राहक खाता खोलते समय पंजीकरण कर सकते हैं और मौजूदा ग्राहक अपनी शाखा में आवेदन (application) जमा करके सुविधा के लिए पंजीकरण करा सकते हैं। नजदीकी शाखा खोजने के लिए mahagramin.bank.in/locate-us (748 शाखाएँ) देखें।',
      },
      {
        q: 'क्या MGB में online, ATM या SMS से मोबाइल नंबर खुद रजिस्टर या अपडेट हो सकता है?',
        a: 'नहीं, mahagramin.bank.in पर खाते का मोबाइल नंबर online, ATM या SMS से खुद पंजीकृत या अपडेट करने की कोई self-registration प्रक्रिया प्रकाशित नहीं है। मोबाइल नंबर पंजीकरण या बदलाव के लिए अपनी MGB शाखा में आवेदन दें।',
      },
      {
        q: 'MGB मोबाइल नंबर registration या update में कितना शुल्क और समय लगता है?',
        a: 'mahagramin.bank.in पर मोबाइल नंबर पंजीकरण या अपडेट के लिए कोई शुल्क (fee) या लगने वाला समय (turnaround time) प्रकाशित नहीं है। हम किसी तय समय-सीमा या शुल्क का दावा नहीं करते — सटीक जानकारी अपनी शाखा से पूछें।',
      },
      {
        q: 'क्या 9549224443 Maharashtra Gramin Bank का सामान्य customer care नंबर है?',
        a: 'नहीं। आधिकारिक होमपेज (www.mahagramin.bank.in/) पर 9549224443 को स्पष्ट रूप से केवल लोन पूछताछ ("For any loan enquiry") के लिए टोल-फ्री मिस्ड कॉल नंबर बताया गया है। इसे सामान्य customer care या मोबाइल नंबर registration हेल्पलाइन न मानें — मोबाइल नंबर अपडेट के लिए अपनी शाखा (mahagramin.bank.in/locate-us) से संपर्क करें।',
      },
      {
        q: 'क्या MGB Mobile Banking App से खाते का मोबाइल नंबर बदल सकते हैं?',
        a: 'mahagramin.bank.in/mobile-banking पर MGB Mobile Banking App (Google Play Store व Apple App Store) की उपलब्धता बताई गई है, लेकिन खाते में नया मोबाइल नंबर जोड़ने या बदलने की कोई app प्रक्रिया प्रकाशित नहीं है। इसके लिए शाखा में आवेदन दें।',
      },
      {
        q: 'MGB Email Alerts / Statements के लिए पंजीकरण कैसे होता है?',
        a: 'mahagramin.bank.in/email-alerts के अनुसार Email Alerts/Statements के लिए भी खाता खोलते समय या अपनी शाखा में आवेदन देकर पंजीकरण किया जा सकता है। मोबाइल नंबर और ईमेल अपडेट दोनों की स्थिति शाखा से अलग-अलग पुष्टि करें।',
      },
    ];
    return {
      description: 'महाराष्ट्र ग्रामीण बैंक (MGB) में मोबाइल नंबर रजिस्टर या अपडेट करने के लिए शाखा में आवेदन दें। आधिकारिक स्रोत व शाखा लोकेटर जानकारी।',
      quickAnswer: 'Maharashtra Gramin Bank (MGB) के आधिकारिक SMS Alerts पेज (mahagramin.bank.in/sms-alerts) के अनुसार मौजूदा ग्राहक अपनी शाखा (branch) में आवेदन जमा करके या नए ग्राहक खाता खोलते समय पंजीकरण करा सकते हैं। mahagramin.bank.in पर कोई online, ATM या SMS self-registration प्रक्रिया, शुल्क या लगने वाला समय प्रकाशित नहीं है।',
      context: 'Maharashtra Gramin Bank में केवल शाखा-आधारित पंजीकरण (खाता खोलते समय या शाखा में आवेदन देकर) mahagramin.bank.in/sms-alerts और mahagramin.bank.in/email-alerts पर आधिकारिक रूप से दर्ज है। www.mahagramin.bank.in/ पर दिया नंबर 9549224443 केवल लोन पूछताछ ("For any loan enquiry") के लिए लेबल है — इसे सामान्य customer care न मानें। स्रोत जांचे गए: 2026-12-12।',
      steps,
      faqs,
      benefits: [
        'mahagramin.bank.in/sms-alerts के अनुसार SMS Alerts के लिए खाता खोलते समय या शाखा में आवेदन देकर पंजीकरण किया जाता है।',
        'नजदीकी शाखा खोजने के लिए mahagramin.bank.in/locate-us पर 748 शाखाओं की आधिकारिक सूची उपलब्ध है।',
      ],
      evidenceDisclosure: 'mahagramin.bank.in पर online, ATM या SMS से मोबाइल नंबर self-registration/update की कोई प्रक्रिया, शुल्क (fee) या लगने वाला समय (turnaround time) प्रकाशित नहीं है। www.mahagramin.bank.in/ का 9549224443 नंबर केवल loan enquiry के लिए है, सामान्य customer care नहीं। OTP, PIN और password किसी को न बताएं।',
      evidenceScope: 'MGB mobile registration',
      supportCard: {
        heading: '🏦 आधिकारिक Branch Locator (मोबाइल नंबर अपडेट के लिए शाखा संपर्क)',
        link: {
          href: 'https://mahagramin.bank.in/locate-us',
          label: 'mahagramin.bank.in/locate-us — 748 MGB शाखाएँ खोजें',
        },
        note: 'महत्वपूर्ण नोट: www.mahagramin.bank.in/ पर दिया 9549224443 केवल "For any loan enquiry" के लिए लेबल किया गया है — इसे सामान्य customer care या mobile number registration के लिए न मानें।',
      },
      sources: [
        { href: 'https://mahagramin.bank.in/sms-alerts', label: 'MGB: SMS Alerts (शाखा आवेदन / खाता खोलते समय पंजीकरण)' },
        { href: 'https://mahagramin.bank.in/mobile-banking', label: 'MGB: Mobile Banking App (Play Store / App Store)' },
        { href: 'https://mahagramin.bank.in/email-alerts', label: 'MGB: Email Alerts / Statements पंजीकरण' },
        { href: 'https://mahagramin.bank.in/locate-us', label: 'MGB: आधिकारिक Branch Locator (748 शाखाएँ)' },
      ],
    };
  }
  if (bank.slug === 'central-bank') {
    // Official public sources verified 2026-12-12 (wave2-official-sources-20261212.json):
    // - https://www.centralbank.bank.in/en/facilities-available (Cent Mobile requires bank-registered SIM in handset, mobile data ON, Wi-Fi OFF, active SMS for auto-SMS verification)
    // - https://centralbank.bank.in/sites/default/files/PUBLIC-NOTICE-18.03.2024.pdf (submit updated profile/mobile number to Home Branch with ID / Address proof)
    // - https://www.centralbank.bank.in/en/customer_care (24x7 toll-free 1800 3030, Pensioner 1800 203 1911, Complaints/Grievances WhatsApp 6364861866)
    // - https://www.centralbank.bank.in/en/missed-call-facility (Balance Enquiry 95552 44442, Mini Statement 95551 44441 from registered mobile)
    // Evidence limits: NO self-service ATM or online mobile-number update workflow, fee, or turnaround time is published on centralbank.bank.in.
    const steps = [
      {
        name: 'ID और Address proof के साथ Home Branch में अनुरोध दें',
        text: 'आधिकारिक Public Notice (दिनांक 18.03.2024, centralbank.bank.in) के अनुसार ग्राहक अपना अपडेटेड प्रोफाइल विवरण व मोबाइल नंबर पहचान और पते के प्रमाण (ID / Address proof) दस्तावेज़ों के साथ अपनी Home Branch में जमा करें। मार्गदर्शन के लिए 24×7 टोल-फ्री 1800 3030 (पेंशनर: 1800 203 1911) पर संपर्क करें।',
      },
      {
        name: 'शुल्क, समय और उपलब्ध विकल्प Home Branch से पुष्टि करें',
        text: 'centralbank.bank.in पर ATM या online के ज़रिए खुद मोबाइल नंबर जोड़ने या बदलने की कोई self-service प्रक्रिया, शुल्क (fee) या लगने वाला समय (turnaround time) प्रकाशित नहीं है। अनुरोध जमा करते समय अपेक्षित समय और जरूरी शर्तें सीधे अपनी Home Branch से पूछें।',
      },
      {
        name: 'पंजीकरण के बाद Cent Mobile और Missed Call सेवाओं का उपयोग करें',
        text: 'centralbank.bank.in/en/facilities-available के अनुसार Cent Mobile ऐप रजिस्ट्रेशन के लिए बैंक में पहले से पंजीकृत मोबाइल SIM फोन में होना चाहिए (Mobile data चालू, Wi-Fi बंद और SMS सक्रिय, ताकि auto-SMS सत्यापन पूरा हो)। नंबर पंजीकृत होने के बाद Missed Call से Balance Enquiry (95552 44442) और Mini Statement (95551 44441) का उपयोग किया जा सकता है। OTP, PIN या password किसी को न बताएं।',
      },
    ];
    const faqs = [
      {
        q: 'Central Bank of India में मोबाइल नंबर कैसे रजिस्टर या अपडेट करें?',
        a: 'आधिकारिक Public Notice (18.03.2024, centralbank.bank.in) के अनुसार अपने अपडेटेड प्रोफाइल विवरण/मोबाइल नंबर को ID और Address proof दस्तावेज़ों के साथ अपनी Home Branch में जमा करें। सहायता के लिए 24×7 टोल-फ्री 1800 3030 या पेंशनर हेल्पलाइन 1800 203 1911 पर कॉल करें।',
      },
      {
        q: 'क्या Central Bank में ATM या online से मोबाइल नंबर खुद अपडेट कर सकते हैं?',
        a: 'नहीं, centralbank.bank.in पर ATM या online से खुद मोबाइल नंबर जोड़ने या बदलने की कोई self-service प्रक्रिया प्रकाशित नहीं है। मोबाइल नंबर पंजीकरण या बदलाव के लिए अपनी Home Branch से संपर्क करें।',
      },
      {
        q: 'क्या Cent Mobile App से नया या अपंजीकृत मोबाइल नंबर रजिस्टर किया जा सकता है?',
        a: 'नहीं। centralbank.bank.in/en/facilities-available के अनुसार Cent Mobile ऐप रजिस्ट्रेशन के दौरान बैंक में पहले से पंजीकृत मोबाइल नंबर का SIM फोन में होना जरूरी है (Mobile data चालू, Wi-Fi बंद और SMS सेवा सक्रिय) क्योंकि ऐप auto-SMS सत्यापन भेजता है। इसलिए अपंजीकृत नंबर पहले Home Branch में अपडेट कराएं।',
      },
      {
        q: 'Central Bank मोबाइल नंबर अपडेट में कितना शुल्क और समय लगता है?',
        a: 'centralbank.bank.in पर मोबाइल नंबर अपडेट करने का कोई शुल्क (fee) या लगने वाला समय (turnaround time) प्रकाशित नहीं है। हम किसी तय समय-सीमा या मुफ़्त सेवा का दावा नहीं करते — सही जानकारी अपनी Home Branch से पुष्टि करें।',
      },
      {
        q: 'Central Bank of India के आधिकारिक Customer Care और WhatsApp नंबर क्या हैं?',
        a: 'centralbank.bank.in/en/customer_care के अनुसार Integrated Customer Call Center (24×7) टोल-फ्री नंबर 1800 3030, पेंशनर के लिए टोल-फ्री 1800 203 1911 और शिकायतों/Grievances के लिए WhatsApp नंबर 6364861866 प्रकाशित है। कॉल या चैट पर कभी भी OTP, PIN या password साझा न करें।',
      },
      {
        q: 'मोबाइल नंबर रजिस्टर होने के बाद Central Bank के Missed Call नंबर कौन-से हैं?',
        a: 'centralbank.bank.in/en/missed-call-facility के अनुसार पंजीकृत मोबाइल नंबर से Balance Enquiry के लिए 95552 44442 और Mini Statement के लिए 95551 44441 पर मिस्ड कॉल दिया जा सकता है।',
      },
    ];
    return {
      description: 'सेंट्रल बैंक ऑफ इंडिया में मोबाइल नंबर अपडेट करने के लिए ID व Address proof के साथ Home Branch जाएं। टोल-फ्री 1800 3030 व आधिकारिक स्रोत।',
      quickAnswer: 'Central Bank of India के आधिकारिक Public Notice (18.03.2024, centralbank.bank.in) के अनुसार अपडेटेड मोबाइल नंबर/प्रोफाइल विवरण ID व Address proof दस्तावेज़ों के साथ अपनी Home Branch में जमा करें। centralbank.bank.in पर कोई self-service ATM या online मोबाइल-नंबर अपडेट प्रक्रिया, शुल्क या समय प्रकाशित नहीं है। 24×7 टोल-फ्री सहायता: 1800 3030।',
      context: 'Central Bank of India की लाइव आधिकारिक वेबसाइट centralbank.bank.in है। Public Notice 18.03.2024 में Home Branch में ID/Address proof के साथ प्रोफाइल/मोबाइल अपडेट करने को कहा गया है, जबकि Cent Mobile ऐप रजिस्ट्रेशन के लिए पहले से पंजीकृत SIM फोन में होना जरूरी है (auto-SMS सत्यापन)। स्रोत जांचे गए: 2026-12-12।',
      steps,
      faqs,
      benefits: [
        'centralbank.bank.in/en/facilities-available के अनुसार Cent Mobile ऐप रजिस्ट्रेशन के लिए बैंक में पंजीकृत SIM (active SMS व mobile data) आवश्यक है।',
        'centralbank.bank.in/en/missed-call-facility के अनुसार पंजीकृत मोबाइल से Balance Enquiry (95552 44442) और Mini Statement (95551 44441) की सुविधा उपलब्ध है।',
      ],
      evidenceDisclosure: 'centralbank.bank.in पर ATM या online से खुद मोबाइल नंबर जोड़ने/बदलने की कोई self-service प्रक्रिया, शुल्क (fee) या लगने वाला समय (turnaround time) प्रकाशित नहीं है। Cent Mobile ऐप पंजीकरण पहले से पंजीकृत SIM पर निर्भर करता है, इसलिए नया/बदला नंबर पहले Home Branch में अपडेट कराएं। OTP, PIN और password किसी को न बताएं।',
      supportCard: {
        heading: '🎧 आधिकारिक Customer Care (centralbank.bank.in/en/customer_care)',
        primaryPhone: '1800-3030',
        note: '24×7 टोल-फ्री: 1800 3030 · पेंशनर टोल-फ्री: 1800 203 1911 · शिकायत/Grievance WhatsApp: 6364861866।',
      },
      sources: [
        { href: 'https://www.centralbank.bank.in/en/facilities-available', label: 'Central Bank: Facilities Available (Cent Mobile SIM व auto-SMS शर्तें)' },
        { href: 'https://centralbank.bank.in/sites/default/files/PUBLIC-NOTICE-18.03.2024.pdf', label: 'Central Bank: Public Notice 18.03.2024 (Home Branch प्रोफाइल/मोबाइल अपडेट PDF)' },
        { href: 'https://www.centralbank.bank.in/en/customer_care', label: 'Central Bank: Customer Care (1800 3030, पेंशनर 1800 203 1911, WhatsApp 6364861866)' },
        { href: 'https://www.centralbank.bank.in/en/missed-call-facility', label: 'Central Bank: Missed Call Facility (Balance 95552 44442, Mini Statement 95551 44441)' },
      ],
    };
  }
  if (bank.slug === 'bihar-gramin') {
    // Official public sources verified 2026-12-12:
    // - https://bgb.bank.in/mobile-banking (BGB mBanking App: branch contact or self-register via debit card after SMS Alert activation; passbook CUSTOMER_ID = USER ID)
    // - https://mbs.bgb.bank.in/ (FAQ: "I have changed my mobile number. Should I update bank? Yes. Please contact the concerned branch."; assistance 0612-2385432, toll-free 1800-180-7777)
    // - https://bgb.bank.in/contact (TOLL FREE NO 18001807777)
    // - https://bgb.bank.in/amalgamation (mobile banking follows existing guidelines until technical/CBS migration; pre-01.05.2025 services apply)
    // Evidence limit: bgb.bank.in publishes NO online/ATM account mobile-update steps, form, fee, or turnaround time.
    const steps = [
      {
        name: 'संबंधित शाखा (Concerned Branch) से संपर्क करें',
        text: 'आधिकारिक FAQ (mbs.bgb.bank.in) के अनुसार मोबाइल नंबर बदलने पर अपनी संबंधित शाखा से संपर्क करना आवश्यक है। पहली बार मोबाइल नंबर जोड़ने या पुराना SIM उपलब्ध न होने की स्थिति में भी शाखा से प्रक्रिया पूछें; सहायता के लिए टोल-फ्री 18001807777 (1800-180-7777) या मोबाइल बैंकिंग सहायता 0612-2385432 पर संपर्क कर सकते हैं।',
      },
      {
        name: 'फॉर्म, पहचान, शुल्क और समय शाखा से पूछें',
        text: 'bgb.bank.in पर खाते का मोबाइल नंबर online या ATM से जोड़ने/बदलने के चरण, आवेदन फॉर्म, शुल्क (fee) या लगने वाला समय (turnaround time) प्रकाशित नहीं है। अपनी स्थिति के अनुसार जरूरी फॉर्म, पहचान दस्तावेज़, शुल्क और अपेक्षित समय सीधे शाखा से पुष्टि करें। OTP, PIN या password किसी को न बताएं।',
      },
      {
        name: 'खाते का नंबर और BGB mBanking / SMS Alert अलग जांचें',
        text: 'bgb.bank.in/mobile-banking के अनुसार BGB mBanking App के लिए शाखा से रजिस्टर किया जा सकता है या खाते में SMS Alert सक्रिय कराकर डेबिट कार्ड से स्वयं रजिस्टर किया जा सकता है (पासबुक का CUSTOMER_ID ही User ID होता है)। यह app registration है, खाते का मोबाइल नंबर बदलने की प्रक्रिया नहीं — दोनों की स्थिति बैंक से अलग-अलग पुष्टि करें।',
      },
    ];
    const faqs = [
      {
        q: 'Bihar Gramin Bank में मोबाइल नंबर कैसे जोड़ें या बदलें?',
        a: 'आधिकारिक FAQ (mbs.bgb.bank.in) के अनुसार मोबाइल नंबर बदलने पर संबंधित शाखा (concerned branch) से संपर्क करना होता है। पहली बार नंबर जोड़ने या बदलने के लिए अपनी BGB शाखा जाएं; मार्गदर्शन के लिए टोल-फ्री 18001807777 (bgb.bank.in/contact) या 0612-2385432 पर भी पूछ सकते हैं।',
      },
      {
        q: 'क्या BGB में online या ATM से खाते का मोबाइल नंबर अपडेट हो सकता है?',
        a: 'bgb.bank.in पर खाते का मोबाइल नंबर online या ATM से जोड़ने या बदलने के कोई चरण प्रकाशित नहीं हैं। मोबाइल नंबर अपडेट के लिए अपनी संबंधित शाखा से संपर्क करें और वर्तमान उपलब्ध विकल्पों की पुष्टि वहीं से करें।',
      },
      {
        q: 'BGB मोबाइल नंबर registration/update में शुल्क और समय कितना लगता है?',
        a: 'bgb.bank.in पर मोबाइल नंबर जोड़ने या बदलने के लिए कोई आवेदन फॉर्म, शुल्क (fee) या लगने वाला समय (turnaround time) प्रकाशित नहीं है। हम किसी तय समय या मुफ़्त सेवा का दावा नहीं करते — सटीक जानकारी अपनी शाखा से पूछें।',
      },
      {
        q: 'क्या BGB mBanking App registration से खाते का मोबाइल नंबर बदल जाता है?',
        a: 'नहीं। bgb.bank.in/mobile-banking पर BGB mBanking App के लिए शाखा से पंजीकरण या खाते में SMS Alert सक्रिय कराकर डेबिट कार्ड के ज़रिए self-registration (पासबुक का CUSTOMER_ID ही User ID) बताया गया है। यह मोबाइल बैंकिंग ऐप पंजीकरण है, खाते का मोबाइल नंबर बदलने की विधि नहीं।',
      },
      {
        q: 'BGB amalgamation / CBS migration के बाद मोबाइल बैंकिंग कैसे काम करती है?',
        a: 'bgb.bank.in/amalgamation FAQ के अनुसार तकनीकी/CBS माइग्रेशन पूरा होने तक मोबाइल बैंकिंग मौजूदा दिशानिर्देशों पर काम करती है और 01.05.2025 से पहले उपलब्ध सेवाएँ जारी रहती हैं; मौजूदा eDBGB ग्राहक अपनी मौजूदा सुविधाओं के अनुसार बैंकिंग सेवाओं का उपयोग कर सकते हैं।',
      },
      {
        q: 'सहायता के लिए Bihar Gramin Bank का आधिकारिक helpline नंबर क्या है?',
        a: 'bgb.bank.in/contact पर प्रकाशित टोल-फ्री नंबर 18001807777 (1800-180-7777) है। इसके अलावा mbs.bgb.bank.in पर मोबाइल बैंकिंग सहायता के लिए 0612-2385432 प्रकाशित है। कॉल पर कभी भी OTP, PIN या password साझा न करें।',
      },
    ];
    return {
      description: 'बिहार ग्रामीण बैंक (BGB) में मोबाइल नंबर जोड़ने या बदलने के लिए संबंधित शाखा से संपर्क करें। आधिकारिक स्रोत, टोल-फ्री 18001807777 व जानकारी।',
      quickAnswer: 'Bihar Gramin Bank (BGB) के आधिकारिक FAQ (mbs.bgb.bank.in) के अनुसार मोबाइल नंबर बदलने पर अपनी संबंधित शाखा (concerned branch) से संपर्क करें। bgb.bank.in पर online या ATM से मोबाइल नंबर अपडेट के चरण, शुल्क या लगने वाला समय प्रकाशित नहीं है। सहायता के लिए टोल-फ्री 18001807777 (1800-180-7777) पर संपर्क करें।',
      context: 'Bihar Gramin Bank में खाते का मोबाइल नंबर अपडेट करना और BGB mBanking App पंजीकरण अलग प्रक्रियाएँ हैं। bgb.bank.in/amalgamation के अनुसार तकनीकी/CBS माइग्रेशन तक मोबाइल बैंकिंग मौजूदा दिशानिर्देशों पर काम करती है। स्रोत जांचे गए: 2026-12-12।',
      steps,
      faqs,
      benefits: [
        'bgb.bank.in/mobile-banking के अनुसार BGB mBanking App में डेबिट कार्ड से स्वयं पंजीकरण के लिए खाते में SMS Alert सक्रिय होना बताया गया है।',
        'खाते का पंजीकृत मोबाइल नंबर और BGB mBanking / SMS Alert सेवा की स्थिति बैंक से अलग-अलग पुष्टि करें।',
      ],
      sources: [
        { href: 'https://bgb.bank.in/mobile-banking', label: 'BGB: Mobile Banking (BGB mBanking App)' },
        { href: 'https://mbs.bgb.bank.in/', label: 'BGB: Mobile Banking पोर्टल व FAQ (mbs.bgb.bank.in)' },
        { href: 'https://bgb.bank.in/contact', label: 'BGB: Contact Us व टोल-फ्री 18001807777' },
        { href: 'https://bgb.bank.in/amalgamation', label: 'BGB: Amalgamation FAQs' },
      ],
    };
  }
  if (bank.slug === 'rajasthan-gramin') {
    // Official public sources verified 2026-12-12:
    // - https://rgb.bank.in/Documents/FAQ_For_Customers_cbs.pdf (Q4: RGB Mobile Banking App SIM Binding; Q7: WhatsApp Banking 87501-87504 from registered mobile)
    // - https://rgb.bank.in/contact-us (Call Us +91 291 259 3100; Amalgamation +91 0291-3504567; RuPay/ATM toll-free 1800-532-7444, 1800-833-1004, 1800-123-6230)
    // - https://inb.rgb.bank.in/OnlineRGB/ (Internet Banking portal: Retail User Login / New User Registration)
    // Evidence limit: rgb.bank.in publishes NO online/SMS account mobile-registration steps, form, fee, or turnaround time — contact branch.
    const steps = [
      {
        name: 'खाते में मोबाइल नंबर के लिए RGB शाखा से संपर्क करें',
        text: 'rgb.bank.in पर खाते या CIF में मोबाइल नंबर जोड़ने या बदलने की कोई online या SMS प्रक्रिया, फॉर्म, शुल्क (fee) या लगने वाला समय (turnaround time) प्रकाशित नहीं है। नया नंबर पंजीकृत करने या पुराना नंबर बदलने के लिए अपनी Rajasthan Gramin Bank शाखा से संपर्क करें; सामान्य संपर्क के लिए +91 291 259 3100 (rgb.bank.in/contact-us) या 18005327444 देखें।',
      },
      {
        name: 'फॉर्म, पहचान, शुल्क और समय सीधे शाखा से पूछें',
        text: 'अपनी स्थिति (पहली बार नंबर जोड़ना, नंबर बदलना या पुराना SIM उपलब्ध न होना) के अनुसार जरूरी फॉर्म, KYC दस्तावेज़, शुल्क और अपडेट में लगने वाला समय शाखा से पुष्टि करें। हम किसी तय समय या दस्तावेज़ सूची का अनुमान नहीं लगाते। OTP, PIN या password किसी को न बताएं।',
      },
      {
        name: 'डिजिटल सेवाओं के लिए पहले से पंजीकृत मोबाइल ज़रूरी है',
        text: 'आधिकारिक CBS Migration FAQ (FAQ_For_Customers_cbs.pdf) के अनुसार RGB Mobile Banking App में SIM-binding होती है और आधिकारिक WhatsApp Banking नंबर 87501-87504 पर "Hi" भेजना पंजीकृत मोबाइल से होता है; Internet Banking पोर्टल (inb.rgb.bank.in/OnlineRGB/) भी पहले से पंजीकृत मोबाइल से जुड़ा है। पहले शाखा से खाते में नंबर अपडेट होने की पुष्टि करें।',
      },
    ];
    const faqs = [
      {
        q: 'Rajasthan Gramin Bank (RGB) में मोबाइल नंबर कैसे जोड़ें या बदलें?',
        a: 'rgb.bank.in पर खाते या CIF में मोबाइल नंबर जोड़ने या बदलने के लिए कोई online या SMS चरण, फॉर्म, शुल्क या समय प्रकाशित नहीं है। इसलिए मोबाइल नंबर registration या update के लिए अपनी RGB शाखा से संपर्क करें। सामान्य पूछताछ के लिए +91 291 259 3100 (rgb.bank.in/contact-us) पर संपर्क कर सकते हैं।',
      },
      {
        q: 'क्या RGB में online या SMS से खाते का मोबाइल नंबर register या update कर सकते हैं?',
        a: 'नहीं, rgb.bank.in पर खाते का मोबाइल नंबर online या SMS से पंजीकृत या अपडेट करने की कोई प्रक्रिया प्रकाशित नहीं है। इस काम के लिए अपनी RGB शाखा से संपर्क करें।',
      },
      {
        q: 'क्या RGB Mobile Banking App या WhatsApp Banking (87501-87504) से खाते का नंबर बदल सकते हैं?',
        a: 'नहीं। आधिकारिक FAQ_For_Customers_cbs.pdf के अनुसार RGB Mobile Banking App सक्रिय करने के लिए SIM-binding होती है और WhatsApp Banking (87501-87504) पर "Hi" भेजना पहले से पंजीकृत मोबाइल नंबर से होता है। ये सेवाएँ पहले से registered mobile की अपेक्षा करती हैं, खाते का नंबर बदलने की विधि नहीं हैं।',
      },
      {
        q: 'क्या RGB Internet Banking (inb.rgb.bank.in/OnlineRGB/) से मोबाइल नंबर बदलता है?',
        a: 'inb.rgb.bank.in/OnlineRGB/ Rajasthan Gramin Bank का आधिकारिक Internet Banking पोर्टल है (Retail User Login / New User Registration)। हालांकि rgb.bank.in पर इस पोर्टल से खाते का मोबाइल नंबर जोड़ने या बदलने की कोई प्रक्रिया प्रकाशित नहीं है — इसके लिए शाखा से संपर्क करें।',
      },
      {
        q: 'RGB मोबाइल नंबर अपडेट के लिए कौन-सा फॉर्म, शुल्क और कितना समय लगता है?',
        a: 'rgb.bank.in पर खाता मोबाइल-पंजीकरण के लिए कोई फॉर्म, शुल्क (fee) या turnaround time प्रकाशित नहीं है। हम किसी तय समय-सीमा या शुल्क का दावा नहीं करते — सही जानकारी अपनी शाखा से पूछें।',
      },
      {
        q: 'Rajasthan Gramin Bank के आधिकारिक संपर्क नंबर क्या हैं?',
        a: 'rgb.bank.in/contact-us पर Head/Camp Office संपर्क +91 291 259 3100, Amalgamation Service +91 0291-3504567 और ATM/RuPay Debit Card टोल-फ्री नंबर 1800-532-7444, 1800-833-1004 व 1800-123-6230 प्रकाशित हैं। किसी को भी OTP, PIN या password न बताएं।',
      },
    ];
    return {
      description: 'राजस्थान ग्रामीण बैंक (RGB) में मोबाइल नंबर जोड़ने या बदलने के लिए शाखा से संपर्क करें। आधिकारिक FAQ, संपर्क +91 291 259 3100 व जानकारी।',
      quickAnswer: 'Rajasthan Gramin Bank (RGB) की आधिकारिक वेबसाइट rgb.bank.in पर खाते में मोबाइल नंबर जोड़ने या बदलने के कोई online या SMS चरण, फॉर्म, शुल्क या लगने वाला समय प्रकाशित नहीं है — इसके लिए अपनी RGB शाखा से संपर्क करें। आधिकारिक संपर्क: +91 291 259 3100 (rgb.bank.in/contact-us)।',
      context: 'आधिकारिक CBS Migration FAQ (FAQ_For_Customers_cbs.pdf) के अनुसार RGB Mobile Banking App (SIM-binding) और WhatsApp Banking (87501-87504) तथा Internet Banking पोर्टल (inb.rgb.bank.in/OnlineRGB/) पहले से पंजीकृत मोबाइल नंबर की अपेक्षा करते हैं। खाते में नया नंबर जोड़ने या बदलने के लिए शाखा से संपर्क करें। स्रोत जांचे गए: 2026-12-12।',
      steps,
      faqs,
      benefits: [
        'FAQ_For_Customers_cbs.pdf के अनुसार RGB Mobile Banking App (SIM-binding) और WhatsApp Banking (87501-87504) के उपयोग के लिए पहले से पंजीकृत मोबाइल नंबर आवश्यक है।',
        'खाते/CIF में मोबाइल नंबर अपडेट और डिजिटल बैंकिंग सेवाओं की सक्रियता अलग-अलग होती है; अपनी स्थिति शाखा से पुष्टि करें।',
      ],
      sources: [
        { href: 'https://rgb.bank.in/Documents/FAQ_For_Customers_cbs.pdf', label: 'RGB: Customer CBS Migration FAQ (PDF)' },
        { href: 'https://rgb.bank.in/contact-us', label: 'RGB: Contact Us (+91 291 259 3100)' },
        { href: 'https://inb.rgb.bank.in/OnlineRGB/', label: 'RGB: Internet Banking Portal (OnlineRGB)' },
      ],
    };
  }
  if (bank.slug === 'up-gramin') {
    // Official public sources reviewed 2026-11-12: SMS alerts, missed-call
    // facility and M-Tarang enrolment have different scopes; none establishes
    // an exclusive account/CIF-number update channel.
    const steps = [
      { name: 'Base branch से अपनी स्थिति बताएं', text: `पहली बार नंबर जोड़ना है या मौजूदा नंबर बदलना है, और SMS या किसी सेवा की क्या जरूरत है, यह base branch से पूछें। सहायता के लिए customer care ${bank.customerCare} से मार्गदर्शन लें।` },
      { name: 'जरूरत और प्रक्रिया पूछें', text: 'पुराना SIM उपलब्ध न हो तो बैंक को बताएं। अपनी स्थिति के लिए पहचान, फॉर्म, उपलब्ध विकल्प, शुल्क, अपेक्षित समय और पुष्टि का तरीका पूछें। OTP, PIN या password किसी को न बताएं।' },
      { name: 'खाते और सेवाओं की स्थिति अलग पूछें', text: 'बैंक से खाते या CIF में दर्ज नंबर की पुष्टि और इच्छित SMS या missed-call सेवा की स्थिति अलग-अलग पूछें। SMS आने या न आने से सभी सेवाओं या CIF की स्थिति तय नहीं होती।' },
    ];
    const faqs = [
      { q: 'UPGB में पहली बार मोबाइल नंबर कैसे जोड़ें या बदलें?', a: `SMS alerts के लिए बैंक base branch में नंबर दर्ज कराने और बदलाव पर base branch को सूचित करने को कहता है। अपनी पहली registration या बदलाव की प्रक्रिया और जरूरतें शाखा से पूछें; मार्गदर्शन के लिए ${bank.customerCare} से भी पूछें। यह अन्य विकल्पों को नकारता नहीं है।` },
      { q: 'क्या ATM, online या app से खाते का नंबर बदल सकता है?', a: 'पढ़े गए स्रोतों से खाते या CIF का नंबर ATM, online या app से बदलने का क्रम पुष्ट नहीं हुआ। अपने खाते के लिए उपलब्ध विकल्प बैंक से पूछें। बैंक की FAQ में mobile banking registration के लिए Branch और Internet Banking दिए हैं; app enrolment खाते का नंबर बदलने का प्रमाण नहीं है।' },
      { q: 'पुराना SIM उपलब्ध न हो तो क्या करें?', a: 'अपनी स्थिति base branch या customer care को बताएं और लागू प्रक्रिया पूछें। पढ़े गए स्रोत इस स्थिति के लिए सभी ग्राहकों की प्रक्रिया तय नहीं करते।' },
      { q: 'कौन से documents, शुल्क, समय या OTP जरूरी हैं?', a: 'पहचान, फॉर्म, शुल्क, अपेक्षित समय और पुष्टि की जरूरत अपनी स्थिति के अनुसार बैंक से पूछें। पढ़े गए स्रोत हर मामले के लिए कोई एक दस्तावेज़ सूची, समय या OTP की शर्त नहीं बताते। OTP, PIN और password किसी को न बताएं।' },
      { q: 'खाते और missed-call सेवा की स्थिति कैसे जानें?', a: 'खाते या CIF में दर्ज नंबर और प्रत्येक सेवा की स्थिति बैंक से अलग पूछें। SMS आने या न आने से सभी सेवाओं का activation या CIF में दर्ज नंबर सिद्ध नहीं होता। बैंक missed-call सुविधा के लिए अपंजीकृत ग्राहक को base branch से संपर्क करने को कहता है।' },
      { q: 'क्या M-Tarang registration खाते का नंबर बदलना है?', a: 'नहीं। M-Tarang के स्रोत mobile banking app में enrolment बताते हैं, खाते या CIF का मोबाइल नंबर बदलने की प्रक्रिया नहीं। SMS alerts और missed-call सुविधा की स्थिति भी अलग से बैंक से पूछें।' },
    ];
    return {
      description: 'उत्तर प्रदेश ग्रामीण बैंक (UPGB) में मोबाइल नंबर जोड़ने या बदलने के लिए शाखा से प्रक्रिया पूछें। आधिकारिक स्रोत और जरूरी सावधानियाँ।',
      quickAnswer: `UPGB के SMS alerts स्रोत में नंबर base branch में दर्ज कराने और बदलाव पर शाखा को सूचित करने को कहा गया है। पहली registration या बदलाव और अपनी जरूरतें base branch से पूछें; मार्गदर्शन के लिए customer care ${bank.customerCare} से भी पूछें।`,
      context: 'Uttar Pradesh Gramin Bank में खाते या CIF का नंबर, SMS alerts और missed-call सुविधा की registration तथा M-Tarang app enrolment अलग संदर्भ हैं। बैंक का missed-call निर्देश उस सुविधा के लिए है, सभी CIF बदलावों के लिए नहीं। स्रोत पढ़े गए: 2026-11-12।',
      steps, faqs,
      benefits: [
        'बैंक की SMS alerts और missed-call balance सुविधाओं के संदर्भ में registered mobile प्रासंगिक है।',
        'हर सुविधा की पात्रता और activation अलग हो सकती है; अपनी स्थिति बैंक से पुष्टि करें।',
      ],
      showMoreServices: false,
      sources: [
        { href: 'https://upgb.bank.in/sms-alert.php', label: 'UPGB: SMS alerts' },
        { href: 'https://upgb.bank.in/Miss-Call-Facility.php', label: 'UPGB: missed-call सुविधा' },
        { href: 'https://upgb.bank.in/mobile-banking.php', label: 'UPGB: mobile banking' },
        { href: 'https://upgb.bank.in/webdata/FAQ%20English.pdf', label: 'UPGB: mobile banking FAQ' },
        { href: 'https://upgb.bank.in/webdata/pdf/Mobile_Banking_2025.pdf', label: 'UPGB: M-Tarang दिशानिर्देश' },
      ],
    };
  }
  if (bank.slug === 'uco-bank') {
    // UCO digital FAQ: changed number in mBanking and m-Passbook contexts.
    // https://www.uco.bank.in/faq-on-digital-products
    // UCO mBanking: My Profile lists Update Mobile Number; its scope is unspecified.
    // https://www.uco.bank.in/mbanking-plus
    const steps = [
      { name: 'अपनी स्थिति बैंक को बताएं', text: `UCO Bank में पहली बार नंबर जोड़ने या बदलने के विकल्प और पात्रता शाखा या customer care ${bank.customerCare} से पूछें। पुराना SIM उपलब्ध नहीं है तो यह भी बताएं।` },
      { name: 'बदले नंबर के लिए शाखा से पूछें', text: 'UCO की mBanking FAQ बदले हुए नंबर को Finacle में शाखा द्वारा अपडेट करने की बात करती है। m-Passbook में बदले नंबर के लिए ग्राहक ID से जोड़ने को base branch जाने का निर्देश है।' },
      { name: 'App विकल्प की पुष्टि करें', text: 'UCO की mBanking सुविधा सूची में My Profile के अंतर्गत Update Mobile Number है। App तक पहुंच registered mobile number से होती है; इस सुविधा की पात्रता, क्रम और खाते या customer ID पर प्रभाव बैंक से पूछें।' },
      { name: 'जरूरत और स्थिति पूछें', text: 'अपनी स्थिति में जरूरी फॉर्म, पहचान, शुल्क, समय और पुष्टि का तरीका बैंक से पूछें। OTP, PIN और password किसी को न बताएं।' },
    ];
    const faqs = [
      { q: 'UCO mobile number registration कैसे करें?', a: `पहली बार नंबर जोड़ने या बदलने की उपलब्ध प्रक्रिया और पात्रता UCO Bank शाखा या customer care ${bank.customerCare} से पूछें। mBanking FAQ में बदले नंबर का शाखा द्वारा Finacle अपडेट बताया गया है; यह अन्य विकल्पों को असंभव नहीं बताता।` },
      { q: 'क्या UCO app से मोबाइल नंबर बदल सकते हैं?', a: 'UCO की mBanking सूची में My Profile के अंतर्गत Update Mobile Number है। बैंक से अपनी पात्रता, प्रक्रिया और खाते या customer ID पर इसका प्रभाव पूछें; स्रोत इनका विवरण नहीं देता। App तक पहुंच registered mobile number से होती है।' },
      { q: 'क्या ATM से खाते का मोबाइल नंबर जोड़ सकते हैं?', a: 'UCO ATM को mBanking सेवा के registration के विकल्प के रूप में बताता है। इससे खाते का मोबाइल नंबर जोड़ने का ATM क्रम सिद्ध नहीं होता; उपलब्ध विकल्प बैंक से पूछें।' },
      { q: 'पुराना SIM उपलब्ध नहीं हो तो क्या करें?', a: 'अपनी स्थिति शाखा या customer care को बताएं और लागू विकल्प तथा पुष्टि का तरीका पूछें। पढ़े गए स्रोत में इस स्थिति की प्रक्रिया स्पष्ट नहीं है।' },
      { q: 'कौन से documents और कितना समय या शुल्क लगेगा?', a: 'जरूरी फॉर्म, पहचान, शुल्क, अपेक्षित समय और अनुरोध की पुष्टि अपनी स्थिति के अनुसार बैंक से पूछें। पढ़े गए स्रोत हर मामले के लिए निश्चित दस्तावेज़ या समय नहीं बताते।' },
      { q: 'm-Passbook में बदले नंबर के लिए क्या करें?', a: 'UCO की FAQ में नए नंबर को customer ID से base branch के माध्यम से जोड़ने और m-Passbook में नए user के रूप में registration का निर्देश है। अपनी स्थिति बैंक से पुष्टि करें।' },
    ];
    return {
      description: `यूको बैंक (UCO Bank) में mobile number registration कैसे करें। जानकारी customer care ${bank.customerCare} से confirm करें।`,
      quickAnswer: `UCO Bank में नंबर जोड़ने या बदलने के विकल्प Branch या customer care ${bank.customerCare} से पूछें। mBanking FAQ में बदला नंबर शाखा द्वारा अपडेट बताया है; app में Update Mobile Number भी सूचीबद्ध है। अन्य विकल्प असंभव होने का दावा नहीं करते।`,
      context: 'UCO Bank की mBanking FAQ बदले नंबर के लिए शाखा द्वारा Finacle अपडेट और m-Passbook FAQ base branch द्वारा customer ID से नए नंबर को जोड़ने की बात करती है। ये संबंधित संदर्भ हैं, सभी मामलों में केवल शाखा का दावा नहीं।',
      steps,
      faqs,
      sources: [
        { href: 'https://www.uco.bank.in/faq-on-digital-products', label: 'UCO Bank: digital products FAQ' },
        { href: 'https://www.uco.bank.in/mbanking-plus', label: 'UCO Bank: mBanking सुविधाएं और registration' },
      ],
    };
  }
  if (bank.slug === 'indian-bank') {
    const steps = [
      { name: 'शाखा से प्रक्रिया पूछें', text: `खाते में पहली बार नंबर जोड़ने या बदलने के लिए Indian Bank शाखा से प्रक्रिया और अपनी स्थिति के लिए जरूरी दस्तावेज़ पूछें। पुराने नंबर तक पहुंच नहीं है तो यह भी बताएं; सहायता के लिए ${bank.customerCare} से पूछें।` },
      { name: 'पुष्टि की जरूरत समझें', text: 'बैंक की deposit policy CIF पर नए मोबाइल की positive confirmation और पुराने नंबर से Do Not Register संदेश मिलने पर अनुरोध अस्वीकार करने की प्रक्रिया बताती है। अपनी स्थिति में संदेश और पुष्टि का तरीका शाखा से पूछें।' },
      { name: 'Cooling period और स्थिति जानें', text: 'बैंक की policy CIF में नंबर अपडेट से पहले कम से कम 4 घंटे का cooling period बताती है। शाखा द्वारा शुरू अनुरोध में इस दौरान पुराने नंबर पर OTP/SMS या अन्य डिजिटल चैनल का उपयोग नहीं हो सकता। पूरी प्रक्रिया का समय शाखा से पूछें।' },
    ];
    const faqs = [
      { q: 'Indian Bank mobile number registration कैसे करें?', a: `पहली बार नंबर जोड़ने या बदलने के लिए Indian Bank शाखा से अपनी स्थिति के अनुसार प्रक्रिया पूछें। बैंक की policy शाखा से शुरू अनुरोध का उल्लेख करती है; अन्य चैनलों को असंभव नहीं बताती। सहायता के लिए ${bank.customerCare} से पूछें।` },
      { q: 'क्या ATM या online से नंबर बदल सकते हैं?', a: 'पढ़े गए बैंक स्रोतों से खाते के नंबर को ATM या online बदलने का पूरा क्रम और पात्रता स्थापित नहीं होती। उपलब्ध विकल्प शाखा या customer care से पुष्टि करें। App registration खाते का नंबर बदलने से अलग है।' },
      { q: 'पुराना registered mobile उपलब्ध नहीं हो तो क्या करें?', a: 'अपनी स्थिति शाखा को बताएं और पहली बार registration या नंबर बदलने के लिए लागू प्रक्रिया पूछें। पढ़ी गई policy में पुराने नंबर के बिना प्रक्रिया स्पष्ट नहीं है।' },
      { q: 'क्या documents और OTP जरूरी हैं?', a: 'पहचान के दस्तावेज़, फॉर्म और पुष्टि का तरीका अपनी स्थिति के अनुसार शाखा से पूछें। पढ़ी गई policy हर मामले के लिए Aadhaar, PAN या OTP अनिवार्य नहीं बताती। OTP, PIN या password किसी को न बताएं।' },
      { q: 'Mobile number बदलने में कितना समय लगता है?', a: 'बैंक की policy CIF में नंबर अपडेट से पहले कम से कम 4 घंटे का cooling period बताती है, न कि पूरी प्रक्रिया का निश्चित समय। शाखा से अपने अनुरोध की स्थिति और अपेक्षित समय पूछें।' },
      { q: 'App registration और खाते का नंबर बदलना क्या एक ही है?', a: 'नहीं। Indian Bank की app जानकारी app registration बताती है; उससे खाते के CIF पर मोबाइल नंबर जोड़ने या बदलने का क्रम सिद्ध नहीं होता। SMS या missed-call service की activation स्थिति भी अलग से पूछें।' },
    ];
    return {
      description: 'इंडियन बैंक (Indian Bank) में mobile number registration या बदलाव के लिए शाखा से प्रक्रिया पूछें। बैंक की policy और जरूरी सावधानियाँ।',
      quickAnswer: `Indian Bank खाते में नंबर जोड़ने या बदलने के लिए शाखा से अपनी स्थिति की प्रक्रिया पूछें। बैंक की policy CIF अपडेट से पहले कम से कम 4 घंटे का cooling period बताती है। सहायता: ${bank.customerCare}।`,
      context: 'Indian Bank की deposit policy CIF स्तर पर मोबाइल नंबर की positive confirmation और शाखा से शुरू अनुरोध का उल्लेख करती है। पहली registration और पुराने नंबर के बिना बदलाव के लिए अपनी स्थिति शाखा से स्पष्ट करें।',
      steps,
      faqs,
      sources: [
        { href: 'https://indianbank.bank.in/documents/d/guest/deposit-policy-2025-26', label: 'Indian Bank deposit policy v1.5: section 4.36' },
        { href: 'https://indianbank.bank.in/en/indsmart', label: 'Indian Bank: IndSMART app' },
        { href: 'https://apps.indianbank.in/ibcard/help.htm', label: 'Indian Bank: IB Smart Remote app help' },
      ],
    };
  }
  if (bank.slug !== 'boi') return undefined;

  const steps = [
    { name: 'शाखा से प्रक्रिया पूछें', text: `अपने BOI खाते में मोबाइल नंबर जोड़ने या बदलने की प्रक्रिया के लिए शाखा से संपर्क करें। BOI के grievance portal का नंबर बदलने संबंधी नोट भी शाखा जाने को कहता है।` },
    { name: 'जरूरी जानकारी की पुष्टि करें', text: 'अपनी स्थिति के अनुसार form, पहचान के दस्तावेज़ और उपलब्ध तरीकों की पुष्टि शाखा से करें।' },
    { name: 'स्थिति जांचें', text: `अनुरोध के बाद बैंक से स्थिति और अपेक्षित समय पूछें; सहायता के लिए ${bank.customerCare} पर संपर्क करें।` },
  ];
  const faqs = [
    { q: 'BOI mobile number registration कैसे करें?', a: `खाते में मोबाइल नंबर जोड़ने या बदलने के लिए BOI शाखा से प्रक्रिया पूछें। बैंक के grievance portal पर नंबर बदलने के मामले में शाखा जाने की सलाह है। उपलब्ध विकल्प और आवश्यकताओं की पुष्टि ${bank.customerCare} से भी करें।` },
    { q: 'BOI mobile number link या update online कैसे करें?', a: 'पढ़े गए BOI स्रोतों से खाते का मोबाइल नंबर online या ATM से बदलने का पूरा क्रम स्थापित नहीं होता। अपनी पात्रता और उपलब्ध विकल्प बैंक से पुष्टि करें; अन्य विकल्पों को असंभव नहीं कहा जा रहा है।' },
    { q: 'Mobile number registration के लिए क्या documents चाहिए?', a: 'फॉर्म और पहचान के लिए जरूरी दस्तावेज़ अपनी स्थिति के अनुसार BOI शाखा से पूछें। Aadhaar या PAN को हर मामले में अनिवार्य नहीं बताया जा रहा।' },
    { q: 'Mobile number registered है या नहीं कैसे check करें?', a: `अपने खाते में दर्ज नंबर और SMS या missed-call service की अलग स्थिति शाखा या customer care ${bank.customerCare} से जांचें। एक service का परिणाम दूसरी के activation का प्रमाण नहीं है।` },
    { q: 'Mobile number change करने में कितना समय लगता है?', a: `पढ़े गए BOI स्रोत में सभी अनुरोधों के लिए तय समय या SMS की गारंटी नहीं मिली। अपने अनुरोध का अपेक्षित समय और स्थिति शाखा या ${bank.customerCare} से पूछें।` },
    { q: 'क्या BOI mobile app registration और खाते का मोबाइल नंबर बदलना एक ही है?', a: 'नहीं। BOI का mobile banking पेज app onboarding बताता है; उससे खाते में नया मोबाइल नंबर जोड़ने या बदलने का तरीका साबित नहीं होता।' },
  ];
  return {
    description: 'बैंक ऑफ इंडिया (BOI) में mobile number registration या नंबर बदलने के लिए शाखा/customer care से प्रक्रिया पूछें। आधिकारिक स्रोत और जरूरी सावधानियाँ।',
    quickAnswer: `BOI खाते में मोबाइल नंबर जोड़ने या बदलने की प्रक्रिया शाखा या customer care ${bank.customerCare} से पूछें। BOI का grievance portal नंबर बदलने पर शाखा जाने को कहता है; यह दूसरे तरीकों को नकारता नहीं है।`,
    context: 'Bank of India के grievance portal में registered mobile बदलने के मामले में शाखा जाने को कहा गया है। यह निर्देश grievance communication के संदर्भ में है, सभी खातों के लिए अन्य चैनलों के बारे में निष्कर्ष नहीं।',
    steps,
    faqs,
    sources: [
      { href: 'https://grievances.bankofindia.bank.in:8443/OnlineGrievance.aspx', label: 'BOI grievance portal: registered mobile संबंधी नोट' },
      { href: 'https://bankofindia.bank.in/smart-banking/mobile-banking-payment', label: 'BOI: mobile banking app onboarding' },
      { href: bank.website, label: 'BOI official website' },
    ],
  };
}
