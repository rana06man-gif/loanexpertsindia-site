export const MEDIA = {
  heroDesk: '/src/assets/images/hero_consultancy_desk_1798109360102.jpg',
  documentPrep: '/src/assets/images/services_document_prep_1798109360811.jpg',
  officeLounge: '/src/assets/images/office_greater_noida_1798109358775.jpg',
} as const;

export const BUSINESS = {
  name: 'Loan Experts India',
  udyamNumber: 'UDYAM-UP-28-0209621',
  phoneDisplay: '+91 97189 51505',
  phoneHref: 'tel:+919718951505',
  whatsappHref: 'https://wa.me/919718951505',
  email: 'loanexpertindiaa@gmail.com',
  emailHref: 'mailto:loanexpertindiaa@gmail.com',
  addressLine1: 'Office No. 717, 7th Floor, Gaur City Mall',
  addressLine2: 'Sector 4, Greater Noida West Link Road (Nearby Gaur City Center)',
  addressLine3: 'Greater Noida, Gautam Buddha Nagar, Uttar Pradesh - 201304, India',
  fullAddress:
    'Office No. 717, 7th Floor, Gaur City Mall, Sector 4, Greater Noida West Link Road (Nearby Gaur City Center), Greater Noida, Gautam Buddha Nagar, Uttar Pradesh - 201304, India',
  hours: 'Monday to Saturday, 10:00 AM to 6:30 PM IST',
  heroHeading: 'Loan consultancy in Greater Noida',
  heroSubtext:
    'We help you understand loan options and prepare your documents. The lender decides approval, rate and amount.',
  footerDisclaimer:
    'Loan Experts India is a loan consultancy, not a bank or lender. We do not guarantee approval and do not charge any advance fee.',
} as const;

export const NAV_LINKS = [
  {label: 'Home', href: '/'},
  {label: 'Services', href: '/services'},
  {label: 'About', href: '/about'},
  {label: 'Certificate', href: '/certificate'},
  {label: 'Contact', href: '/contact'},
] as const;

export interface LoanCategory {
  id: string;
  index: string;
  title: string;
  group: 'individual' | 'business' | 'secured';
  summary: string;
  howWeHelp: string[];
  typicalDocuments: string[];
  lenderNote: string;
}

