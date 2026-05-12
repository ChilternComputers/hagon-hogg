export interface FeeCategory {
  service: string;
  slug: string;
  description: string;
  feeRange: string;
  disbursements: string[];
  stages: string[];
  timescale: string;
  handler: string;
}

export const fees: FeeCategory[] = [
  {
    service: 'Dangerous Dogs Act Defence (Magistrates\')',
    slug: 'dda-defence',
    description: 'Our fees for defending Dangerous Dogs Act charges at the magistrates\' court. The exact fee depends on the complexity of the case, whether a behavioural assessment is required, and whether the matter proceeds to trial or is resolved at an earlier stage.',
    feeRange: '£1,500 – £4,000 + VAT',
    disbursements: [
      'Behavioural assessment report: £500 – £1,200',
      'Veterinary evidence: £300 – £800',
      'Court fees: £150 – £450',
      'Expert witness attendance: £500 – £1,000 per day',
      'Travel and kennelling visit costs: charged at cost',
    ],
    stages: [
      'Free initial case assessment and urgent advice',
      'Police station attendance and representation',
      'Case preparation — evidence review, witness statements, CCTV analysis',
      'Instruct behavioural assessor and/or veterinary expert',
      'Magistrates\' court hearing and advocacy',
      'Sentencing submissions and contingent destruction order application',
    ],
    timescale: '4 – 12 weeks (first hearing to resolution)',
    handler: 'Marcia Hagon, Senior Partner',
  },
  {
    service: 'Dog Destruction Order Appeal',
    slug: 'destruction-order-appeal',
    description: 'Urgent representation to appeal a destruction order imposed by the magistrates\' court. With a strict 21-day appeal window, we prioritise these cases and act immediately to protect your dog. Fees depend on the complexity of the appeal and the evidence required.',
    feeRange: '£2,000 – £6,000 + VAT',
    disbursements: [
      'Expert behaviourist report: £800 – £1,500',
      'Kennelling costs during appeal: variable (typically £15 – £25 per day)',
      'Court fees: £150 – £600',
      'Veterinary welfare assessment: £300 – £600',
      'Counsel fees (if Crown Court): £1,000 – £3,000 per day',
    ],
    stages: [
      'Urgent case assessment within 24 hours of instruction',
      'Evidence gathering — behavioural assessment, welfare reports, character references',
      'Expert witness instruction and report preparation',
      'Appeal submission and case management hearing',
      'Crown Court appeal hearing and advocacy',
      'Post-hearing compliance advice and monitoring',
    ],
    timescale: '21-day appeal window; 2 – 4 months to hearing',
    handler: 'James Whitfield, Associate',
  },
  {
    service: 'Animal Welfare Act Defence',
    slug: 'animal-welfare-defence',
    description: 'Defence against charges under the Animal Welfare Act 2006, including cruelty, unnecessary suffering, and duty of care offences. These are "either way" offences that can be heard in the magistrates\' or Crown Court. Fees depend on the severity of the charges and the court venue.',
    feeRange: '£2,500 – £10,000 + VAT',
    disbursements: [
      'Veterinary evidence and expert reports: £500 – £2,000',
      'Forensic analysis (if required): £1,000 – £3,000',
      'Court fees: £150 – £1,200',
      'Counsel fees (Crown Court): £1,500 – £5,000 per day',
      'Expert witness attendance: £500 – £1,500 per day',
    ],
    stages: [
      'Police station representation and initial advice',
      'Full case review — prosecution evidence, disclosure, veterinary reports',
      'Defence evidence analysis and expert instruction',
      'Trial preparation — witness statements, skeleton arguments',
      'Magistrates\' or Crown Court trial and advocacy',
      'Sentencing submissions (if required) — opposing disqualification orders',
      'Appeal advice and representation',
    ],
    timescale: '3 – 12 months (either way offence)',
    handler: 'Aisha Patel, Senior Associate',
  },
];
