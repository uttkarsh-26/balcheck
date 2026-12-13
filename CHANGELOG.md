# Changelog

All notable changes to this repository are recorded here, newest first.

## [2026-12-13]

### Wave 5 verified official-evidence upgrades (next 12 highest-click generic-fallback service leaves)
- **1 verified Aadhaar-link guide (`src/data/aadhaar-link-guides.ts`, `src/pages/aadhaar-link/[slug].astro`)**:
  - Extended `getAadhaarLinkGuide(bank)` (keeping `/aadhaar-link/rajasthan-gramin/` and all 73 generic fallback pages unchanged) with a verified entry for `/aadhaar-link/bihar-gramin/` citing `bgb.bank.in/business-correspondent` (7,400+ BC Agents under 9 Corporate BCs across Bihar for AEPS/KYC Aadhaar seeding), `saving-deposit`, `pmjdy`, `mobile-banking` (BGB mBanking App does not list Aadhaar seeding), `amalgamation` (eUBGB + eDBGB merged w.e.f. 2025-05-01, 2,104 branches), and `contact` (`18001807777`, cyber helpline `1930`); explicitly discloses no online/SMS/missed-call/ATM seeding portal, downloadable form PDF, turnaround time, or fee is published.
- **1 verified SMS-banking guide (`src/data/sms-banking-guides.ts`, `src/pages/sms-banking/[slug].astro`)**:
  - Added single-source `getSmsBankingGuide(bank)` registry (keeping `/sms-banking/canara/` and all 73 generic fallback pages unchanged) with a verified entry for `/sms-banking/punjab-gramin/` citing official accessible subdomain `mbs.pgb.bank.in/` ("SMS alerts/ Mobile Banking Services" FAQs & T&Cs: branch application form or debit-card `New Users` online registration, balance/statement/self-transfer/NEFT/IMPS/SMS alerts, concerned-branch rule for mobile change); explicitly discloses `pgb.bank.in` is CrowdSec-blocked (`/e-services/mobile-banking` HTTP 403, `ibanking.pgb.bank.in` timed out), no public SMS keywords/shortcodes or missed-call number are verified, and `18001807777` is unconfirmed on accessible official pages.
- **2 verified net-banking guides (`src/data/net-banking-guides.ts`)**:
  - `/net-banking/boi/`: cites `bankofindia.bank.in`, Retail Omni Neo portal `uaibconnect.bankofindia.bank.in/omnineo` (plus Corporate `omnineobiz`), Debit Card/branch transaction-right activation, `BOI Mobile Omni Neo Bank App` (`online-services-home`, old app discontinued), and helplines `1800 220 229` / `1800 103 1906` while keeping the verbatim GSC CTR title/description pin and disclosing legacy StarConnect WAF `Request Rejected` status and unpublished daily limits.
  - `/net-banking/uttarakhand-gramin/`: cites `inb.ukgb.bank.in/OnlineUTGB/` (`/login`, `/loadUserRegistration` self-registration with Account Number + CIF + 10-digit RMN + DOB, `/corpLogin` branch-admin flow), `ukgb.bank.in/services/internet-banking` (`Single`, `Either and Survivor`, `Sole proprietors`), `mobile-banking` (`UGB Mobile App`), `contact` (`1800-532-7444`, `1800-833-1004`, `1800-123-6230`, `0135-2710660`, `info@ukgb.bank.in`), and `forms`; discloses daily limits, view-only vs full transaction rights on self-registration, and standalone IB PDF form are unpublished.
- **2 verified ATM PIN guides (`src/data/atm-pin-guides.ts`)**:
  - `/atm-pin/iob/`: cites `iob.bank.in/en/Steps-to-Activate-E-Com-and-International-Transactions` (5-step IOB ATM OTP flow, IOB Mobile Banking App `Cards -> Activate -> Set PIN`, IOB Internet Banking `Cards -> Debit cards -> Set Green PIN`), `contact-centre-information` (IVRS Sr. No. 40 Green PIN & Sr. No. 39 Change PIN on `1800 890 4445` / `1800 425 4445`), `debit-card`, and `contact-us` (`044-24371120`, `atmcard@iob.bank.in`); discloses SMS Green PIN and IVRS prompt tree are unpublished.
  - `/atm-pin/jio-payments/`: cites `jiopayments.bank.in` Debit Card Issuance Policy V2.1 Section 3.1.5 (4-digit PIN via JioFinance/MyJio App, Internet Banking, IVR), Schedule of Charges w.e.f. 01 Sep 2025 (`Pin Generation - Mobile Banking: Nil`), `faqs/` card controls, and `contact-us/` (`1800 890 7070`, `we.care@jiopayments.bank.in`); discloses in-app UI clicks, IVR prompts, virtual-card PIN requirement, and missed-call balance number are unpublished (`1800 890 7070` is customer care, `1800-889-1000` is not published on `jiopayments.bank.in`) and withholds fabricated `HowTo` (`steps: []`).
