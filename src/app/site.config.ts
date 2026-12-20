/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to personalise the website.
 *  Anything still marked TODO is a placeholder you must replace.
 * ─────────────────────────────────────────────────────────────
 */

export interface ProLink {
  label: string;
  url: string;
  icon: 'linkedin' | 'instagram' | 'badge' | 'home' | 'mail' | 'phone' | 'calendar';
}

export interface Service {
  id: string;
  title: string;
  tagline: string;
  price: string;          // shown on the card — must match the Stripe Payment Link price
  unit: string;           // e.g. "per session"
  features: string[];
  stripeLink: string;     // Stripe Payment Link URL (https://buy.stripe.com/...)
  featured?: boolean;
}

export const SITE = {
  name: 'Karthikeyan Baskaran',
  initials: 'KB',
  title: 'REALTOR®',
  tagline: 'Residential & commercial real estate in Halifax — let’s find your dream.',
  location: 'Halifax, Nova Scotia',
  photo: 'karthikeyan-portrait.jpg',
  priceFrom: 'CA$99',
  freeConsult: 'Your first consultation is free — no obligation.',
  /** Google Calendar appointment booking page */
  bookingUrl: 'https://calendar.app.google/Tg6YrmCHxA3aGpNGA',

  about: [
    "I'm Karthikeyan Baskaran — a REALTOR® licensed by NSAR, helping clients buy and sell across Halifax and Nova Scotia. I work in both residential and commercial real estate, so whether you're looking for your first home, upsizing, selling, or investing in a commercial property, you get one trusted advisor for the whole journey.",
    "My approach is simple: listen first, give clear and honest advice, and negotiate hard for your interests. Just call Karthik — let's find your dream.",
  ],

  highlights: [
    { label: 'Residential & Commercial', detail: 'Homes, investment and commercial property' },
    { label: 'Licensed by NSAR', detail: 'REALTOR® serving Halifax, Nova Scotia' },
    { label: 'Free first consultation', detail: 'Then advisory sessions from CA$99' },
  ],

  /** Professional links shown on the home page and footer. Remove any you don't need. */
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/karthikeyanbaskaran1/', icon: 'linkedin' },
    { label: 'Instagram', url: 'https://www.instagram.com/hfxsold/', icon: 'instagram' },
    { label: 'NSAR Licence Lookup', url: 'https://licensees.nsrec.ns.ca/', icon: 'badge' },
    { label: 'Email', url: 'mailto:Karthik@hfxsold.com', icon: 'mail' },
    { label: 'Call', url: 'tel:+19024782143', icon: 'phone' },
  ] as ProLink[],

  contact: {
    email: 'Karthik@hfxsold.com',
    phone: '+1 902-478-2143',
    phoneHref: 'tel:+19024782143',
    hours: 'Mon – Sat · 9am – 7pm',
    /**
     * Free form backend: create a form at https://formspree.io (free tier),
     * then paste its endpoint here, e.g. 'https://formspree.io/f/abcdwxyz'.
     * Leave empty to fall back to opening the visitor's email app.
     */
    formEndpoint: '',
  },

  /**
   * Services & payments (prices in Canadian dollars).
   * Create one Stripe Payment Link per service in your Stripe Dashboard
   * (Product catalogue → Payment Links → New) with price CA$99, then paste the link below.
   * Leave stripeLink empty to show the card with an "Enquire" button instead.
   */
  services: [
    {
      id: 'buyer-advice',
      title: 'Home-Buying Strategy Session',
      tagline: 'A focused 60-minute session before you start your search.',
      price: 'CA$99',
      unit: 'per session',
      features: ['Budget & affordability walkthrough', 'Halifax neighbourhood & market insight', 'Offer & negotiation game plan', 'Written summary after the call'],
      stripeLink: 'https://buy.stripe.com/test_7sYfZa6h03jy0XD1NugEg00',
    },
    {
      id: 'hire-realtor',
      title: 'Hire a Realtor',
      tagline: 'Full representation to buy or sell — start with a booking deposit.',
      price: 'CA$99',
      unit: 'booking deposit',
      features: ['Dedicated REALTOR® from start to close', 'Pricing / offer strategy & negotiation', 'Showings, paperwork & deadlines handled', 'Deposit terms explained on our first call'],
      stripeLink: 'https://buy.stripe.com/test_8x2aEQeNw7zO5dT8bSgEg01',
      featured: true,
    },
    {
      id: 'seller-advice',
      title: 'Selling & Pricing Consultation',
      tagline: 'Know what your home is worth and how to sell it well.',
      price: 'CA$99',
      unit: 'per consultation',
      features: ['Comparative market analysis', 'Pre-listing prep & staging tips', 'Timing and pricing strategy', 'Marketing plan overview'],
      stripeLink: 'https://buy.stripe.com/test_cNidR2fRAf2gdKpbo4gEg02',
    },
  ] as Service[],

  legal: 'The trademarks REALTOR®, REALTORS® and the REALTOR® logo are controlled by The Canadian Real Estate Association (CREA) and identify real estate professionals who are members of CREA.',
};
