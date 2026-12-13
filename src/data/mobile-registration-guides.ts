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
  if (bank.slug === 'ippb') {
    // Official public sources verified 2026-12-13 (balcheck-final-b-20261213.json, item 18):
    // - https://ippbonline.bank.in/ (650 IPPB Branches & 1,36,000+ Post Office Customer Access Points)
    // - https://ippbonline.bank.in/web/ippb/doorstep-banking (Doorstep Banking via Postman / Gramin Dak Sevaks GDS — book via 155299 / 033-22029000 or ad-hoc request, T+2 to T+10, 11:00 AM–4:00 PM)
    // - https://ippbonline.bank.in/web/ippb/tnc/mb & IPPB Final Terms & Conditions 09.04.2026 (§4.16, §4.23: Mobile number can be updated/modified in an account once per quarter and thrice in a calendar year; for DGSB accounts primary mobile must match Aadhaar)
    // - https://ippbonline.bank.in/web/ippb/celc-service (Separate UIDAI Child Enrolment Lite Client CELC service for Aadhaar mobile update via selected Post Offices / Access Points & Postman / GDS at doorstep — Rs. 75 incl. taxes)
    // - https://ippbonline.bank.in/web/ippb/phone-banking1 & Revised VDC TnC 1.5 Dec 2025 (Toll-Free 155299, alternate 033-22029000, Virtual Debit Card toll-free 1800 8899 860, email contact@ippbonline.in)
    // Evidence limits:
    // - NO self-service online or mobile-app mobile number change for an IPPB bank account published on ippbonline.bank.in (updates are assisted via Branch / Post Office Access Point / Doorstep Banking).
    // - Baseline drift: banks.ts lists legacy 1800-425-8900 (verified:false) & ippbonline.com; live ippbonline.bank.in publishes 155299 / 033-22029000 (and 1800 8899 860 in VDC T&C).
    const steps = [
      {
        name: 'IPPB शाखा (650 शाखाएँ) या 1,36,000+ Post Office Customer Access Points पर जाएँ',
        text: 'आधिकारिक ippbonline.bank.in के अनुसार IPPB बैंक खाते का मोबाइल नंबर अपडेट कराने के लिए अपनी नजदीकी IPPB शाखा या 1,36,000+ Post Office Customer Access Points में से किसी भी केंद्र पर सहायता लें।',
      },
      {
        name: 'Doorstep Banking (Postman / GDS) बुक करें — T&C §4.16 व §4.23 सीमा ध्यान रखें',
        text: 'ippbonline.bank.in/web/ippb/doorstep-banking के अनुसार Postman या Gramin Dak Sevak (GDS) से घर पर सेवा (Doorstep Banking) के लिए 155299 / 033-22029000 पर कॉल कर या ad-hoc अनुरोध से स्लॉट (T+2 से T+10, सुबह 11:00 से शाम 4:00 बजे) बुक किया जा सकता है। IPPB T&C (§4.16, §4.23) के अनुसार खाते में मोबाइल नंबर तिमाही में एक बार (once per quarter) और कैलेंडर वर्ष में अधिकतम तीन बार (thrice in a calendar year) ही अपडेट किया जा सकता है; DGSB खातों में प्राथमिक मोबाइल नंबर आधार से मेल खाना आवश्यक है।',
      },
      {
        name: 'अलग सेवा: UIDAI CELC के ज़रिए Aadhaar में मोबाइल अपडेट (शुल्क ₹75)',
        text: 'यदि आपको अपने IPPB बैंक खाते के बजाय UIDAI Aadhaar कार्ड में मोबाइल नंबर अपडेट कराना है, तो ippbonline.bank.in/web/ippb/celc-service के अनुसार चुनिंदा पोस्ट ऑफिस / Access Points और Postman / GDS के माध्यम से UIDAI Child Enrolment Lite Client (CELC) सेवा उपलब्ध है जिसका शुल्क ₹75 (लागू कर सहित) है। ध्यान दें कि Aadhaar मोबाइल अपडेट और IPPB बैंक खाता मोबाइल अपडेट दो अलग प्रक्रियाएँ हैं।',
      },
    ];
    const faqs = [
      {
        q: 'India Post Payments Bank (IPPB) खाते में मोबाइल नंबर कैसे अपडेट करें?',
        a: 'आधिकारिक ippbonline.bank.in के अनुसार आप 650 IPPB शाखाओं, 1,36,000+ Post Office Customer Access Points या Postman/GDS के माध्यम से Doorstep Banking (बुकिंग: 155299 / 033-22029000, T+2 से T+10, 11:00 AM–4:00 PM) द्वारा अपने IPPB खाते का मोबाइल नंबर अपडेट करा सकते हैं।',
      },
      {
        q: 'क्या IPPB बैंक खाते का मोबाइल नंबर ऐप या वेबसाइट से खुद ऑनलाइन बदला जा सकता है?',
        a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक ippbonline.bank.in पेजों पर IPPB बैंक खाते के मोबाइल नंबर को खुद ऑनलाइन या मोबाइल ऐप से बदलने की कोई self-service प्रक्रिया प्रकाशित नहीं है — अपडेट शाखा, पोस्ट ऑफिस Access Point या Doorstep Banking के माध्यम से सहायता प्राप्त (assisted) होता है।',
      },
      {
        q: 'IPPB खाते में मोबाइल नंबर कितनी बार बदला जा सकता है (T&C §4.16 व §4.23)?',
        a: 'आधिकारिक IPPB Terms & Conditions (tnc/mb व 09.04.2026 फाइनल T&C PDF §4.16, §4.23) के अनुसार खाते में मोबाइल नंबर एक तिमाही में एक बार (once per quarter) और एक कैलेंडर वर्ष में अधिकतम तीन बार (thrice in a calendar year) बदला जा सकता है। DGSB खातों में प्राथमिक मोबाइल नंबर आधार से मेल खाना चाहिए।',
      },
      {
        q: 'IPPB की UIDAI CELC Aadhaar मोबाइल अपडेट सेवा और बैंक खाता मोबाइल अपडेट में क्या अंतर है?',
        a: 'ippbonline.bank.in/web/ippb/celc-service के तहत चुनिंदा पोस्ट ऑफिस व Postman/GDS के ज़रिए UIDAI CELC सेवा आपके Aadhaar रिकॉर्ड में मोबाइल नंबर अपडेट करती है (शुल्क: ₹75 लागू कर सहित)। यह आपके IPPB बैंक खाते के पंजीकृत मोबाइल नंबर अपडेट से अलग सेवा है।',
      },
      {
        q: 'IPPB का वर्तमान आधिकारिक कस्टमर केयर नंबर क्या है (155299 बनाम 1800-425-8900)?',
        a: 'लाइव ippbonline.bank.in पर आधिकारिक टोल-फ्री हेल्पलाइन 155299, वैकल्पिक फोन 033-22029000, Virtual Debit Card टोल-फ्री 1800 8899 860 और ईमेल contact@ippbonline.in प्रकाशित हैं। हमारे पुराने अपुष्ट डेटासेट में दर्ज 1800-425-8900 और ippbonline.com के बजाय लाइव ippbonline.bank.in और 155299 उपयोग करें।',
      },
    ];
    return {
      description:
        'IPPB (ippbonline.bank.in) मोबाइल नंबर अपडेट: शाखा, 1.36L+ Post Office Access Points व Doorstep Banking (T&C §4.23: 1/तिमाही, 3/वर्ष)। CELC Aadhaar ₹75; 155299।',
      quickAnswer:
        'India Post Payments Bank (IPPB, ippbonline.bank.in) खाते का मोबाइल नंबर 650 IPPB शाखाओं, 1,36,000+ post-office branch / Access Points या Postman/GDS के ज़रिए Doorstep Banking (155299 / 033-22029000) से अपडेट कराया जाता है — हम self-service online बदलाव का दावा नहीं करते। T&C (§4.16, §4.23) के अनुसार खाते में मोबाइल अपडेट तिमाही में 1 बार व वर्ष में 3 बार तक सीमित है। अलग UIDAI CELC Aadhaar मोबाइल अपडेट का शुल्क ₹75 है।',
      context:
        'India Post Payments Bank (IPPB) एक payments bank है जिसका वर्तमान आधिकारिक डोमेन https://ippbonline.bank.in/ है (650 IPPB शाखाएँ और 1,36,000+ Post Office Customer Access Points)। बैंक खाते का मोबाइल अपडेट (T&C §4.16 व §4.23) और UIDAI CELC के ज़रिए Aadhaar में मोबाइल अपडेट (₹75) दो अलग सेवाएँ हैं। स्रोत जांचे गए: 2026-12-13।',
      steps,
      faqs,
      benefits: [
        '650 IPPB शाखाओं और 1,36,000+ Post Office Access Points के अलावा Postman / GDS से Doorstep Banking (T+2 से T+10, 11:00 AM–4:00 PM) उपलब्ध है।',
        'IPPB T&C (§4.16, §4.23) के अनुसार मोबाइल नंबर तिमाही में 1 बार व कैलेंडर वर्ष में अधिकतम 3 बार अपडेट किया जा सकता है; DGSB खातों में प्राथमिक नंबर आधार से मेल खाना चाहिए।',
        'अलग UIDAI CELC सेवा (₹75 कर सहित) के माध्यम से चुनिंदा पोस्ट ऑफिस व Postman/GDS द्वारा Aadhaar में मोबाइल अपडेट भी कराया जा सकता है।',
      ],
      evidenceDisclosure:
        'ippbonline.bank.in पर IPPB बैंक खाते का मोबाइल नंबर खुद ऑनलाइन या मोबाइल ऐप से बदलने की कोई self-service प्रक्रिया प्रकाशित नहीं है (अपडेट शाखा / Access Point / Doorstep Banking से सहायता प्राप्त होता है)। डेटासेट नोट: हमारे पुराने अपुष्ट रिकॉर्ड में 1800-425-8900 और ippbonline.com दर्ज हैं, जबकि लाइव ippbonline.bank.in पर 155299, 033-22029000 और Virtual Debit Card हेतु 1800 8899 860 प्रकाशित हैं। OTP, PIN या पासवर्ड किसी से साझा न करें।',
      supportCard: {
        heading: '🎧 आधिकारिक India Post Payments Bank (IPPB) संपर्क (ippbonline.bank.in)',
        primaryPhone: '155299',
        note: 'टोल-फ्री हेल्पलाइन: 155299 · वैकल्पिक फोन: 033-22029000 · Virtual Debit Card टोल-फ्री: 1800 8899 860 · ईमेल: contact@ippbonline.in। (नोट: डेटासेट का पुराना अपुष्ट नंबर 1800-425-8900 लाइव ippbonline.bank.in पर प्रकाशित नहीं है।)',
      },
      evidenceScope: 'IPPB phone number record',
      sources: [
        { href: 'https://ippbonline.bank.in/', label: 'IPPB: आधिकारिक वेबसाइट (650 शाखाएँ व 1,36,000+ Post Office Access Points)' },
        { href: 'https://ippbonline.bank.in/web/ippb/doorstep-banking', label: 'IPPB: Doorstep Banking (Postman/GDS, T+2 से T+10, 11:00 AM–4:00 PM)' },
        { href: 'https://ippbonline.bank.in/web/ippb/tnc/mb', label: 'IPPB: Mobile Banking व Account T&C (§4.16 व §4.23 अपडेट सीमा)' },
        { href: 'https://ippbonline.bank.in/web/ippb/celc-service', label: 'IPPB: UIDAI CELC Aadhaar मोबाइल अपडेट सेवा (₹75 कर सहित)' },
        { href: 'https://ippbonline.bank.in/web/ippb/phone-banking1', label: 'IPPB: Phone Banking व संपर्क (155299 / 033-22029000)' },
        { href: 'https://ippbonline.bank.in/documents/31498/28894360/IPPB+Final+Terms++Conditions_09042026.pdf/2a2acf44-87c3-5c69-43a4-aae9122ad940?t=1775835306090', label: 'IPPB: Final Terms & Conditions PDF (09.04.2026 — §4.16, §4.23)' },
        { href: 'https://ippbonline.bank.in/documents/31498/62730028/Final+--+Revised+VDC+TnC+-+1.5+--+December+2025.pdf/e6f28279-c504-d84e-7bb9-fe09cfb886ca?t=1766752664569', label: 'IPPB: Revised Virtual Debit Card T&C v1.5 PDF (1800 8899 860)' },
      ],
    };
  }

  if (bank.slug === 'idbi') {
    // Official public sources verified 2026-12-13 (balcheck-final-c-20261213.json, item 19):
    // - https://www.idbi.bank.in/how-do-i.aspx, idbi-bank-mobile-banking-faq.aspx, credit-card-faq.aspx
    //   (Resident/General: Visit nearest IDBI Bank branch, submit Miscellaneous Request Form with latest mobile bill [postpaid] or copy of identity proof [prepaid]; also required before re-activating Go Mobile+)
    // - https://www.idbi.bank.in/pdf/Insta-Request-Internet.pdf
    //   (NRI Customers Only: NRI Insta Online Service Request at https://nri.idbibank.co.in/instaonline/nricustomer with Customer ID + OTP + upload signed Request Form & self-attested ID proof PDF max 5 MB)
    // - https://www.idbi.bank.in/pdf/Mobile-banking-manual.pdf
    //   (Go Mobile+ / SMS 'MBREG <Cust ID>' to 9560853000 / ATM / Net Banking register Mobile Banking on an ALREADY-REGISTERED mobile number only; do NOT change account mobile number)
    // - https://www.idbi.bank.in/idbi-bank-customer-care-services.aspx
    //   (Phone Banking IVR 1800-209-4324 / 022-67719100 supports Email ID & PAN updation only, NOT mobile number change; 24x7 Toll-Free 1800-209-4324 / 1800-22-1070, overseas +91-22-67719100, card block 1800-22-6999 / SMS 5676777, Missed Call Green PIN 18008431144, email customercare@idbi.co.in)
    // Evidence limits:
    // - NO ATM-based, Retail Internet Banking-based, or Go Mobile+ self-service facility published for changing a resident customer's registered account mobile number.
    // - Baseline drift: banks.ts stores customerCare='1800-209-4321' (vs live 1800-209-4324 / 1800-22-1070), missedCall='18008431122' (not found on idbi.bank.in; 18008431144 is Missed Call Green PIN), website='https://www.idbibank.in' (vs live https://www.idbi.bank.in).
    const steps = [
      {
        name: 'निवासी ग्राहक (Resident): नजदीकी IDBI Bank शाखा में Miscellaneous Request Form जमा करें',
        text: 'आधिकारिक idbi.bank.in/how-do-i.aspx, mobile-banking-faq.aspx और credit-card-faq.aspx के अनुसार किसी भी नजदीकी IDBI Bank शाखा में जाकर भरा हुआ "Miscellaneous Request Form" जमा करें और साथ में नवीनतम मोबाइल बिल (postpaid) या पहचान प्रमाण की प्रति (prepaid) लेकर जाएँ। मोबाइल नंबर बदलने के बाद Go Mobile+ को पुनः सक्रिय करने से पहले भी शाखा अपडेट आवश्यक है।',
      },
      {
        name: 'केवल NRI ग्राहकों के लिए: NRI Insta Online पोर्टल से ऑनलाइन अनुरोध',
        text: 'आधिकारिक idbi.bank.in/pdf/Insta-Request-Internet.pdf के अनुसार NRI ग्राहक https://nri.idbibank.co.in/instaonline/nricustomer पर Customer ID व OTP से प्रमाणित कर हस्ताक्षरित Request Form और स्व-सत्यापित पहचान प्रमाण (PDF, अधिकतम 5 MB) अपलोड करके मोबाइल नंबर / ईमेल अपडेट अनुरोध जमा कर सकते हैं।',
      },
      {
        name: 'Go Mobile+ / MBREG SMS (9560853000) व Phone Banking IVR का अंतर समझें',
        text: 'Net Banking, ATM, SMS ("MBREG <Cust ID>" → 9560853000) और Channel Registration Form केवल पहले से पंजीकृत मोबाइल नंबर पर Go Mobile+ (Mobile Banking) सक्रिय करते हैं — इनसे खाते का मोबाइल नंबर नहीं बदलता। इसी प्रकार Phone Banking IVR (1800-209-4324 / 022-67719100) केवल Email ID और PAN अपडेट करता है, मोबाइल नंबर नहीं।',
      },
    ];
    const faqs = [
      {
        q: 'IDBI Bank में निवासी (Resident) ग्राहक अपना मोबाइल नंबर कैसे रजिस्टर या बदलें?',
        a: 'आधिकारिक idbi.bank.in/how-do-i.aspx के अनुसार नजदीकी IDBI Bank शाखा में जाकर "Miscellaneous Request Form" जमा करें और पोस्टपेड के लिए नवीनतम मोबाइल बिल या प्रीपेड के लिए पहचान प्रमाण (identity proof) की प्रति साथ रखें।',
      },
      {
        q: 'क्या IDBI Bank के निवासी ग्राहक ATM, Internet Banking या Go Mobile+ से खुद मोबाइल नंबर बदल सकते हैं?',
        a: 'नहीं। 2026-12-13 को जांचे गए idbi.bank.in पेजों पर निवासी ग्राहकों के लिए ATM, Retail Internet Banking या Go Mobile+ से खाते का मोबाइल नंबर बदलने की कोई self-service सुविधा प्रकाशित नहीं है। ऑनलाइन NRI Insta Online (nri.idbibank.co.in/instaonline/nricustomer) केवल NRI ग्राहकों के लिए है।',
      },
      {
        q: 'क्या 9560853000 पर "MBREG <Cust ID>" SMS भेजने या Phone Banking (1800-209-4324) से मोबाइल नंबर बदलता है?',
        a: 'नहीं। idbi.bank.in/pdf/Mobile-banking-manual.pdf के अनुसार "MBREG <Cust ID>" (9560853000), ATM या Net Banking केवल पहले से पंजीकृत मोबाइल नंबर पर Go Mobile+ सक्रिय करते हैं। वहीं Phone Banking IVR (1800-209-4324 / 022-67719100) केवल Email ID और PAN अपडेट करता है, मोबाइल नंबर नहीं।',
      },
      {
        q: 'NRI ग्राहक IDBI Bank में ऑनलाइन मोबाइल नंबर अपडेट कैसे करें?',
        a: 'idbi.bank.in/pdf/Insta-Request-Internet.pdf के अनुसार NRI ग्राहक https://nri.idbibank.co.in/instaonline/nricustomer पर Customer ID + OTP से लॉगिन करके हस्ताक्षरित Request Form और स्व-सत्यापित पहचान प्रमाण (PDF, अधिकतम 5 MB) अपलोड कर सकते हैं।',
      },
      {
        q: 'IDBI Bank के वर्तमान लाइव कस्टमर केयर और कार्ड ब्लॉकिंग नंबर क्या हैं?',
        a: 'लाइव www.idbi.bank.in पर 24×7 टोल-फ्री 1800-209-4324 व 1800-22-1070, गैर-टोल-फ्री/विदेश +91-22-67719100, डेबिट/क्रेडिट कार्ड ब्लॉकिंग 1800-22-6999 (SMS: 5676777), Missed Call Green PIN 18008431144 और ईमेल customercare@idbi.co.in प्रकाशित हैं (डेटासेट के पुराने नंबर 1800-209-4321 व 18008431122 लाइव idbi.bank.in पर नहीं मिले)।',
      },
    ];
    return {
      description:
        'IDBI Bank (idbi.bank.in) मोबाइल नंबर अपडेट: निवासी हेतु शाखा Miscellaneous Request Form, NRI हेतु Insta Online। 1800-209-4324 / 1800-22-1070; ATM/Go Mobile+ बदलाव नहीं।',
      quickAnswer:
        'IDBI Bank (आधिकारिक पोर्टल https://www.idbi.bank.in) में निवासी (Resident) ग्राहकों के लिए मोबाइल नंबर अपडेट करने का सत्यापित तरीका नजदीकी IDBI शाखा में Miscellaneous Request Form जमा करना है (नवीनतम पोस्टपेड बिल या प्रीपेड हेतु पहचान प्रमाण सहित)। NRI ग्राहक NRI Insta Online पोर्टल (nri.idbibank.co.in/instaonline/nricustomer) से ऑनलाइन अनुरोध कर सकते हैं। ATM, Net Banking, Go Mobile+ / MBREG SMS (9560853000) केवल मौजूदा नंबर पर Mobile Banking रजिस्टर करते हैं, और Phone Banking (1800-209-4324) केवल Email/PAN अपडेट करता है।',
      context:
        'IDBI Bank की वर्तमान आधिकारिक वेबसाइट https://www.idbi.bank.in है। बैंक के how-do-i.aspx, Mobile Banking FAQ और NRI Insta Request PDF में खाते का मोबाइल नंबर बदलने और Go Mobile+ पंजीकरण के बीच स्पष्ट अंतर बताया गया है। स्रोत जांचे गए: 2026-12-13।',
      steps,
      faqs,
      benefits: [
        'निवासी ग्राहक किसी भी नजदीकी IDBI Bank शाखा में Miscellaneous Request Form देकर मोबाइल नंबर अपडेट करा सकते हैं।',
        'NRI ग्राहकों के लिए https://nri.idbibank.co.in/instaonline/nricustomer पर Customer ID + OTP और PDF अपलोड (अधिकतम 5 MB) से ऑनलाइन अनुरोध उपलब्ध है।',
        'खाते का मोबाइल नंबर अपडेट होने के बाद Go Mobile+ ऐप, SMS (MBREG → 9560853000) और Phone Banking सेवाएँ सुरक्षित रूप से सक्रिय की जा सकती हैं।',
      ],
      evidenceDisclosure:
        'www.idbi.bank.in पर निवासी (Resident) ग्राहकों के लिए ATM, Retail Internet Banking या Go Mobile+ से खुद मोबाइल नंबर बदलने की कोई self-service सुविधा प्रकाशित नहीं है; Phone Banking IVR केवल Email ID व PAN अपडेट करता है। डेटासेट नोट: हमारे पुराने रिकॉर्ड में customerCare=1800-209-4321, missedCall=18008431122 और पुराना डोमेन idbibank.in दर्ज हैं, जबकि लाइव idbi.bank.in पर टोल-फ्री 1800-209-4324 / 1800-22-1070 और Missed Call Green PIN 18008431144 प्रकाशित हैं। OTP, PIN या पासवर्ड किसी से साझा न करें।',
      supportCard: {
        heading: '🎧 आधिकारिक IDBI Bank संपर्क (www.idbi.bank.in)',
        primaryPhone: '1800-209-4324',
        note: '24×7 टोल-फ्री: 1800-209-4324, 1800-22-1070 · गैर-टोल-फ्री / विदेश: +91-22-67719100 · कार्ड ब्लॉक: 1800-22-6999 (SMS: 5676777) · ईमेल: customercare@idbi.co.in। (नोट: डेटासेट का पुराना 1800-209-4321 लाइव idbi.bank.in पर प्रकाशित नहीं है।)',
      },
      evidenceScope: 'IDBI Bank phone number record',
      sources: [
        { href: 'https://www.idbi.bank.in/how-do-i.aspx', label: 'IDBI Bank: How Do I (शाखा Miscellaneous Request Form व Phone Banking Email/PAN सीमा)' },
        { href: 'https://www.idbi.bank.in/idbi-bank-mobile-banking-faq.aspx', label: 'IDBI Bank: Mobile Banking (Go Mobile+) FAQ' },
        { href: 'https://www.idbi.bank.in/credit-card-faq.aspx', label: 'IDBI Bank: Credit Card FAQ (मोबाइल नंबर अपडेट)' },
        { href: 'https://www.idbi.bank.in/pdf/Insta-Request-Internet.pdf', label: 'IDBI Bank: NRI Insta Online Request PDF (nri.idbibank.co.in)' },
        { href: 'https://www.idbi.bank.in/pdf/Mobile-banking-manual.pdf', label: 'IDBI Bank: Mobile Banking Manual PDF (MBREG → 9560853000)' },
        { href: 'https://www.idbi.bank.in/idbi-bank-customer-care-services.aspx', label: 'IDBI Bank: Customer Care Services (1800-209-4324, 1800-22-1070, 022-67719100)' },
      ],
    };
  }

  if (bank.slug === 'haryana-gramin') {
    // Official public sources verified 2026-12-13 (balcheck-final-a-20261213.json):
    // - https://hgb.bank.in/e-services/sms-banking (Branch visit with valid KYC documents to register/change mobile number; SMS Banking on +91-8750711119 requires no separate registration once registered, Circular No. 01/2023 dated 03.01.2023)
    // - https://hgb.bank.in/e-services/whatsapp-banking (WhatsApp Banking on +91-8750711119 requires no separate registration, Circular No. 21/2024 dated 28.11.2024)
    // - https://hgb.bank.in/e-services/mobile-banking
    // - https://hgb.bank.in/contact & https://hgb.bank.in/grievance (Nodal Officer Sh. Sameer Chaudhary, Customer Service Division; HGB House, Plot No. 1, Sector 3, Rohtak-124001, Haryana; hgbcomplaints@hgb.bank.in)
    // - https://hgb.bank.in/ (24/7 Toll-free Helpline 1800 180 7777)
    // Evidence limits:
    // - No online, Internet Banking, Mobile App, or ATM self-service mobile number registration/update channel published on hgb.bank.in.
    // - No downloadable mobile-number-update PDF form URL published on hgb.bank.in.
    // - No exact turnaround time (TAT) published for mobile number update.
    const steps = [
      {
        name: 'वैध KYC दस्तावेज़ों के साथ नजदीकी Haryana Gramin Bank शाखा जाएँ',
        text: 'आधिकारिक hgb.bank.in/e-services/sms-banking के अनुसार मोबाइल नंबर पंजीकृत करने या बदलने के लिए वैध KYC दस्तावेज़ों के साथ अपनी नजदीकी Haryana Gramin Bank (पूर्व Sarva Haryana Gramin Bank / SHGB) शाखा जाएँ; आवेदन शाखा में ही पूरा किया जाता है।',
      },
      {
        name: 'पंजीकरण के बाद SMS व WhatsApp Banking स्वतः उपलब्ध (+91-8750711119)',
        text: 'Circular No. 01/2023 (03.01.2023) और Circular No. 21/2024 (28.11.2024) के अनुसार खाते में मोबाइल नंबर पंजीकृत होने के बाद +91-8750711119 पर SMS Banking और WhatsApp Banking के लिए अलग से पंजीकरण की आवश्यकता नहीं होती।',
      },
      {
        name: 'सहायता या शिकायत के लिए आधिकारिक हेल्पलाइन व नोडल अधिकारी से संपर्क करें',
        text: 'सहायता के लिए 24/7 टोल-फ्री हेल्पलाइन 1800 180 7777 पर कॉल करें। शिकायत के लिए hgbcomplaints@hgb.bank.in या नोडल अधिकारी Sh. Sameer Chaudhary (Customer Service Division, HGB House, Plot No. 1, Sector 3, Rohtak-124001, Haryana) से संपर्क किया जा सकता है।',
      },
    ];
    const faqs = [
      {
        q: 'Haryana Gramin Bank (SHGB) में मोबाइल नंबर कैसे रजिस्टर या बदलें?',
        a: 'आधिकारिक hgb.bank.in/e-services/sms-banking के अनुसार मोबाइल नंबर पंजीकृत करने या बदलने के लिए वैध KYC दस्तावेज़ों के साथ अपनी नजदीकी Haryana Gramin Bank शाखा जाएँ; आवेदन शाखा में पूरा किया जाता है।',
      },
      {
        q: 'क्या Haryana Gramin Bank (SHGB) में ऑनलाइन, ऐप या ATM से मोबाइल नंबर बदला जा सकता है?',
        a: '2026-12-13 को जांचे गए आधिकारिक hgb.bank.in पेजों पर कोई ऑनलाइन, Internet Banking, Mobile App या ATM self-service मोबाइल नंबर पंजीकरण/बदलाव चैनल प्रकाशित नहीं है।',
      },
      {
        q: 'मोबाइल नंबर पंजीकृत होने के बाद SHGB SMS और WhatsApp Banking कैसे शुरू होती हैं?',
        a: 'hgb.bank.in/e-services/sms-banking (Circular No. 01/2023, दिनांक 03.01.2023) और /e-services/whatsapp-banking (Circular No. 21/2024, दिनांक 28.11.2024) के अनुसार खाते में मोबाइल नंबर पंजीकृत होने के बाद +91-8750711119 पर SMS Banking व WhatsApp Banking के लिए अलग से पंजीकरण नहीं करना पड़ता।',
      },
      {
        q: 'क्या hgb.bank.in पर मोबाइल नंबर अपडेट का डाउनलोड PDF फॉर्म या तय समय-सीमा (TAT) प्रकाशित है?',
        a: 'नहीं। hgb.bank.in पर कोई डाउनलोड योग्य mobile-number-update PDF फॉर्म URL या अपडेट पूरा होने का सटीक समय (TAT) प्रकाशित नहीं है। इसकी पुष्टि अपनी शाखा या 1800 180 7777 से करें।',
      },
      {
        q: 'Haryana Gramin Bank (SHGB) के आधिकारिक हेल्पलाइन और नोडल अधिकारी संपर्क क्या हैं?',
        a: 'hgb.bank.in पर 24/7 टोल-फ्री हेल्पलाइन 1800 180 7777 है। शिकायत निवारण के लिए ईमेल hgbcomplaints@hgb.bank.in और नोडल अधिकारी Sh. Sameer Chaudhary (Customer Service Division, HGB House, Plot No. 1, Sector 3, Rohtak-124001, Haryana) प्रकाशित हैं।',
      },
    ];
    return {
      description: 'हरियाणा ग्रामीण बैंक (SHGB, hgb.bank.in) मोबाइल नंबर रजिस्ट्रेशन: वैध KYC संग शाखा विज़िट। SMS/WhatsApp +91-8750711119; हेल्पलाइन 1800 180 7777।',
      quickAnswer: 'Haryana Gramin Bank (पूर्व Sarva Haryana Gramin Bank / SHGB, hgb.bank.in) में मोबाइल नंबर जोड़ने या बदलने के लिए वैध KYC दस्तावेज़ों के साथ अपनी नजदीकी शाखा जाना होता है। खाते में मोबाइल पंजीकृत होने पर +91-8750711119 पर SMS Banking (Circular 01/2023) और WhatsApp Banking (Circular 21/2024) बिना अलग पंजीकरण उपलब्ध हैं। ऑनलाइन/ऐप/ATM self-service चैनल प्रकाशित नहीं है। हेल्पलाइन: 1800 180 7777।',
      context: 'Haryana Gramin Bank (पूर्व Sarva Haryana Gramin Bank / SHGB) एक regional rural bank है जिसका आधिकारिक डोमेन https://hgb.bank.in और प्रधान कार्यालय HGB House, Plot No. 1, Sector 3, Rohtak-124001, Haryana है। नोडल अधिकारी: Sh. Sameer Chaudhary (Customer Service Division, hgbcomplaints@hgb.bank.in)। स्रोत जांचे गए: 2026-12-13।',
      steps,
      faqs,
      benefits: [
        'Circular No. 01/2023 (03.01.2023) के अनुसार खाते में मोबाइल पंजीकृत होते ही +91-8750711119 पर SMS Banking बिना अलग पंजीकरण उपलब्ध होती है।',
        'Circular No. 21/2024 (28.11.2024) के अनुसार +91-8750711119 पर WhatsApp Banking के लिए भी अलग पंजीकरण आवश्यक नहीं है।',
        'आधिकारिक मोबाइल बैंकिंग (hgb.bank.in/e-services/mobile-banking) व खाता अलर्ट के लिए खाते में सही मोबाइल नंबर आवश्यक है।',
      ],
      evidenceDisclosure: 'hgb.bank.in पर कोई ऑनलाइन, Internet Banking, Mobile App या ATM self-service मोबाइल नंबर पंजीकरण/बदलाव माध्यम, डाउनलोड योग्य mobile-number-update PDF फॉर्म URL और सटीक turnaround time (TAT) प्रकाशित नहीं है। OTP, PIN या पासवर्ड किसी से साझा न करें।',
      supportCard: {
        heading: '🎧 आधिकारिक Haryana Gramin Bank (SHGB) संपर्क (hgb.bank.in/contact)',
        primaryPhone: '1800-180-7777',
        note: '24/7 टोल-फ्री हेल्पलाइन: 1800 180 7777 · शिकायत ईमेल: hgbcomplaints@hgb.bank.in · नोडल अधिकारी: Sh. Sameer Chaudhary (Customer Service Division), HGB House, Plot No. 1, Sector 3, Rohtak-124001, Haryana · SMS/WhatsApp Banking: +91-8750711119।',
      },
      evidenceScope: 'SHGB phone number record',
      sources: [
        { href: 'https://hgb.bank.in/e-services/sms-banking', label: 'HGB: SMS Banking (शाखा में KYC संग मोबाइल अपडेट व +91-8750711119, Circular 01/2023)' },
        { href: 'https://hgb.bank.in/e-services/whatsapp-banking', label: 'HGB: WhatsApp Banking (+91-8750711119, Circular 21/2024)' },
        { href: 'https://hgb.bank.in/e-services/mobile-banking', label: 'HGB: Mobile Banking सेवाएँ' },
        { href: 'https://hgb.bank.in/contact', label: 'HGB: Contact Us (HGB House Rohtak व संपर्क विवरण)' },
        { href: 'https://hgb.bank.in/grievance', label: 'HGB: Grievance Redressal व Nodal Officer (hgbcomplaints@hgb.bank.in)' },
        { href: 'https://hgb.bank.in/', label: 'HGB: आधिकारिक वेबसाइट (24/7 टोल-फ्री 1800 180 7777)' },
      ],
    };
  }

  if (bank.slug === 'jk-bank') {
    // Official public sources verified 2026-12-13 (balcheck-final-a-20261213.json):
    // - https://www.jkb.bank.in/internet-banking ("Visit our nearest Branch today to update your mobile number and/or email.")
    // - https://jkb.bank.in/transactions/services/debit-cards ("In case OTP is not received, kindly contact your Branch to register/update current mobile number.")
    // - https://jkb.bank.in/mobile-banking (mPay Delight+ lists 'Email Update' under Additional Services Available, NOT mobile number update; registration requires SIM matching bank record)
    // - https://jkb.bank.in/contactUs (Toll-free 1800 890 2122, email jkbcustomercare@jkbmail.com, ATM helpdesk +91-194-2713333)
    // Evidence limits:
    // - No ATM self-service mobile number registration/update published on jkb.bank.in.
    // - No mPay Delight+ App or Internet Banking self-service mobile number update published on jkb.bank.in.
    // - No downloadable mobile-number-update PDF form URL or turnaround time (TAT) published on jkb.bank.in.
    const steps = [
      {
        name: 'नजदीकी J&K Bank शाखा में जाकर मोबाइल नंबर पंजीकृत या अपडेट कराएँ',
        text: 'आधिकारिक www.jkb.bank.in/internet-banking स्पष्ट निर्देश देता है: "Visit our nearest Branch today to update your mobile number and/or email." और jkb.bank.in/transactions/services/debit-cards भी OTP न मिलने पर वर्तमान मोबाइल नंबर पंजीकृत/अपडेट कराने के लिए अपनी शाखा से संपर्क करने को कहता है।',
      },
      {
        name: 'mPay Delight+ व Internet Banking की सीमा समझें',
        text: 'jkb.bank.in/mobile-banking के अनुसार mPay Delight+ ऐप में Additional Services के अंतर्गत "Email Update" सूचीबद्ध है, लेकिन मोबाइल नंबर बदलाव सूचीबद्ध नहीं है — ऐप पंजीकरण के लिए भी बैंक रिकॉर्ड से मेल खाने वाला SIM आवश्यक है।',
      },
      {
        name: 'सहायता के लिए आधिकारिक J&K Bank टोल-फ्री व हेल्पडेस्क पर संपर्क करें',
        text: 'jkb.bank.in/contactUs पर आधिकारिक टोल-फ्री नंबर 1800 890 2122, ईमेल jkbcustomercare@jkbmail.com और ATM हेल्पडेस्क +91-194-2713333 प्रकाशित हैं। (नोट: पुराने डेटासेट में दर्ज 1800-1800-236 के बजाय लाइव jkb.bank.in/contactUs पर 1800 890 2122 प्रकाशित है।)',
      },
    ];
    const faqs = [
      {
        q: 'Jammu & Kashmir Bank (J&K Bank) में मोबाइल नंबर कैसे रजिस्टर या अपडेट करें?',
        a: 'आधिकारिक www.jkb.bank.in/internet-banking ("Visit our nearest Branch today to update your mobile number and/or email.") और jkb.bank.in/transactions/services/debit-cards के अनुसार मोबाइल नंबर पंजीकृत या अपडेट कराने के लिए अपनी नजदीकी J&K Bank शाखा से संपर्क करना होता है।',
      },
      {
        q: 'क्या mPay Delight+ ऐप, Internet Banking या ATM से J&K Bank का मोबाइल नंबर बदला जा सकता है?',
        a: 'नहीं। jkb.bank.in/mobile-banking के अनुसार mPay Delight+ में "Email Update" सूचीबद्ध है लेकिन मोबाइल नंबर अपडेट नहीं है (और पंजीकरण के लिए पहले से दर्ज SIM आवश्यक है)। लाइव jkb.bank.in पर ATM या Internet Banking से self-service मोबाइल नंबर अपडेट प्रकाशित नहीं है।',
      },
      {
        q: 'क्या jkb.bank.in पर मोबाइल नंबर अपडेट का PDF फॉर्म या turnaround time (TAT) प्रकाशित है?',
        a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक jkb.bank.in पेजों पर कोई डाउनलोड योग्य mobile-number-update PDF फॉर्म URL या सटीक turnaround time (TAT) प्रकाशित नहीं है। आवश्यक दस्तावेज़ व समय अपनी शाखा से पुष्टि करें।',
      },
      {
        q: 'J&K Bank का आधिकारिक कस्टमर केयर नंबर, ईमेल और वेबसाइट क्या है?',
        a: 'लाइव आधिकारिक डोमेन https://jkb.bank.in है। jkb.bank.in/contactUs पर टोल-फ्री हेल्पलाइन 1800 890 2122, ईमेल jkbcustomercare@jkbmail.com और ATM हेल्पडेस्क +91-194-2713333 प्रकाशित हैं।',
      },
      {
        q: 'डेबिट कार्ड या ऑनलाइन लेनदेन का OTP नहीं आ रहा हो तो क्या करें?',
        a: 'jkb.bank.in/transactions/services/debit-cards के अनुसार यदि OTP नहीं मिल रहा है, तो वर्तमान मोबाइल नंबर पंजीकृत/अपडेट कराने के लिए अपनी J&K Bank शाखा से संपर्क करें। कभी भी किसी को OTP या PIN साझा न करें।',
      },
    ];
    return {
      description: 'जेएंडके बैंक (J&K Bank, jkb.bank.in) मोबाइल नंबर रजिस्ट्रेशन: नजदीकी शाखा विज़िट। mPay Delight+/ATM self-service नहीं; टोल-फ्री 1800 890 2122।',
      quickAnswer: 'Jammu & Kashmir Bank (J&K Bank, आधिकारिक डोमेन https://jkb.bank.in) में खाते का मोबाइल नंबर पंजीकृत या बदलने का आधिकारिक प्रकाशित माध्यम नजदीकी शाखा (Branch Visit) है। mPay Delight+ ऐप केवल "Email Update" सूचीबद्ध करता है (मोबाइल अपडेट नहीं) और ATM/Internet Banking self-service अपडेट प्रकाशित नहीं है। आधिकारिक टोल-फ्री: 1800 890 2122।',
      context: 'Jammu & Kashmir Bank (J&K Bank) एक private sector bank है जिसकी वर्तमान आधिकारिक वेबसाइट https://jkb.bank.in है। jkb.bank.in/internet-banking और /debit-cards दोनों मोबाइल नंबर अपडेट के लिए नजदीकी शाखा जाने का निर्देश देते हैं। टोल-फ्री: 1800 890 2122, ईमेल: jkbcustomercare@jkbmail.com। स्रोत जांचे गए: 2026-12-13।',
      steps,
      faqs,
      benefits: [
        'jkb.bank.in/transactions/services/debit-cards के अनुसार डेबिट कार्ड व डिजिटल लेनदेन के OTP प्राप्त करने के लिए वर्तमान मोबाइल नंबर खाते में पंजीकृत होना आवश्यक है।',
        'jkb.bank.in/mobile-banking के अनुसार mPay Delight+ ऐप पंजीकरण के लिए बैंक रिकॉर्ड से मेल खाने वाला SIM अनिवार्य है।',
      ],
      evidenceDisclosure: 'jkb.bank.in पर ATM, mPay Delight+ ऐप या Internet Banking के माध्यम से self-service मोबाइल नंबर पंजीकरण/बदलाव, डाउनलोड योग्य mobile-number-update PDF फॉर्म URL और सटीक turnaround time (TAT) प्रकाशित नहीं है। OTP, PIN और पासवर्ड किसी से साझा न करें।',
      supportCard: {
        heading: '🎧 आधिकारिक J&K Bank संपर्क (jkb.bank.in/contactUs)',
        primaryPhone: '1800-890-2122',
        note: 'टोल-फ्री: 1800 890 2122 · ईमेल: jkbcustomercare@jkbmail.com · ATM हेल्पडेस्क: +91-194-2713333। (पुराने रिकॉर्ड में दर्ज 1800-1800-236 के बजाय लाइव jkb.bank.in/contactUs पर 1800 890 2122 प्रकाशित है।)',
      },
      evidenceScope: 'J&K Bank phone number record',
      sources: [
        { href: 'https://www.jkb.bank.in/internet-banking', label: 'J&K Bank: Internet Banking (मोबाइल/ईमेल अपडेट हेतु नजदीकी शाखा निर्देश)' },
        { href: 'https://jkb.bank.in/transactions/services/debit-cards', label: 'J&K Bank: Debit Cards (OTP न मिलने पर शाखा में मोबाइल पंजीकरण/अपडेट)' },
        { href: 'https://jkb.bank.in/mobile-banking', label: 'J&K Bank: mPay Delight+ Mobile Banking (केवल Email Update सूचीबद्ध)' },
        { href: 'https://jkb.bank.in/contactUs', label: 'J&K Bank: Contact Us (1800 890 2122, +91-194-2713333, jkbcustomercare@jkbmail.com)' },
      ],
    };
  }

  if (bank.slug === 'uttarakhand-gramin') {
    // Official public sources verified 2026-12-13 (balcheck-final-a-20261213.json):
    // - https://ukgb.bank.in/forms (Application Form, KYC-FORM, and RE-KYC-FORM PDFs; no online self-service mobile update portal)
    // - https://ukgb.bank.in/contact (Head Office: 8 (A), I.T. PARK, DEHRADUN, 248013 Uttarakhand, India; Tel 0135-2710660; info@ukgb.bank.in; ATM Toll-Free 1800-532-7444, 1800-833-1004, 1800-123-6230)
    // - https://ukgb.bank.in/services/missed-call-alerts (9212005002 free for all UKGB customers)
    // - https://ukgb.bank.in/services/sms-alerts (SMS Alert on every transaction)
    // - https://ukgb.bank.in/mobile-banking & https://ukgb.bank.in/services/internet-banking
    // Evidence limits:
    // - No online, Internet Banking, Mobile App, or ATM self-service mobile number registration/update channel on ukgb.bank.in.
    // - No dedicated step-by-step mobile number update instructions or dedicated mobile-update form on ukgb.bank.in.
    // - No exact turnaround time (TAT) or document checklist specifically for mobile number change published on ukgb.bank.in.
    const steps = [
      {
        name: 'UKGB शाखा से संपर्क करें व उपलब्ध फॉर्म (ukgb.bank.in/forms) देखें',
        text: 'आधिकारिक ukgb.bank.in पर कोई ऑनलाइन self-service मोबाइल नंबर अपडेट पोर्टल प्रकाशित नहीं है। ukgb.bank.in/forms पर सामान्य Application Form, KYC-FORM और RE-KYC-FORM PDF उपलब्ध हैं — मोबाइल नंबर पंजीकरण या बदलाव के लिए आवश्यक फॉर्म और दस्तावेज़ अपनी UKGB शाखा से पुष्टि करके जमा करें।',
      },
      {
        name: 'आधिकारिक संपर्क व ATM टोल-फ्री से जानकारी पुष्टि करें',
        text: 'ukgb.bank.in/contact पर Head Office फोन 0135-2710660, ईमेल info@ukgb.bank.in (पता: 8 (A), I.T. PARK, DEHRADUN, 248013 Uttarakhand, India) और ATM टोल-फ्री नंबर 1800-532-7444, 1800-833-1004 व 1800-123-6230 प्रकाशित हैं।',
      },
      {
        name: 'मोबाइल पंजीकृत होने के बाद Missed Call व SMS Alert सेवाएँ उपयोग करें',
        text: 'खाते में मोबाइल नंबर पंजीकृत होने के बाद आप ukgb.bank.in/services/missed-call-alerts के अनुसार 9212005002 पर मिस्ड कॉल अलर्ट और /services/sms-alerts के अनुसार लेनदेन SMS अलर्ट का उपयोग कर सकते हैं।',
      },
    ];
    const faqs = [
      {
        q: 'क्या Uttarakhand Gramin Bank (UKGB) में ऑनलाइन, ऐप या ATM से मोबाइल नंबर बदला जा सकता है?',
        a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक ukgb.bank.in पेजों (mobile-banking, services/internet-banking, forms) पर कोई ऑनलाइन, Internet Banking, Mobile App या ATM self-service मोबाइल नंबर पंजीकरण/बदलाव पोर्टल प्रकाशित नहीं है।',
      },
      {
        q: 'ukgb.bank.in/forms पर मोबाइल नंबर अपडेट के लिए कौन-से फॉर्म उपलब्ध हैं?',
        a: 'आधिकारिक ukgb.bank.in/forms पेज पर सामान्य Application Form, KYC-FORM और RE-KYC-FORM PDF प्रकाशित हैं। कोई अलग समर्पित mobile-number-update फॉर्म या चरण-दर-चरण निर्देश वेबसाइट पर प्रकाशित नहीं हैं — सही फॉर्म अपनी UKGB शाखा से पुष्टि करें।',
      },
      {
        q: 'UKGB में मोबाइल नंबर अपडेट होने का समय (TAT) और दस्तावेज़ सूची क्या है?',
        a: 'ukgb.bank.in पर मोबाइल नंबर बदलाव के लिए कोई सटीक turnaround time (TAT) या अलग दस्तावेज़ सूची प्रकाशित नहीं है। कृपया अनुरोध देते समय अपनी UKGB शाखा से अपेक्षित समय और जरूरी KYC दस्तावेज़ पूछ लें।',
      },
      {
        q: 'पंजीकृत मोबाइल नंबर से UKGB की कौन-सी सेवाएँ जुड़ती हैं?',
        a: 'आधिकारिक पेजों के अनुसार 9212005002 पर Missed Call Alerts (ukgb.bank.in/services/missed-call-alerts के अनुसार सभी UKGB ग्राहकों के लिए निःशुल्क) और हर लेनदेन पर SMS Alerts (/services/sms-alerts) पंजीकृत मोबाइल नंबर से जुड़ी सेवाएँ हैं।',
      },
      {
        q: 'Uttarakhand Gramin Bank (UKGB) का आधिकारिक संपर्क और हेल्पलाइन क्या है?',
        a: 'ukgb.bank.in/contact के अनुसार प्रधान कार्यालय 8 (A), I.T. PARK, DEHRADUN, 248013 Uttarakhand, India; फोन 0135-2710660; ईमेल info@ukgb.bank.in; तथा ATM टोल-फ्री नंबर 1800-532-7444, 1800-833-1004 और 1800-123-6230 हैं।',
      },
    ];
    return {
      description: 'उत्तराखंड ग्रामीण बैंक (UKGB, ukgb.bank.in) मोबाइल नंबर रजिस्ट्रेशन: ऑनलाइन self-service नहीं; /forms व शाखा से प्रक्रिया पुष्टि करें। 0135-2710660।',
      quickAnswer: 'Uttarakhand Gramin Bank (UKGB, https://ukgb.bank.in) पर कोई ऑनलाइन, Internet Banking, Mobile App या ATM self-service मोबाइल नंबर पंजीकरण/बदलाव पोर्टल प्रकाशित नहीं है। आधिकारिक /forms पेज पर सामान्य Application Form, KYC-FORM और RE-KYC-FORM PDF उपलब्ध हैं — मोबाइल नंबर जोड़ने/बदलने की प्रक्रिया अपनी UKGB शाखा से पूरी करें। संपर्क: 0135-2710660 / info@ukgb.bank.in (ATM टोल-फ्री: 1800-532-7444)।',
      context: 'Uttarakhand Gramin Bank (UKGB) एक regional rural bank है जिसका आधिकारिक पोर्टल https://ukgb.bank.in और प्रधान कार्यालय 8 (A), I.T. PARK, DEHRADUN, 248013 Uttarakhand, India है। संपर्क: 0135-2710660, info@ukgb.bank.in; ATM टोल-फ्री: 1800-532-7444 / 1800-833-1004 / 1800-123-6230। स्रोत जांचे गए: 2026-12-13।',
      steps,
      faqs,
      benefits: [
        'ukgb.bank.in/services/missed-call-alerts के अनुसार पंजीकृत मोबाइल से 9212005002 पर Missed Call Alerts सुविधा सभी UKGB ग्राहकों के लिए निःशुल्क प्रकाशित है।',
        'ukgb.bank.in/services/sms-alerts के अनुसार खाते के हर लेनदेन पर SMS Alert के लिए पंजीकृत मोबाइल आवश्यक है।',
        'UKGB Mobile Banking और OnlineUTGB Internet Banking के लिए खाते में सही मोबाइल नंबर जुड़ा होना आवश्यक है।',
      ],
      evidenceDisclosure: 'ukgb.bank.in पर कोई ऑनलाइन, Internet Banking, Mobile App या ATM self-service मोबाइल नंबर पंजीकरण/बदलाव चैनल, समर्पित चरण-दर-चरण निर्देश या अलग mobile-update फॉर्म, तथा सटीक turnaround time (TAT) या दस्तावेज़ सूची प्रकाशित नहीं है। OTP, PIN और पासवर्ड किसी से साझा न करें।',
      supportCard: {
        heading: '🎧 आधिकारिक Uttarakhand Gramin Bank (UKGB) संपर्क (ukgb.bank.in/contact)',
        primaryPhone: '1800-532-7444',
        note: 'ATM टोल-फ्री: 1800-532-7444, 1800-833-1004, 1800-123-6230 · Head Office फोन: 0135-2710660 · ईमेल: info@ukgb.bank.in · पता: 8 (A), I.T. PARK, DEHRADUN, 248013 Uttarakhand, India।',
      },
      evidenceScope: 'UKGB phone number record',
      sources: [
        { href: 'https://ukgb.bank.in/forms', label: 'UKGB: Downloadable Forms (Application Form, KYC-FORM, RE-KYC-FORM PDFs)' },
        { href: 'https://ukgb.bank.in/contact', label: 'UKGB: Contact Us (0135-2710660, info@ukgb.bank.in, ATM टोल-फ्री)' },
        { href: 'https://ukgb.bank.in/services/missed-call-alerts', label: 'UKGB: Missed Call Alerts (9212005002)' },
        { href: 'https://ukgb.bank.in/services/sms-alerts', label: 'UKGB: SMS Alerts सेवा' },
        { href: 'https://ukgb.bank.in/mobile-banking', label: 'UKGB: Mobile Banking सेवाएँ' },
        { href: 'https://ukgb.bank.in/services/internet-banking', label: 'UKGB: Internet Banking सेवाएँ' },
      ],
    };
  }

  if (bank.slug === 'maharashtra') {
    // Official public sources verified 2026-12-13 (balcheck-final-b-20261213.json, item 13):
    // - https://bankofmaharashtra.bank.in/writereaddata/documentlibrary/f67abcd8-6314-4b8f-a0af-7147293075fa.pdf
    //   ('Add/Update Personal Details Customer Request Form', item 10: 'Activate SMS alerts on My Mobile No/Change Mobile No' at home branch; processed within 2 working days per form acknowledgement)
    // - https://bankofmaharashtra.bank.in/zen-lyfe (Zen Lyfe requires mandatory device binding using an already-registered mobile number)
    // - https://bankofmaharashtra.bank.in/mahabankcares-covid-19 (Mahamobile Plus requires already-registered mobile in SIM1 slot; unregistered numbers receive 'Your mobile number is not registered' error)
    // - https://bankofmaharashtra.bank.in/internet-banking (Mahaconnect https://mahaconnect.bank.in/ & MahaSecure require already-linked mobile number and email for online retail registration)
    // - https://bankofmaharashtra.bank.in/smsalert/sms_alert.aspx (requires Account Number and already-registered Mobile Number)
    // - https://bankofmaharashtra.bank.in/toll-free-numbers & https://bankofmaharashtra.bank.in/contact-us (24x7 Toll-Free 1800-233-4526 / 1800-102-2636; hocomplaints@bankofmaharashtra.bank.in, cmcustomerservice@bankofmaharashtra.bank.in, mahaconnect@bankofmaharashtra.bank.in)
    // Evidence limits:
    // - Self-service mobile number registration or change via ATM, Internet Banking (Mahaconnect), or Mobile Banking (Mahamobile Plus / Zen Lyfe) is NOT published on bankofmaharashtra.bank.in.
    const steps = [
      {
        name: 'होम शाखा में Customer Request Form (Item 10) जमा करें',
        text: 'आधिकारिक Bank of Maharashtra "Add/Update Personal Details Customer Request Form" PDF के Item 10 ("Activate SMS alerts on My Mobile No/Change Mobile No") को भरकर अपनी होम शाखा में जमा करें। फॉर्म की पावती (acknowledgement) के अनुसार अनुरोध 2 working days के भीतर प्रोसेस किया जाता है।',
      },
      {
        name: 'Zen Lyfe, Mahamobile Plus, Mahaconnect व SMS Alert पोर्टल की सीमा जानें',
        text: 'Zen Lyfe में पहले से पंजीकृत मोबाइल से अनिवार्य device binding चाहिए; Mahamobile Plus में dual-SIM फोन के SIM1 स्लॉट में पहले से पंजीकृत नंबर अनिवार्य है (वरना "Your mobile number is not registered" त्रुटि आती है); Mahaconnect (https://mahaconnect.bank.in/) / MahaSecure और SMS Alert पोर्टल (sms_alert.aspx) भी पहले से जुड़े मोबाइल नंबर की मांग करते हैं।',
      },
      {
        name: 'सहायता के लिए आधिकारिक 24×7 टोल-फ्री व ईमेल पर संपर्क करें',
        text: 'bankofmaharashtra.bank.in/toll-free-numbers व /contact-us के अनुसार 24×7 टोल-फ्री हेल्पलाइन 1800-233-4526 और 1800-102-2636 हैं, तथा सहायता ईमेल cmcustomerservice@bankofmaharashtra.bank.in, hocomplaints@bankofmaharashtra.bank.in और mahaconnect@bankofmaharashtra.bank.in हैं।',
      },
    ];
    const faqs = [
      {
        q: 'Bank of Maharashtra (BoM) में मोबाइल नंबर कैसे रजिस्टर या बदलें?',
        a: 'आधिकारिक bankofmaharashtra.bank.in पर प्रकाशित "Add/Update Personal Details Customer Request Form" PDF के Item 10 ("Activate SMS alerts on My Mobile No/Change Mobile No") के माध्यम से अपनी होम शाखा में अनुरोध जमा करें।',
      },
      {
        q: 'Bank of Maharashtra में शाखा से मोबाइल नंबर अपडेट होने में कितना समय लगता है?',
        a: 'आधिकारिक "Add/Update Personal Details Customer Request Form" PDF की acknowledgement के अनुसार मोबाइल नंबर अपडेट/SMS अलर्ट अनुरोध 2 working days के भीतर प्रोसेस किया जाता है।',
      },
      {
        q: 'क्या ATM, Mahaconnect Internet Banking, Mahamobile Plus या Zen Lyfe से मोबाइल नंबर बदला जा सकता है?',
        a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक bankofmaharashtra.bank.in पेजों पर ATM, Mahaconnect, Mahamobile Plus या Zen Lyfe के ज़रिए self-service मोबाइल नंबर पंजीकरण या बदलाव प्रकाशित नहीं है। ये सभी चैनल पहले से पंजीकृत मोबाइल नंबर की मांग करते हैं।',
      },
      {
        q: 'क्या bankofmaharashtra.bank.in/smsalert/sms_alert.aspx से नया मोबाइल नंबर जोड़ा जा सकता है?',
        a: 'नहीं। आधिकारिक SMS Alert पोर्टल (sms_alert.aspx) Account Number और पहले से पंजीकृत Mobile Number की मांग करता है — खाते में नया मोबाइल नंबर जोड़ने या बदलने के लिए होम शाखा में Customer Request Form (Item 10) देना होता है।',
      },
      {
        q: 'Bank of Maharashtra के आधिकारिक 24×7 कस्टमर केयर नंबर और ईमेल क्या हैं?',
        a: 'bankofmaharashtra.bank.in/toll-free-numbers व /contact-us पर 24×7 टोल-फ्री नंबर 1800-233-4526 व 1800-102-2636, तथा ईमेल cmcustomerservice@bankofmaharashtra.bank.in, hocomplaints@bankofmaharashtra.bank.in और mahaconnect@bankofmaharashtra.bank.in प्रकाशित हैं।',
      },
    ];
    return {
      description: 'बैंक ऑफ महाराष्ट्र (BoM, bankofmaharashtra.bank.in) मोबाइल नंबर रजिस्ट्रेशन: होम शाखा में Customer Request Form (Item 10, 2 working days); 1800-233-4526।',
      quickAnswer: 'Bank of Maharashtra (BoM, आधिकारिक डोमेन https://bankofmaharashtra.bank.in/) में खाते का मोबाइल नंबर जोड़ने या बदलने के लिए होम शाखा में "Add/Update Personal Details Customer Request Form" (Item 10: "Activate SMS alerts on My Mobile No/Change Mobile No") जमा करना होता है — फॉर्म पावती के अनुसार यह 2 working days में प्रोसेस होता है। ATM, Mahaconnect, Mahamobile Plus या Zen Lyfe से self-service बदलाव प्रकाशित नहीं है। टोल-फ्री: 1800-233-4526 / 1800-102-2636।',
      context: 'Bank of Maharashtra एक public sector bank है जिसकी वर्तमान आधिकारिक वेबसाइट https://bankofmaharashtra.bank.in/ है। 24×7 टोल-फ्री हेल्पलाइन 1800-233-4526 व 1800-102-2636 हैं; Zen Lyfe, Mahamobile Plus, Mahaconnect (https://mahaconnect.bank.in/) और SMS Alert पोर्टल सभी पहले से पंजीकृत मोबाइल नंबर पर निर्भर करते हैं। स्रोत जांचे गए: 2026-12-13।',
      steps,
      faqs,
      benefits: [
        'Zen Lyfe में device binding और Mahamobile Plus में SIM1 स्लॉट सत्यापन के लिए खाते में पंजीकृत मोबाइल नंबर अनिवार्य है।',
        'Mahaconnect (https://mahaconnect.bank.in/) व MahaSecure रिटेल ऑनलाइन पंजीकरण के लिए पहले से जुड़ा मोबाइल नंबर और ईमेल आवश्यक हैं।',
        'आधिकारिक SMS Alert पोर्टल (sms_alert.aspx) और मिस्ड कॉल बैलेंस सेवा (9833335555) पंजीकृत मोबाइल नंबर से ही चलते हैं।',
      ],
      evidenceDisclosure: 'bankofmaharashtra.bank.in पर ATM, Internet Banking (Mahaconnect) या Mobile Banking (Mahamobile Plus / Zen Lyfe) के ज़रिए self-service मोबाइल नंबर पंजीकरण या बदलाव प्रकाशित नहीं है। OTP, PIN या पासवर्ड किसी से साझा न करें।',
      supportCard: {
        heading: '🎧 आधिकारिक Bank of Maharashtra संपर्क (bankofmaharashtra.bank.in/toll-free-numbers)',
        primaryPhone: '1800-233-4526',
        note: '24×7 टोल-फ्री: 1800-233-4526, 1800-102-2636 · ईमेल: cmcustomerservice@bankofmaharashtra.bank.in, hocomplaints@bankofmaharashtra.bank.in, mahaconnect@bankofmaharashtra.bank.in।',
      },
      evidenceScope: 'BoM phone number record',
      sources: [
        { href: 'https://bankofmaharashtra.bank.in/writereaddata/documentlibrary/f67abcd8-6314-4b8f-a0af-7147293075fa.pdf', label: 'BoM: Add/Update Personal Details Customer Request Form PDF (Item 10, 2 working days)' },
        { href: 'https://bankofmaharashtra.bank.in/zen-lyfe', label: 'BoM: Zen Lyfe ऐप (पंजीकृत मोबाइल device binding)' },
        { href: 'https://bankofmaharashtra.bank.in/mahabankcares-covid-19', label: 'BoM: Mahamobile Plus (SIM1 पंजीकृत मोबाइल आवश्यकता)' },
        { href: 'https://bankofmaharashtra.bank.in/internet-banking', label: 'BoM: Mahaconnect & MahaSecure Internet Banking' },
        { href: 'https://bankofmaharashtra.bank.in/smsalert/sms_alert.aspx', label: 'BoM: SMS Alert पोर्टल (पहले से पंजीकृत मोबाइल आवश्यक)' },
        { href: 'https://bankofmaharashtra.bank.in/toll-free-numbers', label: 'BoM: 24×7 Toll-Free Numbers (1800-233-4526, 1800-102-2636)' },
        { href: 'https://bankofmaharashtra.bank.in/contact-us', label: 'BoM: Contact Us (आधिकारिक ईमेल व संपर्क)' },
        { href: 'https://bankofmaharashtra.bank.in/', label: 'BoM: आधिकारिक वेबसाइट (bankofmaharashtra.bank.in)' },
      ],
    };
  }

  if (bank.slug === 'pnb') {
    // Official public sources verified 2026-12-13 (balcheck-wave6b-verified-20261213.json):
    // - https://www.pnb.bank.in/SMS-banking.html & https://pnb.bank.in/Missed-Call.html & https://pnb.bank.in/mobile-banking.html (FAQ #17)
    // - https://pnb.bank.in/downloadprocess.aspx?fid=4l%2Frim85j9BWKMRx0GaPPQ%3D%3D (Customer Request Form Item 10: 'Change mobile number to: ___')
    // - https://pnb.bank.in/downloadprocess.aspx?fid=rB4+Pk%2Fq0neMqkSYHMEU2Q%3D%3D (Q4 FY'26 Press Release 05.05.2026: 'Mobile Number Change through PNB One' listed under new initiatives, while FAQ #17 still instructs nearest branch first)
    // - https://pnb.bank.in/retail-Internet-banking.html (IBS VAS lists 'View registered Mobile Number' only)
    // - https://pnb.bank.in/pnb-cash-acceptor-cum-atm.html (does not list mobile registration/update)
    // - https://pnb.bank.in/contact-centre.html (IVRS lists Debit Card Royalty Program only; 24x7 toll-free 1800 1800 / 1800 2021, tolled +91 120-2490000, care@pnb.bank.in)
    const steps = [
      {
        name: 'होम या नजदीकी PNB शाखा में Customer Request Form (Item 10) जमा करें',
        text: 'आधिकारिक pnb.bank.in पेजों (SMS-banking.html, Missed-Call.html, mobile-banking.html FAQ #17) के अनुसार खाते का मोबाइल नंबर पंजीकृत करने या बदलने के लिए अपनी होम या नजदीकी PNB शाखा में Customer Request Form (Item 10: "Change mobile number to: ___") जमा करना होता है। यही CBS अपडेट SMS Alerts, Missed Call और PNB ONE के लिए आवश्यक है।',
      },
      {
        name: 'PNB ONE ऐप अपडेट व पुनः सक्रियण की वर्तमान स्थिति समझें',
        text: 'PNB की Q4 FY\'26 प्रेस विज्ञप्ति (05.05.2026) में "Mobile Number Change through PNB One" को नई पहल के रूप में सूचीबद्ध किया गया है, लेकिन live mobile-banking.html (FAQ #17) अभी भी पहले नजदीकी शाखा में अनुरोध जमा करने, फिर प्री-लॉगिन स्क्रीन पर "Not You" से मोबाइल बैंकिंग डीएक्टिवेट करके नए पंजीकृत नंबर पर SIM सत्यापन से पुनः सक्रिय करने का निर्देश देता है।',
      },
      {
        name: 'Retail Internet Banking (IBS), ATM व IVRS की सीमाएँ जानें',
        text: 'pnb.bank.in के अनुसार Retail Internet Banking (IBS) केवल "View registered Mobile Number" (देखने तक सीमित) देता है; PNB ATM / Cash Acceptor पेज पर मोबाइल नंबर बदलाव सूचीबद्ध नहीं है; और Contact Centre IVRS केवल "Debit Card Royalty Program" हेतु मोबाइल पंजीकरण दर्शाता है, खाते के मोबाइल बदलाव हेतु नहीं।',
      },
    ];
    const faqs = [
      {
        q: 'Punjab National Bank (PNB) में मोबाइल नंबर कैसे रजिस्टर या बदलें?',
        a: 'आधिकारिक pnb.bank.in (SMS-banking.html, Missed-Call.html, mobile-banking.html FAQ #17) के अनुसार अपनी होम या नजदीकी PNB शाखा में Customer Request Form (Item 10: "Change mobile number to: ___") जमा करके खाते के CBS रिकॉर्ड में मोबाइल नंबर पंजीकृत या अपडेट कराएँ।',
      },
      {
        q: 'क्या PNB ONE ऐप से मोबाइल नंबर बदला जा सकता है?',
        a: 'PNB की Q4 FY\'26 प्रेस विज्ञप्ति (05.05.2026) में "Mobile Number Change through PNB One" को नई पहल बताया गया है, हालांकि live mobile-banking.html (FAQ #17) में अभी भी पहले नजदीकी शाखा जाने, फिर "Not You" से डीएक्टिवेट कर नए नंबर से SIM वेरिफिकेशन करने का निर्देश है — PNB ONE के सटीक इन-ऐप चरण वेबसाइट पर प्रकाशित नहीं हैं।',
      },
      {
        q: 'क्या PNB Internet Banking (IBS), ATM या IVRS से खाते का मोबाइल नंबर बदल सकते हैं?',
        a: 'नहीं। retail-Internet-banking.html में केवल "View registered Mobile Number" सूचीबद्ध है; pnb-cash-acceptor-cum-atm.html पर मोबाइल नंबर बदलाव नहीं है; और contact-centre.html का IVRS विकल्प केवल Debit Card Royalty Program के लिए है, खाते के मोबाइल अपडेट के लिए नहीं।',
      },
      {
        q: 'PNB में शाखा से मोबाइल नंबर बदलने का शुल्क और समय कितना है?',
        a: '2026-12-13 को जांचे गए आधिकारिक pnb.bank.in पेजों और Customer Request Form पर मोबाइल नंबर पंजीकरण/बदलाव के लिए कोई तय समय-सीमा (turnaround time) या शुल्क प्रकाशित नहीं है। सटीक जानकारी अपनी शाखा या 1800 1800 / 1800 2021 से पूछें।',
      },
      {
        q: 'PNB के आधिकारिक Customer Care, Missed Call और SMS Banking नंबर क्या हैं?',
        a: 'pnb.bank.in/contact-centre.html के अनुसार 24×7 टोल-फ्री Customer Care नंबर 1800 1800 और 1800 2021 (वैश्विक टोल नंबर +91 120-2490000; ईमेल care@pnb.bank.in) हैं। Missed Call Balance नंबर 1800 180 2223 / 0120-2303090 और SMS/WhatsApp Banking नंबर 9264092640 / 5607040 हैं।',
      },
      {
        q: 'पुराने डेटासेट में दिखने वाले 1800-180-2223 और 9264092640 का सही उपयोग क्या है?',
        a: 'लाइव pnb.bank.in पर 1800 180 2223 Missed Call Balance नंबर (Missed-Call.html) के रूप में और 9264092640 SMS/WhatsApp Banking नंबर (SMS-banking.html) के रूप में दर्ज है, जबकि Customer Care टोल-फ्री 1800 1800 व 1800 2021 हैं। वर्तमान आधिकारिक पोर्टल https://pnb.bank.in है।',
      },
    ];
    return {
      description: 'पंजाब नेशनल बैंक (PNB) मोबाइल नंबर रजिस्ट्रेशन: शाखा Customer Request Form (Item 10); IBS केवल View, ATM/IVRS नहीं। टोल-फ्री 1800 1800 / 1800 2021।',
      quickAnswer: 'Punjab National Bank (PNB, pnb.bank.in) में खाते का मोबाइल नंबर जोड़ने/बदलने के लिए होम या नजदीकी शाखा में Customer Request Form (Item 10: "Change mobile number to: ___") जमा करना प्रमाणित प्रक्रिया है। Q4 FY\'26 प्रेस विज्ञप्ति (05.05.2026) में PNB One पहल का उल्लेख है पर FAQ #17 अभी भी पहले शाखा जाने को कहता है; IBS केवल view-only है और ATM/IVRS में खाता मोबाइल बदलाव नहीं है। Customer Care: 1800 1800 / 1800 2021।',
      context: 'Punjab National Bank एक public sector bank है (वर्तमान लाइव डोमेन https://pnb.bank.in)। pnb.bank.in/contact-centre.html के अनुसार 24×7 कस्टमर केयर 1800 1800 / 1800 2021 (+91 120-2490000) है, जबकि 1800 180 2223 मिस्ड-कॉल बैलेंस और 9264092640 SMS/WhatsApp बैंकिंग नंबर है। स्रोत जांचे गए: 2026-12-13।',
      steps,
      faqs,
      benefits: [
        'pnb.bank.in के अनुसार CBS में पंजीकृत मोबाइल नंबर होने पर ही SMS Banking (9264092640 / 5607040), Missed Call Balance (1800 180 2223 / 0120-2303090) और SMS Alerts सक्रिय होते हैं।',
        'PNB ONE ऐप में नए मोबाइल नंबर से पुनः सक्रियण (SIM verification) के लिए पहले CBS रिकॉर्ड अपडेट होना आवश्यक है।',
      ],
      evidenceDisclosure: 'pnb.bank.in पर Q4 FY\'26 प्रेस विज्ञप्ति में उल्लिखित "Mobile Number Change through PNB One" के सटीक UI चरण/पात्रता, कोई ATM या IBS self-service खाता मोबाइल बदलाव सुविधा, तथा शाखा अपडेट का शुल्क या turnaround time प्रकाशित नहीं है। OTP, PIN और password किसी को न बताएं।',
      supportCard: {
        heading: '🎧 आधिकारिक Punjab National Bank संपर्क (pnb.bank.in/contact-centre.html)',
        primaryPhone: '1800-1800',
        note: '24×7 टोल-फ्री: 1800 1800 / 1800 2021 · ग्लोबल टोल: +91 120-2490000 · ईमेल: care@pnb.bank.in · Missed Call Balance: 1800 180 2223 / 0120-2303090 · SMS/WhatsApp: 9264092640 / 5607040।',
      },
      evidenceScope: 'PNB phone number record',
      sources: [
        { href: 'https://www.pnb.bank.in/SMS-banking.html', label: 'PNB: SMS Banking (शाखा पंजीकरण व 9264092640 / 5607040)' },
        { href: 'https://pnb.bank.in/Missed-Call.html', label: 'PNB: Missed Call Banking (1800 180 2223 / 0120-2303090)' },
        { href: 'https://pnb.bank.in/mobile-banking.html', label: 'PNB: PNB ONE Mobile Banking (FAQ #17 शाखा अपडेट व Not You री-एक्टिवेशन)' },
        { href: 'https://pnb.bank.in/downloadprocess.aspx?fid=4l%2Frim85j9BWKMRx0GaPPQ%3D%3D', label: 'PNB: Customer Request Form PDF (Item 10: Change mobile number)' },
        { href: 'https://pnb.bank.in/downloadprocess.aspx?fid=rB4+Pk%2Fq0neMqkSYHMEU2Q%3D%3D', label: 'PNB: Q4 FY\'26 Press Release (05.05.2026 — PNB One पहल उल्लेख)' },
        { href: 'https://pnb.bank.in/retail-Internet-banking.html', label: 'PNB: Retail Internet Banking (केवल View registered Mobile Number)' },
        { href: 'https://pnb.bank.in/pnb-cash-acceptor-cum-atm.html', label: 'PNB: Cash Acceptor cum ATM (मोबाइल बदलाव सूचीबद्ध नहीं)' },
        { href: 'https://pnb.bank.in/contact-centre.html', label: 'PNB: Contact Centre (1800 1800 / 1800 2021 / +91 120-2490000)' },
      ],
    };
  }

  if (bank.slug === 'gujarat-gramin') {
    // Official public sources verified 2026-12-13 (balcheck-wave6b-verified-20261213.json):
    // - https://www.ggb.bank.in/miss-call-facility.php (explicitly directs customers to base branch for registration/deletion/change)
    // - https://www.ggb.bank.in/sms-alert.php (customer to inform base Branch for mobile number change)
    // - https://www.ggb.bank.in/mconnect.php & https://www.ggb.bank.in/e-banking.php (no self-service mobile update)
    // - https://www.ggb.bank.in/download-form.php & https://www.ggb.bank.in/webdata/pdf/MULTIPURPOSE%20APPLICATION%20FORM.pdf (addressed to Branch Manager, KYC note + Others field)
    // - Helplines: Call Centre 07968271260; business hours 07968271260 / 0265-2361210
    const steps = [
      {
        name: 'अपनी Gujarat Gramin Bank (GGB) बेस शाखा में जाएँ (अनिवार्य)',
        text: 'आधिकारिक www.ggb.bank.in/miss-call-facility.php और sms-alert.php पेज स्पष्ट निर्देश देते हैं कि खाते में मोबाइल नंबर पंजीकृत कराने, गुम/चोरी होने पर हटाने या बदलने के लिए अपनी बेस शाखा (base branch) से संपर्क करना आवश्यक है।',
      },
      {
        name: 'MULTIPURPOSE APPLICATION FORM.pdf भरें व वैध KYC संलग्न करें',
        text: 'www.ggb.bank.in/download-form.php पर उपलब्ध "MULTIPURPOSE APPLICATION FORM.pdf" (Branch Manager को संबोधित; जिसमें "Others" फ़ील्ड तथा आधार/पैन/वोटर आईडी/डीएल/यूटिलिटी बिल जैसे KYC दस्तावेज़ नोट दर्ज हैं) भरकर अपनी बेस शाखा में जमा करें।',
      },
      {
        name: 'ऑनलाइन/ATM/ऐप/IVR विकल्पों की अनुपस्थिति और समय की पुष्टि समझें',
        text: 'ggb.bank.in पर ATM, GGB MConnect, GGB Connect (e-banking.php) या IVR के माध्यम से कोई self-service मोबाइल नंबर पंजीकरण/बदलाव उपलब्ध नहीं है, और न ही शुल्क या अपडेट समय प्रकाशित है — शाखा से अपेक्षित समय पूछें।',
      },
    ];
    const faqs = [
      {
        q: 'Gujarat Gramin Bank (GGB) में मोबाइल नंबर कैसे रजिस्टर या बदलें?',
        a: 'आधिकारिक miss-call-facility.php और sms-alert.php पेजों के अनुसार खाते में मोबाइल नंबर पहली बार पंजीकृत कराने या बदलने के लिए अपनी GGB बेस शाखा (base branch) से संपर्क करना आवश्यक है। आप download-form.php से MULTIPURPOSE APPLICATION FORM.pdf डाउनलोड कर वैध KYC के साथ जमा कर सकते हैं।',
      },
      {
        q: 'क्या GGB में ऑनलाइन, ATM, GGB MConnect, GGB Connect या IVR से मोबाइल नंबर बदल सकते हैं?',
        a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक ggb.bank.in पेजों (miss-call-facility.php, sms-alert.php, mconnect.php, e-banking.php) पर कोई ऑनलाइन, ATM, मोबाइल ऐप, नेट बैंकिंग या IVR self-service मोबाइल अपडेट सुविधा प्रकाशित नहीं है — सभी पेज बेस शाखा जाने को कहते हैं।',
      },
      {
        q: 'क्या ggb.bank.in पर मोबाइल नंबर अपडेट के लिए कोई अलग PDF फॉर्म उपलब्ध है?',
        a: 'अलग से समर्पित मोबाइल-नंबर-अपडेट फॉर्म PDF सूचीबद्ध नहीं है; www.ggb.bank.in/download-form.php पर "MULTIPURPOSE APPLICATION FORM.pdf" उपलब्ध है, जिसमें Branch Manager के नाम अनुरोध व "Others" फ़ील्ड और KYC दस्तावेज़ नोट दिया गया है।',
      },
      {
        q: 'GGB में मोबाइल नंबर अपडेट होने में कितना समय लगता है और क्या कोई शुल्क है?',
        a: 'ggb.bank.in पर मोबाइल नंबर पंजीकरण या बदलाव के लिए कोई निश्चित समय-सीमा (turnaround time) या शुल्क (fee) प्रकाशित नहीं है। हम किसी तय समय का अनुमान नहीं लगाते — अपनी बेस शाखा या 07968271260 से पुष्टि करें।',
      },
      {
        q: 'मोबाइल गुम या चोरी हो जाने पर GGB के नियम क्या कहते हैं?',
        a: 'www.ggb.bank.in/miss-call-facility.php के अनुसार मोबाइल नंबर गुम, चोरी, सरेंडर या बदलने की स्थिति में तुरंत अपनी बेस शाखा से संपर्क करके पुराना नंबर हटवाएँ या नया नंबर अपडेट कराएँ।',
      },
      {
        q: 'Gujarat Gramin Bank के आधिकारिक हेल्पलाइन नंबर क्या हैं?',
        a: 'ggb.bank.in के अनुसार GGB कॉल सेंटर नंबर 07968271260 है और कार्य-समय हेल्पलाइन 07968271260 व 0265-2361210 है। कॉल पर कभी भी OTP, ATM PIN, mPIN या पासवर्ड साझा न करें।',
      },
    ];
    return {
      description: 'गुजरात ग्रामीण बैंक (ggb.bank.in) मोबाइल नंबर रजिस्ट्रेशन: केवल बेस शाखा प्रक्रिया, MULTIPURPOSE APPLICATION FORM.pdf व KYC। कॉल सेंटर 07968271260।',
      quickAnswer: 'Gujarat Gramin Bank (GGB) के आधिकारिक miss-call-facility.php और sms-alert.php पेजों के अनुसार खाते में मोबाइल नंबर जोड़ने, हटाने या बदलने के लिए अपनी बेस शाखा (base branch) जाना अनिवार्य है। download-form.php पर MULTIPURPOSE APPLICATION FORM.pdf उपलब्ध है। कोई ऑनलाइन, ATM, GGB MConnect, GGB Connect या IVR self-service विकल्प प्रकाशित नहीं है। कॉल सेंटर: 07968271260।',
      context: 'Gujarat Gramin Bank एक regional rural bank है (आधिकारिक वेबसाइट https://ggb.bank.in)। बैंक के सभी प्रकाशित डिजिटल सेवा पेज (Missed Call 7829977711, SMS Alert, GGB MConnect, GGB Connect) मोबाइल नंबर पंजीकरण व बदलाव के लिए सीधे बेस शाखा जाने का निर्देश देते हैं। स्रोत जांचे गए: 2026-12-13।',
      steps,
      faqs,
      benefits: [
        'बेस शाखा में मोबाइल नंबर पंजीकृत होने के बाद आप Missed Call Balance (7829977711), Push SMS Alerts और GGB MConnect / GGB Connect सक्रिय कर सकते हैं।',
        'नंबर गुम/चोरी या बदलने पर बेस शाखा को तुरंत सूचित करने से खाते के अलर्ट और सुरक्षा नियंत्रित रहते हैं।',
      ],
      evidenceDisclosure: 'ggb.bank.in पर कोई ऑनलाइन, ATM, Mobile Banking (GGB MConnect), Internet Banking (GGB Connect) या IVR self-service मोबाइल अपडेट चैनल, अलग मोबाइल-चेंज PDF फॉर्म (केवल MULTIPURPOSE APPLICATION FORM.pdf उपलब्ध), शुल्क (fee) या turnaround time प्रकाशित नहीं है। OTP, PIN और password किसी को न बताएं।',
      supportCard: {
        heading: '🎧 आधिकारिक Gujarat Gramin Bank संपर्क (ggb.bank.in)',
        primaryPhone: '07968271260',
        note: 'कॉल सेंटर: 07968271260 · कार्य-समय हेल्पलाइन: 07968271260 / 0265-2361210 · फॉर्म पेज: www.ggb.bank.in/download-form.php।',
      },
      evidenceScope: 'GGB phone number record',
      sources: [
        { href: 'https://www.ggb.bank.in/miss-call-facility.php', label: 'GGB: Miss Call Facility (बेस शाखा मोबाइल पंजीकरण/बदलाव निर्देश)' },
        { href: 'https://www.ggb.bank.in/sms-alert.php', label: 'GGB: SMS Alert (बेस शाखा मोबाइल बदलाव निर्देश)' },
        { href: 'https://www.ggb.bank.in/mconnect.php', label: 'GGB: GGB MConnect Mobile Banking' },
        { href: 'https://www.ggb.bank.in/e-banking.php', label: 'GGB: GGB Connect Internet Banking' },
        { href: 'https://www.ggb.bank.in/download-form.php', label: 'GGB: Download Forms पेज' },
        { href: 'https://www.ggb.bank.in/webdata/pdf/MULTIPURPOSE%20APPLICATION%20FORM.pdf', label: 'GGB: MULTIPURPOSE APPLICATION FORM.pdf (KYC नोट व Others फ़ील्ड)' },
      ],
    };
  }

  if (bank.slug === 'iob') {
    // Official public sources verified 2026-12-13 (balcheck-wave6b-verified-20261213.json):
    // - https://www.iob.bank.in/documents/d/guest/customer-request-form (Item 10: 'Change mobile number to: ___'; processed within 2 working days)
    // - https://netbanking.iob.bank.in/ibanking/login.do (advises registering mobile number for SMS alerts with the Branch)
    // - https://www.iob.bank.in/en/faq-on-upi (CBS vs ATM Switch mismatch rectified via branch HPSM / atmcard@iob.in)
    // - https://www.iob.bank.in/en/contact-centre-information (updated Sep 30, 2026: IVRS Sr. No. 14 Mobile Number Registration, Sr. No. 15 Mobile Number Updation on 1800 890 4445 / 1800 425 4445 — IVRS only, not Agent)
    // - https://www.iob.bank.in/en/ATMs-And-PBKs (no mobile number registration/updation listed)
    // - https://www.iob.bank.in/en/faq-on-internet-banking (no mobile number registration/updation listed)
    // - https://www.iob.bank.in/en/IOB-Mobile-Banking & https://www.iob.bank.in/en/faq-on-mobile-banking (requires already-registered mobile SIM verification)
    const steps = [
      {
        name: 'IOB शाखा में Customer Request Form (Item 10) जमा करें (2 कार्य दिवस)',
        text: 'आधिकारिक iob.bank.in Customer Request Form (Item 10: "Change mobile number to: ___") भरकर अपनी IOB शाखा में जमा करें — आधिकारिक फॉर्म के अनुसार अनुरोध 2 कार्य दिवसों (2 working days) में प्रोसेस किया जाता है। NetBanking लॉगिन पेज भी SMS अलर्ट हेतु शाखा में मोबाइल पंजीकृत कराने की सलाह देता है।',
      },
      {
        name: 'IOB Contact Centre IVRS विकल्प (Sr. No. 14 व 15) जांचें',
        text: 'iob.bank.in/en/contact-centre-information (अद्यतन 30 सितंबर 2026) की आधिकारिक सेवा तालिका में टोल-फ्री नंबर 1800 890 4445 / 1800 425 4445 पर IVRS (एजेंट नहीं) के माध्यम से "Mobile Number Registration" (Sr. No. 14) और "Mobile Number Updation" (Sr. No. 15) सूचीबद्ध हैं। चूंकि सटीक IVRS मेन्यू चरण प्रकाशित नहीं हैं, कॉल पर निर्देश सुनें।',
      },
      {
        name: 'ATM, Net Banking व IOB Mobile (IOB CONNECT) की सीमाएँ व CBS/Switch सिंक जानें',
        text: 'iob.bank.in के अनुसार IOB ATM/Cash Recycler, Internet Banking और IOB Mobile Banking (IOB CONNECT — पहले से पंजीकृत SIM सत्यापन आवश्यक) में खाते का मोबाइल नंबर पंजीकृत/अपडेट करने की सुविधा सूचीबद्ध नहीं है। UPI FAQ के अनुसार CBS और ATM Switch में नंबर अंतर होने पर शाखा HPSM शिकायत या atmcard@iob.in से सुधार होता है।',
      },
    ];
    const faqs = [
      {
        q: 'Indian Overseas Bank (IOB) में मोबाइल नंबर कैसे रजिस्टर या अपडेट करें?',
        a: 'आधिकारिक iob.bank.in के अनुसार दो सत्यापित माध्यम हैं: (1) अपनी IOB शाखा में Customer Request Form (Item 10: "Change mobile number to: ___") जमा करें (फॉर्म के अनुसार 2 working days में प्रोसेस होता है), और (2) टोल-फ्री 1800 890 4445 / 1800 425 4445 पर Contact Centre IVRS (Sr. No. 14 Registration, Sr. No. 15 Updation)।',
      },
      {
        q: 'IOB शाखा में Customer Request Form जमा करने के बाद कितना समय लगता है?',
        a: 'आधिकारिक IOB Customer Request Form (iob.bank.in/documents/d/guest/customer-request-form) पर स्पष्ट उल्लेख है: "Your request will be processed within 2 working days" (2 कार्य दिवस)। फॉर्म के अतिरिक्त विशिष्ट KYC दस्तावेज़ों की पुष्टि अपनी शाखा से करें।',
      },
      {
        q: 'क्या IOB Contact Centre IVRS से मोबाइल नंबर रजिस्टर या अपडेट हो सकता है?',
        a: 'हाँ, iob.bank.in/en/contact-centre-information (30 सितंबर 2026 को अद्यतन) की तालिका में टोल-फ्री 1800 890 4445 / 1800 425 4445 पर केवल IVRS (एजेंट नहीं) द्वारा Sr. No. 14 (Mobile Number Registration) और Sr. No. 15 (Mobile Number Updation) सूचीबद्ध हैं। हालांकि सटीक IVRS मेन्यू क्रम व पात्रता वेबसाइट पर प्रकाशित नहीं है।',
      },
      {
        q: 'क्या IOB ATM, Internet Banking या IOB Mobile App (IOB CONNECT) से मोबाइल नंबर बदला जा सकता है?',
        a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक पेजों (ATMs-And-PBKs, faq-on-internet-banking, IOB-Mobile-Banking, faq-on-mobile-banking) में इनमें से किसी भी चैनल पर खाते का मोबाइल नंबर पंजीकृत या अपडेट करने की self-service सुविधा सूचीबद्ध नहीं है।',
      },
      {
        q: 'यदि मोबाइल नंबर अपडेट होने के बाद भी UPI या ATM में न चले तो क्या करें?',
        a: 'आधिकारिक iob.bank.in/en/faq-on-upi के अनुसार यदि बैंक के CBS और ATM Switch में मोबाइल नंबर का अंतर (mismatch) हो, तो इसे शाखा के HPSM शिकायत सिस्टम या atmcard@iob.in के माध्यम से ठीक कराया जा सकता है।',
      },
      {
        q: 'Indian Overseas Bank के आधिकारिक टोल-फ्री व हेल्पलाइन नंबर क्या हैं?',
        a: 'iob.bank.in के अनुसार टोल-फ्री नंबर 1800 890 4445 और 1800 425 4445 हैं, डिजिटल शिकायत 044-24371120 है, Overseas 24×7 नंबर +91-44-35000124 / +91-44-24371140 / +91-040-35293602 / +91-040-24787010 हैं और मिस्ड-कॉल बैलेंस 9210622122 / 9289222029 है। वर्तमान आधिकारिक वेबसाइट https://www.iob.bank.in है।',
      },
    ];
    return {
      description: 'इंडियन ओवरसीज बैंक (iob.bank.in) मोबाइल नंबर रजिस्ट्रेशन: शाखा Customer Request Form Item 10 (2 कार्य दिवस) व IVRS Sr. 14/15। 1800 425 4445।',
      quickAnswer: 'Indian Overseas Bank (IOB, iob.bank.in) में मोबाइल नंबर जोड़ने या बदलने के दो आधिकारिक माध्यम दर्ज हैं: (1) शाखा में Customer Request Form Item 10 जमा करना (फॉर्म के अनुसार 2 working days में प्रोसेस), और (2) Contact Centre IVRS (1800 890 4445 / 1800 425 4445 पर Sr. No. 14 Registration / Sr. No. 15 Updation)। ATM, Internet Banking या IOB Mobile App में self-service बदलाव प्रकाशित नहीं है।',
      context: 'Indian Overseas Bank एक public sector bank है (वर्तमान लाइव वेबसाइट https://www.iob.bank.in)। IOB Customer Request Form Item 10 पर 2 कार्य दिवसों में प्रोसेसिंग दर्ज है और Contact Centre Information पेज (30 सितंबर 2026) पर IVRS Sr. No. 14/15 सूचीबद्ध हैं। स्रोत जांचे गए: 2026-12-13।',
      steps,
      faqs,
      benefits: [
        'खाते में मोबाइल नंबर पंजीकृत होने पर IOB SMS Alerts, Missed Call Balance (9210622122 / 9289222029) और UPI सक्रिय होते हैं।',
        'IOB Mobile Banking (IOB CONNECT) में self-registration के लिए पहले से पंजीकृत मोबाइल नंबर का SIM सत्यापन आवश्यक है।',
      ],
      evidenceDisclosure: 'iob.bank.in पर Contact Centre IVRS (Sr. No. 14 व 15) का चरण-दर-चरण मेन्यू पथ/पात्रता/प्रमाणीकरण, कोई ATM/Internet Banking/IOB Mobile self-service मोबाइल बदलाव सुविधा, और Customer Request Form के अलावा विशिष्ट शाखा KYC दस्तावेज़ सूची प्रकाशित नहीं है। OTP, PIN और password किसी को न बताएं।',
      supportCard: {
        heading: '🎧 आधिकारिक Indian Overseas Bank संपर्क (iob.bank.in/en/contact-centre-information)',
        primaryPhone: '1800-425-4445',
        note: 'टोल-फ्री IVRS: 1800 890 4445 / 1800 425 4445 (Sr. 14/15) · डिजिटल शिकायत: 044-24371120 · CBS/ATM Switch ईमेल: atmcard@iob.in · Overseas 24×7: +91-44-35000124 / +91-44-24371140।',
      },
      evidenceScope: 'IOB phone number record',
      sources: [
        { href: 'https://www.iob.bank.in/documents/d/guest/customer-request-form', label: 'IOB: Customer Request Form PDF (Item 10, 2 working days)' },
        { href: 'https://www.iob.bank.in/en/contact-centre-information', label: 'IOB: Contact Centre Information (IVRS Sr. 14/15, 1800 890 4445 / 1800 425 4445)' },
        { href: 'https://netbanking.iob.bank.in/ibanking/login.do', label: 'IOB: NetBanking लॉगिन पेज (शाखा SMS अलर्ट मोबाइल पंजीकरण सलाह)' },
        { href: 'https://www.iob.bank.in/en/faq-on-upi', label: 'IOB: FAQ on UPI (CBS बनाम ATM Switch सुधार / atmcard@iob.in)' },
        { href: 'https://www.iob.bank.in/en/ATMs-And-PBKs', label: 'IOB: ATMs And PBKs (मोबाइल बदलाव सूचीबद्ध नहीं)' },
        { href: 'https://www.iob.bank.in/en/faq-on-internet-banking', label: 'IOB: FAQ on Internet Banking (मोबाइल बदलाव सूचीबद्ध नहीं)' },
        { href: 'https://www.iob.bank.in/en/IOB-Mobile-Banking', label: 'IOB: IOB Mobile Banking / IOB CONNECT (पंजीकृत SIM शर्त)' },
        { href: 'https://www.iob.bank.in/en/faq-on-mobile-banking', label: 'IOB: FAQ on Mobile Banking' },
      ],
    };
  }

  if (bank.slug === 'bob') {
    // Official public sources verified 2026-12-13 (balcheck-wave5a-verified-20261213.json):
    // - https://bankofbaroda.bank.in/banking-mantra/savings/articles/how-to-link-mobile-number-with-bank-account
    //   (Domestic resident customers: Home/base branch + "Mobile Number Updation" form downloadable from
    //    https://bobibanking.bankofbaroda.bank.in/ + valid KYC/ID proof; reflects in 24 hours; zero fee; max 1 number/account;
    //    NRIs: IB, MB apps, base/overseas branch, or courier certified originals to base branch / NRI RLBO, Gandhinagar)
    // - https://bobworld.bankofbaroda.bank.in/ (bob World / Baroda Connect / ATM are for MB/IB registration with already-registered mobile, NOT primary CBS account mobile change)
    // - https://bankofbaroda.bank.in/faqs/digital-banking
    // - https://bobibanking.bankofbaroda.bank.in/corp/L001/additionalfiles/FAQ.pdf
    // - https://bankofbaroda.bank.in/contact-us (Toll-Free 1800 5000, 1800 5700)
    // Evidence limits:
    // - Online or ATM self-service mobile number registration/change is NOT offered for domestic resident customers.
    // - Exact list of accepted KYC/ID proof documents is not specified on the Banking Mantra guide.
    const steps = [
      {
        name: 'Mobile Number Updation फॉर्म डाउनलोड करें या होम शाखा से लें',
        text: 'Bank of Baroda के आधिकारिक गाइड के अनुसार घरेलू (domestic resident) ग्राहकों को खाते का मोबाइल नंबर जोड़ने या बदलने के लिए अपनी Home/Base Branch जाना होता है। "Mobile Number Updation" फॉर्म https://bobibanking.bankofbaroda.bank.in/ से डाउनलोड किया जा सकता है या शाखा से प्राप्त करें।',
      },
      {
        name: 'वैध KYC/ID प्रूफ के साथ होम/बेस शाखा में जमा करें',
        text: 'भरा हुआ Mobile Number Updation फॉर्म और वैध KYC/ID प्रूफ अपनी Home/Base Branch में जमा करें। आधिकारिक FAQ के अनुसार इस अपडेट के लिए कोई शुल्क (zero charge / ₹0 शुल्क) नहीं लिया जाता, एक खाते में अधिकतम 1 मोबाइल नंबर पंजीकृत हो सकता है, और अपडेट के बाद परिवर्तन दिखने में 24 घंटे लगते हैं।',
      },
      {
        name: 'NRI विकल्प व bob World / ATM अंतर समझें',
        text: 'NRI ग्राहक Internet Banking, Mobile Banking apps, base/overseas branch या प्रमाणित मूल दस्तावेज़ base branch / NRI RLBO, Gandhinagar को कूरियर करके नंबर अपडेट कर सकते हैं। घरेलू ग्राहकों के लिए bob World, Baroda Connect (bob World Internet) या ATM केवल पहले से पंजीकृत मोबाइल से Mobile/Internet Banking सक्रियण हेतु हैं — इनसे खाते का प्राथमिक CBS मोबाइल नंबर नहीं बदलता।',
      },
    ];
    const faqs = [
      {
        q: 'Bank of Baroda (BoB) में घरेलू ग्राहकों के लिए मोबाइल नंबर कैसे लिंक या अपडेट करें?',
        a: 'आधिकारिक bankofbaroda.bank.in गाइड के अनुसार घरेलू (domestic resident) ग्राहकों को अपनी Home/Base Branch जाकर "Mobile Number Updation" फॉर्म (https://bobibanking.bankofbaroda.bank.in/ से डाउनलोड योग्य) और वैध KYC/ID प्रूफ जमा करना होता है।',
      },
      {
        q: 'क्या घरेलू ग्राहक bob World ऐप, Baroda Connect या BoB ATM से खाते का मोबाइल नंबर बदल सकते हैं?',
        a: 'नहीं। bob World, Baroda Connect (bob World Internet) और ATM विकल्प केवल पहले से पंजीकृत मोबाइल नंबर के माध्यम से Mobile Banking या Internet Banking पंजीकरण/सक्रियण के लिए हैं। घरेलू ग्राहकों के लिए खाते का प्राथमिक CBS मोबाइल नंबर ऑनलाइन या ATM से बदलने की सुविधा नहीं है — इसके लिए Home/Base Branch जाना आवश्यक है।',
      },
      {
        q: 'BoB मोबाइल नंबर अपडेट होने में कितना समय लगता है और शुल्क कितना है?',
        a: 'bankofbaroda.bank.in के आधिकारिक FAQ नियमों के अनुसार मोबाइल नंबर अपडेट होने के बाद 24 घंटे में प्रतिबिंबित (reflect) होता है और इसके लिए कोई शुल्क (zero charge / no fee) नहीं है। एक खाते से अधिकतम 1 मोबाइल नंबर लिंक किया जा सकता है।',
      },
      {
        q: 'NRI ग्राहक Bank of Baroda में अपना मोबाइल नंबर कैसे अपडेट कर सकते हैं?',
        a: 'आधिकारिक गाइड के अनुसार NRI ग्राहक Internet Banking, Mobile Banking apps, base/overseas branch में जाकर या प्रमाणित मूल दस्तावेज़ अपने base branch अथवा NRI RLBO, Gandhinagar को कूरियर करके मोबाइल नंबर अपडेट कर सकते हैं।',
      },
      {
        q: 'BoB में कौन-से सटीक KYC/ID दस्तावेज़ स्वीकार होते हैं?',
        a: 'आधिकारिक Banking Mantra गाइड में "valid KYC/ID proof" का उल्लेख है, लेकिन स्वीकार्य दस्तावेज़ों की सटीक सूची वहाँ प्रकाशित नहीं की गई है। अपनी Home Branch या टोल-फ्री 1800 5000 / 1800 5700 से आवश्यक दस्तावेज़ की पुष्टि करें।',
      },
      {
        q: 'Bank of Baroda के आधिकारिक टोल-फ्री हेल्पलाइन नंबर क्या हैं?',
        a: 'bankofbaroda.bank.in/contact-us पर आधिकारिक टोल-फ्री नंबर 1800 5000 और 1800 5700 प्रकाशित हैं (डेटासेट में दर्ज अन्य नंबर 1800-258-4435 है)। कॉल पर कभी भी OTP, ATM PIN या पासवर्ड साझा न करें।',
      },
    ];
    return {
      description: 'बैंक ऑफ बड़ौदा (BoB) में मोबाइल नंबर अपडेट: Home Branch में Mobile Number Updation फॉर्म, 24 घंटे, कोई शुल्क नहीं। टोल-फ्री 1800 5000।',
      quickAnswer: 'Bank of Baroda (BoB) के आधिकारिक गाइड (bankofbaroda.bank.in) के अनुसार घरेलू ग्राहकों को खाते का मोबाइल नंबर जोड़ने/बदलने के लिए Home/Base Branch में "Mobile Number Updation" फॉर्म (bobibanking.bankofbaroda.bank.in से डाउनलोड योग्य) व वैध KYC/ID प्रूफ जमा करना होता है — अपडेट में 24 घंटे लगते हैं, कोई शुल्क नहीं (zero charge) और प्रति खाता अधिकतम 1 नंबर। bob World / ATM से केवल MB/IB पंजीकरण होता है, प्राथमिक CBS मोबाइल बदलाव नहीं।',
      context: 'Bank of Baroda एक public sector bank है। बैंक की आधिकारिक Banking Mantra गाइड और bob World नीति के अनुसार घरेलू ग्राहकों के लिए प्राथमिक CBS मोबाइल नंबर Home/Base Branch से अपडेट होता है, जबकि NRI ग्राहकों के लिए Internet/Mobile Banking व NRI RLBO, Gandhinagar कूरियर विकल्प उपलब्ध हैं। स्रोत जांचे गए: 2026-12-13।',
      steps,
      faqs,
      benefits: [
        'बैंक के आधिकारिक FAQ के अनुसार प्रति खाता अधिकतम 1 मोबाइल नंबर पंजीकृत हो सकता है, कोई शुल्क नहीं (zero charge) और अपडेट के 24 घंटे में प्रभावी होता है।',
        'पंजीकृत मोबाइल होने के बाद ही bob World Mobile Banking, Baroda Connect Internet Banking और मिस्ड-कॉल सेवाओं (9966066511 / 9966066621) का उपयोग संभव है।',
      ],
      evidenceDisclosure: 'bankofbaroda.bank.in के अनुसार घरेलू ग्राहकों के लिए ऑनलाइन या ATM से खाते का प्राथमिक CBS मोबाइल नंबर बदलने की self-service सुविधा उपलब्ध नहीं है (Home/Base Branch अनिवार्य है) और Banking Mantra गाइड में स्वीकार्य KYC/ID दस्तावेज़ों की सटीक सूची प्रकाशित नहीं है। bob World/ATM केवल पहले से पंजीकृत मोबाइल पर डिजिटल बैंकिंग सक्रियण के लिए हैं। OTP, PIN और password किसी को न बताएं।',
      supportCard: {
        heading: '🎧 आधिकारिक Bank of Baroda संपर्क (bankofbaroda.bank.in/contact-us)',
        primaryPhone: '1800-5000',
        note: 'आधिकारिक टोल-फ्री: 1800 5000 / 1800 5700 (डेटासेट रिकॉर्ड: 1800-258-4435) · फॉर्म पोर्टल: bobibanking.bankofbaroda.bank.in।',
      },
      evidenceScope: 'BoB phone number record',
      sources: [
        { href: 'https://bankofbaroda.bank.in/banking-mantra/savings/articles/how-to-link-mobile-number-with-bank-account', label: 'BoB: How to Link Mobile Number with Bank Account (24h, जीरो शुल्क, 1 नंबर/खाता, NRI विकल्प)' },
        { href: 'https://bobibanking.bankofbaroda.bank.in/', label: 'BoB: Mobile Number Updation फॉर्म पोर्टल (bobibanking.bankofbaroda.bank.in)' },
        { href: 'https://bobworld.bankofbaroda.bank.in/', label: 'BoB: bob World Mobile Banking (पहले से पंजीकृत मोबाइल शर्त)' },
        { href: 'https://bankofbaroda.bank.in/faqs/digital-banking', label: 'BoB: Digital Banking FAQs' },
        { href: 'https://bobibanking.bankofbaroda.bank.in/corp/L001/additionalfiles/FAQ.pdf', label: 'BoB: Internet Banking FAQ PDF' },
        { href: 'https://bankofbaroda.bank.in/contact-us', label: 'BoB: Contact Us (1800 5000 / 1800 5700)' },
      ],
    };
  }

  if (bank.slug === 'odisha-grameen') {
    // Official public sources verified 2026-12-13 (balcheck-wave5a-verified-20261213.json):
    // - https://odishabank.bank.in/ (amalgamated Odisha Gramya Bank + Utkal Grameen Bank w.e.f. 2025-05-01, sponsored by Indian Overseas Bank)
    // - https://odishabank.bank.in/sms-alerts ("Register your mobile number in your Bank account... For further details, contact the nearest Branch.")
    // - https://odishabank.bank.in/net-banking (ebank.ogb.bank.in/RetailBanking/ & Mobile Banking self-reg requires already-registered mobile)
    // - https://odishabank.bank.in/mobile-banking
    // - https://odishabank.bank.in/head-office (Toll-Free 18002022505, Nodal Officer 0674-2353008, ATM Disputes/Card Block 18002022505 / 0674-2916147, Head Office 0674-2353001, customerservice@odishabank.bank.in / ogbho@odishabank.bank.in)
    // - Note: older /contactus page (source of 033-69026902 in banks.ts) now returns Page Not Found.
    // Evidence limits:
    // - Branch-only per /sms-alerts; NO online, ATM, SMS, or app-based self-service mobile number registration or change channel.
    // - NO downloadable mobile number registration/update PDF form on odishabank.bank.in.
    // - NO required KYC documents list, turnaround time, or SMS alert charges published on /sms-alerts.
    const steps = [
      {
        name: 'अपनी नजदीकी Odisha Grameen Bank शाखा से संपर्क करें (Branch-Only)',
        text: 'आधिकारिक odishabank.bank.in/sms-alerts पेज स्पष्ट कहता है कि अपने बैंक खाते में मोबाइल नंबर पंजीकृत कराने और विस्तृत प्रक्रिया के लिए अपनी नजदीकी शाखा (nearest Branch) से संपर्क करें। odishabank.bank.in पर कोई ऑनलाइन, ATM, SMS या ऐप-आधारित self-service मोबाइल अपडेट चैनल प्रकाशित नहीं है।',
      },
      {
        name: 'आवश्यक फॉर्म, KYC दस्तावेज़, शुल्क और समय शाखा से पूछें',
        text: 'odishabank.bank.in पर डाउनलोड करने योग्य मोबाइल नंबर अपडेट PDF फॉर्म, आवश्यक KYC दस्तावेज़ों की सूची, अपडेट में लगने वाला समय या SMS अलर्ट शुल्क प्रकाशित नहीं हैं। अपनी नजदीकी शाखा या टोल-फ्री 18002022505 पर जाने से पहले पुष्टि कर लें।',
      },
      {
        name: 'Net Banking / Mobile Banking सक्रियण और खाता मोबाइल अपडेट का अंतर समझें',
        text: 'odishabank.bank.in/net-banking के अनुसार OGB Net Banking (ebank.ogb.bank.in/RetailBanking/) और Mobile Banking में डेबिट कार्ड या शाखा के ज़रिए self-registration होता है, लेकिन इसके लिए पहले से पंजीकृत मोबाइल नंबर आवश्यक है — इनसे खाते का प्राथमिक मोबाइल नंबर नहीं बदलता।',
      },
    ];
    const faqs = [
      {
        q: 'Odisha Grameen Bank (OGB) में मोबाइल नंबर कैसे रजिस्टर या अपडेट करें?',
        a: 'आधिकारिक odishabank.bank.in/sms-alerts के अनुसार खाते में मोबाइल नंबर पंजीकृत करने या बदलने के लिए अपनी नजदीकी Odisha Grameen Bank शाखा (nearest Branch) से संपर्क करना आवश्यक है। सहायता के लिए आधिकारिक टोल-फ्री 18002022505 पर कॉल कर सकते हैं।',
      },
      {
        q: 'क्या Odisha Grameen Bank में ऑनलाइन, ATM, SMS या ऐप से मोबाइल नंबर बदला जा सकता है?',
        a: 'नहीं। 2026-12-13 को जांचे गए odishabank.bank.in पेजों पर ऑनलाइन, ATM, SMS या मोबाइल ऐप से खाते का मोबाइल नंबर जोड़ने/बदलने का कोई self-service विकल्प प्रकाशित नहीं है। OGB Net Banking (ebank.ogb.bank.in/RetailBanking/) और Mobile Banking स्वयं-पंजीकरण के लिए पहले से पंजीकृत मोबाइल आवश्यक है।',
      },
      {
        q: 'क्या odishabank.bank.in पर मोबाइल नंबर अपडेट फॉर्म PDF, KYC सूची, शुल्क या समय प्रकाशित है?',
        a: 'नहीं। odishabank.bank.in/sms-alerts पर कोई डाउनलोड करने योग्य PDF फॉर्म, आवश्यक KYC दस्तावेज़ों की सूची, turnaround time या SMS अलर्ट शुल्क प्रकाशित नहीं है। सटीक जानकारी अपनी नजदीकी शाखा से प्राप्त करें।',
      },
      {
        q: 'Odisha Gramya Bank और Utkal Grameen Bank के पुराने ग्राहकों के लिए क्या स्थिति है?',
        a: 'odishabank.bank.in के अनुसार 1 मई 2025 से Odisha Gramya Bank और Utkal Grameen Bank के विलय से Odisha Grameen Bank बना है (प्रायोजक बैंक: Indian Overseas Bank)। मोबाइल नंबर पंजीकरण/अपडेट के लिए अपनी नजदीकी OGB शाखा से संपर्क करें।',
      },
      {
        q: 'Odisha Grameen Bank का वर्तमान टोल-फ्री हेल्पलाइन और नोडल अधिकारी नंबर क्या है?',
        a: 'लाइव odishabank.bank.in हेडर और /head-office पेज पर आधिकारिक टोल-फ्री नंबर 18002022505, नोडल अधिकारी 0674-2353008, Head Office 0674-2353001, ATM विवाद/कार्ड ब्लॉक 18002022505 / 0674-2916147 और ईमेल customerservice@odishabank.bank.in व ogbho@odishabank.bank.in प्रकाशित हैं।',
      },
      {
        q: 'पुराने रिकॉर्ड में दिखने वाले 033-69026902 नंबर की क्या स्थिति है?',
        a: '033-69026902 पुराने /contactus पेज से दर्ज था, जो 2026-12-13 की लाइव जांच में Page Not Found लौटाता है। वर्तमान आधिकारिक सहायता के लिए लाइव वेबसाइट पर प्रकाशित टोल-फ्री 18002022505 या नोडल अधिकारी 0674-2353008 का उपयोग करें।',
      },
    ];
    return {
      description: 'ओडिशा ग्रामीण बैंक (odishabank.bank.in) मोबाइल नंबर रजिस्ट्रेशन: केवल शाखा प्रक्रिया, टोल-फ्री 18002022505 व नोडल 0674-2353008।',
      quickAnswer: 'Odisha Grameen Bank के आधिकारिक SMS Alerts पेज (odishabank.bank.in/sms-alerts) के अनुसार खाते में मोबाइल नंबर पंजीकृत करने के लिए अपनी नजदीकी शाखा (nearest Branch) से संपर्क करना होता है — कोई ऑनलाइन, ATM, SMS या ऐप self-service प्रक्रिया प्रकाशित नहीं है। लाइव आधिकारिक टोल-फ्री: 18002022505, नोडल अधिकारी: 0674-2353008।',
      context: 'Odisha Grameen Bank एक regional rural bank है, जो 1 मई 2025 को Odisha Gramya Bank और Utkal Grameen Bank के विलय से बना (प्रायोजक: Indian Overseas Bank)। लाइव odishabank.bank.in हेडर व /head-office पर टोल-फ्री 18002022505 प्रकाशित है (पुराना /contactus पेज Page Not Found लौटाता है)। स्रोत जांचे गए: 2026-12-13।',
      steps,
      faqs,
      benefits: [
        'odishabank.bank.in/sms-alerts के अनुसार खाते में मोबाइल नंबर पंजीकृत होने पर सभी वित्तीय लेन-देन के SMS अलर्ट प्राप्त किए जा सकते हैं।',
        'OGB Net Banking (ebank.ogb.bank.in/RetailBanking/) और Mobile Banking के self-registration के लिए भी पहले से पंजीकृत मोबाइल आवश्यक है।',
      ],
      evidenceDisclosure: 'odishabank.bank.in पर ऑनलाइन, ATM, SMS या ऐप से मोबाइल नंबर जोड़ने/बदलने का कोई self-service चैनल, डाउनलोड करने योग्य PDF फॉर्म, KYC दस्तावेज़ सूची, लगने वाला समय (turnaround time) या SMS अलर्ट शुल्क प्रकाशित नहीं है। OTP, PIN और password किसी को न बताएं।',
      supportCard: {
        heading: '🎧 आधिकारिक Odisha Grameen Bank संपर्क (odishabank.bank.in/head-office)',
        primaryPhone: '1800-202-2505',
        note: 'टोल-फ्री: 18002022505 · नोडल अधिकारी: 0674-2353008 · ATM विवाद/कार्ड ब्लॉक: 18002022505 / 0674-2916147 · Head Office: 0674-2353001 · ईमेल: customerservice@odishabank.bank.in, ogbho@odishabank.bank.in। (नोट: पुराना /contactus पेज Page Not Found है।)',
      },
      evidenceScope: 'Odisha Grameen phone number record',
      sources: [
        { href: 'https://odishabank.bank.in/sms-alerts', label: 'OGB: SMS Alerts (शाखा-आधारित मोबाइल नंबर पंजीकरण)' },
        { href: 'https://odishabank.bank.in/head-office', label: 'OGB: Head Office व आधिकारिक संपर्क (18002022505, 0674-2353008)' },
        { href: 'https://odishabank.bank.in/net-banking', label: 'OGB: Net Banking (ebank.ogb.bank.in/RetailBanking/)' },
        { href: 'https://odishabank.bank.in/mobile-banking', label: 'OGB: Mobile Banking जानकारी' },
        { href: 'https://odishabank.bank.in/', label: 'OGB: आधिकारिक वेबसाइट व 1 मई 2025 विलय संदर्भ' },
      ],
    };
  }

  if (bank.slug === 'psb') {
    // Official public sources verified 2026-12-13 (balcheck-wave5a-verified-20261213.json):
    // - https://punjabandsind.bank.in/system/uploads/document/2150_2025103012013676759.pdf
    //   (Official PSB UnIC & UPI FAQs: mobile number must be registered/updated in CBS — SMSREG updated by branch)
    // - https://punjabandsind.bank.in/content/sms-banking-how-to-use (SMS Banking 9773056161 / 8082656161; card block 8828554038 — requires registered mobile)
    // - https://punjabandsind.bank.in/content/psb-unic-digital-banking (PSB UnIC https://psbunic.punjabandsind.bank.in/PSB/#/nliLanding requires already-registered mobile for SIM binding & registration via Bank Token, Debit Card, or Aadhaar)
    // - https://punjabandsind.bank.in/content/retail-mobile-banking
    // - https://punjabandsind.bank.in/content/retail-internet-banking
    // - https://punjabandsind.bank.in/content/applicationforms (no dedicated mobile-number update PDF)
    // - https://punjabandsind.bank.in/content/customer-care
    // - https://punjabandsind.bank.in/ (Toll-Free 1800-419-8300)
    // Evidence limits:
    // - NO online, ATM, or PSB UnIC self-service flow to register or change the primary mobile number in CBS.
    // - NO dedicated downloadable mobile number registration/update PDF form on /content/applicationforms.
    // - NO turnaround time or fee published for mobile number update.
    const steps = [
      {
        name: 'अपनी PSB शाखा में जाकर CBS (SMSREG) में मोबाइल नंबर अपडेट कराएँ',
        text: 'आधिकारिक PSB UnIC और UPI FAQs PDF (punjabandsind.bank.in) के अनुसार आपका मोबाइल नंबर बैंक के CBS सिस्टम में शाखा द्वारा पंजीकृत/अपडेट (SMSREG updated by branch) होना आवश्यक है। मोबाइल नंबर बदलने पर भी शाखा के माध्यम से CBS रिकॉर्ड अपडेट कराना होता है।',
      },
      {
        name: 'शाखा से फॉर्म, KYC दस्तावेज़, शुल्क और समय की पुष्टि करें',
        text: 'punjabandsind.bank.in/content/applicationforms पर मोबाइल नंबर अपडेट के लिए कोई अलग डाउनलोड करने योग्य PDF फॉर्म प्रकाशित नहीं है और न ही शुल्क या लगने वाला समय (turnaround time) प्रकाशित है। अपनी शाखा या टोल-फ्री 1800-419-8300 से आवश्यक विवरण पूछें।',
      },
      {
        name: 'CBS अपडेट के बाद ही PSB UnIC और SMS Banking सक्रिय करें',
        text: 'PSB UnIC ऐप/वेब (psbunic.punjabandsind.bank.in) में SIM binding व पंजीकरण (Bank Token, Debit Card या Aadhaar द्वारा) और SMS Banking (9773056161 / 8082656161; कार्ड ब्लॉक 8828554038) दोनों पहले से CBS में पंजीकृत मोबाइल नंबर की अपेक्षा करते हैं — इनसे प्राथमिक मोबाइल नंबर नहीं बदला जाता।',
      },
    ];
    const faqs = [
      {
        q: 'Punjab & Sind Bank (PSB) में मोबाइल नंबर कैसे रजिस्टर या अपडेट करें?',
        a: 'आधिकारिक PSB UnIC व UPI FAQs (2150_2025103012013676759.pdf) के अनुसार मोबाइल नंबर को बैंक के CBS रिकॉर्ड में शाखा के माध्यम से पंजीकृत/अपडेट (SMSREG updated by branch) कराना आवश्यक है। सहायता के लिए टोल-फ्री 1800-419-8300 पर संपर्क करें।',
      },
      {
        q: 'क्या PSB UnIC ऐप, नेट बैंकिंग या ATM से खाते का प्राथमिक मोबाइल नंबर बदल सकते हैं?',
        a: 'नहीं। 2026-12-13 को जांचे गए punjabandsind.bank.in पेजों पर CBS का प्राथमिक मोबाइल नंबर ऑनलाइन, ATM या PSB UnIC से बदलने की कोई self-service प्रक्रिया प्रकाशित नहीं है। PSB UnIC में SIM binding के लिए पहले से पंजीकृत मोबाइल नंबर जरूरी है।',
      },
      {
        q: 'PSB UnIC और SMS Banking के लिए CBS (SMSREG) अपडेट क्यों आवश्यक है?',
        a: 'PSB UnIC (psbunic.punjabandsind.bank.in) में Bank Token, Debit Card या Aadhaar के ज़रिए पंजीकरण व SIM binding के लिए और SMS Banking (9773056161 / 8082656161; कार्ड ब्लॉक 8828554038) के लिए पहले से शाखा द्वारा CBS में SMSREG अपडेट होना आवश्यक है।',
      },
      {
        q: 'क्या punjabandsind.bank.in/content/applicationforms पर मोबाइल नंबर अपडेट फॉर्म PDF उपलब्ध है?',
        a: 'नहीं। 2026-12-13 को जांचे गए /content/applicationforms पेज पर मोबाइल नंबर पंजीकरण या अपडेट के लिए कोई समर्पित डाउनलोड करने योग्य PDF फॉर्म प्रकाशित नहीं है — अपनी PSB शाखा से आवेदन प्रक्रिया लें।',
      },
      {
        q: 'PSB में मोबाइल नंबर अपडेट का शुल्क और लगने वाला समय कितना है?',
        a: 'punjabandsind.bank.in पर मोबाइल नंबर अपडेट के लिए कोई शुल्क (fee) या लगने वाला समय (turnaround time) प्रकाशित नहीं है। हम किसी तय समय या मुफ़्त सेवा का अनुमान नहीं लगाते — सटीक जानकारी अपनी शाखा या 1800-419-8300 से पूछें।',
      },
      {
        q: 'Punjab & Sind Bank की आधिकारिक टोल-फ्री हेल्पलाइन क्या है?',
        a: 'punjabandsind.bank.in के अनुसार आधिकारिक टोल-फ्री नंबर 1800-419-8300 है। कॉल या अनजान लिंक पर कभी भी OTP, ATM PIN या पासवर्ड साझा न करें।',
      },
    ];
    return {
      description: 'पंजाब एंड सिंध बैंक (PSB) मोबाइल नंबर रजिस्ट्रेशन: शाखा में CBS (SMSREG) अपडेट आवश्यक। ऑनलाइन/ATM बदलाव प्रकाशित नहीं; 1800-419-8300।',
      quickAnswer: 'Punjab & Sind Bank (PSB) के आधिकारिक UnIC व UPI FAQs (punjabandsind.bank.in) के अनुसार खाते का मोबाइल नंबर शाखा के माध्यम से CBS (SMSREG) में पंजीकृत/अपडेट कराना आवश्यक है। ऑनलाइन, ATM या PSB UnIC से प्राथमिक मोबाइल बदलने की कोई self-service प्रक्रिया प्रकाशित नहीं है। टोल-फ्री हेल्पलाइन: 1800-419-8300।',
      context: 'Punjab & Sind Bank एक public sector bank है। आधिकारिक PSB UnIC FAQs के अनुसार PSB UnIC (ऐप/वेब) में SIM binding तथा SMS Banking (9773056161 / 8082656161) के उपयोग से पहले शाखा द्वारा CBS में SMSREG अपडेट आवश्यक है। स्रोत जांचे गए: 2026-12-13।',
      steps,
      faqs,
      benefits: [
        'शाखा से CBS (SMSREG) अपडेट होने के बाद PSB UnIC (Bank Token, Debit Card या Aadhaar पंजीकरण) और UPI में SIM binding संभव होती है।',
        'आधिकारिक SMS Banking (9773056161 / 8082656161; कार्ड ब्लॉक 8828554038) और मिस्ड-कॉल बैलेंस (7039035156) पहले से पंजीकृत मोबाइल पर काम करते हैं।',
      ],
      evidenceDisclosure: 'punjabandsind.bank.in पर CBS में प्राथमिक मोबाइल नंबर पंजीकृत या बदलने के लिए कोई ऑनलाइन, ATM या PSB UnIC self-service प्रक्रिया, /content/applicationforms पर अलग PDF फॉर्म, शुल्क (fee) या लगने वाला समय (turnaround time) प्रकाशित नहीं है। OTP, PIN और password किसी को न बताएं।',
      supportCard: {
        heading: '🎧 आधिकारिक Punjab & Sind Bank संपर्क (punjabandsind.bank.in)',
        primaryPhone: '1800-419-8300',
        note: 'आधिकारिक टोल-फ्री: 1800-419-8300 · SMS Banking: 9773056161 / 8082656161 · कार्ड ब्लॉक SMS: 8828554038।',
      },
      evidenceScope: 'PSB phone number record',
      sources: [
        { href: 'https://punjabandsind.bank.in/system/uploads/document/2150_2025103012013676759.pdf', label: 'PSB: आधिकारिक UnIC व UPI FAQs PDF (CBS SMSREG शाखा अपडेट नियम)' },
        { href: 'https://punjabandsind.bank.in/content/sms-banking-how-to-use', label: 'PSB: SMS Banking निर्देश (9773056161 / 8082656161, 8828554038)' },
        { href: 'https://punjabandsind.bank.in/content/psb-unic-digital-banking', label: 'PSB: UnIC Digital Banking जानकारी' },
        { href: 'https://punjabandsind.bank.in/content/retail-mobile-banking', label: 'PSB: Retail Mobile Banking' },
        { href: 'https://punjabandsind.bank.in/content/retail-internet-banking', label: 'PSB: Retail Internet Banking' },
        { href: 'https://punjabandsind.bank.in/content/applicationforms', label: 'PSB: Application Forms पेज' },
        { href: 'https://punjabandsind.bank.in/content/customer-care', label: 'PSB: Customer Care' },
        { href: 'https://punjabandsind.bank.in/', label: 'PSB: आधिकारिक वेबसाइट व टोल-फ्री 1800-419-8300' },
      ],
    };
  }

  if (bank.slug === 'baroda-up-gramin') {
    // Official public sources verified 2026-12-13 (balcheck-wave5b-verified-20261213.json):
    // - Baroda U.P. Bank, Aryavart Bank, and Prathama U.P. Gramin Bank amalgamated into Uttar Pradesh Gramin Bank (UPGB)
    //   w.e.f. 2025-05-01 per Gazette of India Notification CG-DL-E-07042025-262329 dated 2025-04-07.
    // - Official domains: https://upgb.bank.in and https://ibanking.upgb.bank.in
    // - https://upgb.bank.in/AMALGAMATION.php & https://upgb.bank.in/webdata/pdf/FAQ%20English-revised.pdf (keep registered mobile & email updated)
    // - https://upgb.bank.in/webdata/pdf/ATM%20Onboarding.pdf (Branch/Customer must ensure mobile registered before applying for ATM card)
    // - https://upgb.bank.in/webdata/pdf/Mobile_Banking_2025.pdf (UPGB M-Tarang requires Branch & E-Banking registration + verification SMS from registered mobile)
    // - https://upgb.bank.in/ (Active toll-free 1800-180-0225, alternate landline 0120-682-5325; banner notes 1800-102-0304 currently non-operational due to technical reasons; 24x7 card blocking 1800-229-779 / +91 93239 90644)
    // Evidence limits:
    // - NO online, ATM, or SMS self-service procedure for registering or changing a mobile number on upgb.bank.in.
    // - NO required KYC/identity documents list or turnaround time published for mobile number update at UPGB branches.
    // - Legacy barodaupbank.in and 1800-180-7700 are NOT published on upgb.bank.in (and Miss-Call-Facility.php / sms-alert.php returned empty/no details on 2026-12-13 batch B check).
    const steps = [
      {
        name: 'UPGB विलय समझें और अपनी होम/बेस शाखा में जाएँ',
        text: 'भारत के राजपत्र अधिसूचना CG-DL-E-07042025-262329 (दिनांक 7 अप्रैल 2025) के अनुसार 1 मई 2025 से Baroda U.P. Bank, Aryavart Bank और Prathama U.P. Gramin Bank का विलय होकर Uttar Pradesh Gramin Bank (UPGB, आधिकारिक साइट upgb.bank.in) बन गया है। मोबाइल नंबर पंजीकरण या अपडेट के लिए अपनी UPGB शाखा से संपर्क करें।',
      },
      {
        name: 'शाखा से फॉर्म, KYC दस्तावेज़ और लगने वाला समय पूछें',
        text: 'upgb.bank.in पर ऑनलाइन, ATM या SMS से मोबाइल नंबर जोड़ने/बदलने की कोई self-service प्रक्रिया प्रकाशित नहीं है, और न ही आवश्यक KYC दस्तावेज़ों की सूची या turnaround time प्रकाशित है। अपनी शाखा या सक्रिय टोल-फ्री 1800-180-0225 / 0120-682-5325 से पुष्टि करें।',
      },
      {
        name: 'ATM कार्ड और UPGB M-Tarang से पहले मोबाइल पंजीकरण सुनिश्चित करें',
        text: 'आधिकारिक ATM Onboarding.pdf के अनुसार ATM कार्ड के लिए आवेदन करने से पहले खाते में मोबाइल नंबर पंजीकृत होना आवश्यक है, और Mobile_Banking_2025.pdf के अनुसार UPGB M-Tarang के लिए Branch & E-Banking पंजीकरण तथा पंजीकृत मोबाइल से सत्यापन SMS आवश्यक है।',
      },
    ];
    const faqs = [
      {
        q: 'Baroda UP Bank (अब UPGB) में मोबाइल नंबर कैसे रजिस्टर या बदलें?',
        a: '1 मई 2025 से Baroda U.P. Bank का विलय Uttar Pradesh Gramin Bank (UPGB, upgb.bank.in) में हो चुका है (Gazette CG-DL-E-07042025-262329)। upgb.bank.in पर कोई ऑनलाइन/ATM self-service प्रक्रिया प्रकाशित नहीं है — मोबाइल नंबर पंजीकरण या अपडेट के लिए अपनी UPGB शाखा में जाएँ।',
      },
      {
        q: 'क्या upgb.bank.in या ATM / SMS से Baroda UP खाते का मोबाइल नंबर बदल सकते हैं?',
        a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक upgb.bank.in पेजों व PDFs पर ऑनलाइन, ATM या SMS से मोबाइल नंबर जोड़ने या बदलने की कोई self-service प्रक्रिया प्रकाशित नहीं है।',
      },
      {
        q: 'UPGB (पूर्व Baroda UP Bank) के वर्तमान सक्रिय हेल्पलाइन नंबर क्या हैं?',
        a: 'लाइव upgb.bank.in होमपेज नोटिस के अनुसार सक्रिय टोल-फ्री नंबर 1800-180-0225 और वैकल्पिक लैंडलाइन 0120-682-5325 है (24×7 कार्ड ब्लॉकिंग: 1800-229-779 / +91 93239 90644)। आधिकारिक बैनर के अनुसार तकनीकी कारणों से 1800-102-0304 फिलहाल अस्थायी रूप से बंद (non-operational) है।',
      },
      {
        q: 'पुराने रिकॉर्ड में दर्ज barodaupbank.in और 1800-180-7700 की क्या स्थिति है?',
        a: 'विलय के बाद बैंक की आधिकारिक वेबसाइट अब upgb.bank.in (और इंटरनेट बैंकिंग ibanking.upgb.bank.in) है। पुराने 1800-180-7700 नंबर की पुष्टि लाइव upgb.bank.in पर प्रकाशित नहीं है — सहायता के लिए सक्रिय 1800-180-0225 या 0120-682-5325 उपयोग करें।',
      },
      {
        q: 'UPGB शाखा में मोबाइल नंबर अपडेट के लिए कौन-से दस्तावेज़ और कितना समय लगता है?',
        a: 'upgb.bank.in पर मोबाइल नंबर अपडेट के लिए आवश्यक KYC/पहचान दस्तावेज़ों की सूची या turnaround time प्रकाशित नहीं है। हम किसी तय समय या दस्तावेज़ सूची का अनुमान नहीं लगाते — अपनी शाखा से पुष्टि करें।',
      },
      {
        q: 'ATM कार्ड और UPGB M-Tarang के लिए मोबाइल पंजीकरण क्यों ज़रूरी है?',
        a: 'आधिकारिक ATM Onboarding.pdf के अनुसार ATM कार्ड आवेदन से पहले खाते में मोबाइल नंबर पंजीकृत होना जरूरी है, और Mobile_Banking_2025.pdf के अनुसार UPGB M-Tarang सक्रिय करने के लिए Branch & E-Banking पंजीकरण के साथ पंजीकृत मोबाइल से सत्यापन SMS भेजना होता है।',
      },
    ];
    return {
      description: 'बड़ौदा यूपी बैंक (अब UPGB — 1 मई 2025 विलय, upgb.bank.in) मोबाइल नंबर रजिस्ट्रेशन: शाखा प्रक्रिया, सक्रिय टोल-फ्री 1800-180-0225।',
      quickAnswer: 'Baroda U.P. Bank (Aryavart Bank व Prathama U.P. Gramin Bank सहित) 1 मई 2025 से Uttar Pradesh Gramin Bank (UPGB — upgb.bank.in, Gazette CG-DL-E-07042025-262329) में विलय हो चुका है। upgb.bank.in पर ऑनलाइन/ATM/SMS मोबाइल अपडेट प्रक्रिया प्रकाशित नहीं है — मोबाइल नंबर पंजीकरण या बदलने के लिए अपनी UPGB शाखा में जाएँ। सक्रिय हेल्पलाइन: 1800-180-0225 / 0120-682-5325।',
      context: 'Baroda UP Gramin Bank (Baroda U.P. Bank) 1 मई 2025 से Uttar Pradesh Gramin Bank (UPGB, upgb.bank.in) में विलय हो चुका है (Gazette CG-DL-E-07042025-262329 दिनांक 7 अप्रैल 2025)। आधिकारिक होमपेज बैनर के अनुसार 1800-102-0304 तकनीकी कारणों से फिलहाल non-operational है; सक्रिय संपर्क 1800-180-0225 व 0120-682-5325 हैं। स्रोत जांचे गए: 2026-12-13।',
      steps,
      faqs,
      benefits: [
        'UPGB Amalgamation FAQ (FAQ English-revised.pdf) के अनुसार नियमित अपडेट के लिए पंजीकृत मोबाइल नंबर व ईमेल अपडेट रखना आवश्यक है।',
        'ATM Onboarding.pdf और Mobile_Banking_2025.pdf के अनुसार ATM कार्ड आवेदन व UPGB M-Tarang सक्रियण के लिए पहले से खाते में मोबाइल नंबर पंजीकृत होना आवश्यक है।',
      ],
      evidenceDisclosure: 'upgb.bank.in पर ऑनलाइन, ATM या SMS से मोबाइल नंबर जोड़ने/बदलने की कोई self-service प्रक्रिया, आवश्यक KYC/ID दस्तावेज़ सूची या turnaround time प्रकाशित नहीं है। पुराना डोमेन barodaupbank.in और नंबर 1800-180-7700 लाइव upgb.bank.in पर प्रकाशित नहीं हैं। OTP, PIN और password किसी को न बताएं।',
      supportCard: {
        heading: '🎧 आधिकारिक UPGB (पूर्व Baroda UP Bank) संपर्क (upgb.bank.in)',
        primaryPhone: '1800-180-0225',
        note: 'सक्रिय टोल-फ्री: 1800-180-0225 · वैकल्पिक लैंडलाइन: 0120-682-5325 · 24×7 कार्ड ब्लॉक: 1800-229-779 / +91 93239 90644। (आधिकारिक बैनर: 1800-102-0304 फिलहाल तकनीकी कारणों से बंद है।)',
      },
      evidenceScope: 'Baroda UP legacy phone record',
      sources: [
        { href: 'https://upgb.bank.in/', label: 'UPGB: आधिकारिक वेबसाइट व सक्रिय हेल्पलाइन नोटिस (1800-180-0225 / 0120-682-5325)' },
        { href: 'https://upgb.bank.in/AMALGAMATION.php', label: 'UPGB: 1 मई 2025 विलय अधिसूचना (CG-DL-E-07042025-262329)' },
        { href: 'https://upgb.bank.in/webdata/pdf/FAQ%20English-revised.pdf', label: 'UPGB: Amalgamation FAQ (संशोधित PDF)' },
        { href: 'https://upgb.bank.in/webdata/pdf/ATM%20Onboarding.pdf', label: 'UPGB: ATM Onboarding दिशानिर्देश PDF' },
        { href: 'https://upgb.bank.in/webdata/pdf/Mobile_Banking_2025.pdf', label: 'UPGB: M-Tarang Mobile Banking 2025 दिशानिर्देश PDF' },
        { href: 'https://upgb.bank.in/cms/complaint.php', label: 'UPGB: शिकायत व संपर्क पोर्टल' },
        { href: 'https://ibanking.upgb.bank.in/', label: 'UPGB: आधिकारिक Internet Banking पोर्टल (ibanking.upgb.bank.in)' },
      ],
    };
  }

  if (bank.slug === 'sbi') {
    // Official public sources verified 2026-12-13 (balcheck-wave5b-verified-20261213.json):
    // - https://retail.sbi.bank.in/retail/mobilenoupdateguidelines.htm
    // - https://sbi.bank.in/documents/136/1364568/MOBILE_NO_UPDATE.pdf
    //   (OnlineSBI Profile -> Personal Details -> Change Mobile No. via 3 official modes:
    //    1. By OTP on both old & new numbers + SMS 'ACTIVATE <8 digit OTP value> <13 digit reference number>' to 567676 within 4 hours
    //    2. IRATA at State Bank Group ATM: 10-digit INB reference number -> Services -> Others -> Internet Banking Request Approval
    //    3. Approval Through Contact Center: call within next 3 working days on new mobile number only
    //    Plus SBI ATM Registration -> Mobile Number Registration -> Change Mobile Number + 567676 within 4 hours;
    //    Plus SBI Branch Letter of Request / first-time registration / NRI by post)
    // - https://retail.sbi.bank.in/sbijava/retail/html/retail_sms_alert_faq_0.html
    // - https://onlinesbi.sbi.bank.in/sbustaticweb/mobile/faq.html (FAQ #22: first register with Branch, or change through Profile Settings where applicable)
    // - https://sbi.bank.in/web/customer-care/contact-centre & https://sbi.bank.in/web/customer-care/contact-us
    //   (Toll-Free: 1800 1234, 1800 2100, 1800 11 2211, 1800 425 3800; Paid: 080-26599990; Unauthorised: 1800 11 1109 / 94491 12211)
    // Evidence limits:
    // - Self-service mobile number change inside YONO / State Bank Anywhere mobile app without visiting branch/ATM/OnlineSBI is not officially published.
    const steps = [
      {
        name: 'OnlineSBI Internet Banking (Profile → Personal Details → Change Mobile No. — 3 आधिकारिक अनुमोदन विकल्प)',
        text: 'retail.sbi.bank.in पर लॉगिन कर Profile → Personal Details → Change Mobile No. चुनें और 3 में से एक विकल्प पूरा करें: (1) पुराने व नए दोनों नंबरों पर OTP: 8-अंकीय OTP व 13-अंकीय रेफरेंस नंबर मिलने पर 4 घंटे के भीतर दोनों नंबरों से 567676 पर "ACTIVATE <8 digit OTP value> <13 digit reference number>" SMS भेजें; (2) IRATA (ATM अनुमोदन): 10-अंकीय INB रेफरेंस नंबर लेकर किसी State Bank Group ATM पर कार्ड स्वाइप कर Services → Others → Internet Banking Request Approval में दर्ज करें; (3) Contact Center अनुमोदन: अगले 3 कार्य दिवसों (3 working days) के भीतर केवल नए मोबाइल नंबर पर Contact Center से कॉल आने पर पहचान व रेफरेंस नंबर सत्यापित कराएँ।',
      },
      {
        name: 'SBI ATM के माध्यम से (Registration → Mobile Number Registration → Change Mobile Number)',
        text: 'आधिकारिक MOBILE_NO_UPDATE.pdf के अनुसार नजदीकी SBI ATM में कार्ड स्वाइप करें → Registration चुनें → ATM PIN दर्ज करें → Mobile Number Registration → Change Mobile Number चुनें → पुराना और नया मोबाइल नंबर दर्ज व पुष्टि करें → SMS में प्राप्त OTP और रेफरेंस नंबर को 4 घंटे के भीतर पुराने व नए दोनों नंबरों से निर्धारित ACTIVATE प्रारूप में 567676 पर भेजें।',
      },
      {
        name: 'SBI शाखा में लिखित अनुरोध (Letter of Request)',
        text: 'नजदीकी SBI शाखा (या पहली बार मोबाइल पंजीकरण हेतु होम शाखा; NRI ग्राहकों के लिए डाक से लिखित अनुरोध) में Letter of Request भरकर जमा करें। सत्यापन के बाद शाखा नंबर अपडेट करती है और स्थिति SMS भेजती है।',
      },
    ];
    const faqs = [
      {
        q: 'SBI OnlineSBI Internet Banking से मोबाइल नंबर बदलने के 3 आधिकारिक तरीके क्या हैं?',
        a: 'retail.sbi.bank.in (Profile → Personal Details → Change Mobile No.) में 3 आधिकारिक अनुमोदन विकल्प हैं: (1) दोनों नंबरों पर OTP और 4 घंटे में 567676 पर "ACTIVATE <8 digit OTP value> <13 digit reference number>" SMS; (2) IRATA — State Bank Group ATM पर Services → Others → Internet Banking Request Approval में 10-अंकीय INB रेफरेंस नंबर; (3) Contact Center — अगले 3 कार्य दिवसों में नए नंबर पर कॉल सत्यापन।',
      },
      {
        q: 'SBI ATM से मोबाइल नंबर कैसे बदलें?',
        a: 'आधिकारिक MOBILE_NO_UPDATE.pdf के अनुसार SBI ATM पर कार्ड स्वाइप कर Registration → ATM PIN → Mobile Number Registration → Change Mobile Number चुनें, पुराना व नया नंबर दर्ज करें और दोनों नंबरों पर मिले OTP व रेफरेंस नंबर को 4 घंटे के भीतर ACTIVATE प्रारूप में 567676 पर SMS करें।',
      },
      {
        q: 'यदि पुराना SIM उपलब्ध न हो या पहली बार मोबाइल नंबर जोड़ना हो तो क्या करें?',
        a: 'OnlineSBI में IRATA (SBI Group ATM पर 10-अंकीय INB रेफरेंस अनुमोदन) या Contact Center (3 कार्य दिवसों में केवल नए नंबर पर कॉल) विकल्प उपलब्ध हैं। पहली बार मोबाइल नंबर पंजीकरण या इंटरनेट बैंकिंग न होने की स्थिति में नजदीकी/होम SBI शाखा में Letter of Request जमा करें।',
      },
      {
        q: 'क्या YONO या State Bank Anywhere ऐप के भीतर सीधे मोबाइल नंबर बदलने की प्रक्रिया प्रकाशित है?',
        a: 'नहीं। बिना शाखा, ATM या OnlineSBI के केवल YONO / State Bank Anywhere ऐप के अंदर से मोबाइल नंबर बदलने की self-service प्रक्रिया प्रकाशित नहीं है (State Bank Anywhere FAQ #22 के अनुसार पहले शाखा में पंजीकरण कराएँ या लागू होने पर Profile Settings देखें)।',
      },
      {
        q: '567676 पर ACTIVATE SMS कितने समय में भेजना होता है?',
        a: 'आधिकारिक SBI गाइडलाइंस (mobilenoupdateguidelines.htm व MOBILE_NO_UPDATE.pdf) के अनुसार OTP और 13-अंकीय रेफरेंस नंबर मिलने के 4 घंटे के भीतर पुराने और नए दोनों मोबाइल नंबरों से "ACTIVATE <8 digit OTP value> <13 digit reference number>" लिखकर 567676 पर SMS भेजना आवश्यक है।',
      },
      {
        q: 'SBI ग्राहक सहायता के आधिकारिक टोल-फ्री नंबर और ईमेल क्या हैं?',
        a: 'sbi.bank.in के अनुसार टोल-फ्री नंबर 1800 1234, 1800 2100, 1800 11 2211 (1800-11-2211) और 1800 425 3800 हैं; पेड नंबर 080-26599990, अनधिकृत लेन-देन रिपोर्टिंग 1800 11 1109 / 94491 12211 और ईमेल contactcentre@sbi.co.in व customercare@sbi.co.in हैं।',
      },
    ];
    return {
      description: 'भारतीय स्टेट बैंक (SBI) मोबाइल नंबर अपडेट: OnlineSBI के 3 तरीके (567676 SMS 4 घंटे, IRATA ATM, Contact Centre 3 दिन), ATM व शाखा।',
      quickAnswer: 'State Bank of India (SBI) के आधिकारिक sbi.bank.in / retail.sbi.bank.in निर्देशों के अनुसार मोबाइल नंबर बदलने के 3 सत्यापित माध्यम हैं: (1) OnlineSBI (Profile → Personal Details → Change Mobile No.) में OTP+567676 SMS (4 घंटे में), IRATA (ATM अनुमोदन) या Contact Center कॉल (3 कार्य दिवस); (2) SBI ATM (Registration → Mobile Number Registration → Change Mobile Number); (3) SBI शाखा में Letter of Request। टोल-फ्री: 1800 1234 / 1800 2100 / 1800 11 2211।',
      context: 'State Bank of India एक public sector bank है। आधिकारिक sbi.bank.in व retail.sbi.bank.in दस्तावेज़ों में OnlineSBI के तीन अनुमोदन विकल्पों (OTP+567676, IRATA, Contact Center), SBI ATM और SBI शाखा की स्पष्ट प्रक्रिया प्रकाशित है। स्रोत जांचे गए: 2026-12-13।',
      steps,
      faqs,
      benefits: [
        'OnlineSBI में पुराने नंबर के बिना भी IRATA (State Bank Group ATM) या Contact Center (नए नंबर पर कॉल) से अनुमोदन का विकल्प उपलब्ध है।',
        'पंजीकृत मोबाइल नंबर से SMS Alerts, OnlineSBI OTP और SBI Quick मिस्ड-कॉल सेवाओं का सुरक्षित उपयोग किया जा सकता है।',
      ],
      evidenceDisclosure: 'YONO / State Bank Anywhere मोबाइल ऐप के भीतर से बिना शाखा, ATM या OnlineSBI जाए सीधे मोबाइल नंबर बदलने की self-service प्रक्रिया प्रकाशित नहीं है (State Bank Anywhere FAQ #22 के अनुसार पहले शाखा से पंजीकरण या लागू होने पर Profile Settings देखें)। केवल आधिकारिक sbi.bank.in / retail.sbi.bank.in पोर्टल उपयोग करें; OTP, ATM PIN या पासवर्ड किसी को न बताएं।',
      supportCard: {
        heading: '🎧 आधिकारिक SBI Contact Centre (sbi.bank.in/web/customer-care/contact-us)',
        primaryPhone: '1800-11-2211',
        note: 'टोल-फ्री: 1800 1234 / 1800 2100 / 1800 11 2211 / 1800 425 3800 · पेड: 080-26599990 · अनधिकृत लेन-देन: 1800 11 1109 / 94491 12211 · ईमेल: contactcentre@sbi.co.in, customercare@sbi.co.in।',
      },
      evidenceScope: 'SBI phone number record',
      sources: [
        { href: 'https://retail.sbi.bank.in/retail/mobilenoupdateguidelines.htm', label: 'SBI: OnlineSBI Mobile Number Update Guidelines (OTP/567676, IRATA, Contact Center)' },
        { href: 'https://sbi.bank.in/documents/136/1364568/MOBILE_NO_UPDATE.pdf', label: 'SBI: आधिकारिक MOBILE_NO_UPDATE.pdf (OnlineSBI, SBI ATM व Branch प्रक्रिया)' },
        { href: 'https://retail.sbi.bank.in/sbijava/retail/html/retail_sms_alert_faq_0.html', label: 'SBI: Retail SMS Alert FAQ (Branch व NRI अनुरोध)' },
        { href: 'https://onlinesbi.sbi.bank.in/sbustaticweb/mobile/faq.html', label: 'SBI: State Bank Anywhere Mobile FAQ (#22)' },
        { href: 'https://sbi.bank.in/web/customer-care/contact-centre', label: 'SBI: Contact Centre जानकारी' },
        { href: 'https://sbi.bank.in/web/customer-care/contact-us', label: 'SBI: Contact Us (1800 1234, 1800 2100, 1800 11 2211, 1800 425 3800)' },
      ],
    };
  }

  if (bank.slug === 'assam-gramin') {
    // Official public sources verified 2026-12-13 (balcheck-wave5b-verified-20261213.json):
    // - https://agvb.bank.in/ (Header/Footer CALL US toll-free: 1800-180-7777; Head Office email hoagb@agvb.bank.in)
    // - https://agvb.bank.in/sub-content/banking-product/digital-and-online-banking/missed-call-banking (1800-202-3006 from bank registered mobile number)
    // - https://agvb.bank.in/sub-content/banking-product/digital-and-online-banking/sms-banking (9278365450: BAL <A/C>, MINSTMT <A/C>, HOT <CARD> from bank registered mobile)
    // - https://agvb.bank.in/sub-content/banking-product/digital-and-online-banking/whatsapp-banking ('Hi' to 9278365450 from bank registered mobile)
    // - https://agvb.bank.in/sub-content/banking-product/digital-and-online-banking/mobile-banking (ATM card holders register & bind device)
    // - https://agvb.bank.in/menu-content/get-content/services/e-kyc & /c-kyc & /others/grievance
    // Evidence limits:
    // - NO dedicated mobile number registration or change procedure (branch form, KYC documents, turnaround time, or ATM/online self-service availability) published on agvb.bank.in.
    const steps = [
      {
        name: 'खाते में मोबाइल नंबर अपडेट के लिए अपनी AGVB शाखा से संपर्क करें',
        text: 'Assam Gramin Vikash Bank (Assam Gramin Bank / AGVB) की आधिकारिक वेबसाइट agvb.bank.in पर खाते का मोबाइल नंबर ऑनलाइन, ATM या SMS से जोड़ने या बदलने की कोई self-service प्रक्रिया प्रकाशित नहीं है। नया नंबर पंजीकृत करने या पुराना बदलने के लिए अपनी AGVB शाखा से संपर्क करें।',
      },
      {
        name: 'आवश्यक फॉर्म, KYC दस्तावेज़ और लगने वाला समय शाखा से पूछें',
        text: 'agvb.bank.in पर मोबाइल नंबर पंजीकरण/बदलाव का कोई अलग फॉर्म, KYC दस्तावेज़ सूची या turnaround time प्रकाशित नहीं है। शाखा जाने से पहले आवश्यक दस्तावेज़ और प्रक्रिया की पुष्टि आधिकारिक टोल-फ्री हेल्पलाइन 1800-180-7777 या अपनी शाखा से कर लें।',
      },
      {
        name: 'खाते में पंजीकृत मोबाइल से ही AGVB की डिजिटल सेवाएँ उपयोग करें',
        text: 'आधिकारिक agvb.bank.in पेजों के अनुसार Missed Call Banking (1800-202-3006), SMS Banking (9278365450 पर BAL <A/C>, MINSTMT <A/C>, HOT <CARD>), WhatsApp Banking (9278365450 पर "Hi") और AGVB Mobile Banking ऐप सभी केवल बैंक में पंजीकृत मोबाइल नंबर से कार्य करते हैं।',
      },
    ];
    const faqs = [
      {
        q: 'Assam Gramin Vikash Bank (AGVB) में मोबाइल नंबर कैसे रजिस्टर या अपडेट करें?',
        a: 'agvb.bank.in पर ऑनलाइन, ATM या SMS से मोबाइल नंबर अपडेट करने की कोई self-service प्रक्रिया प्रकाशित नहीं है। मोबाइल नंबर पंजीकृत करने या बदलने के लिए अपनी AGVB शाखा से संपर्क करें और मार्गदर्शन के लिए टोल-फ्री 1800-180-7777 पर कॉल करें।',
      },
      {
        q: 'क्या AGVB में ऑनलाइन, ATM या SMS से खाते का मोबाइल नंबर बदल सकते हैं?',
        a: 'नहीं। 2026-12-13 को जांचे गए आधिकारिक agvb.bank.in पेजों पर खाते का मोबाइल नंबर ऑनलाइन, ATM या SMS से बदलने की कोई प्रक्रिया प्रकाशित नहीं है। इसके लिए अपनी शाखा से संपर्क करें।',
      },
      {
        q: 'AGVB में पंजीकृत मोबाइल नंबर से कौन-सी आधिकारिक सेवाएँ चलती हैं?',
        a: 'agvb.bank.in के अनुसार बैंक में पंजीकृत मोबाइल नंबर से Missed Call Balance (1800-202-3006), SMS Banking (9278365450 पर BAL <A/C>, MINSTMT <A/C>, HOT <CARD>), WhatsApp Banking (9278365450 पर "Hi") और ATM कार्ड धारकों के लिए AGVB Mobile Banking ऐप डिवाइस बाइंडिंग कार्य करती है।',
      },
      {
        q: 'क्या agvb.bank.in पर मोबाइल अपडेट फॉर्म, KYC दस्तावेज़ सूची या समय-सीमा प्रकाशित है?',
        a: 'नहीं। agvb.bank.in पर ई-केवाईसी/सी-केवाईसी मानदंड तो हैं, लेकिन मोबाइल नंबर पंजीकरण या बदलाव के लिए कोई समर्पित फॉर्म, दस्तावेज़ सूची, शुल्क या turnaround time प्रकाशित नहीं है — सटीक जानकारी अपनी शाखा से पूछें।',
      },
      {
        q: 'AGVB के आधिकारिक हेल्पलाइन नंबर 1800-180-7777 और 1800-202-3006 में क्या अंतर है?',
        a: 'agvb.bank.in हेडर व फुटर में CALL US / Contact टोल-फ्री हेल्पलाइन 1800-180-7777 प्रकाशित है, जबकि 1800-202-3006 आधिकारिक Missed Call Banking (Balance Enquiry) नंबर है। Head Office ईमेल hoagb@agvb.bank.in है।',
      },
      {
        q: 'यदि AGVB का Missed Call या SMS काम न करे तो क्या करें?',
        a: 'जांचें कि आप बैंक में पंजीकृत मोबाइल नंबर से कॉल/SMS कर रहे हैं। नंबर अपडेट या सेवा सक्रियता की पुष्टि के लिए अपनी AGVB शाखा या हेल्पलाइन 1800-180-7777 से संपर्क करें। OTP, PIN या पासवर्ड किसी से साझा न करें।',
      },
    ];
    return {
      description: 'असम ग्रामीण विकाश बैंक (AGVB, agvb.bank.in) मोबाइल नंबर रजिस्ट्रेशन: ऑनलाइन/ATM बदलाव प्रकाशित नहीं, शाखा से संपर्क करें; 1800-180-7777।',
      quickAnswer: 'Assam Gramin Vikash Bank (AGVB — agvb.bank.in) पर ऑनलाइन, ATM या SMS से मोबाइल नंबर पंजीकरण या बदलने की कोई self-service प्रक्रिया प्रकाशित नहीं है — इसके लिए अपनी AGVB शाखा से संपर्क करें। आधिकारिक Missed Call (1800-202-3006), SMS व WhatsApp Banking (9278365450) केवल बैंक में पंजीकृत मोबाइल से काम करती हैं। टोल-फ्री हेल्पलाइन: 1800-180-7777।',
      context: 'Assam Gramin Vikash Bank (Assam Gramin Bank / AGVB) एक regional rural bank है। agvb.bank.in पर Missed Call, SMS, WhatsApp और Mobile Banking सभी के लिए "Bank registered mobile number" अनिवार्य बताया गया है, परंतु मोबाइल अपडेट की self-service प्रक्रिया प्रकाशित नहीं है। स्रोत जांचे गए: 2026-12-13।',
      steps,
      faqs,
      benefits: [
        'पंजीकृत मोबाइल से Missed Call Balance (1800-202-3006), SMS Banking (9278365450: BAL <A/C>, MINSTMT <A/C>, HOT <CARD>) और WhatsApp Banking ("Hi" 9278365450) उपलब्ध हैं।',
        'ATM कार्ड धारक पंजीकृत मोबाइल से AGVB Mobile Banking ऐप में डिवाइस बाइंडिंग व पंजीकरण कर सकते हैं।',
      ],
      evidenceDisclosure: 'agvb.bank.in पर मोबाइल नंबर पंजीकरण या बदलने की कोई समर्पित ऑनलाइन/ATM/SMS self-service प्रक्रिया, शाखा फॉर्म, KYC दस्तावेज़ सूची या लगने वाला समय (turnaround time) प्रकाशित नहीं है। सटीक प्रक्रिया के लिए अपनी AGVB शाखा से संपर्क करें। OTP, PIN और password किसी को न बताएं।',
      supportCard: {
        heading: '🎧 आधिकारिक AGVB संपर्क (agvb.bank.in)',
        primaryPhone: '1800-180-7777',
        note: 'CALL US टोल-फ्री हेल्पलाइन: 1800-180-7777 · मिस्ड-कॉल बैलेंस: 1800-202-3006 · SMS/WhatsApp: 9278365450 · Head Office ईमेल: hoagb@agvb.bank.in।',
      },
      evidenceScope: 'AGVB phone number record',
      sources: [
        { href: 'https://agvb.bank.in/', label: 'AGVB: आधिकारिक वेबसाइट व CALL US टोल-फ्री 1800-180-7777' },
        { href: 'https://agvb.bank.in/sub-content/banking-product/digital-and-online-banking/missed-call-banking', label: 'AGVB: Missed Call Banking (1800-202-3006)' },
        { href: 'https://agvb.bank.in/sub-content/banking-product/digital-and-online-banking/sms-banking', label: 'AGVB: SMS Banking (9278365450 — BAL, MINSTMT, HOT)' },
        { href: 'https://agvb.bank.in/sub-content/banking-product/digital-and-online-banking/whatsapp-banking', label: 'AGVB: WhatsApp Banking (9278365450)' },
        { href: 'https://agvb.bank.in/sub-content/banking-product/digital-and-online-banking/mobile-banking', label: 'AGVB: Mobile Banking ऐप जानकारी' },
        { href: 'https://agvb.bank.in/menu-content/get-content/services/e-kyc', label: 'AGVB: E-KYC जानकारी' },
        { href: 'https://agvb.bank.in/menu-content/get-content/services/c-kyc', label: 'AGVB: C-KYC जानकारी' },
        { href: 'https://agvb.bank.in/menu-content/get-content/others/grievance', label: 'AGVB: Grievance व संपर्क' },
      ],
    };
  }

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
