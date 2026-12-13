import type { Bank } from './banks';

export interface CustomerCareHelpline {
  label: string;
  numbers: string[];
  note?: string;
  sourceUrl?: string;
}

export interface CustomerCareEscalation {
  title: string;
  detail: string;
  href?: string;
  linkLabel?: string;
}

export interface CustomerCareGuide {
  slug: string;
  checkedOn: string;
  description: string;
  quickAnswer: string;
  helplinesHeading: string;
  helplinesIntro: string;
  helplines: CustomerCareHelpline[];
  escalationHeading: string;
  escalationIntro: string;
  escalation: CustomerCareEscalation[];
  headOfficeNote: string;
  evidenceLimits: string[];
  sources: { href: string; label: string }[];
  faqs: { q: string; a: string }[];
}

export function getCustomerCareGuide(bank: Bank): CustomerCareGuide | undefined {
  if (bank.slug === 'rajasthan-gramin') {
    // Official public sources verified 2026-12-13 (balcheck-final-a-20261213.json):
    // - https://rgb.bank.in/ (ATM Toll Free Numbers: 1800-532-7444, 1800-833-1004, 1800-123-6230; WhatsApp Banking: 8750187504 send 'Hi' from registered mobile)
    // - https://rgb.bank.in/losscard (Loss of ATM Card: 1800-229-779 — For E-BRKGB, call from registered mobile number)
    // - https://rgb.bank.in/contact-us (Customer Service Center: Tulsi Tower, 9th B Road, Sardarpura, Jodhpur - 342003, Rajasthan; 27 Regional Offices; sample landline 0294-2481326 Udaipur Regional Business Office)
    // - https://rgb.bank.in/complaintBox (Online Grievance Portal: Raise Complaint — Non-Customer / Customer E RMGB / Customer E BRKGB & Track Grievance Status RGB-...)
    // - https://rgb.bank.in/nodalofficer (Nodal Officers: Sanjeev Kumar GM Vigilance 0291-2593115 gm_vigilance@rmgb.in; Abhimanyu Charan CCO / grievances for disabled persons 0291-2593190 cco@rmgb.in; Sujaya U Shetty SBI ACVO 022-22740484/467 acvo.subsidiary@sbi.co.in; 14 Regional Officers)
    // Evidence limits:
    // - No dedicated general customer-care email address published (only gm_vigilance@rmgb.in, cco@rmgb.in, and acvo.subsidiary@sbi.co.in are published on /nodalofficer).
    // - No dedicated non-ATM general customer-care toll-free number published (1800-532-7444, 1800-833-1004, 1800-123-6230 are labeled specifically as ATM Toll Free Number).
    // - No customer-care call center timings / working hours published on rgb.bank.in.
    return {
      slug: 'rajasthan-gramin',
      checkedOn: '2026-12-13',
      description:
        'राजस्थान ग्रामीण बैंक (RGB, rgb.bank.in) कस्टमर केयर: ATM टोल-फ्री 1800-532-7444 / 1800-833-1004 / 1800-123-6230, कार्ड लॉस 1800-229-779, शिकायत पोर्टल व नोडल अधिकारी।',
      quickAnswer:
        'Rajasthan Gramin Bank (RGB, आधिकारिक पोर्टल https://rgb.bank.in) पर 1800-532-7444, 1800-833-1004 और 1800-123-6230 विशेष रूप से "ATM Toll Free Number" के रूप में प्रकाशित हैं, जबकि E-BRKGB ATM कार्ड गुम होने पर पंजीकृत मोबाइल से 1800-229-779 (rgb.bank.in/losscard) दिया गया है। WhatsApp Banking के लिए पंजीकृत मोबाइल से 8750187504 पर "Hi" भेजें। ऑनलाइन शिकायत दर्ज करने और ट्रैक करने (RGB-...) के लिए आधिकारिक पोर्टल https://rgb.bank.in/complaintBox है।',
      helplinesHeading: 'Rajasthan Gramin Bank (RGB) के सत्यापित आधिकारिक संपर्क नंबर (rgb.bank.in)',
      helplinesIntro:
        '2026-12-13 को लाइव rgb.bank.in पेजों से सत्यापित सभी टोल-फ्री, कार्ड-लॉस और WhatsApp संपर्क नीचे दिए गए हैं:',
      helplines: [
        {
          label: 'ATM Toll Free Numbers (rgb.bank.in)',
          numbers: ['1800-532-7444', '1800-833-1004', '1800-123-6230'],
          note: 'आधिकारिक होमपेज पर ये तीनों नंबर विशेष रूप से "ATM Toll Free Number" के रूप में लेबल हैं।',
          sourceUrl: 'https://rgb.bank.in/',
        },
        {
          label: 'Loss of ATM Card — E-BRKGB (rgb.bank.in/losscard)',
          numbers: ['1800-229-779'],
          note: 'E-BRKGB ग्राहकों के लिए कार्ड गुम होने पर अपने पंजीकृत मोबाइल नंबर से कॉल करने का निर्देश है।',
          sourceUrl: 'https://rgb.bank.in/losscard',
        },
        {
          label: 'WhatsApp Banking (rgb.bank.in)',
          numbers: ['8750187504'],
          note: 'अपने खाते में पंजीकृत मोबाइल नंबर से 8750187504 पर "Hi" भेजें।',
          sourceUrl: 'https://rgb.bank.in/',
        },
      ],
      escalationHeading: 'ऑनलाइन शिकायत पोर्टल व नोडल अधिकारी (rgb.bank.in/complaintBox व /nodalofficer)',
      escalationIntro:
        'सामान्य खाता सहायता, शिकायत पंजीकरण और एस्केलेशन के लिए आधिकारिक rgb.bank.in पर ये सत्यापित चैनल उपलब्ध हैं:',
      escalation: [
        {
          title: '1. ऑनलाइन शिकायत व ट्रैकिंग पोर्टल (rgb.bank.in/complaintBox)',
          detail:
            'आधिकारिक Complaint Box पोर्टल पर Non-Customer, Customer E RMGB और Customer E BRKGB श्रेणी चुनकर ऑनलाइन शिकायत दर्ज की जा सकती है और "RGB-..." संदर्भ संख्या से Grievance Status ट्रैक किया जा सकता है।',
          href: 'https://rgb.bank.in/complaintBox',
          linkLabel: 'RGB ऑनलाइन शिकायत पोर्टल (rgb.bank.in/complaintBox) खोलें',
        },
        {
          title: '2. प्रकाशित नोडल अधिकारी (rgb.bank.in/nodalofficer)',
          detail:
            '• Sanjeev Kumar — General Manager Vigilance (RMGB GM Vigilance): लैंडलाइन 0291-2593115 · ईमेल gm_vigilance@rmgb.in\n• Abhimanyu Charan — Chief Compliance Officer (CCO, दिव्यांगजन संबंधी शिकायतों के नोडल अधिकारी): लैंडलाइन 0291-2593190 · ईमेल cco@rmgb.in\n• Sujaya U Shetty — Additional Chief Vigilance Officer (SBI ACVO): लैंडलाइन 022-22740484/467 · ईमेल acvo.subsidiary@sbi.co.in\nइसके अतिरिक्त /nodalofficer पर 14 क्षेत्रीय अधिकारी (Regional Officers) भी सूचीबद्ध हैं।',
          href: 'https://rgb.bank.in/nodalofficer',
          linkLabel: 'RGB नोडल अधिकारी सूची (rgb.bank.in/nodalofficer) देखें',
        },
        {
          title: '3. ग्राहक सेवा केंद्र व 27 क्षेत्रीय कार्यालय (rgb.bank.in/contact-us)',
          detail:
            'Customer Service Center पता: Tulsi Tower, 9th B Road, Sardarpura, Jodhpur - 342003, Rajasthan। contact-us पेज पर 27 Regional Offices सूचीबद्ध हैं (उदाहरण क्षेत्रीय लैंडलाइन: 0294-2481326 — Udaipur Regional Business Office)।',
          href: 'https://rgb.bank.in/contact-us',
          linkLabel: 'RGB Contact Us (rgb.bank.in/contact-us) देखें',
        },
      ],
      headOfficeNote:
        'Customer Service Center: Tulsi Tower, 9th B Road, Sardarpura, Jodhpur - 342003, Rajasthan · 27 Regional Offices (rgb.bank.in/contact-us) · 14 Regional Nodal Officers (rgb.bank.in/nodalofficer)।',
      evidenceLimits: [
        'rgb.bank.in पर कोई समर्पित सामान्य customer-care ईमेल पता प्रकाशित नहीं है — केवल /nodalofficer पर gm_vigilance@rmgb.in, cco@rmgb.in और acvo.subsidiary@sbi.co.in प्रकाशित हैं।',
        'rgb.bank.in पर कोई अलग गैर-ATM सामान्य customer-care टोल-फ्री नंबर प्रकाशित नहीं है — 1800-532-7444, 1800-833-1004 और 1800-123-6230 विशेष रूप से "ATM Toll Free Number" के रूप में लेबल हैं।',
        'rgb.bank.in पर कॉल सेंटर के सटीक कार्य समय (timings / working hours) प्रकाशित नहीं हैं।',
      ],
      sources: [
        { href: 'https://rgb.bank.in/', label: 'RGB: आधिकारिक वेबसाइट (ATM Toll Free व WhatsApp Banking 8750187504)' },
        { href: 'https://rgb.bank.in/contact-us', label: 'RGB: Contact Us (Jodhpur Customer Service Center व 27 Regional Offices)' },
        { href: 'https://rgb.bank.in/nodalofficer', label: 'RGB: Nodal Officers (Sanjeev Kumar, Abhimanyu Charan, Sujaya U Shetty व 14 Regional Officers)' },
        { href: 'https://rgb.bank.in/complaintBox', label: 'RGB: Online Complaint Box (Raise & Track RGB-... Grievance)' },
        { href: 'https://rgb.bank.in/losscard', label: 'RGB: Loss of ATM Card (E-BRKGB टोल-फ्री 1800-229-779)' },
      ],
      faqs: [
        {
          q: 'Rajasthan Gramin Bank (RGB) के आधिकारिक टोल-फ्री नंबर कौन-से हैं?',
          a: 'लाइव rgb.bank.in पर 1800-532-7444, 1800-833-1004 और 1800-123-6230 विशेष रूप से "ATM Toll Free Number" के रूप में प्रकाशित हैं। E-BRKGB ATM कार्ड गुम होने पर पंजीकृत मोबाइल से 1800-229-779 (rgb.bank.in/losscard) दिया गया है। कोई अलग गैर-ATM सामान्य टोल-फ्री नंबर साइट पर प्रकाशित नहीं है।',
        },
        {
          q: 'Rajasthan Gramin Bank में ऑनलाइन शिकायत कैसे दर्ज और ट्रैक करें?',
          a: 'आधिकारिक पोर्टल https://rgb.bank.in/complaintBox पर Non-Customer, Customer E RMGB या Customer E BRKGB चुनकर ऑनलाइन शिकायत दर्ज की जा सकती है और "RGB-..." नंबर से शिकायत की स्थिति ट्रैक की जा सकती है।',
        },
        {
          q: 'RGB के प्रकाशित नोडल अधिकारी और ईमेल पते कौन-से हैं?',
          a: 'rgb.bank.in/nodalofficer के अनुसार Sanjeev Kumar (GM Vigilance: 0291-2593115, gm_vigilance@rmgb.in), Abhimanyu Charan (CCO / दिव्यांगजन शिकायत नोडल अधिकारी: 0291-2593190, cco@rmgb.in) और Sujaya U Shetty (SBI ACVO: 022-22740484/467, acvo.subsidiary@sbi.co.in) के साथ 14 क्षेत्रीय अधिकारी प्रकाशित हैं। कोई अलग सामान्य customer-care ईमेल प्रकाशित नहीं है।',
        },
        {
          q: 'क्या rgb.bank.in पर कॉल सेंटर के कार्य समय (timings) प्रकाशित हैं?',
          a: 'नहीं। 2026-12-13 की जांच में rgb.bank.in पर कस्टमर केयर कॉल सेंटर के कार्य समय प्रकाशित नहीं मिले। सामान्य सहायता के लिए अपनी शाखा, 27 क्षेत्रीय कार्यालयों (जोधपुर CSC: Tulsi Tower, Sardarpura) या complaintBox का उपयोग करें।',
        },
        {
          q: 'RGB WhatsApp Banking का आधिकारिक नंबर क्या है?',
          a: 'rgb.bank.in होमपेज के अनुसार RGB WhatsApp Banking नंबर 8750187504 है — खाते में पंजीकृत मोबाइल नंबर से इस पर "Hi" भेजें।',
        },
      ],
    };
  }

  if (bank.slug === 'up-gramin') {
    // Official public sources verified 2026-12-13 (balcheck-final-a-20261213.json):
    // - https://upgb.bank.in/Important-Contact-Numbers.php
    //   (1800-180-0225 Tollfree No. for Customers / Call Center 'Available during Banking hours';
    //    1800-102-0304 Toll Free / Call Center; 0120-682-5325 Header Toll Free / Helpline number;
    //    Block ATM Card: 1800-229-779, 09323990644, 022-26776701, 022-26776702;
    //    Balance inquiry through Miss Call: 9986454440)
    // - https://upgb.bank.in/cms/complaint.php & https://upgb.bank.in/cms/register-complaint.php
    //   (Level 1: Nearest Branch, Call Center 1800-180-0225 / 1800-102-0304, Regional Office, Online CMS Portal;
    //    Level 2 (15 working days): Nodal Officer, 2nd & 3rd Floor, NBCC Commercial Complex, Vardan Khand, Gomti Nagar Extension, Lucknow – 226010, Complaints.HO@upgb.bank.in, Cyber Fraud Cybercell.HO@upgb.bank.in;
    //    Level 3: Principal Nodal Officer (PNO), same Lucknow address, PNO.HO@upgb.bank.in;
    //    RBI Integrated Ombudsman Scheme 2026 (ORBIO): after 30 days (within 90 days), Toll Free 14448, crpc@rbi.org.in, CRPC Sector 17, Chandigarh – 160017)
    // - https://upgb.bank.in/contact_upgb.php (Head Office legacy email: ho@barodauprrb.co.in)
    // - https://upgb.bank.in/
    // Evidence limits:
    // - Exact clock hours / days of week for the customer care call center are NOT published on Important-Contact-Numbers.php (only 'Available during Banking hours' is stated).
    // - No dedicated general customer-care query email separate from Head Office / grievance emails (Complaints.HO@upgb.bank.in, PNO.HO@upgb.bank.in, Cybercell.HO@upgb.bank.in, ho@barodauprrb.co.in).
    return {
      slug: 'up-gramin',
      checkedOn: '2026-12-13',
      description:
        'उत्तर प्रदेश ग्रामीण बैंक (UPGB, upgb.bank.in) कस्टमर केयर: टोल-फ्री 1800-180-0225 / 1800-102-0304, 0120-682-5325, ATM ब्लॉक 1800-229-779 व 3-स्तरीय CMS शिकायत।',
      quickAnswer:
        'Uttar Pradesh Gramin Bank (UPGB, आधिकारिक पोर्टल https://upgb.bank.in) के आधिकारिक Important Contact Numbers व CMS शिकायत पेजों पर ग्राहकों के लिए कॉल सेंटर टोल-फ्री नंबर 1800-180-0225 और 1800-102-0304 (तथा हेडर हेल्पलाइन 0120-682-5325) प्रकाशित हैं — समय "Available during Banking hours" लिखा है। ATM/डेबिट कार्ड ब्लॉक करने के लिए 1800-229-779, 09323990644, 022-26776701 व 022-26776702 और मिस्ड कॉल बैलेंस के लिए 9986454440 प्रकाशित हैं।',
      helplinesHeading: 'Uttar Pradesh Gramin Bank (UPGB) के सत्यापित आधिकारिक संपर्क नंबर (upgb.bank.in)',
      helplinesIntro:
        '2026-12-13 को upgb.bank.in/Important-Contact-Numbers.php व /cms/complaint.php से सत्यापित सभी हेल्पलाइन नंबर:',
      helplines: [
        {
          label: 'Tollfree No. for Customers / Call Center',
          numbers: ['1800-180-0225', '1800-102-0304'],
          note: 'Important-Contact-Numbers.php के अनुसार "Available during Banking hours" (सटीक घड़ी के घंटे प्रकाशित नहीं हैं)।',
          sourceUrl: 'https://upgb.bank.in/Important-Contact-Numbers.php',
        },
        {
          label: 'Header Toll Free / Helpline Number',
          numbers: ['0120-682-5325'],
          note: 'upgb.bank.in/Important-Contact-Numbers.php के हेडर में प्रकाशित हेल्पलाइन नंबर।',
          sourceUrl: 'https://upgb.bank.in/Important-Contact-Numbers.php',
        },
        {
          label: 'Block ATM Card / Debit Card (upgb.bank.in)',
          numbers: ['1800-229-779', '09323990644', '022-26776701', '022-26776702'],
          note: 'ATM या डेबिट कार्ड गुम/चोरी होने पर तुरंत ब्लॉक कराने के आधिकारिक नंबर।',
          sourceUrl: 'https://upgb.bank.in/Important-Contact-Numbers.php',
        },
        {
          label: 'Balance Inquiry through Miss Call',
          numbers: ['9986454440'],
          note: 'खाते में पंजीकृत मोबाइल नंबर से बैलेंस पूछताछ के लिए मिस्ड कॉल नंबर।',
          sourceUrl: 'https://upgb.bank.in/Important-Contact-Numbers.php',
        },
      ],
      escalationHeading: 'UPGB 3-स्तरीय शिकायत निवारण व RBI लोकपाल (upgb.bank.in/cms/complaint.php)',
      escalationIntro:
        'यदि कॉल सेंटर या शाखा स्तर पर समस्या हल न हो, तो आधिकारिक upgb.bank.in/cms/complaint.php पर प्रकाशित एस्केलेशन क्रम यह है:',
      escalation: [
        {
          title: 'स्तर 1 (Level 1) — शाखा, कॉल सेंटर, क्षेत्रीय कार्यालय या ऑनलाइन CMS पोर्टल',
          detail:
            'अपनी नजदीकी UPGB शाखा, कॉल सेंटर (1800-180-0225 / 1800-102-0304), क्षेत्रीय कार्यालय या आधिकारिक ऑनलाइन CMS पोर्टल (upgb.bank.in/cms/register-complaint.php) पर शिकायत दर्ज करें।',
          href: 'https://upgb.bank.in/cms/register-complaint.php',
          linkLabel: 'UPGB ऑनलाइन शिकायत पंजीकरण (CMS Portal) खोलें',
        },
        {
          title: 'स्तर 2 (Level 2 — 15 कार्यदिवस) — Nodal Officer व Cyber Fraud संपर्क',
          detail:
            'Nodal Officer, 2nd and 3rd Floor, NBCC Commercial Complex, Vardan Khand, Gomti Nagar Extension, Lucknow – 226010। शिकायत ईमेल: Complaints.HO@upgb.bank.in · साइबर धोखाधड़ी (Cyber Fraud) ईमेल: Cybercell.HO@upgb.bank.in (निस्तारण अवधि: 15 working days)।',
          href: 'https://upgb.bank.in/cms/complaint.php',
          linkLabel: 'UPGB Grievance Escalation नीति देखें',
        },
        {
          title: 'स्तर 3 (Level 3) — Principal Nodal Officer (PNO)',
          detail:
            'Principal Nodal Officer (PNO), 2nd and 3rd Floor, NBCC Commercial Complex, Vardan Khand, Gomti Nagar Extension, Lucknow – 226010 · ईमेल: PNO.HO@upgb.bank.in। (हेड ऑफिस पुराना ईमेल contact_upgb.php पर: ho@barodauprrb.co.in)',
          href: 'https://upgb.bank.in/contact_upgb.php',
          linkLabel: 'UPGB Contact Us (contact_upgb.php) देखें',
        },
        {
          title: 'RBI Integrated Ombudsman Scheme 2026 (ORBIO)',
          detail:
            '30 दिनों के भीतर संतोषजनक समाधान न मिलने पर (90 दिनों के अंदर) RBI Integrated Ombudsman Scheme 2026 (ORBIO) में शिकायत करें — टोल-फ्री 14448 · ईमेल: crpc@rbi.org.in · पता: CRPC Sector 17, Chandigarh – 160017।',
          href: 'https://upgb.bank.in/cms/complaint.php',
          linkLabel: 'UPGB CMS पेज पर ORBIO विवरण देखें',
        },
      ],
      headOfficeNote:
        'UPGB Head Office / Nodal & PNO पता: 2nd and 3rd Floor, NBCC Commercial Complex, Vardan Khand, Gomti Nagar Extension, Lucknow – 226010 · ईमेल: Complaints.HO@upgb.bank.in, PNO.HO@upgb.bank.in, Cybercell.HO@upgb.bank.in (legacy HO: ho@barodauprrb.co.in)।',
      evidenceLimits: [
        'Important-Contact-Numbers.php पर कस्टमर केयर कॉल सेंटर के सटीक घड़ी के घंटे या सप्ताह के दिन प्रकाशित नहीं हैं — केवल "Available during Banking hours" लिखा है।',
        'Head Office / शिकायत ईमेल (Complaints.HO@upgb.bank.in, PNO.HO@upgb.bank.in, Cybercell.HO@upgb.bank.in, ho@barodauprrb.co.in) से अलग कोई समर्पित सामान्य customer-care क्वेरी ईमेल प्रकाशित नहीं है।',
      ],
      sources: [
        { href: 'https://upgb.bank.in/Important-Contact-Numbers.php', label: 'UPGB: Important Contact Numbers (1800-180-0225, 1800-102-0304, 0120-682-5325, ATM Block, 9986454440)' },
        { href: 'https://upgb.bank.in/cms/complaint.php', label: 'UPGB: Grievance Redressal & Escalation Matrix (Nodal, PNO, Cybercell, ORBIO 14448)' },
        { href: 'https://upgb.bank.in/cms/register-complaint.php', label: 'UPGB: Online CMS Complaint Registration Portal' },
        { href: 'https://upgb.bank.in/contact_upgb.php', label: 'UPGB: Contact Us (Head Office व ho@barodauprrb.co.in)' },
        { href: 'https://upgb.bank.in/', label: 'UPGB: आधिकारिक वेबसाइट (upgb.bank.in)' },
      ],
      faqs: [
        {
          q: 'Uttar Pradesh Gramin Bank (UPGB) का कस्टमर केयर टोल-फ्री नंबर और समय क्या है?',
          a: 'upgb.bank.in/Important-Contact-Numbers.php और /cms/complaint.php के अनुसार ग्राहकों के लिए टोल-फ्री कॉल सेंटर नंबर 1800-180-0225 और 1800-102-0304 (तथा हेडर हेल्पलाइन 0120-682-5325) हैं। पेज पर "Available during Banking hours" लिखा है; सटीक घड़ी के घंटे प्रकाशित नहीं हैं।',
        },
        {
          q: 'UPGB ATM / डेबिट कार्ड ब्लॉक करने के आधिकारिक नंबर कौन-से हैं?',
          a: 'upgb.bank.in/Important-Contact-Numbers.php के अनुसार डेबिट/ATM कार्ड ब्लॉक कराने के आधिकारिक नंबर 1800-229-779, 09323990644, 022-26776701 और 022-26776702 हैं।',
        },
        {
          q: 'UPGB में शिकायत एस्केलेशन (Nodal Officer, PNO और साइबर फ्रॉड) के ईमेल क्या हैं?',
          a: 'Level 1 के लिए शाखा, कॉल सेंटर या ऑनलाइन CMS पोर्टल (upgb.bank.in/cms/register-complaint.php) है। Level 2 (15 working days) के लिए Nodal Officer (Complaints.HO@upgb.bank.in; साइबर फ्रॉड हेतु Cybercell.HO@upgb.bank.in) और Level 3 के लिए Principal Nodal Officer (PNO.HO@upgb.bank.in), NBCC Commercial Complex, Vardan Khand, Gomti Nagar Extension, Lucknow – 226010 प्रकाशित हैं।',
        },
        {
          q: '30 दिनों में UPGB से समाधान न मिले तो RBI लोकपाल से कैसे संपर्क करें?',
          a: 'upgb.bank.in/cms/complaint.php के अनुसार 30 दिनों के बाद (90 दिनों के भीतर) RBI Integrated Ombudsman Scheme 2026 (ORBIO) के अंतर्गत टोल-फ्री 14448, ईमेल crpc@rbi.org.in या CRPC Sector 17, Chandigarh – 160017 पर शिकायत की जा सकती है।',
        },
        {
          q: 'UPGB मिस्ड कॉल बैलेंस चेक नंबर क्या है?',
          a: 'upgb.bank.in/Important-Contact-Numbers.php के अनुसार मिस्ड कॉल से बैलेंस पूछताछ का आधिकारिक नंबर 9986454440 है।',
        },
      ],
    };
  }

  if (bank.slug === 'bihar-gramin') {
    // Official public sources verified 2026-12-13 (balcheck-final-c-20261213.json, item 23):
    // - https://bgb.bank.in/contact (TOLL FREE NO 18001807777, Cyber Crime Helpline 1930, Complaints@bgb.bank.in, HO emails hoops@bgb.bank.in, hoitd@bgb.bank.in, hocompliance@bgb.bank.in, chairman@bgb.bank.in, ciso@bgb.bank.in; Head Office Patna-800030)
    // - https://bgb.bank.in/complain & https://bgb.bank.in/complaint-status (online complaint lodging & status tracking)
    // - https://bgb.bank.in/public/uploads/all/179006409139.1032227366IMG_8085.png (Customer Complaint Handling Flow Chart: Level 1 Branch/RO/HO 7 days -> Level 2 Grievance Redressal Officer / Nodal Officer -> RBI Integrated Ombudsman Scheme https://cms.rbi.org.in, crps@rbi.org.in)
    // Evidence limits:
    // - Named Grievance Redressal Officer / Nodal Officer individual name and direct phone/email are NOT published (flowchart lists only the role).
    // - Standard branch / call center working hours / timings are NOT published on bgb.bank.in.
    return {
      slug: 'bihar-gramin',
      checkedOn: '2026-12-13',
      description:
        'बिहार ग्रामीण बैंक (BGB, bgb.bank.in) कस्टमर केयर: टोल-फ्री 18001807777, ऑनलाइन शिकायत bgb.bank.in/complain, Complaints@bgb.bank.in व 2-स्तरीय एस्केलेशन।',
      quickAnswer:
        'Bihar Gramin Bank (BGB, आधिकारिक पोर्टल https://bgb.bank.in) का आधिकारिक टोल-फ्री कस्टमर केयर व कॉल सेंटर नंबर 18001807777 (1800-180-7777) है। ऑनलाइन शिकायत दर्ज करने के लिए https://bgb.bank.in/complain, स्थिति ट्रैक करने के लिए https://bgb.bank.in/complaint-status और ईमेल Complaints@bgb.bank.in प्रकाशित हैं। 2-स्तरीय आंतरिक एस्केलेशन (स्तर 1: 7 दिनों में समाधान → स्तर 2: GRO/Nodal Officer) के बाद RBI Integrated Ombudsman (https://cms.rbi.org.in) में अपील की जा सकती है।',
      helplinesHeading: 'Bihar Gramin Bank (BGB) के सत्यापित आधिकारिक संपर्क नंबर (bgb.bank.in)',
      helplinesIntro:
        '2026-12-13 को live bgb.bank.in/contact और Customer Complaint Handling Flow Chart से सत्यापित संपर्क नंबर:',
      helplines: [
        {
          label: 'Toll-Free Customer Care & Call Center (bgb.bank.in/contact)',
          numbers: ['18001807777'],
          note: 'bgb.bank.in/contact और आधिकारिक शिकायत प्रवाह चार्ट पर प्रकाशित मुख्य टोल-फ्री कस्टमर केयर नंबर (हमारे रिकॉर्ड के 1800-180-7777 से मेल खाता है)।',
          sourceUrl: 'https://bgb.bank.in/contact',
        },
        {
          label: 'National Cyber Crime Helpline (bgb.bank.in/contact)',
          numbers: ['1930'],
          note: 'ऑनलाइन बैंकिंग या डिजिटल भुगतान संबंधी साइबर धोखाधड़ी की तुरंत रिपोर्टिंग के लिए आधिकारिक पेज पर सूचीबद्ध राष्ट्रीय हेल्पलाइन।',
          sourceUrl: 'https://bgb.bank.in/contact',
        },
      ],
      escalationHeading: 'BGB ऑनलाइन शिकायत पोर्टल व 2-स्तरीय एस्केलेशन प्रक्रिया (bgb.bank.in)',
      escalationIntro:
        'आधिकारिक bgb.bank.in/complain, /complaint-status और Customer Complaint Handling Flow Chart के अनुसार शिकायत दर्ज व एस्केलेट करने का क्रम:',
      escalation: [
        {
          title: 'ऑनलाइन शिकायत पोर्टल व ईमेल (Complaints@bgb.bank.in)',
          detail:
            'आप https://bgb.bank.in/complain पर ऑनलाइन शिकायत दर्ज कर सकते हैं, https://bgb.bank.in/complaint-status पर स्थिति ट्रैक कर सकते हैं, या Complaints@bgb.bank.in पर ईमेल भेज सकते हैं। अन्य प्रकाशित HO ईमेल: hoops@bgb.bank.in, hoitd@bgb.bank.in, hocompliance@bgb.bank.in, chairman@bgb.bank.in और ciso@bgb.bank.in।',
          href: 'https://bgb.bank.in/complain',
          linkLabel: 'BGB ऑनलाइन शिकायत पोर्टल (bgb.bank.in/complain) खोलें',
        },
        {
          title: 'स्तर 1 (Level 1 — 7 दिन): Branch / Regional Office / Head Office',
          detail:
            'आधिकारिक Customer Complaint Handling Flow Chart के अनुसार स्तर 1 पर Branch Manager, Regional Office या Head Office शिकायत की समीक्षा कर 7 दिनों के भीतर समाधान करते हैं।',
          href: 'https://bgb.bank.in/complaint-status',
          linkLabel: 'BGB शिकायत स्थिति ट्रैक करें (bgb.bank.in/complaint-status)',
        },
        {
          title: 'स्तर 2 (Level 2 — अंतिम आंतरिक एस्केलेशन): Grievance Redressal Officer / Nodal Officer',
          detail:
            'यदि स्तर 1 से संतोषजनक समाधान न मिले, तो मामला Grievance Redressal Officer / Nodal Officer के पास स्वतंत्र समीक्षा और अंतिम आंतरिक निस्तारण के लिए जाता है। (नोट: चार्ट में केवल पदनाम प्रकाशित है, किसी व्यक्ति का नाम या सीधा फोन/ईमेल नहीं।)',
          href: 'https://bgb.bank.in/public/uploads/all/179006409139.1032227366IMG_8085.png',
          linkLabel: 'BGB Customer Complaint Handling Flow Chart देखें',
        },
        {
          title: 'बाहरी एस्केलेशन: RBI Integrated Ombudsman Scheme',
          detail:
            'बैंक से संतोषजनक समाधान न मिलने पर RBI Integrated Ombudsman Scheme के तहत आधिकारिक पोर्टल https://cms.rbi.org.in या ईमेल crps@rbi.org.in पर शिकायत दर्ज की जा सकती है।',
          href: 'https://cms.rbi.org.in',
          linkLabel: 'RBI CMS पोर्टल (cms.rbi.org.in) खोलें',
        },
      ],
      headOfficeNote:
        'BGB Head Office पता: Shri Vishnu Commercial Complex, NH-30, New Bypass, Near BP Highway Services Petrol Pump, Asochak, Patna-800030, Bihar · शिकायत ईमेल: Complaints@bgb.bank.in · अन्य HO ईमेल: hoops@bgb.bank.in, hoitd@bgb.bank.in, hocompliance@bgb.bank.in, chairman@bgb.bank.in, ciso@bgb.bank.in।',
      evidenceLimits: [
        'bgb.bank.in और शिकायत प्रवाह चार्ट में Grievance Redressal Officer / Nodal Officer का व्यक्तिगत नाम और सीधा फोन या अलग ईमेल प्रकाशित नहीं है (केवल पद की भूमिका दर्ज है)।',
        'bgb.bank.in पर मानक शाखा या कॉल सेंटर के कार्य समय (working hours / timings) प्रकाशित नहीं हैं।',
      ],
      sources: [
        { href: 'https://bgb.bank.in/contact', label: 'BGB: Contact Us (Toll-Free 18001807777, 1930, Patna Head Office व HO ईमेल)' },
        { href: 'https://bgb.bank.in/complain', label: 'BGB: Online Complaint Portal (bgb.bank.in/complain)' },
        { href: 'https://bgb.bank.in/complaint-status', label: 'BGB: Track Complaint Status (bgb.bank.in/complaint-status)' },
        { href: 'https://bgb.bank.in/public/uploads/all/179006409139.1032227366IMG_8085.png', label: 'BGB: Customer Complaint Handling Flow Chart (Level 1 -> Level 2 -> RBI Ombudsman)' },
        { href: 'https://cms.rbi.org.in', label: 'RBI: Integrated Ombudsman Scheme CMS पोर्टल (cms.rbi.org.in)' },
      ],
      faqs: [
        {
          q: 'Bihar Gramin Bank (BGB) का आधिकारिक टोल-फ्री कस्टमर केयर नंबर क्या है?',
          a: 'bgb.bank.in/contact और Customer Complaint Handling Flow Chart के अनुसार Bihar Gramin Bank का आधिकारिक टोल-फ्री नंबर 18001807777 (1800-180-7777) है। साइबर धोखाधड़ी की रिपोर्टिंग के लिए राष्ट्रीय हेल्पलाइन 1930 सूचीबद्ध है।',
        },
        {
          q: 'Bihar Gramin Bank में ऑनलाइन शिकायत कैसे दर्ज और ट्रैक करें?',
          a: 'आप आधिकारिक पोर्टल https://bgb.bank.in/complain पर ऑनलाइन शिकायत दर्ज कर सकते हैं, https://bgb.bank.in/complaint-status पर स्थिति जांच सकते हैं या Complaints@bgb.bank.in पर ईमेल भेज सकते हैं।',
        },
        {
          q: 'BGB में शिकायत एस्केलेशन के स्तर और समय-सीमा क्या हैं?',
          a: 'आधिकारिक Customer Complaint Handling Flow Chart के अनुसार स्तर 1 (Branch Manager / Regional Office / Head Office) पर 7 दिनों में समाधान का लक्ष्य है। स्तर 2 पर Grievance Redressal Officer / Nodal Officer अंतिम आंतरिक समीक्षा करते हैं, और उसके बाद RBI Integrated Ombudsman (https://cms.rbi.org.in, crps@rbi.org.in) में अपील की जा सकती है।',
        },
        {
          q: 'Bihar Gramin Bank का प्रधान कार्यालय (Head Office) पता और ईमेल पते क्या हैं?',
          a: 'bgb.bank.in/contact के अनुसार Head Office पता है: Shri Vishnu Commercial Complex, NH-30, New Bypass, Near BP Highway Services Petrol Pump, Asochak, Patna-800030, Bihar। शिकायत ईमेल Complaints@bgb.bank.in तथा अन्य HO ईमेल hoops@bgb.bank.in, hoitd@bgb.bank.in, hocompliance@bgb.bank.in, chairman@bgb.bank.in और ciso@bgb.bank.in हैं।',
        },
        {
          q: 'क्या bgb.bank.in पर Nodal Officer का नाम या कॉल सेंटर के कार्य समय प्रकाशित हैं?',
          a: 'नहीं। 2026-12-13 की जांच में bgb.bank.in पर Grievance Redressal Officer / Nodal Officer का व्यक्तिगत नाम व सीधा संपर्क और मानक शाखा/कॉल सेंटर कार्य समय प्रकाशित नहीं मिले।',
        },
      ],
    };
  }

  return undefined;
}
