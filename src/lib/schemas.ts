import { config } from '@/config';

export function getLegalServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: config.legalName,
    description: `${config.name} is a specialist animal welfare and dangerous dog law firm in London, providing expert defence under the Dangerous Dogs Act 1991, Animal Welfare Act 2006, and related legislation. Established ${config.founded}.`,
    url: config.site,
    telephone: config.phone,
    email: config.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: config.address.line1,
      addressLocality: config.address.city,
      postalCode: config.address.postcode,
      addressCountry: 'GB',
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:30',
      closes: '18:00',
    },
    foundingDate: `${config.founded}`,
    areaServed: [
      { '@type': 'City', name: 'London' },
      { '@type': 'Country', name: 'England and Wales' },
    ],
    priceRange: '££',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Animal Welfare Legal Services',
      itemListElement: [
        'Dangerous Dogs Act Defence',
        'XL Bully & Banned Breed Cases',
        'Dog Destruction Order Appeals',
        'Animal Cruelty Defence & Prosecution',
        'Livestock Worrying & Rural Crime',
        'Animal Seizure & Kennelling',
        'Regulatory & Licensing',
        'Animal Rights & Protest Law',
      ],
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '89',
      bestRating: '5',
    },
  };
}

export function getWebPageSchema(page: {
  title: string;
  description: string;
  url: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.title,
    description: page.description,
    url: page.url,
    isPartOf: {
      '@type': 'WebSite',
      name: config.name,
      url: config.site,
    },
    provider: {
      '@type': 'LegalService',
      name: config.legalName,
    },
  };
}