- **6 verified mobile-registration guides (`src/data/mobile-registration-guides.ts`)**:
  - `/mobile-number-registration/bob/`: cites `bankofbaroda.bank.in` Banking Mantra guide (Home/Base Branch + `Mobile Number Updation` form from `bobibanking.bankofbaroda.bank.in`, 24h reflection, zero charge, max 1 number/account, NRI online/courier to NRI RLBO Gandhinagar), `bobworld.bankofbaroda.bank.in` (bob World/ATM for MB/IB registration with already-registered mobile only, not domestic CBS mobile change), and `contact-us` (`1800 5000`, `1800 5700`).
  - `/mobile-number-registration/odisha-grameen/`: cites `odishabank.bank.in/sms-alerts` (branch-only registration), `net-banking` (`ebank.ogb.bank.in/RetailBanking/`), `head-office` (`18002022505`, Nodal `0674-2353008`, `0674-2916147`, `0674-2353001`), and 2025-05-01 merger context; discloses `/contactus` returns 404 and no self-service flow, PDF form, KYC list, or TAT is published.
  - `/mobile-number-registration/psb/`: cites `punjabandsind.bank.in` UnIC/UPI FAQs PDF (`2150_2025103012013676759.pdf`: branch CBS `SMSREG` required before PSB UnIC SIM binding & SMS Banking `9773056161` / `8082656161`), `content/sms-banking-how-to-use`, `applicationforms`, and `1800-419-8300`; discloses no online/ATM/PSB UnIC primary mobile change, standalone PDF form, fee, or TAT.
  - `/mobile-number-registration/baroda-up-gramin/`: documents 2025-05-01 amalgamation into UPGB (Gazette `CG-DL-E-07042025-262329`), cites `upgb.bank.in` (`FAQ English-revised.pdf`, `ATM Onboarding.pdf`, `Mobile_Banking_2025.pdf`, active toll-free `1800-180-0225` / landline `0120-682-5325`, `1800-102-0304` non-operational banner, card block `1800-229-779` / `+91 93239 90644`); discloses branch visit required and no online/ATM/SMS self-service flow or legacy `1800-180-7700` confirmation.
  - `/mobile-number-registration/sbi/`: cites `retail.sbi.bank.in/retail/mobilenoupdateguidelines.htm` and `sbi.bank.in/documents/136/1364568/MOBILE_NO_UPDATE.pdf` (OnlineSBI `Profile -> Personal Details -> Change Mobile No.` 3 modes: OTP both numbers + `ACTIVATE` SMS to `567676` within 4h, IRATA at SBI ATM, Contact Center call within 3 working days; SBI ATM `Registration -> Mobile Number Registration -> Change Mobile Number`; SBI Branch Letter of Request) plus `contact-us` (`1800 1234`, `1800 2100`, `1800 11 2211`, `1800 425 3800`); discloses no standalone YONO/State Bank Anywhere app self-service change.
  - `/mobile-number-registration/assam-gramin/`: cites `agvb.bank.in` Missed Call (`1800-202-3006`), SMS/WhatsApp (`9278365450`), Mobile Banking, E-KYC/C-KYC, and `CALL US` helpline `1800-180-7777` (`hoagb@agvb.bank.in`); discloses no online/ATM/SMS mobile update procedure, form, KYC list, or TAT is published.
- **Index policy & regression coverage**: updated `~/.hermes/workspace/balcheck-index-prune/generate_policy.py` to dynamically probe `getSmsBankingGuide(bank)` alongside `getAadhaarLinkGuide(bank)` and regenerated `src/data/index-policy.mjs` (verified service-leaf guides `33 -> 45`; sitemap remains 213 URLs, 84 kept / 638 noindex leaves; generic fallbacks among kept leaves drop `51 -> 39`). Added/updated deterministic Playwright checks in `tests/index-policy-and-fallbacks.spec.ts`, `tests/atm-pin-guides.spec.ts`, `tests/atm-pin-pilot-pages.spec.ts`, `tests/mobile-number-registration-pages.spec.ts`, and `tests/rajasthan-aadhaar-link.spec.ts`.

### Wave 4 verified official-evidence upgrades (next 6 highest-click generic-fallback service leaves)
- **1 verified balance-enquiry guide (`src/data/balance-enquiry-guides.ts`, `src/pages/balance-enquiry/[slug].astro`)**:
  - Added shared `getBalanceEnquiryGuide(bank)` registry (keeping `/balance-enquiry/up-gramin/`, `/bank/up-gramin/`, and all 73 generic fallback pages unchanged) with a verified entry for `/balance-enquiry/baroda-up-gramin/` documenting the May 1, 2025 amalgamation of Baroda UP Bank, Prathama UP Gramin Bank, and Aryavart Bank into Uttar Pradesh Gramin Bank (UPGB, Gazette `CG-DL-E-07042025-262329` dated 2025-04-07, sponsored by Bank of Baroda, Head Office Lucknow), confirming missed-call `9986454440` remains active on `upgb.bank.in/Miss-Call-Facility.php` (`SB/CA/OD/CC`, domestic/resident mobile, first-ring disconnect, same CUST ID), citing `upgb.bank.in/profile.php`, `digital.php` (M-Tarang, `ibanking.upgb.bank.in/`, UPI, AEPS, push SMS Alerts), and `contact_upgb.php` (`1800-180-0225`, `1800-102-0304`, 24×7 ATM block `1800-229-779` / `+91 93239 90644`), while disclosing no pull SMS keyword, no WhatsApp Banking, and no confirmation on `upgb.bank.in` that legacy `1800-180-7700` stays routed.
- **2 verified ATM PIN guides (`src/data/atm-pin-guides.ts`)**:
  - `/atm-pin/bihar-gramin/`: cites `bgb.bank.in/services-charge`, Circular `18_2025_ACNTS` dated `14.07.2025` (`Digital Banking Charges.pdf`: ATM Green PIN `NIL`, branch duplicate/regeneration `₹50/-` with Govt. Sponsored Scheme exemption), `rupay-debit-card`, `pmjdy-debit-card`, `mobile-banking` (BGB mBanking App does not list Green PIN), `welcome/aboutus/1` (DBGB + UBGB merger 2025-05-01, PNB-sponsored), and `contact` (`18001807777`); discloses ATM menu prompts and SMS/IVR OTP flows are unpublished and withholds fabricated `HowTo` JSON-LD (`steps: []`).
  - `/atm-pin/haryana-gramin/`: cites `hgb.bank.in/e-services/sms-banking` (Circular `01/2023` dated `03.01.2023`: SMS `DCPIN <space> DEBCARDNUMBER` to `+91-8750711119` with no separate SMS registration), `e-services/mobile-banking` (complete Green PIN in SHGB Mobile Banking App Android/iOS), `e-services/whatsapp-banking` (Circular `21/2024` dated `28.11.2024`: Green PIN excluded from WhatsApp), `hgb.bank.in/` (`PUNB0HGB001`, Rohtak), `e-services`, and `Contact/` (`1800 180 7777`); discloses ATM-only menu steps (`/e-services/atm` & `/e-services/debit-card` return 404), IVR flow, and branch PIN fee are unpublished.
