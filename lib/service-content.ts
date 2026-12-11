// lib/service-content.ts
// Per-service page content: document checklists and FAQs, keyed by service slug.
//
// HOW TO MAINTAIN
//  • `documents` and `faqs` render on /services/[slug] and feed FAQ structured data.
//  • `turnaround` is OPTIONAL. When omitted the page says the timeline is agreed
//    in the quote. Add e.g. turnaround: "Typically 5–10 working days" ONLY once
//    you are certain you can deliver it.
//  • Prices: set `price` on the Service row in the database/admin. When it is
//    empty the page shows "Get a quote".
//  • Statutory details (forms, thresholds, fees, validity periods) change.
//    Review this copy with your practitioners before relying on it.

export type ServiceFaq = { q: string; a: string };

export type ServiceContent = {
  documents: string[];
  faqs: ServiceFaq[];
  turnaround?: string;
};

export const SERVICE_CONTENT: Record<string, ServiceContent> = {
  // ── Tax & accounting ──────────────────────────────────────────────────────
  "tax-accountant-consultation": {
    documents: [
      "Your ZIMRA BP number (if you are already registered)",
      "Latest financial statements or management accounts",
      "Recent tax returns and any ZIMRA assessments or notices",
      "A short description of your business: activities, turnover and number of employees",
      "A list of the questions or issues you want to cover",
    ],
    faqs: [
      {
        q: "What happens in a tax accountant consultation?",
        a: "You speak one-on-one with a registered tax accountant. We review your financial position, explain your tax obligations and advise on practical next steps.",
      },
      {
        q: "Do I need to be registered with ZIMRA before booking?",
        a: "No. If you are not registered yet, we advise on what you need to register for and can then handle the registration through our ZIMRA / Tax Registration service.",
      },
      {
        q: "Can you help if I have received a ZIMRA notice or assessment?",
        a: "Yes. Bring the notice and your supporting records and we will explain what it means and what your options are.",
      },
      {
        q: "Is the consultation confidential?",
        a: "Yes. The information you share is used to advise you and is not shared with anyone without your consent.",
      },
      {
        q: "How do I book a consultation?",
        a: "Submit a request or message us on WhatsApp. We respond within one business day to arrange a time.",
      },
    ],
  },

  "company-registration": {
    documents: [
      "National ID or passport copies for every director and shareholder",
      "Proof of residence for directors (recent utility bill or lease agreement)",
      "Two or three preferred company names, in order of preference",
      "Registered office address in Zimbabwe",
      "Shareholding structure and details of directors and the company secretary",
      "Beneficial ownership details for the company",
    ],
    faqs: [
      {
        q: "Which law governs company registration in Zimbabwe?",
        a: "Companies are registered with the Registrar of Companies under the Companies and Other Business Entities Act (COBE Act).",
      },
      {
        q: "What do I receive when the registration is complete?",
        a: "Our company registration service includes name reservation, the certificate of incorporation and the CR14 particulars of directors and secretary, together with the company's constitutional documents.",
      },
      {
        q: "How do I choose a company name?",
        a: "A name must be available and must not conflict with an existing registered name. Give us a few options in order of preference and we check availability before reserving one.",
      },
      {
        q: "Can you also handle ZIMRA, NSSA and other registrations after the company is registered?",
        a: "Yes. Once the company exists we can register it with ZIMRA (BP number, VAT, PAYE) and handle NSSA, ZIMDEF and PRAZ compliance.",
      },
      {
        q: "How long does registration take?",
        a: "Timing depends on name approval and the Registrar's processing. We give you a realistic timeline when we scope your request.",
      },
    ],
  },

  "zimra-tax-registration": {
    documents: [
      "Certificate of incorporation and CR14 (or the registration documents for your type of business)",
      "National ID or passport copies for directors or owners",
      "Proof of business address (lease agreement or utility bill)",
      "Business bank account details",
      "Description of business activities and expected turnover",
      "For PAYE: a list of employees and their details",
    ],
    faqs: [
      {
        q: "What is a BP number?",
        a: "The Business Partner (BP) number is your unique taxpayer number with ZIMRA. It is the basis for filing returns, paying tax and obtaining a tax clearance certificate.",
      },
      {
        q: "Do I have to register for VAT?",
        a: "VAT registration is required once your taxable turnover reaches the threshold set by ZIMRA, and some businesses register voluntarily. We check your position and advise before registering.",
      },
      {
        q: "What is PAYE registration?",
        a: "If you employ people, you must register to deduct Pay As You Earn tax from their earnings and pay it over to ZIMRA.",
      },
      {
        q: "Can you register me if my business is already trading?",
        a: "Yes. We register you and, where needed, help bring your filings up to date so you can qualify for a tax clearance certificate.",
      },
      {
        q: "What support do I get after registration?",
        a: "We can prepare returns and manage ongoing compliance through our accounting, bookkeeping and compliance services.",
      },
    ],
  },

  "tax-clearance": {
    documents: [
      "Your ZIMRA BP number",
      "Certificate of incorporation or your registration documents",
      "Your latest filed tax returns (income tax, VAT and PAYE, as applicable)",
      "Proof of tax payments and your ZIMRA statement of account, if available",
      "Directors' or owners' ID copies",
      "The purpose of the certificate and, for tenders, the tender details",
    ],
    faqs: [
      {
        q: "What is the ITF263 tax clearance certificate?",
        a: "ITF263 is the ZIMRA tax clearance certificate. It confirms your tax affairs are in good standing and is commonly required for government tenders, contracts and certain business transactions.",
      },
      {
        q: "Why might a tax clearance application be delayed or declined?",
        a: "Usually because returns are outstanding, tax remains unpaid, or your records do not match ZIMRA's. We identify the problem and fix it so you can qualify.",
      },
      {
        q: "Can you help if I am behind on my returns?",
        a: "Yes. We prepare and file outstanding returns and help you arrange payment so that you can apply for clearance.",
      },
      {
        q: "How long is a tax clearance certificate valid?",
        a: "Validity is set by ZIMRA and can change, so we confirm the current validity period when we apply on your behalf.",
      },
      {
        q: "Do I need a tax clearance certificate to tender?",
        a: "Government tenders and many commercial contracts require a valid certificate. Check your tender documents, and we can also help with PRAZ compliance.",
      },
    ],
  },

  "sme-accounting": {
    documents: [
      "Monthly bank statements for all business accounts",
      "Sales and purchase invoices and receipts",
      "Payroll records and a list of employees",
      "Prior year financial statements, if any",
      "Your ZIMRA BP number and recent returns",
      "Details of debtors, creditors, loans and major assets",
    ],
    faqs: [
      {
        q: "What does SME accounting include?",
        a: "Monthly bookkeeping, management accounts, payroll support and annual financial statements, tailored to small and growing businesses.",
      },
      {
        q: "Do I need accounting software?",
        a: "Not necessarily. We can work from your existing records or spreadsheets and advise on the simplest setup that suits your business.",
      },
      {
        q: "Can you also prepare my tax returns?",
        a: "Yes. Accurate books make returns straightforward, so we can prepare and file your ZIMRA returns as part of the service.",
      },
      {
        q: "What if my records are messy or behind?",
        a: "We can catch up your books. Send what you have and we will tell you what is missing.",
      },
      {
        q: "How is SME accounting priced?",
        a: "We quote based on your transaction volume and the services you need, with small business budgets in mind. Request a quote for figures.",
      },
    ],
  },

  "accounting-services": {
    documents: [
      "Your accounting records or trial balance for the period",
      "Bank statements for all accounts",
      "Sales and purchase invoices",
      "Payroll summaries",
      "Prior year financial statements",
      "Fixed asset register, loan agreements and lease contracts",
    ],
    faqs: [
      {
        q: "What accounting services do you provide?",
        a: "Financial statements, management accounts and tax returns for businesses that need professional accounting support.",
      },
      {
        q: "What is the difference between accounting and bookkeeping?",
        a: "Bookkeeping records your daily transactions. Accounting turns those records into financial statements, management information and tax returns. We offer both.",
      },
      {
        q: "Can you prepare annual financial statements?",
        a: "Yes. We prepare annual financial statements from your records and discuss the results with you.",
      },
      {
        q: "Do you work with auditors?",
        a: "Yes. We can provide the schedules and supporting information your auditors need for the year-end.",
      },
      {
        q: "How do I get a quote?",
        a: "Submit a request with a short description of your business and its size. We respond within one business day with next steps and a quote.",
      },
    ],
  },

  "bookkeeping-services": {
    documents: [
      "Bank statements for all business accounts",
      "Sales invoices, purchase invoices and receipts",
      "Petty cash records",
      "Payroll records",
      "Supplier statements",
      "Access to, or export from, your existing books or software",
    ],
    faqs: [
      {
        q: "How often can you do my bookkeeping?",
        a: "Daily, weekly or monthly, depending on the volume of your transactions and how current you need your records to be.",
      },
      {
        q: "What do I need to do each period?",
        a: "Send us your bank statements, invoices and receipts. We record and reconcile them and keep your books up to date.",
      },
      {
        q: "Can you take over from my current bookkeeper?",
        a: "Yes. We review the existing records, tidy up anything outstanding and continue from there.",
      },
      {
        q: "Are good books enough for ZIMRA?",
        a: "Accurate books are the foundation for correct tax returns. We can also prepare and file your returns if you need that.",
      },
      {
        q: "What happens at year-end?",
        a: "Because your books are current, the year-end is faster. We can prepare financial statements from the records we have maintained.",
      },
    ],
  },

  "startup-business-acumen": {
    documents: [
      "A short summary of your business idea or current operations",
      "Your registration details, if the business is already registered",
      "Basic information on your costs, prices and expected sales",
      "Any records you already keep (even handwritten or spreadsheet)",
      "Your goals for the next 6 to 12 months",
      "A list of the questions you want answered",
    ],
    faqs: [
      {
        q: "Who is this service for?",
        a: "Startups and new business owners who want simple, practical business knowledge to run day-to-day operations with confidence.",
      },
      {
        q: "What will I learn?",
        a: "Practical basics such as keeping proper records, understanding costs and pricing, managing cash flow and knowing your compliance obligations.",
      },
      {
        q: "Does my business need to be registered first?",
        a: "No. We can advise before you register and then help you register through our company registration and ZIMRA services.",
      },
      {
        q: "Is this a one-off session or ongoing support?",
        a: "We tailor it to your needs, from a single guidance session to ongoing support as your business grows.",
      },
      {
        q: "How do I get started?",
        a: "Submit a request or message us on WhatsApp. We respond within one business day to understand your business and agree how we can help.",
      },
    ],
  },

  // ── Stock-taking & inventory ──────────────────────────────────────────────
  "physical-stock-counting": {
    documents: [
      "Current stock listing or an export from your stock system",
      "Site locations, warehouse layout and storage areas",
      "Previous count sheets and results",
      "A contact person and site access and safety requirements",
      "Cut-off information (recent goods received and dispatched)",
      "Your preferred count date and any operational constraints",
    ],
    faqs: [
      {
        q: "What does an independent physical stock count involve?",
        a: "A planned, documented count of your inventory by a team independent of your own staff, recorded on count sheets and verified against your records.",
      },
      {
        q: "Can you count while we keep operating?",
        a: "That depends on your operations. We plan the approach, including cut-off controls, to keep disruption to a minimum.",
      },
      {
        q: "What do we receive after the count?",
        a: "Completed count sheets and a report of the results, including differences against your records.",
      },
      {
        q: "Can you count at more than one site?",
        a: "Yes. We plan the count across locations and agree the scope with you up front.",
      },
      {
        q: "How should my team prepare?",
        a: "We brief your team beforehand and tell you what to prepare, such as tidy storage, clear location labels and a current stock listing.",
      },
    ],
  },

  "stock-reconciliation": {
    documents: [
      "Your accounting or ERP stock report at the count date",
      "Physical count results",
      "Goods received and dispatch records around the cut-off date",
      "History of stock adjustments and journals",
      "Item master list and price or cost list",
    ],
    faqs: [
      {
        q: "What is stock reconciliation?",
        a: "Comparing your physical stock with your accounting or ERP records, identifying the differences and resolving them.",
      },
      {
        q: "Do you need access to our system?",
        a: "We can work from reports you export for us. If direct access is more efficient, we agree it with you first.",
      },
      {
        q: "What causes stock differences?",
        a: "Common causes include timing differences at cut-off, unrecorded movements, counting errors, damage and loss. We investigate and report on the causes we find.",
      },
      {
        q: "Will you adjust our records?",
        a: "We recommend the adjustments and support your team in posting them, so you stay in control of your records.",
      },
      {
        q: "Can this be combined with a physical count?",
        a: "Yes. Many clients combine a count with reconciliation so the results are matched to the books in one exercise.",
      },
    ],
  },

  "stock-variance-investigation": {
    documents: [
      "The variance report you want investigated",
      "Stock movement reports for the period",
      "Goods received notes and dispatch documents",
      "Stock adjustment, write-off and returns records",
      "Details of storage, access and security arrangements",
    ],
    faqs: [
      {
        q: "What is a stock variance investigation?",
        a: "A structured review of the difference between your recorded and actual stock, to establish what caused it.",
      },
      {
        q: "What will the investigation tell us?",
        a: "Where the differences arose, the likely causes such as process gaps, errors or loss, and what to change to reduce them.",
      },
      {
        q: "Do you investigate suspected theft?",
        a: "Where the evidence suggests loss or theft we can investigate under our Shrinkage & Loss Investigations service.",
      },
      {
        q: "How far back can you look?",
        a: "As far as your records allow. We agree the period and scope with you before we start.",
      },
      {
        q: "What do we get at the end?",
        a: "A written report of findings and recommendations for correcting records and strengthening controls.",
      },
    ],
  },

  "warehouse-stock-audits": {
    documents: [
      "Warehouse layout and location codes",
      "Stock listing by location",
      "Your stock control procedures",
      "Receiving, put-away and dispatch documents",
      "Previous audit or count results",
      "A list of roles and responsibilities of warehouse staff",
    ],
    faqs: [
      {
        q: "What does a warehouse stock audit cover?",
        a: "Independent verification of quantities, condition and location of your inventory, and a review of how it is received, stored and issued.",
      },
      {
        q: "How is an audit different from a stock count?",
        a: "A count establishes how much stock you have. An audit also tests the controls and records around that stock.",
      },
      {
        q: "Can you audit a warehouse that is operating?",
        a: "Yes. We plan the audit around your operations and agree the approach with you in advance.",
      },
      {
        q: "Will the audit identify control weaknesses?",
        a: "Yes. We report weaknesses we observe and recommend practical improvements.",
      },
      {
        q: "Who receives the audit report?",
        a: "You decide. We can address the report to management, owners or your external auditors.",
      },
    ],
  },

  "retail-store-stock-counts": {
    documents: [
      "A list of stores and their addresses",
      "System stock-on-hand report for each store",
      "Your price or cost list",
      "Preferred count window, such as after closing or on a quiet day",
      "Stock transfer, returns and damaged goods records",
      "A contact person at each store",
    ],
    faqs: [
      {
        q: "Can you count stock in retail stores?",
        a: "Yes. We carry out store stock counts, individually or across multiple outlets, and compare results with your system records.",
      },
      {
        q: "Can the count happen outside trading hours?",
        a: "Yes. We schedule counts to suit you, including outside trading hours, to keep disruption low.",
      },
      {
        q: "What is a count across several stores like?",
        a: "We plan the schedule and team assignments together, count each location on the agreed date and consolidate the results into one report.",
      },
      {
        q: "Do you report on shrinkage?",
        a: "Yes. We report differences by store and category, which helps you see where loss is concentrated.",
      },
      {
        q: "How do we prepare our stores?",
        a: "We send a short checklist covering tidy shelves, back-store stock, returns and goods in transit.",
      },
    ],
  },

  "inventory-control-assessments": {
    documents: [
      "Your stock control procedures and policies",
      "Sample documents: goods received notes, issue and transfer forms",
      "Reports from your stock system",
      "A summary of who is responsible for each stock process",
      "Previous count results and variance history",
    ],
    faqs: [
      {
        q: "What is an inventory control assessment?",
        a: "A review of how your business receives, stores, records and issues stock, to find weaknesses and improvement opportunities.",
      },
      {
        q: "What will the assessment cover?",
        a: "Procedures, documentation, system controls, segregation of duties and the accuracy of your stock records.",
      },
      {
        q: "Do I need a physical count for the assessment?",
        a: "Not always. A count can strengthen the findings, and we can combine the two if you want.",
      },
      {
        q: "What do we receive?",
        a: "A written report with prioritised recommendations that you can act on.",
      },
      {
        q: "Is this suitable for small businesses?",
        a: "Yes. We scale the assessment to the size and complexity of your operation.",
      },
    ],
  },

  "shrinkage-loss-investigations": {
    documents: [
      "Shrinkage or loss figures by period and location",
      "Stock and sales reports for the same period",
      "Adjustment and write-off records",
      "Incident reports and details of security arrangements",
      "Supplier delivery records",
      "A list of staff with access to stock",
    ],
    faqs: [
      {
        q: "What is shrinkage?",
        a: "Shrinkage is the difference between the stock your records say you should have and what you actually have, caused by loss, theft, damage, error or process gaps.",
      },
      {
        q: "How do you investigate losses?",
        a: "We analyse your stock, sales and adjustment records, test controls and, where needed, review physical processes, to identify where and how loss occurs.",
      },
      {
        q: "Will the investigation name individuals?",
        a: "We report facts and evidence. Decisions about any action against individuals remain with you, and we recommend you take advice before acting.",
      },
      {
        q: "Is the investigation confidential?",
        a: "Yes. We handle findings confidentially and share them only with the people you nominate.",
      },
      {
        q: "What happens after the investigation?",
        a: "We recommend practical controls to reduce future loss, and can follow up with a count to measure improvement.",
      },
    ],
  },

  "year-end-stock-verification": {
    documents: [
      "Details of the audit engagement and your auditors' instructions",
      "Your year-end stock listing",
      "Cut-off documents: goods received and dispatch records near year-end",
      "Prior year count results and working papers, if available",
      "List of sites, access arrangements and a client contact",
    ],
    faqs: [
      {
        q: "What is year-end stock verification?",
        a: "An independent count and verification of inventory at the financial year-end, giving auditors credible, documented evidence of stock on hand.",
      },
      {
        q: "Who needs it?",
        a: "Businesses whose auditors require stock to be verified at year-end, and auditors who need an independent party to attend and document the count.",
      },
      {
        q: "Can you work to our auditors' requirements?",
        a: "Yes. Share the auditors' instructions and we align the procedures and documentation with them.",
      },
      {
        q: "What documentation do you provide?",
        a: "Completed count sheets, a summary of results and a report, and where required a certification of the count.",
      },
      {
        q: "How far in advance should we book?",
        a: "As early as you can, because year-end dates are fixed and busy. Request a service as soon as you know your year-end date.",
      },
    ],
  },

  "stock-reporting-certification": {
    documents: [
      "Count sheets and results, or the stock report to be certified",
      "Reconciliation to your accounting records",
      "The valuation basis you use for stock",
      "The report format your auditor, lender or regulator requires",
      "Names of the people who must receive or sign off the report",
    ],
    faqs: [
      {
        q: "What is stock reporting and certification?",
        a: "A formal report on the results of a stock count or verification, with a certification of what was counted and verified.",
      },
      {
        q: "Who uses certified stock reports?",
        a: "Auditors, lenders, investors and management who need reliable evidence of inventory on hand.",
      },
      {
        q: "Can the report follow a specific format?",
        a: "Yes. Tell us what your auditor or lender requires and we prepare the report accordingly.",
      },
      {
        q: "Can you certify a count you did not carry out?",
        a: "We certify only what we have counted or verified ourselves. We can arrange a count or verification first.",
      },
      {
        q: "How quickly can I get the report?",
        a: "We agree the delivery date when we scope the work, based on the size of the count and the reporting required.",
      },
    ],
  },

  // ── Statutory compliance ──────────────────────────────────────────────────
  "nssa-compliance": {
    documents: [
      "Certificate of incorporation or your business registration documents",
      "Your ZIMRA BP number",
      "Employer details and business address",
      "Employee list with IDs, dates of birth, start dates and earnings",
      "Payroll records",
      "Any existing NSSA registration number and past contribution records",
    ],
    faqs: [
      {
        q: "Who must register with NSSA?",
        a: "Employers with employees generally must register with the National Social Security Authority and make contributions. We confirm what applies to your business.",
      },
      {
        q: "What does your NSSA service cover?",
        a: "Employer registration, adding employees and ongoing compliance with NSSA requirements for contributions and reporting.",
      },
      {
        q: "What if I am behind on NSSA contributions or returns?",
        a: "We review your position, help you regularise outstanding submissions and put a process in place to stay current.",
      },
      {
        q: "Can you handle NSSA together with ZIMRA and ZIMDEF?",
        a: "Yes. Many employers need all three, and handling them together keeps your payroll-related compliance consistent.",
      },
      {
        q: "What do I need to give you each month?",
        a: "Your payroll details for the period. We tell you exactly what is needed when we set up the service.",
      },
    ],
  },

  "praz-compliance": {
    documents: [
      "Certificate of incorporation and CR14",
      "A valid ZIMRA tax clearance certificate",
      "Directors' ID copies",
      "Company profile and relevant experience or references",
      "Business bank account details",
      "Proof of business address",
    ],
    faqs: [
      {
        q: "What is PRAZ?",
        a: "The Procurement Regulatory Authority of Zimbabwe regulates public procurement. Suppliers and contractors generally need to be registered to bid for government tenders.",
      },
      {
        q: "Do I need PRAZ registration to bid for government tenders?",
        a: "Registration is generally required to supply the public sector. We confirm the exact requirements for the categories you want to bid in.",
      },
      {
        q: "What if my tax clearance has expired?",
        a: "A valid tax clearance is usually part of the requirements. We can renew it for you through our tax clearance service before applying.",
      },
      {
        q: "Do you help with renewals?",
        a: "Yes. We help you keep your registration and supporting documents current.",
      },
      {
        q: "Can you help me prepare for a specific tender?",
        a: "We can help you get compliant and organise your documents. Send us the tender notice and we will tell you what you need.",
      },
    ],
  },

  "zimdef-compliance": {
    documents: [
      "Certificate of incorporation or your business registration documents",
      "Your ZIMRA BP number",
      "Payroll and employee earnings records",
      "Any existing ZIMDEF registration details and past levy records",
      "Business bank account details",
    ],
    faqs: [
      {
        q: "What is ZIMDEF?",
        a: "The Zimbabwe Manpower Development Fund is funded by a levy paid by employers to support skills and manpower development.",
      },
      {
        q: "Does my business have to register for ZIMDEF?",
        a: "Employers who are required to pay the levy must register. We confirm your obligation based on your business and payroll.",
      },
      {
        q: "What does your ZIMDEF service include?",
        a: "Registration and ongoing levy submissions, so your ZIMDEF compliance stays up to date.",
      },
      {
        q: "What if I have missed levy submissions?",
        a: "We review what is outstanding and help you regularise your position.",
      },
      {
        q: "Can you manage ZIMDEF with NSSA and PAYE?",
        a: "Yes. Handling them together keeps your payroll compliance consistent and easier to manage.",
      },
    ],
  },
};

export function getServiceContent(slug: string): ServiceContent | undefined {
  return SERVICE_CONTENT[slug];
}
