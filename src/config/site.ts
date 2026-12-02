/**
 * Every location-, attorney- and firm-specific fact used by the site lives here.
 *
 * Values wrapped in [[double brackets]] are placeholders that MUST be replaced
 * before launch. `npm run check:launch` lists any that remain.
 */
const PLACEHOLDER = (label: string) => `[[${label}]]`;

const office = {
  street: PLACEHOLDER('Office street address'),
  city: PLACEHOLDER('City'),
  region: 'GA',
  postalCode: PLACEHOLDER('ZIP'),
};

export const site = {
  /** Public brand (Option B: neutral service brand, provided by the named firm). */
  brand: 'Georgia Demand Letter',
  brandTag: 'Attorney Demand Letters',
  logoMark: 'G',
  url: 'https://www.georgiademandletter.com',

  state: 'Georgia',
  stateAbbr: 'GA',

  price: 500,
  priceLabel: '$500',

  firm: {
    name: 'The Reynolds Law Firm',
    legalName: 'The Reynolds Law Firm, PLLC',
    shortName: 'Reynolds Law Firm',
    website: PLACEHOLDER('https://firm-website.example'),
  },

  attorney: {
    name: 'Willie Reynolds',
    displayName: 'Willie Reynolds, Esq.',
    title: 'Founder and Principal Attorney',
    admissions: ['Georgia', 'Florida'],
  },

  email: PLACEHOLDER('email@example.com'),

  office: {
    ...office,
    cityLine: `${office.city}, ${office.region} ${office.postalCode}`,
    full: `${office.street}, ${office.city}, ${office.region} ${office.postalCode}`,
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${office.street}, ${office.city}, ${office.region} ${office.postalCode}`,
    )}`,
  },

  licenseLookup: {
    name: 'State Bar of Georgia member directory',
    url: 'https://www.gabar.org/',
  },

  /**
   * Intake form delivery. Create a Formspree form for the Georgia site and put
   * its endpoint here (https://formspree.io/f/xxxxxxx). While provider is
   * 'none', the form shows an "email us instead" fallback and sends nothing.
   */
  intake: {
    provider: 'none' as 'formspree' | 'none',
    endpoint: '',
  },

  copyrightYear: 2026,
};

export type Site = typeof site;