- **3 verified mobile-registration guides (`src/data/mobile-registration-guides.ts`)**:
  - `/mobile-number-registration/chhattisgarh-rajya/`: cites `cgb.bank.in/` (SBI-sponsored, `1800-233-2300`, ATM toll-free `1800 123 6230` / `1800 833 1004`, `care@cgb.bank.in`, WhatsApp `9289221579`), `Home/Page/Download` (Re-KYC Annexure 01/02 only), `Home/Page/IT` (`M-Tej`, Internet Banking, WhatsApp), and `assets/sc.pdf` (SMS alert `₹0.25/SMS` w.e.f. 01/04/2025 item 24; no mobile-update fee listed); discloses no online/app/WhatsApp/SMS/ATM self-service flow or standalone form PDF.
  - `/mobile-number-registration/ubi/`: cites `unionbankofindia.bank.in` Non-Home Branches (mobile number change at home & non-home branches), `SRF-1` PDF Section 2, Inland Service Charges w.e.f. 01.04.2023 (free first time + once/FY, then `₹50.00 + 18% GST = ₹59.00`), Self-IVR FAQ (excludes phone updates), `union-ease` (rebranded from VYOM on 11 Nov 2025), `app-banking`, `call-center-24x7` (`1800 2333`, `1800 208 2244`, `1800 425 1515`, `1800 425 3555`, fraud `1800 2222 43`, NRI `080-61817110`, UVConn `9666606060`), and `ubicards` security notice (intimation to both old & new numbers); discloses no ATM, Union ease, or Retail Internet Banking self-service workflow.
  - `/mobile-number-registration/jharkhand-gramin/`: cites `jrgbank.bank.in/faq` (explicitly requires home branch visit), `index`, `complaint_form` (`18005327444`, `18008331004`, `18001236230`), `administrative_offices` (Ranchi, SBI-sponsored), and `inb.jrgbank.bank.in/JRGBOnline/`; discloses no online/app/SMS/ATM self-service flow, downloadable form PDF, update fee, or separate missed-call balance number.
- **Index policy & regression coverage**: updated `~/.hermes/workspace/balcheck-index-prune/generate_policy.py` to dynamically probe `getBalanceEnquiryGuide(bank)` and regenerated `src/data/index-policy.mjs` (verified service-leaf guides `27 -> 33`; sitemap remains 213 URLs, 84 kept / 638 noindex leaves; generic fallbacks among kept leaves drop `57 -> 51`). Added/updated deterministic Playwright checks in `tests/index-policy-and-fallbacks.spec.ts`, `tests/atm-pin-guides.spec.ts`, and `tests/atm-pin-pilot-pages.spec.ts`.

### Wave 3 verified official-evidence upgrades (top 6 generic-fallback service leaves)
- **2 verified net-banking guides (`src/data/net-banking-guides.ts`, `src/pages/net-banking/[slug].astro`)**:
  - Added shared `getNetBankingGuide(bank)` registry (keeping `odisha-grameen` and all 72 generic fallback pages unchanged) with verified entries for `/net-banking/bihar-gramin/` (disclosing that `bgb.bank.in` publishes no customer web Net Banking portal and `/login` is Employee Login only, citing `bgb.bank.in/mobile-banking` BGB mBanking App, `bgb.bank.in/rupay-debit-card`, `bgb.bank.in/contact` `18001807777` / `06243242109` / `1930`, and `mbs.bgb.bank.in/`) and `/net-banking/mp-gramin/` (citing the official Retail `/ret/` portal `mpgbib.mpgb.bank.in` with PAN/DOB self-registration, `Retail+e-Banking+Form.pdf`, and `mpgb.bank.in/contactus.php` helplines `1800 233 6295`, `0731-244 5333`, `1800 123 3313`, `helpline@mpgb.bank.in`, `1800 425 1112`, while disclosing no corporate portal, limits, mobile app guide, or turnaround time are published).
- **2 verified mobile-registration guides (`src/data/mobile-registration-guides.ts`)**:
  - `/mobile-number-registration/mp-gramin/`: cites `mpgb.bank.in/branchlist.php`, `mpgb.bank.in/contactus.php`, `mpgb.bank.in/sitemap.php`, and RBI notification `Id=11040`; explicitly discloses that no online/Internet Banking/App/ATM/SMS self-service flow, downloadable form PDF, KYC document checklist, fee, or turnaround time is published on `mpgb.bank.in`.
  - `/mobile-number-registration/canara/`: cites Canara KYC/AML/CFT Policy 2024-25 (3.2.8 Aadhaar OTP e-KYC rule, 3.2.9 written request + identity verification), Debit Card Policy 2025-26 (9.2 CBS update at branch), FAQ on ATM/CR (Q3 omits mobile number change), Non-Credit Service Charges (NIL first time / `Rs. 50 + GST` per further change for SB/CA/OD/OCC), `canarabank.bank.in/pages/nri-forms` (Form `NF1069`), `how-to-register-for-mobile-banking`, and `pages/contactus` (`18001030`, NRI `+91-080-22064232` / `+91-080-68212121`); explicitly discloses no online/Canara ai1/Net Banking/ATM self-service flow, no downloadable domestic form PDF, and no published TAT.
- **1 verified ATM PIN guide (`src/data/atm-pin-guides.ts`)**:
  - `/atm-pin/up-gramin/`: cites `upgb.bank.in/faq.php` (Q12: UPGB/Bank of Baroda ATM, UPGB M-Tarang, and branch assistance), `Rupay-Card.php`, `mobile-banking.php`, `ATM Onboarding.pdf` reference, and `ibanking.upgb.bank.in/`, plus toll-free `1800-180-0225`, `1800-102-0304`, and card-block `1800-229-779`; discloses IVR is not listed, screen-by-screen menu steps are unpublished (`ATM Onboarding.pdf` returned HTTP 403), and fee/OTP validity are unpublished, withholding fabricated `HowTo` JSON-LD (`steps: []`).