export const LOAN_CATEGORIES: LoanCategory[] = [
  {
    id: 'home-loan',
    index: '01',
    title: 'Home Loan',
    group: 'individual',
    summary:
      'Guidance for salaried and self-employed applicants evaluating housing finance for property purchase, construction, or balance transfer.',
    howWeHelp: [
      'Explain common housing loan structures such as fixed vs. floating rate terms.',
      'Organize income proof, bank statements, and property paper checklists before submission.',
      'Outline typical lender verification steps including technical and legal valuation.',
    ],
    typicalDocuments: [
      'Identity and address proof (PAN, Aadhaar, or passport)',
      'Last 3 months salary slips and Form 16, or 2–3 years ITR for self-employed applicants',
      'Last 6–12 months bank account statements',
      'Sale agreement, allotment letter, or property chain documents',
    ],
    lenderNote:
      'Sanction amount, tenure, applicable interest rate, and property valuation acceptance are decided solely by the lender.',
  },
  {
    id: 'personal-loan',
    index: '02',
    title: 'Personal Loan',
    group: 'individual',
    summary:
      'Documentation review and option walkthroughs for unsecured borrowing needs such as medical expenses, education, travel, or household obligations.',
    howWeHelp: [
      'Walk through typical eligibility checks such as income stability, existing EMIs, and credit history.',
      'Help you review repayment schedules, processing charges, and prepayment terms in lender offer sheets.',
      'Assist in compiling consistent KYC and salary documentation.',
    ],
    typicalDocuments: [
      'PAN card and address proof',
      'Recent salary slips and employment confirmation',
      'Last 6 months bank statement showing salary credits',
      'Details of existing active loans or credit obligations',
    ],
    lenderNote:
      'Unsecured loan eligibility, credit assessment, pricing, and final decision rest entirely with the lender.',
  },
  {
    id: 'business-msme',
    index: '03',
    title: 'Business & MSME Loan',
    group: 'business',
    summary:
      'Support for proprietors, partnerships, and private limited firms preparing financial records for working capital or business expansion requests.',
    howWeHelp: [
      'Clarify distinctions between term loans, working capital limits, and machinery finance.',
      'Review GST returns, financial statements, and banking summaries for completeness.',
      'Help applicants read sanction letters, renewal requirements, and collateral clauses.',
    ],
    typicalDocuments: [
      'Business registration proof (Udyam, GST certificate, or incorporation documents)',
      'Last 2–3 years ITR with audited or certified financials',
      'Last 12 months GST returns and business bank statements',
      'KYC documents of proprietor, partners, or directors',
    ],
    lenderNote:
      'Business turnover assessment, facility limits, collateral requirements, and pricing are determined independently by the lender.',
  },
  {
    id: 'loan-against-property',
    index: '04',
    title: 'Loan Against Property',
    group: 'secured',
    summary:
      'Consultancy assistance for property owners seeking to understand secured borrowing against residential or commercial real estate.',
    howWeHelp: [
      'Explain title chain, approved building plan, and occupancy certificate expectations.',
      'Organize both borrower financial records and property ownership records.',
      'Help compare repayment periods and foreclosure rules across draft lender terms.',
    ],
    typicalDocuments: [
      'Borrower and co-applicant KYC and income documents',
      'Title deed, previous sale deeds, and mutation or tax receipts',
      'Sanctioned map or completion certificate where applicable',
      'Bank statements and summary of existing obligations',
    ],
    lenderNote:
      'Property market valuation, loan-to-value limits, legal clearance, rate, and approval are determined solely by the lender.',
  },
  {
    id: 'vehicle-loan',
    index: '05',
    title: 'Vehicle Loan',
    group: 'secured',
    summary:
      'Plain-language walkthrough of car and commercial vehicle financing structures, hypothecation steps, and down-payment considerations.',
    howWeHelp: [
      'Break down dealer quotation components versus financed principal and insurance.',
      'Prepare basic KYC and income records required at application stage.',
      'Explain hypothecation and closure procedures after loan repayment.',
    ],
    typicalDocuments: [
      'Proforma invoice or quotation from the vehicle dealer',
      'PAN card, address proof, and driving licence (if requested)',
      'Income proof and recent bank statements',
    ],
    lenderNote:
      'Down-payment percentage, interest rate, tenure, and sanction terms are decided solely by the lender.',
  },
  {
    id: 'gold-loan',
    index: '06',
    title: 'Gold Loan',
    group: 'secured',
    summary:
      'Overview of how regulated gold-backed borrowing works, including purity evaluation, custody documentation, and repayment formats.',
    howWeHelp: [
      'Explain differences between monthly interest servicing, EMI, and bullet repayment structures.',
      'List standard identity documents and pledge-receipt details to verify before signing.',
      'Remind borrowers to compare storage terms, auction notices, and renewal charges.',
    ],
    typicalDocuments: [
      'Government-issued identity proof and address proof',
      'Recent passport-size photographs',
      'Purchase invoice for ornaments, if available',
    ],
    lenderNote:
      'Ornament valuation, purity testing, applicable per-gram ceiling, rate, and disbursal decision are handled solely by the lender.',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Initial conversation',
    description:
      'Share your borrowing purpose, employment or business profile, and preferred timeline by phone, WhatsApp, email, or at our Greater Noida office.',
  },
  {
    number: '02',
    title: 'Option overview',
    description:
      'We explain the loan category that aligns with your purpose, common eligibility considerations, and the trade-offs between secured and unsecured structures.',
  },
  {
    number: '03',
    title: 'Document checklist',
    description:
      'We help you organize KYC, income, banking, and property or business records so your application file is clear, accurate, and complete.',
  },
  {
    number: '04',
    title: 'Lender review & decision',
    description:
      'You apply directly to the lender of your choice. Credit appraisal, verification, interest rate, sanctioned amount, and approval are decided solely by that lender.',
  },
] as const;

export const FORM_LOAN_OPTIONS = [
  'Home Loan',
  'Personal Loan',
  'Business or MSME Loan',
  'Loan Against Property',
  'Vehicle Loan',
  'Gold Loan',
  'General Guidance',
] as const;
