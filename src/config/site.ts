/**
 * Every location-, attorney- and firm-specific fact used by the site lives here.
 *
 * Values wrapped in [[double brackets]] are placeholders that MUST be replaced
 * before launch. `npm run check:launch` lists any that remain.
 */
const PLACEHOLDER = (label: string) => `[[${label}]]`;

const office = {
  street: PLACEHOLDER('Office street address'),
  city: 'Chicago',
  region: 'IL',
  postalCode: PLACEHOLDER('ZIP'),
};

const phone = PLACEHOLDER('(312) 000-0000');
const phoneDigits = phone.replace(/\D/g, '');

export const site = {
  /** Public brand (Option B: neutral service brand, provided by the named firm). */
  brand: 'Chicago Demand Letter',
  brandTag: 'Attorney Demand Letters',
  logoMark: 'C',
  url: 'https://www.chicagodemandletter.com',

  city: 'Chicago',
  state: 'Illinois',
  stateAbbr: 'IL',
  county: 'Cook County',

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
    admissions: ['Illinois', 'Florida', 'Georgia'],
  },

  phone,
  phoneHref: `tel:+1${phoneDigits.slice(-10)}`,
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
    name: 'Illinois ARDC lawyer search',
    url: 'https://www.iardc.org/Lawyer/Search',
  },

  /**
   * Intake form delivery. Create a Formspree form for the Chicago site and put
   * its endpoint here (https://formspree.io/f/xxxxxxx). While provider is
   * 'none', the form shows an "email / call us instead" fallback and sends nothing.
   */
  intake: {
    provider: 'none' as 'formspree' | 'none',
    endpoint: '',
  },

  copyrightYear: 2026,
};

export type Site = typeof site;