- **1 verified mini-statement guide (`src/data/mini-statement-guides.ts`)**:
  - `/mini-statement/up-gramin/`: cites `upgb.bank.in/internet-banking.php`, `ibanking.upgb.bank.in/`, `mobile-banking.php`, `faq.php` (Q14, Q30), `Miss-Call-Facility.php`, `sms-alert.php`, `ATM.php`, and `contact_upgb.php`; discloses `9986454440` is balance-only, SMS Alert is transaction-alert-only (no pull SMS keyword/shortcode), WhatsApp Banking is unavailable, and exact transaction count is unpublished.
- **Index policy & regression coverage**: updated `~/.hermes/workspace/balcheck-index-prune/generate_policy.py` to dynamically probe `getNetBankingGuide(bank)` and regenerated `src/data/index-policy.mjs` (verified service-leaf guides `21 -> 27`; sitemap remains 213 URLs, 84 kept / 638 noindex leaves; generic fallbacks among kept leaves drop `63 -> 57`). Added/updated deterministic Playwright checks in `tests/index-policy-and-fallbacks.spec.ts`, `tests/atm-pin-guides.spec.ts`, and `tests/atm-pin-pilot-pages.spec.ts`.

### Anti-spam trust hardening — Editorial Policy page (`/editorial-policy/`)
- Added `src/pages/editorial-policy/index.astro` (`Editorial Policy / संपादकीय नीति`) documenting BalCheck.in's primary-source verification standards (official `.bank.in` / scheduled bank portals, `rbi.org.in`, `npci.org.in`), explicit "What we do NOT claim" and evidence boundaries (independent non-affiliated guide, no guessed fees/TAT/steps when undocumented, never request OTP/PIN/CVV/MPIN/passwords), and correction/update workflow linking `/contact/` and `/about/`, with clean self-canonical `https://balcheck.in/editorial-policy/` and `BreadcrumbList` JSON-LD.
- Wired `/editorial-policy/` into the shared `SiteFooter.astro` info navigation and `/about/` page, keeping the page automatically indexable (`index, follow`) and included in `dist/sitemap-0.xml` (sitemap URLs `212 -> 213`; generated pages `851 -> 852`).
- Added deterministic Playwright coverage in `tests/editorial-policy.spec.ts` and updated pinned route/footer/baseline assertions in `tests/sitemap.spec.ts`, `tests/index-policy-and-fallbacks.spec.ts`, `tests/ui-p1-mobile-targets-citations.spec.ts`, `tests/brand-visual-system.spec.ts`, `scripts/test-ci-runtime-contract.mjs`, and `AGENTS.md`.

## [2026-12-12]

### Wave 2 verified official-evidence upgrades (3 top generic-fallback earners)
- **2 verified mobile-registration guides (`src/data/mobile-registration-guides.ts`, `src/pages/mobile-number-registration/[slug].astro`)**:
  - `/mobile-number-registration/maharashtra-gramin/`: cites `mahagramin.bank.in/sms-alerts` (enrollment at account opening or branch application for existing customers), `mahagramin.bank.in/mobile-banking`, `mahagramin.bank.in/email-alerts`, and `mahagramin.bank.in/locate-us` (748 branches); explicitly discloses that no online, ATM, or SMS self-registration workflow, fee, or turnaround is published on `mahagramin.bank.in`, and removes `9549224443` as a callable customer-care CTA (disclosing that `www.mahagramin.bank.in/` labels it for loan enquiry only).
  - `/mobile-number-registration/central-bank/`: cites `centralbank.bank.in/en/facilities-available` (Cent Mobile requires already-registered SIM in handset for auto-SMS), `PUBLIC-NOTICE-18.03.2024.pdf` (Home Branch profile/mobile update with ID & Address proof), `centralbank.bank.in/en/customer_care` (toll-free `1800 3030`, Pensioner `1800 203 1911`, WhatsApp `6364861866`), and `centralbank.bank.in/en/missed-call-facility` (Balance `95552 44442`, Mini Statement `95551 44441`); explicitly discloses that no self-service ATM/online mobile update workflow, fee, or turnaround is published on `centralbank.bank.in`.
- **1 verified mini-statement guide (`src/data/mini-statement-guides.ts`, `src/pages/mini-statement/[slug].astro`)**:
  - Added shared `getMiniStatementGuide(bank)` registry (zero template forks for non-guided banks) with a verified entry for `/mini-statement/boi/` grounded in `bankofindia.bank.in/` (`.bank.in` RBI migration), BOI Mobile Omni Neo Bank App + Pre/Post-Login Mobile Banking FAQs PDFs (View User Mini Statement & mPASSBOOK PDF/email), BOI Q3 FY26 BSE Investor Presentation (`+91 7997987601` WhatsApp Banking, 26 services), `bankofindia.bank.in/customer-care` (`1800 220 229` / `1800 103 1906`, `(022) - 40919191`), and `uaibconnect.bankofindia.bank.in/omnineo`; explicitly discloses that live `/missed-call-facility`, `/missed-call-service`, `/sms-banking`, and `/whatsapp-banking` return 404 so unverified third-party missed-call/SMS `TRANS` numbers are never presented as official steps, and withholds fabricated `HowTo` JSON-LD.
- **Index policy & regression coverage**: updated `~/.hermes/workspace/balcheck-index-prune/generate_policy.py` to probe `getMiniStatementGuide(bank)` and regenerated `src/data/index-policy.mjs` (21 verified service-leaf guides; sitemap stays at 212 URLs, 84 kept / 638 noindex leaves). Added deterministic visible-copy, JSON-LD, and negative-claim assertions in `tests/index-policy-and-fallbacks.spec.ts`.

## [2026-12-10]

> Note: These changes are recorded as separate, dated site-hygiene interventions rather than attributed as causes of or recovery levers for the Dec 8–9, 2026 traffic drop (finalized GSC data for that window was not yet settled when the pre-incident 90-day policy was generated).

