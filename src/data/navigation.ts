export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: 'Practice Areas', href: '/practice-areas/' },
  { label: 'Our Team', href: '/team/' },
  { label: 'About', href: '/about/' },
  { label: 'Testimonials', href: '/testimonials/' },
  { label: 'Fees', href: '/fees/' },
  { label: 'Insights', href: '/insights/' },
  { label: 'Contact', href: '/contact/' },
];

export interface Accreditation {
  name: string;
}

export const accreditations: Accreditation[] = [
  { name: 'A-Law Member' },
  { name: 'SRA Regulated' },
  { name: 'The Law Society' },
  { name: 'Dogs Trust Partner' },
  { name: 'Legal Aid' },
];
