export interface PracticeArea {
  name: string;
  slug: string;
  description: string;
  keyPoints: string[];
  image: string;
}

export const practiceAreas: PracticeArea[] = [
  {
    name: 'Dangerous Dogs Act Defence',
    slug: 'dangerous-dogs-act-defence',
    description: 'Expert defence under the Dangerous Dogs Act 1991, including breed-specific legislation, Section 3 offences (dog dangerously out of control), and police station representation. We challenge disproportionate prosecutions and fight for fair outcomes for responsible dog owners.',
    keyPoints: [
      'Section 1 — breed-specific legislation defence',
      'Section 3 — dog dangerously out of control',
      'Police station representation (24/7)',
      'Magistrates\' and Crown Court advocacy',
      'Sentencing mitigation and expert evidence',
      'Contingent destruction order applications',
    ],
    image: 'https://images.unsplash.com/photo-1613946278311-8036153d0189?w=600&h=400&fit=crop&auto=format&fm=webp&q=75',
  },
  {
    name: 'XL Bully & Banned Breed Cases',
    slug: 'xl-bully-banned-breed',
    description: 'Specialist advice for owners of XL Bullies and other breeds affected by the 2024 ban. We guide you through exemption certificate applications, Index of Exempted Dogs registration, and compliance requirements to keep your dog safe and legal.',
    keyPoints: [
      'Exemption certificate applications',
      'Index of Exempted Dogs (IED) registration',
      'Compliance with muzzling and lead requirements',
      'Insurance and neutering requirements',
      'Defence against wrongful breed identification',
      'Appeals against refused exemptions',
    ],
    image: 'https://images.unsplash.com/photo-1623350877818-ed29e15d4b74?w=600&h=400&fit=crop&auto=format&fm=webp&q=75',
  },
  {
    name: 'Dog Destruction Order Appeals',
    slug: 'destruction-order-appeals',
    description: 'Urgent representation to oppose destruction orders and secure contingent destruction orders under Section 4B of the DDA 1991. With a 21-day appeal window, time is critical — we act fast to save dogs from unnecessary destruction.',
    keyPoints: [
      'Section 4B contingent destruction orders',
      'Opposing immediate destruction orders',
      '21-day appeal window — urgent representation',
      'Expert behavioural assessments',
      'Evidence gathering and witness statements',
      'Crown Court appeals',
    ],
    image: 'https://images.unsplash.com/photo-1684598467573-a3ff7b9587bb?w=600&h=400&fit=crop&auto=format&fm=webp&q=75',
  },
  {
    name: 'Animal Cruelty Defence & Prosecution',
    slug: 'animal-cruelty-defence',
    description: 'Robust defence and prosecution support under the Animal Welfare Act 2006. We handle cases involving Sections 4–8 offences, duty of care allegations under Section 9, disqualification orders, and appeals against conviction.',
    keyPoints: [
      'Animal Welfare Act 2006 — Sections 4–8 offences',
      'Section 9 duty of care allegations',
      'Disqualification order defence and appeals',
      'RSPCA and local authority prosecution defence',
      'Veterinary evidence and expert witnesses',
      'Sentencing (up to 5 years since 2021 Act)',
    ],
    image: 'https://images.unsplash.com/photo-1536862413209-7f2485199af6?w=600&h=400&fit=crop&auto=format&fm=webp&q=75',
  },
  {
    name: 'Livestock Worrying & Rural Crime',
    slug: 'livestock-worrying',
    description: 'Defence and advice on livestock worrying charges under the Dogs (Protection of Livestock) Act 1953 and the 2025 Amendment Act. We represent dog owners, farmers, and landowners in disputes arising from dogs and livestock interactions.',
    keyPoints: [
      'Dogs (Protection of Livestock) Act 1953/2025',
      'Defence against livestock worrying charges',
      'Farmer and landowner disputes',
      'Police seizure following livestock incidents',
      'Insurance claims and civil liability',
      'Rural crime and countryside access rights',
    ],
    image: 'https://images.unsplash.com/photo-1588063401630-7d07ca50b4d8?w=600&h=400&fit=crop&auto=format&fm=webp&q=75',
  },
  {
    name: 'Animal Seizure & Kennelling',
    slug: 'animal-seizure-kennelling',
    description: 'Challenging the police seizure of dogs and other animals, pursuing their return, and disputing excessive kennelling costs. We ensure your animal\'s welfare is protected during detention and fight for their prompt release.',
    keyPoints: [
      'Challenging unlawful police seizure',
      'Applications for return of seized animals',
      'Kennelling cost disputes and welfare concerns',
      'Interim care and welfare during detention',
      'Judicial review of seizure decisions',
      'Compensation for wrongful seizure',
    ],
    image: 'https://images.unsplash.com/photo-1764377847000-46d0da2b91f2?w=600&h=400&fit=crop&auto=format&fm=webp&q=75',
  },
  {
    name: 'Regulatory & Licensing',
    slug: 'regulatory-licensing',
    description: 'Comprehensive advice on animal-related regulatory and licensing matters, including breeding licences, pet shop regulations, zoo licensing, and defence against RSPCA prosecution. We help businesses and individuals navigate complex compliance requirements.',
    keyPoints: [
      'Breeding licence applications and renewals',
      'Pet shop and animal boarding regulations',
      'Zoo licensing and inspection compliance',
      'RSPCA prosecution defence',
      'Local authority enforcement action',
      'Animal Activities Licensing (2018 Regulations)',
    ],
    image: 'https://images.unsplash.com/photo-1770836037793-95bdbf190f71?w=600&h=400&fit=crop&auto=format&fm=webp&q=75',
  },
  {
    name: 'Animal Rights & Protest Law',
    slug: 'animal-rights-protest-law',
    description: 'Defending the right to peaceful protest in the context of animal welfare activism. We represent hunt saboteurs, animal rights campaigners, and protesters facing public order charges, injunctions, and harassment allegations.',
    keyPoints: [
      'Public order offences at protests',
      'Hunt saboteur legal defence',
      'Injunctions and exclusion zones',
      'Harassment and stalking allegations',
      'Freedom of expression and assembly rights',
      'Police conduct and complaint procedures',
    ],
    image: 'https://images.unsplash.com/photo-1764592620951-316407a80f42?w=600&h=400&fit=crop&auto=format&fm=webp&q=75',
  },
];