### Deep-pruned service-leaf index policy & verified official-evidence guides
- **Deep-pruned service-leaf index policy (`src/data/index-policy.mjs`, `src/data/index-policy.d.ts`)**: updated `~/.hermes/workspace/balcheck-index-prune/generate_policy.py` against finalized 90-day Search Console data (`2026-09-09..2026-12-07`, `gsc-90d-20261210.json`) so service leaves stay indexable only when `90d clicks >= 50` OR the URL is a verified bank-specific guide dynamically loaded from repo guide modules (18 service-leaf guides including the 3 newly added guides below). Sitemap URLs drop from 586 to 212 (84 service leaves kept + 128 always-indexable hubs/banks/mergers/articles/categories/static pages; 638 thin service leaves rendered HTTP 200 with `noindex, follow`), retaining 90.95% of 90-day site clicks (`44,059 / 48,443`).
- **3 verified official-evidence upgrades (shared data/component patterns, zero template forks)**:
  - `/mobile-number-registration/bihar-gramin/` (`src/data/mobile-registration-guides.ts`): cites `bgb.bank.in/mobile-banking`, `mbs.bgb.bank.in/` (FAQ requiring concerned-branch contact for mobile number change), `bgb.bank.in/contact` (`18001807777`), and `bgb.bank.in/amalgamation`; explicitly discloses that no online/ATM mobile-update steps, fee, or turnaround time are published on `bgb.bank.in`.
  - `/mobile-number-registration/rajasthan-gramin/` (`src/data/mobile-registration-guides.ts`): cites `rgb.bank.in/Documents/FAQ_For_Customers_cbs.pdf` (app SIM-binding & WhatsApp `87501-87504` presuppose an already-registered mobile), `rgb.bank.in/contact-us` (`+91 291 259 3100`), and `inb.rgb.bank.in/OnlineRGB/`; explicitly discloses that no online/SMS account mobile-registration steps, form, fee, or turnaround time are published on `rgb.bank.in`.
  - `/atm-pin/rajasthan-gramin/` (`src/data/atm-pin-guides.ts`, `src/components/AtmPinGuide.astro`, `src/pages/atm-pin/[slug].astro`): cites `rgb.bank.in/atm` (Easy PIN & withdrawal limits), `FAQ_For_Customers_cbs.pdf` (existing e-RMGB/e-BRKGB debit cards & PINs continue post-27.08.2025 migration), `rgb.bank.in/contact-us`, and `rgb.bank.in/losscard` (`1800-532-7444`, `1800-833-1004`, `1800-123-6230`); explicitly discloses that `rgb.bank.in` does not publish step-by-step Green PIN instructions and withholds `HowTo` JSON-LD (`steps: []`).
- Updated `tests/index-policy-and-fallbacks.spec.ts`, `tests/atm-pin-guides.spec.ts`, `tests/atm-pin-pilot-pages.spec.ts`, `scripts/test-ci-runtime-contract.mjs`, and `AGENTS.md`.

### Service-leaf GSC-demand index policy (single source of truth)
- Added `src/data/index-policy.mjs` (plus `src/data/index-policy.d.ts`), generated outside the repo by `~/.hermes/workspace/balcheck-index-prune/generate_policy.py` from finalized 90-day Search Console data (`2026-09-09..2026-12-07`, criterion `clicks >= 3 OR impressions >= 500`).
- Scoped strictly to service leaves across the 10 service families (`/atm-pin/`, `/toll-free-number/`, `/missed-call/`, `/balance-enquiry/`, `/customer-care/`, `/mini-statement/`, `/sms-banking/`, `/net-banking/`, `/aadhaar-link/`, `/mobile-number-registration/`). All hubs, `/`, `/bank/*`, `/merged-banks/*`, `/article/*`, `/banks/*`, and utility/static pages remain unconditionally indexable.
- Wired the single path helper into both `astro.config.mjs` (`sitemap({ filter: isPathIndexable })`) and `src/layouts/Layout.astro` (`robotsForPath(Astro.url.pathname, noindex)`). All 850 content pages (+ `404.html`, 851 built HTML files) remain 200 OK for users; sitemap URLs drop from 850 to 586 (-264 low-demand service leaves rendered with `noindex, follow`, retaining 99.74% of 90-day clicks).

### Honest fallback guidance on `/atm-pin/` and `/aadhaar-link/` templates
- **`/atm-pin/[slug].astro`** (72 generic fallback leaves; verified guides for `psb`, `odisha-grameen`, and `indian-bank` preserved untouched): removed unsupported universal 4-channel guarantees, "free service" fee claims, "Green PIN ऑनलाइन" subtitle, and fabricated net-banking-first `HowTo` steps across visible prose, meta description, FAQ, and JSON-LD. Replaced with honest guidance that available channels vary by bank, linking the bank's official website and customer care plus a never-share PIN/OTP safety warning.
- **`/aadhaar-link/[slug].astro`** (74 generic fallback leaves; verified `rajasthan-gramin` guide preserved untouched): removed unsupported claims that Aadhaar linking is universally mandatory for all accounts, fixed processing timelines (`24-48 घंटे`, `5-7 दिन`), universal free/channel promises, and fabricated `HowTo` schema. Replaced with honest guidance distinguishing bank-side CBS/KYC records vs NPCI APBS/DBT subsidy mapping, clarifying Aadhaar is voluntary for general KYC except notified Section 7 DBT/subsidy schemes, and directing users to verify channels via the bank's official site/branch and UIDAI (`myaadhaar.uidai.gov.in`).
- Updated `tests/sitemap.spec.ts`, `tests/atm-pin-pilot-pages.spec.ts`, `tests/indian-bank-atm-pin.spec.ts`, `tests/rajasthan-aadhaar-link.spec.ts`, `scripts/test-ci-runtime-contract.mjs`, and `AGENTS.md`, and added exhaustive `dist/` + live behavioral regression coverage in `tests/index-policy-and-fallbacks.spec.ts`.

