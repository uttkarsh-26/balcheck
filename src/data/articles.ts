/**
 * Single source of truth for the site's guide articles.
 *
 * Every article's SERP meta (title ≤65 chars, description ≤165 chars — see
 * src/lib/seo.ts) lives here, and every internal link surface (SiteFooter
 * "गाइड" links) renders from this list, so no article can end up orphaned
 * when a new one is added.
 */

export interface ArticleMeta {
  slug: string;
  /** SERP title, budgeted to 65 chars. */
  title: string;
  /** Meta description, budgeted to 165 chars. */
  description: string;
  /** Hindi-first label used on internal link surfaces (footer, related strips). */
  linkLabel: string;
}

export const articles: ArticleMeta[] = [
  {
    slug: 'parcel-delivery-fraud-indore-refund-guide-2026',
    title: 'Parcel Fraud: ₹75,000 वापस मिले — Indore Case | BalCheck.in',
    description: 'Indore में Diwali parcel delivery fraud: homemaker के ₹78,000 गए, Crime Branch ने ₹75,000 court order से वापस दिलाए — NCRP complaint और बचाव के नियम।',
    linkLabel: 'Parcel Delivery Fraud — ₹75,000 वापसी',
  },
  {
    slug: 'sbi-data-leak-dark-web-customer-safety-guide',
    title: 'SBI Data Leak: Dark Web Records — क्या करें | BalCheck.in',
    description: 'SBI ने 21 अक्टूबर 2026 को exchanges को सूचित किया: dark web पर 3,897 customer records की PII exposure का शक — safety steps, phishing बचाव और complaint रास्ता।',
    linkLabel: 'SBI Data Leak — Dark Web Records',
  },
  {
    slug: 'coma-patient-bank-account-access-rbi-guidelines',
    title: 'Coma Patient Bank Account: पैसा कैसे निकाले | BalCheck.in',
    description: 'कोमा में मरीज़ के बैंक खाते से पैसा निकालने का एक भी नियम नहीं; इलाहाबाद HC ने Centre-RBI से guidelines मांगे — परिवार के कदम और शिकायत रास्ता।',
    linkLabel: 'कोमा मरीज़ का Bank Account — परिवार के कदम',
  },
  {
    slug: 'rbi-loan-recovery-rules-2027-borrower-rights',
    title: 'RBI Loan Recovery Rules 2027 — Borrower Rights | BalCheck.in',
    description: 'RBI के नए loan recovery rules 1 जनवरी 2027 से लागू — agent call timing, mandatory recording, phone lock limits, ₹250/hr मुआवजा और borrower rights की पूरी जानकारी।',
    linkLabel: 'RBI Loan Recovery Rules 2027',
  },
  {
    slug: 'delhi-hc-flags-credit-card-harassment-directs-rbi-to-strengthen-grievance-system',
    title: 'Credit Card Harassment: RBI शिकायत और CMS प्रक्रिया | BalCheck.in',
    description: 'Credit card harassment या unauthorised transaction पर पहले card-issuer को लिखित शिकायत दें, फिर RBI CMS में escalation करें और threat/fraud में police path अपनाएं।',
    linkLabel: 'Credit Card Harassment — RBI शिकायत प्रक्रिया',
  },
  {
    slug: 'nbfc-loan-apps-harassment-controversy-2026',
    title: 'Loan App Harassment — RBI Rules और Complaint Guide | BalCheck.in',
    description: 'Loan app harassment, unauthorised debit या धमकी की स्थिति में evidence, lender complaint, cybercrime report और RBI CMS escalation के practical steps।',
    linkLabel: 'Loan App Harassment — Complaint Guide',
  },
  {
    slug: 'fake-bank-call-unauthorised-debit-rights',
    title: 'फर्जी Bank Call पर OTP? Paisa Wapas ke RBI Rules | BalCheck.in',
    description: 'फर्जी bank call पर OTP दिया, paisa गया? RBI/2017-18/15: 3 working days में report करने पर zero liability — complaint, cybercrime.gov.in, RBI CMS rasta।',
    linkLabel: 'फर्जी Bank Call — Paisa Wapas ke Rules',
  },
  {
    slug: 'mere-naam-par-loan-phantom-loan-complaint-guide',
    title: 'मेरे नाम पर Loan, जो मैंने लिया ही नहीं — क्या करें | BalCheck.in',
    description: 'अनजान loan या recovery agent की धमकी? दस्तावेज़ माँगें, credit report जाँचें, lender grievance और RBI CMS (cms.rbi.org.in) पर शिकायत करें — पूरा step-by-step guide।',
    linkLabel: 'मेरे नाम पर Loan — क्या करें',
  },
  {
    slug: 'upi-fraud-3-checks-phonepe-guide-2026',
    title: 'UPI Fraud से बचें: PhonePe के 3 Checks | BalCheck.in',
    description: 'PhonePe ने 3 checks बताए: पैसा receive करने के लिए UPI PIN कभी न डालें, payee का नाम जाँचें, OTP/link साझा न करें; ठगी पर 1930 या cybercrime.gov.in पर शिकायत करें।',
    linkLabel: 'UPI Fraud — PhonePe के 3 Checks',
  },
  {
    slug: 'money-mule-account-rbi-sop-temporary-debit-hold-guide',
    title: 'Money Mule Account: Debit Hold हो तो क्या करें | BalCheck.in',
    description: 'Mumbai ₹500 करोड़ mule account मामला और RBI draft SOP: temporary debit hold, 20 दिन में explanation, 1930/cybercrime.gov.in और RBI CMS शिकायत — guide।',
    linkLabel: 'Money Mule Account — Debit Hold क्या करें',
  },
  {
    slug: 'e-challan-apk-fraud-rourkela-hdfc-employee-arrest-2026',
    title: 'Rourkela e-Challan Fraud: HDFC कर्मचारी गिरफ्तार | BalCheck.in',
    description: 'Rourkela में fake e-challan WhatsApp message से ₹5.99 लाख UPI fraud; HDFC Bank कर्मचारी गिरफ्तार — बचाव नियम, 1930/cybercrime.gov.in शिकायत, RBI liability समय-सीमा।',
    linkLabel: 'Fake e-Challan Fraud — Rourkela Arrest',
  },
  {
    slug: 'delhi-consumer-court-cyber-fraud-bank-refund-2026',
    title: 'Consumer Court ने Bank से ₹70,084 Refund दिलाए | BalCheck.in',
    description:
      'Delhi consumer court ने 2016 cyber fraud में bank को ₹70,084 refund + ₹25,000 मुआवज़े का आदेश दिया — RBI zero-liability नियम और शिकायत का तरीका।',
    linkLabel: 'Cyber Fraud Refund — Delhi Court Order',
  },
  {
    slug: 'rbi-wilful-defaulter-threshold-2027',
    title: 'RBI Wilful Defaulter Threshold: ₹50 Lakh Draft | BalCheck.in',
    description: 'RBI का draft: wilful defaulter threshold ₹25 लाख से ₹50 लाख करने का प्रस्ताव 1 अप्रैल 2027 से; जानें current status, scope और borrower के कदम।',
    linkLabel: 'RBI Wilful Defaulter Threshold — Draft',
  },
];

export const articlePath = (slug: string): string => `/article/${slug}/`;

export function getArticle(slug: string): ArticleMeta {
  const article = articles.find(a => a.slug === slug);
  if (!article) throw new Error(`Unknown article slug: ${slug}`);
  return article;
}
