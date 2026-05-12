export interface Testimonial {
  quote: string;
  author: string;
  matterType: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    quote: 'Marcia saved our XL Bully from a destruction order. She acted within hours of the seizure, instructed a behavioural assessor, and secured a contingent destruction order that brought our boy home. We owe her everything.',
    author: 'Chris & Danielle T.',
    matterType: 'XL Bully — Destruction Order Appeal',
    rating: 5,
  },
  {
    quote: 'A neighbouring farmer accused my dog of livestock worrying, but the evidence was circumstantial at best. David Hogg dismantled the prosecution case methodically and we were acquitted. Professional, thorough, and genuinely cared about the outcome.',
    author: 'Mark R.',
    matterType: 'Livestock Worrying Defence',
    rating: 5,
  },
  {
    quote: 'The RSPCA brought a case against our rescue shelter based on a disgruntled volunteer\'s complaint. Aisha defended us brilliantly — she understood animal welfare law inside and out and had every charge dismissed. Cannot recommend highly enough.',
    author: 'Sarah W., Rescue Director',
    matterType: 'RSPCA Prosecution Defence',
    rating: 5,
  },
  {
    quote: 'Police seized my Staffie after a minor incident in the park. James got her back within three weeks, challenged the kennelling costs, and ensured she was properly cared for throughout. He treated our case as though it was his own dog at stake.',
    author: 'Keisha M.',
    matterType: 'Dog Seizure & Return',
    rating: 5,
  },
  {
    quote: 'We run a licensed breeding operation and faced enforcement action over alleged non-compliance. David navigated the regulatory minefield, negotiated with the local authority, and resolved the matter without prosecution. Invaluable expertise.',
    author: 'Paul & Linda H.',
    matterType: 'Breeding Licence Dispute',
    rating: 5,
  },
  {
    quote: 'I was accused under Section 3 of the DDA after my Staffie allegedly bit a delivery driver. Marcia\'s preparation was meticulous — witness statements, CCTV analysis, expert evidence. Complete acquittal. She is exceptional.',
    author: 'Jordan F.',
    matterType: 'Section 3 DDA — Acquittal',
    rating: 5,
  },
  {
    quote: 'Hagon & Hogg provided ongoing regulatory advice for our animal sanctuary. Their understanding of licensing, welfare standards, and charity compliance is second to none. They are our go-to firm for everything animal law.',
    author: 'Hope & Paws Sanctuary',
    matterType: 'Regulatory & Licensing Advice',
    rating: 4,
  },
  {
    quote: 'Sophie defended me after I was arrested at a hunt saboteur action. The public order charges were disproportionate and she proved it — all charges dropped before trial. Passionate, knowledgeable, and fearless.',
    author: 'Alex D.',
    matterType: 'Protest Law — Charges Dropped',
    rating: 5,
  },
];
