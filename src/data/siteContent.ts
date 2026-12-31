export type PageId = 'home' | 'about' | 'services' | 'contact';

export const BUSINESS = {
  name: 'Prime Tax & Book Keeping Solutions',
  shortName: 'Prime Tax & Book Keeping',
  leader: 'Manoj John',
  cityState: 'Houston, Texas',
  addressLine1: '2060 North Loop West, Ste 100',
  addressLine2: 'Houston, Texas 77018, USA',
  fullAddress: '2060 North Loop West, Ste 100, Houston, Texas 77018, USA',
  phoneDisplay: '(281) 910-3667',
  phoneHref: 'tel:+12819103667',
  email: 'primetexas@protonmail.com',
  emailHref: 'mailto:primetexas@protonmail.com',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=2060+North+Loop+West,+Ste+100,+Houston,+Texas+77018,+USA',
  copyrightYear: 2026,
} as const;

export const NAV_ITEMS: ReadonlyArray<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact Us' },
];

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  description: string;
  included: readonly string[];
  whoItsFor: string;
  enquiryTopic: string;
}

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'individual-tax',
    index: '01',
    title: 'Individual Tax Preparation',
    summary:
      'Clear, careful preparation and filing of personal federal income tax returns for individuals and families.',
    description:
      'We help individuals and households organize their tax documents, understand what applies to their return, and file accurately and on time without unnecessary confusion.',
    included: [
      'Federal personal income tax return preparation (Form 1040)',
      'Review of W-2 income, interest, dividends, and retirement statements',
      'Standard and itemized deduction evaluation',
      'Plain-language walkthrough of your return before filing',
    ],
    whoItsFor: 'Employees, families, retirees, and first-time filers seeking straightforward tax support.',
    enquiryTopic: 'Individual Tax Preparation',
  },
  {
    id: 'business-tax',
    index: '02',
    title: 'Business Tax Preparation',
    summary:
      'Practical tax preparation support for small businesses focused on organized records and timely compliance.',
    description:
      'Running a small business comes with ongoing reporting responsibilities. We work directly with owners to prepare annual business returns carefully and keep communication clear from start to finish.',
    included: [
      'Annual income tax preparation for small businesses and LLCs',
      'Review of year-end income and expense summaries',
      'Identification of applicable, properly documented business deductions',
      'Organized filing checklists to simplify tax season',
    ],
    whoItsFor: 'Small business owners and growing local enterprises across Houston.',
    enquiryTopic: 'Business Tax Preparation',
  },
  {
    id: 'self-employed-tax',
    index: '03',
    title: 'Self-Employed Tax Support',
    summary:
      'Dedicated tax guidance for freelancers, independent contractors, and sole proprietors.',
    description:
      'When you work for yourself, separating business expenses and staying ahead of taxes can feel demanding. We provide clear, practical assistance tailored to 1099 earners and solo business owners.',
    included: [
      'Schedule C income and business expense preparation',
      'Guidance on tracking ordinary and necessary work expenses',
      'Self-employment tax calculation and explanation',
      'Planning conversations around estimated tax obligations',
    ],
    whoItsFor: 'Independent contractors, consultants, gig workers, and sole proprietors.',
    enquiryTopic: 'Self-Employed Tax Support',
  },
  {
    id: 'bookkeeping',
    index: '04',
    title: 'Bookkeeping Services',
    summary:
      'Consistent, accurate bookkeeping that keeps your financial records organized throughout the year.',
    description:
      'Clean books make everyday decisions easier and remove stress when tax season arrives. We maintain orderly records of income and expenses so you always have a clear picture of your business finances.',
    included: [
      'Recording and categorizing day-to-day income and expenses',
      'Bank and credit card account reconciliation',
      'Monthly or quarterly financial summary reports',
      'Year-end record organization ready for tax preparation',
    ],
    whoItsFor: 'Small businesses and self-employed professionals wanting dependable financial organization.',
    enquiryTopic: 'Bookkeeping Services',
  },
];

export const WHY_CHOOSE_ITEMS: ReadonlyArray<{
  title: string;
  description: string;
}> = [
  {
    title: 'Professional Service',
    description:
      'Straightforward, dependable assistance rooted in respect for your time, questions, and financial responsibilities.',
  },
  {
    title: 'Attention to Detail',
    description:
      'Every figure, document, and record is reviewed carefully to support accurate filing and clean, dependable books.',
  },
  {
    title: 'Affordable Solutions',
    description:
      'Fair, transparent pricing designed to fit the practical needs of individuals and small businesses without hidden surprises.',
  },
  {
    title: 'Personalized Customer Support',
    description:
      'Direct, responsive communication so you always know who is handling your work and where things stand.',
  },
];

export const ABOUT_COMMITMENTS: ReadonlyArray<{
  title: string;
  description: string;
}> = [
  {
    title: 'Commitment to Accuracy',
    description:
      'Tax preparation and bookkeeping leave little room for guesswork. We take the time to review records methodically and ask clarifying questions rather than rushing through your work.',
  },
  {
    title: 'Transparent Communication',
    description:
      'We explain tax obligations, bookkeeping steps, and next actions in plain, everyday language—no intimidating jargon or unclear processes.',
  },
  {
    title: 'Practical Support for Everyday Finances',
    description:
      'Whether you are filing a personal return, working independently, or keeping track of a small business, our focus is making your financial responsibilities manageable.',
  },
  {
    title: 'Respect for Confidentiality',
    description:
      'Client privacy comes first. We never ask for Social Security numbers or sensitive tax documents through our general website contact form.',
  },
];

export const ENQUIRY_TOPICS = [
  'Book a Consultation',
  'Individual Tax Preparation',
  'Business Tax Preparation',
  'Self-Employed Tax Support',
  'Bookkeeping Services',
  'General Enquiry',
] as const;

export const HERO_OFFICE_IMAGE = '/src/assets/images/about_consultation_room_1798705459557.jpg';
export const SERVICES_WORKSPACE_IMAGE = '/src/assets/images/services_tax_workspace_1798705460274.jpg';