### Evidence-bounded copy across remaining balance, helpline, mini-statement, net-banking, and mobile-registration templates
- **Unverified-record labeling & balance claims (`/bank/`, `/missed-call/`, `/balance-enquiry/`)**: labeled unverified bank records (e.g., `suryoday`, `equitas`) explicitly as unconfirmed (`unverified-record-notice`), withheld fabricated `HowTo` steps on unverified pages, removed universal free/instant/24×7/ring-count promises, and removed unverified `24x7 & Balance Check` wording from the `/bank/bihar-gramin/` H1.
- **Helpline & toll-free scope (`src/lib/phone.ts`, `/toll-free-number/`, `/customer-care/`)**: separated 1800 prefix formatting (`isTrueTollFreeNumber`) from verification (`isVerifiedTollFreeNumber`), added unconfirmed notices for unverified 1800 lines, and narrowed helpline guidance away from unsupported task guarantees (card blocking, UPI, KYC, loans).
- **Mini-statement provenance (`src/data/banks.ts`, `/mini-statement/`, `/sms-banking/`)**: added explicit `miniStatement` metadata only for officially documented records (`bob`, `kvb`; alongside `canara`'s language guide), stopped promoting undocumented `missedCallAlt` numbers (e.g., `boi`, `tmb`) as dedicated last-5-transaction lines, and withheld `HowTo` when undocumented.
- **Honest `/net-banking/` & `/mobile-number-registration/` fallbacks**: preserved `odisha-grameen` net-banking safety and all 4 verified mobile-registration guides (`up-gramin`, `uco-bank`, `indian-bank`, `boi`) untouched; on generic fallbacks removed universal feature/encryption/registration claims (`128-bit`, `NEFT/RTGS/IMPS`, `FD/RD`, `New User Registration`, `24×7 online banking`), fabricated branch/ATM/document checklists, `24-48 घंटे` activation SLAs, and unverified `HowTo` JSON-LD, replacing them with honest Hindi guidance linking `bank.website` / `bank.customerCare` and phishing/OTP safety reminders.
- Updated affected specs (`tests/architecture-correction.spec.ts`, `tests/bank-pages.spec.ts`, `tests/bihar-gramin-reliability.spec.ts`, `tests/mini-statement-pages.spec.ts`, `tests/mobile-number-registration-pages.spec.ts`, `tests/odisha-net-banking-safety.spec.ts`, `tests/technical-seo.spec.ts`, `tests/toll-free-number-pages.spec.ts`) and expanded `dist/` + live regression checks in `tests/index-policy-and-fallbacks.spec.ts`.

## [Unreleased]

### Odisha Grameen retail net banking safety
- Replaced unverified login, registration, feature and reset claims on the existing page with branch verification and certificate-warning guidance. Distinguished Card Services from retail login and aligned FAQ/schema; canonical and other bank routes remain unchanged. Evidence: `docs/audits/odisha-retail-login-safety-2026-11-28.md`.

### IPPB bank balance reader
- On the existing bank page, show the bank's missed-call banking registration prerequisite before the balance action, keep visible steps and HowTo aligned, and remove unsupported timing and fee promises. The existing missed-call guide's source data is shared without changing that page.

### IPPB missed-call registration
- The existing IPPB missed-call page now explains the bank's separate missed-call banking registration prerequisite before balance enquiry, using the account-linked mobile and the bank's published registration numbers. FAQ and HowTo reflect the same instruction; the balance destination, page metadata and other banks remain unchanged. [IPPB instructions](https://ippbonline.bank.in/web/ippb/missed-call-banking), checked 2026-11-26.

### Indian Bank debit card PIN guidance
- Replaced unsupported generic PIN instructions with the bank's IndSMART feature list and separately qualified ATM guidance. Removed unsourced fee, customer-care OTP and mandatory ATM claims and the unsupported HowTo schema; retained FAQ/schema parity and page identity.

### Homepage search feedback
- Moved search result feedback and the number-lookup action beside the search field. A persistent polite status announces debounced result counts or retry guidance while filtering remains immediate.

### Rajasthan Gramin Aadhaar guidance
- Corrected the existing page's KYC and DBT claims, distinguished bank, NPCI and UIDAI records, and replaced unsupported procedures with sourced guidance. Preserved page identity and other banks; corrected its description.

### UP Gramin mobile-number registration accuracy
- Replaced unverified registration promises with source-scoped branch guidance, separated account/CIF updates from SMS, missed-call and app enrolment, and withheld the unaudited service rail on this page only. Preserved title, H1, canonical and registry; corrected the description.

### UP Gramin bank page source scope
- Corrected the missed-call procedure and merger history, qualified WhatsApp and contact claims, and withheld unreviewed service links on the existing bank page. Registry, linked guides, title, H1 and canonical remain unchanged.

### Bihar Gramin Bank contact source scope
- On the existing bank page, identify the toll-free number as a published contact rather than a confirmed balance procedure, and link the bank-listed BGB mBanking balance feature. Scope the fresh evidence date sentence to that contact number, withhold the unsupported SMS-balance and balance-enquiry method links, remove unsupported instructions and balance HowTo, and correct the description. The frozen title and H1 still imply unconfirmed balance-check and 24x7 availability; title, H1, canonical and registry remain unchanged.

### UCO Bank mobile-number registration accuracy
- Replaced unsupported ATM account-linking steps, fixed timelines and mandatory-document claims with source-scoped UCO FAQ guidance and the advertised mBanking profile feature, without inferring its eligibility or effect. FAQ and HowTo reuse the visible guide; title, H1, canonical and other banks remain unchanged, with only the unsupported ATM/website description promise removed.

### Indian Bank mobile-number registration accuracy
- Replaced unverified ATM/online menus, mandatory documents and fixed completion promises on the high-value registration page with the bank's CIF policy and source-scoped guidance. Distinguished app onboarding and missing-old-number cases; preserved title, H1, canonical and other banks, correcting only the unsupported description promise.

### Odisha Grameen ATM-PIN source scope
- Rechecked the public Card Services portal without bypassing TLS validation. Removed the unsupported card-linked-mobile instruction from the shared visible/HowTo step, and qualified legacy-bank applicability in the FAQ, context note and description with the portal's account/card eligibility. Preserved the title, H1, canonical and other banks; the merger citation retains its earlier review date.

### BOI mobile-number registration accuracy
- On the existing BOI registration page, replaced unverified fixed timelines, mandatory-document and ATM/online sequences with source-scoped guidance; distinguished changes to the mobile number held on an account, mobile-app onboarding and service activation. FAQ and HowTo schema reuse the visible guidance. Corrected the description's unsupported ATM/website instruction while preserving the title, H1 and canonical; other banks remain unchanged.

### Canara balance-check depth and contact correction
- Added source-backed Savings balance versus Hindi/English last-five-transaction guidance on the existing `/bank/canara/` page, with explicit limits for SMS commands, registration, fees and response timing. Corrected the shared support record to `18001030` and the official `.bank.in` website; updated the existing Canara mini-statement/SMS consumers so they no longer deny the verified language-specific numbers. Preserved existing titles, H1s, canonicals, routes and the ATM-PIN pilot; corrected unsupported description claims rather than making a new title experiment. [Official-source audit](docs/audits/canara-balance-guide-2026-11-07.md).

### UP Gramin balance-enquiry depth
- Deepened the existing `/balance-enquiry/up-gramin/` URL with the bank's published account/mobile eligibility, first-ring missed-call flow, same-CUST-ID reply scope and base-branch recovery instructions. Procedure and FAQ schema reuse the visible guide data; the UPGB-only branch removes generic fixed-seconds, two-to-three-ring, DND and undocumented SMS/app instructions. Existing title, description, H1, canonical, bank record and ATM-PIN pilot are preserved; no new URLs. The [source audit](docs/audits/up-gramin-balance-guide-2026-11-07.md) separates the fresh procedure read from the older number-record citation.

### Security — all 21 open Dependabot alerts cleared by in-range dependency updates
- `zod` 4.6.5 → **4.6.6** (GHSA-mrhx-c7xc-m3w5, CVE-2023-54404, high), `undici` 8.10.2 → **8.12.2** (8 advisories incl. GHSA-2m5v-pch6-74hx TLS-option drop and GHSA-4w7w-5xrc-9h26 cross-origin redirect cache poisoning), `undici` 7.29.1 → **7.30.1** (same 8 advisories on the 7.x line), `fast-uri` 3.1.8 → **3.1.9** (4 advisories incl. GHSA-w74x-v6f9-j3xg scheme spoofing), `vite` 8.2.1 → **8.2.4** (5 advisories incl. GHSA-587h-7wmj-h5pm launch-editor command execution and GHSA-9jrq-w75r-8gcw cross-origin script execution via custom middleware).
- Behind those bumps: `miniflare` 5.20261019.0-beta → 5.20261103.0-beta (now pins `undici` 7.30.1 instead of the exact-pinned vulnerable 7.29.1), `wrangler` 4.151.2 → **4.157.0** (clears the wrangler→miniflare alert; range `^4.120.0` → `^4.157.0` so the fixed miniflare is the floor), `vite` range `^8.2.1` → `^8.2.4`. No `overrides` were widened: the only override is still `compression`.
- Runtime exposure, verified rather than inferred from npm's `runtime` label: `wrangler.toml` serves `dist/` through `src/worker.ts`, which imports only `src/lib/legacy-redirects.mjs` — no vulnerable package reaches the deployed Worker (no `zod`/`undici`/`fast-uri`/`vite` reference exists in `dist/` or `src/worker.ts`). `zod` is Astro's content/config schema validator and `undici` 8 arrives via Astro's `unifont` — both build-time only. `undici` 7 is `miniflare`'s (local `wrangler dev`), `fast-uri` is `ajv`'s which is pulled by the dev-only `serve` preview server, and `vite` is a build/dev-server dependency. The affected packages are outside the reviewed public Worker request path; the relevant exposure is the developer/build toolchain. These updates remediate the currently reported advisories (`npm audit`: 0), not every possible supply-chain risk.
- Verification: `npm ci` from the new lock, `npm run build` (846 pages), `node scripts/verify-sitemap-canonical.mjs`, `node scripts/test-legacy-redirects.mjs`, `node scripts/test-ci-runtime-contract.mjs`, and the full Chromium Playwright suite (1323 passed) — the ad/analytics network isolation fixtures still hold, so no real ad or GA traffic was generated.

### Test isolation — no real ad or analytics traffic from a browser test
- The shared `tests/fixtures.ts` block now matches by **hostname label** instead of substring and covers the measurement side too: `google-analytics.com` (including `www.`, `ssl.`, `region1.` …), `analytics.google.com` and `googletagmanager.com` (gtag.js + GTM) join the existing ad hosts, plus `/g/collect`, `/j/collect` and `/adsbygoogle.js` path shapes on any host. Lookalikes (`notgoogletagmanager.com`, `…google-analytics.com.attacker.test`) and proxy hosts that merely mention a GA URL are no longer at risk of a substring match, and no real host is exempted by a custom-host rule. Ad/analytics tags stay in the DOM — the block is network-level only.
- `tests/ad-network-guard.spec.ts` keeps its offline AdSense regression and gains a classification table plus a **fake-collector runtime regression**: a local HTTP collector, `--host-resolver-rules` mapping the GA/GTM hosts onto it, and a harness page inside a blocked context — the collector records zero GA/GTM requests while the same page's ordinary script, image and cross-host proof request do reach it.
- CI already runs the whole `tests/` directory (`npx playwright test --project=chromium`), so the guard is gated with no workflow change. No service worker exists in the site, so context routing has no bypass (documented in `docs/testing-network-isolation.md`).
- Review follow-up hardening (tests only, behaviour unchanged): the collector + browser lifecycle is an injectable helper (`tests/ad-network-collector.ts`), with a regression proving an injected launch failure still closes the collector (port probe returns `ECONNREFUSED`); the host rule strips a trailing dot (`www.google-analytics.com.`), with table cases for dotted lookalikes; and the attempted/blocked equality is polled to event settlement rather than sampled once.

### Fixed
- Union Bank's shared record now uses the current official SMS Banking missed-call option `9152379484` and Customer Care option `1800-2333`, with source-specific review evidence. The old missed-call number is explained without claiming it is discontinued or making it callable. Its main guide now includes primary-account SMS commands/destinations, registration limitations, published SMS charges and safe troubleshooting; no new URLs or ATM-PIN pilot expansion. Unsupported instant/free/24×7 promises were removed from this guide. The offline authenticity audit now loads the evaluated bank registry instead of silently dropping expression-backed provenance; behavioral regressions cover missing, throwing and empty registries. See [source audit](docs/audits/union-bank-balance-guide-2026-11-05.md).
- Bank of India customer care corrected from `1800-220-2299` to the bank's published `1800-220-229` and its website changed to `https://bankofindia.bank.in`; the [official StarToken help page](https://uaibconnect.bankofindia.bank.in/omnineo) confirms the phone number. The earlier missed-call-number provenance and review date remain scoped separately. The browser regression checks the correction on mobile registration, bank, customer-care and net-banking pages.
- All Playwright specs now use `tests/fixtures.ts` to abort ad-network requests before they leave the browser. An offline behavioral regression exercises the actual AdSense loader URL without contacting Google; production ad tags are unchanged.
- `src/pages/atm-pin/[slug].astro` — the header subtitle on the two pilot pages
  read `{bank.nameHindi} — Green PIN ऑनलाइन` unconditionally, claiming an online
  Green PIN channel no pilot source documents (PSB's cited poster documents the
  ATM flow only; OGB calls its portal service "Card Instant PIN
  Re-generation"). A pilot page now renders `{bank.nameHindi} — {guide.channel}`,
  and the other 73 banks keep the previous string. H1, title, meta description
  and schema are unchanged; `tests/atm-pin-pilot-pages.spec.ts` pins the
  rendered subtitle per page.
- `src/pages/article/stock-trader-investment-fraud-complaint-guide-2026.astro` —
  meta-budget violation that failed `tests/technical-seo.spec.ts` on both
  projects (title 67→61 chars, description 196→161). The title contracts
  "Verification" to "Verify"; the description drops "high returns के",
  "registration" and "पूरी". The demand phrase, the SEBI-verification and
  complaint intents, the ₹37.8 lakh figure, the Ahmedabad anchor and the
  allegation-level "मामले" framing all stay, and no article body, route or
  schema claim changed. `tests/technical-seo.spec.ts` gained a verbatim pin
  for this page's title/description and its case evidence.

### Added
- `src/data/atm-pin-guides.ts` — typed, source-cited ATM-PIN procedure guides.
  A record exists only for a bank whose official procedure was actually read:
  `psb` (Punjab & Sind Bank Debit Card Green PIN poster,
  `https://punjabandsind.bank.in/document/Debit_Card_Green_PIN_poster.pdf`) and
  `odisha-grameen` (Odisha Grameen Bank Card Services portal,
  `https://mycards.ogb.bank.in/`, reached from the `My Cards` link on
  `https://odishabank.bank.in/`). Every record carries the official URL, the ISO
  date it was read, the documented prerequisites, the ordered steps, an explicit
  list of what the source does *not* cover, limited troubleshooting, FAQs, and a
  meta description. `getAtmPinGuide(slug)` returns `undefined` for every other
  bank, which is the deterministic fallback.
- `src/components/AtmPinGuide.astro` — renders one pilot guide block: documented
  channel, the bank's own entry point, prerequisites, ordered steps,
  troubleshooting, "what this source does not say", the never-share-your-PIN/OTP
  warning, and a procedure-source citation scoped separately from the
  number-provenance block. No form, no input, no credential or account ask.
- `tests/atm-pin-guides.spec.ts` — data-layer contract (pilot scope, official
  https source + ISO read date, contiguous ordered steps, PSB's nine-step order,
  no unsupported fee/four-channel/easiest-channel claims, undocumented-channel
  statements present, non-pilot banks have no guide).
- `tests/atm-pin-pilot-pages.spec.ts` — rendered-HTML contract for both pilot
  URLs and two non-pilot URLs: preserved URL/canonical/title/H1, pilot-scoped
  meta description, channel-specific ordered steps, visible source link and read
  date, rescoped number-provenance label, never-share warning, zero
  form/input/textarea/select on the page, HowTo and FAQ schema asserting exactly
  what is displayed, non-pilot deterministic fallback, and mobile (390px) single
  heading with no horizontal overflow.

### Changed
- `src/pages/atm-pin/[slug].astro` — pilot pages only. For a bank with a guide
  record the page renders the source-cited procedure instead of the generic
  net-banking-first copy, and takes its meta description, FAQs and HowTo steps
  from that record. The `RecordEvidence` scope label on a pilot page names what
  the record actually covers (the phone numbers) instead of "customer care".
  Every other bank renders the previous template unchanged.

## Known residual (deliberately out of scope for this pilot)

The generic template still applies to the other 73 `/atm-pin/<slug>/` pages and
to the `/atm-pin/` hub. Those pages still carry the unsupported claims this
pilot removes from `psb` and `odisha-grameen`:

- an unconditional "free" fee claim (`Green PIN सेवा मुफ़्त है`,
  `यह सेवा मुफ़्त है`, `PIN generation मुफ़्त है`, and the `/atm-pin/` hub's
  `यह सेवा मुफ़्त है और ऑनलाइन उपलब्ध है`);
- a four-channel list (`Net banking, ATM, SMS या customer care से Green PIN
  generate करें`, `4 तरीके हैं`, `सबसे आसान तरीका net banking है`);
- a net-banking-first five-step menu path and a four-channel
  "other methods" list with no per-bank source;
- a `RecordEvidence` scope label reading `<bank> customer care`.

`indian-bank` is explicitly **not** part of this pilot: the only located Indian
Bank Green PIN document is credit-card-scoped, so no debit-card procedure is
claimed for it. Widening the pilot is a separate, separately approved change.
