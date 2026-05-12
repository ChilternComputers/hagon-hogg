export interface TeamMember {
  name: string;
  role: string;
  department: 'partners' | 'associates' | 'support';
  specialism: string;
  bio: string;
  qualifications: string[];
  image: string;
}

export const team: TeamMember[] = [
  {
    name: 'Marcia Hagon',
    role: 'Senior Partner & Head of Animal Law',
    department: 'partners',
    specialism: 'Dangerous Dogs Act Defence & Animal Welfare',
    bio: 'Marcia is the driving force behind the firm\'s specialist animal welfare practice. Called to the Bar in 2018 after graduating with a First in Law from Anglia Ruskin University, she went on to complete an LLM in Criminal Law at Sussex and the BPTC at City. Before law, Marcia headed security operations for Royal visits and the 2012 Olympics — discipline she now brings to the courtroom. An accredited police station representative, A-Law member, and Haldane Society affiliate, Marcia has become one of London\'s most respected advocates in dangerous dog and animal cruelty cases.',
    qualifications: ['LLB First Class (Anglia Ruskin)', 'LLM Criminal Law (Sussex)', 'BPTC (City)', 'Accredited Police Station Representative', 'A-Law Member', 'Inner Temple'],
    image: 'https://4bb.co.uk/wp-content/uploads/2024/09/Hagon-Marcia-6-37274-591x527.png',
  },
  {
    name: 'David Hogg',
    role: 'Partner',
    department: 'partners',
    specialism: 'Criminal Defence & Regulatory',
    bio: 'David brings fifteen years of criminal defence experience to the firm, with particular expertise in regulatory prosecutions and licensing disputes. He joined as partner in 2022, expanding the firm\'s capacity to handle complex Crown Court trials and multi-day hearings. David advises breeders, kennels, and pet businesses on licensing compliance and defends against regulatory enforcement action.',
    qualifications: ['LLB (Hons), King\'s College London', 'Higher Rights of Audience (Criminal)', 'Duty Solicitor', 'Law Society Criminal Litigation Panel'],
    image: 'https://images.unsplash.com/photo-1603252112050-5ee77b4b4fde?w=500&h=600&fit=crop&auto=format&fm=webp&q=75',
  },
  {
    name: 'Aisha Patel',
    role: 'Senior Associate',
    department: 'associates',
    specialism: 'Animal Welfare Act & RSPCA Defence',
    bio: 'Aisha is the firm\'s Animal Welfare Act specialist, with deep expertise in Sections 4–9 offences and RSPCA prosecution defence. She works closely with veterinary experts to build compelling evidence and has successfully defended clients against disqualification orders in numerous cases. Aisha acts as the firm\'s veterinary liaison and is known for her meticulous case preparation.',
    qualifications: ['LLB (Hons), Bristol', 'LPC (BPP)', 'A-Law Member', 'Animal Welfare Act Specialist'],
    image: 'https://images.unsplash.com/photo-1712174766230-cb7304feaafe?w=500&h=600&fit=crop&auto=format&fm=webp&q=75',
  },
  {
    name: 'James Whitfield',
    role: 'Associate',
    department: 'associates',
    specialism: 'Destruction Orders & XL Bully Exemptions',
    bio: 'James specialises in Section 4B destruction order appeals and XL Bully exemption cases. He has an exceptional record of securing contingent destruction orders, allowing dogs to return home under conditions rather than face destruction. James coordinates with behavioural assessors and kennel welfare officers to build the strongest possible case for every animal he represents.',
    qualifications: ['LLB (Hons), Manchester', 'LPC (University of Law)', 'Criminal Litigation Accreditation', 'Destruction Order Appeals Specialist'],
    image: 'https://images.unsplash.com/photo-1648474484044-bb82df2f5a1f?w=500&h=600&fit=crop&auto=format&fm=webp&q=75',
  },
  {
    name: 'Sophie Okoro',
    role: 'Associate',
    department: 'associates',
    specialism: 'Protest & Public Order Law',
    bio: 'Sophie defends animal rights campaigners, hunt saboteurs, and protesters facing public order charges. With a background in human rights law, she brings a strong understanding of freedom of expression and assembly to cases involving injunctions, harassment allegations, and police misconduct. Sophie is passionate about protecting the right to peaceful protest.',
    qualifications: ['LLB (Hons), SOAS', 'LLM Human Rights (LSE)', 'LPC (BPP)', 'Liberty Volunteer Lawyer'],
    image: 'https://images.unsplash.com/photo-1740153204804-200310378f2f?w=500&h=600&fit=crop&auto=format&fm=webp&q=75',
  },
  {
    name: 'Eleanor Graves',
    role: 'Practice Manager',
    department: 'support',
    specialism: 'Operations & Client Services',
    bio: 'Eleanor manages the operational side of the firm, from client onboarding and legal aid applications to compliance and quality assurance. She ensures every client receives a consistently excellent experience, and her calm, organised approach keeps the team running smoothly even during the most urgent destruction order cases.',
    qualifications: ['ILFM Practice Management', 'Legal Aid Agency Accredited', 'GDPR Practitioner', 'ILM Level 5 Management'],
    image: 'https://images.unsplash.com/photo-1736939678218-bd648b5ef3bb?w=500&h=600&fit=crop&auto=format&fm=webp&q=75',
  },
];
