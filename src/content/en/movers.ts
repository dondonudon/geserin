import type { CopyBlock, FaqEntry, HeroBlock, IncludedBlock, IntroBlock } from '../types';

/**
 * English copy for `/en/movers-semarang`.
 *
 * Written for the expatriate and foreign-owned-office audience, which asks a
 * different set of questions than the Indonesian pages answer: a lease that ends
 * on a fixed date, a building that wants a lift booking, and an invoice the
 * company can book. The service is identical — same crews, same trucks, same
 * price matrix — so every claim here matches the Indonesian pages, and prices
 * come from `pricing.ts` via `{token}`s rather than typed amounts.
 *
 * Deliberately absent: anything about international door-to-door shipping or
 * customs clearance. Geserin does not offer it, and a page that implies
 * otherwise earns one-star reviews from people who assumed.
 */

/**
 * Shape of the English page. Named `Content` rather than `Page` so it cannot be
 * confused with the `EnMoversPage` component that renders it.
 */
export interface EnMoversContent {
  meta: {
    title: string;
    description: string;
    keywords: readonly string[];
  };
  hero: HeroBlock;
  /** Qualitative opening sentence; numbers are appended by `localSummary()`. */
  summaryLead: string;
  intro: IntroBlock;
  included: IncludedBlock;
  estimate: {
    label: string;
    note: string;
    serviceType: string;
  };
  faq: readonly FaqEntry[];
  /**
   * Teaser rendered on `/en`, the English homepage. Without it the English
   * homepage is a dead end: it describes the service but links only to the
   * Indonesian detail pages.
   */
  entry: {
    eyebrow: string;
    title: string;
    body: string;
    cta: string;
    /** Short label used in the English footer's services column. */
    linkLabel: string;
  };
}

export const EN_MOVERS: EnMoversContent = {
  meta: {
    title: 'Movers in Semarang — House, Apartment & Office Moving | Geserin',
    description:
      'English-speaking moving company in Semarang. Fixed price after a survey, crew of 2–6, box trucks only, and an invoice from a registered PT. House, apartment and office moves.',
    keywords: [
      'movers semarang',
      'moving company semarang',
      'english speaking movers semarang',
      'house moving semarang',
      'apartment moving semarang',
      'office relocation semarang',
      'expat movers indonesia semarang',
    ],
  },
  hero: {
    eyebrow: 'Semarang · Central Java · Fixed quotes',
    h1: 'Movers in Semarang for Expat Households and Offices',
    lead: 'Geserin moves houses, apartments and offices in Semarang and across Central Java. The price is agreed after a survey and does not move on the day, the crew stays with your goods from load to placement, and the invoice comes from a registered PT — which matters when your employer is paying.',
    bullets: [
      {
        title: 'A quote, not an estimate',
        body: 'The number agreed after the survey holds, as long as the inventory does not change.',
      },
      {
        title: 'Invoice from a registered PT',
        body: 'PT Pindah Tanpa Drama invoices directly — usable for corporate relocation and expense claims.',
      },
      {
        title: 'One crew, load to placement',
        body: 'Nothing is handed to a third party mid-route, including on inter-city moves.',
      },
    ],
  },
  summaryLead:
    'Geserin is a moving company based in Semarang, Indonesia, serving expatriate households and foreign-owned offices in the city and across Central Java.',
  intro: {
    title: 'Moving in Semarang without the surprises',
    paragraphs: [
      'Most moving quotes in Indonesia are verbal, and most of the surprises arrive after the truck is loaded. We survey first, write the inventory down, and lock the price. If the wardrobe was not on the list, you hear the new number before the crew starts — not after they finish.',
      'For expatriates the details that go wrong are usually not about packing. They are about a lease that ends on a fixed date, a building that requires a lift booking and a move-in slot, a security deposit riding on the condition of the unit, and a company that needs a proper invoice with a tax number on it. All four are settled in the survey call, before anyone touches a box.',
    ],
    highlights: [
      {
        title: 'Building and lift access confirmed',
        body: 'Apartment towers and offices in Semarang need a booked slot and a protected lift. We arrange it before the day.',
      },
      {
        title: 'Inventory counted twice',
        body: 'Boxes and furniture are counted at load and again at placement, with you present.',
      },
      {
        title: 'Items excluded by name',
        body: 'Anything we will not move — gas cylinders, hazardous liquids — is written down rather than discovered on the day.',
      },
      {
        title: 'Inter-city within Indonesia',
        body: 'Semarang to Jakarta, Bandung, Solo, Yogyakarta, Surabaya or Malang, with the same crew throughout.',
      },
    ],
  },
  included: {
    title: 'What is in the price',
    description:
      'The same six items are quoted on every job, whatever its size. Full packing of an entire home is optional and priced separately.',
    items: [
      {
        title: 'Truck and crew',
        body: 'Blind van, engkel box or CDD box depending on volume, with 2–6 crew.',
      },
      {
        title: 'Basic packing materials',
        body: 'Bubble wrap, stretch film and moving blankets for furniture.',
      },
      {
        title: 'Securing the load',
        body: 'Strapped to the frame of the truck, not just stacked.',
      },
      {
        title: 'Disassembly and reassembly',
        body: 'Wardrobes and beds taken apart and rebuilt — priced as an add-on, quoted upfront.',
      },
      {
        title: 'Placement in the new unit',
        body: 'Unloaded and put in the rooms you indicate, not dumped at the door.',
      },
      {
        title: 'Survey and written quote',
        body: 'Free in Semarang. By video call if you are still abroad.',
      },
    ],
  },
  estimate: {
    label: 'In-city price band',
    note: 'From a single room to a full family home, including truck, crew and basic packing materials. Inter-city routes are priced by destination.',
    serviceType: 'Moving services in Semarang',
  },
  faq: [
    {
      id: 'cost',
      question: 'How much does moving cost in Semarang?',
      answer:
        'A single room starts at {kos}, a one-to-two bedroom home at {rumah1}, and a three-bedroom home at {rumah2}, all within Semarang city. That includes the truck, the crew and basic packing materials. The final number is fixed after a survey.',
    },
    {
      id: 'english',
      question: 'Can I get a quote in English?',
      answer:
        'Yes. WhatsApp enquiries are answered in Indonesian or English, and the written quote and inventory list can be issued in English so you can forward them to your employer.',
    },
    {
      id: 'invoice',
      question: 'Can you invoice my company?',
      answer:
        'Yes. Invoices are issued by PT Pindah Tanpa Drama, and we can put your company name and tax number (NPWP) on them for relocation allowances or expense claims.',
    },
    {
      id: 'international',
      question: 'Do you handle international shipping or customs?',
      answer:
        'No. We move within Semarang, across Central Java and Yogyakarta, and between provinces in Indonesia — for example Semarang to Jakarta or Surabaya. International door-to-door shipping and customs clearance are outside what we do, so we will say so rather than quote for it.',
    },
    {
      id: 'notice',
      question: 'How far ahead should I book?',
      answer:
        'Three to five days is usually enough for a house or apartment. End of month, weekends and the start of the school year fill up first, so two weeks is safer then. Office moves are better booked once the building has confirmed your lift slot.',
    },
    {
      id: 'damage',
      question: 'What happens if something is damaged?',
      answer:
        'Report it before the crew leaves and it is handled as a claim against PT Pindah Tanpa Drama, not against the individuals who carried the box. Protection terms are written into the quote; unusually valuable items should be named at the survey so they get separate handling.',
    },
  ],
  entry: {
    eyebrow: 'English service',
    title: 'Movers in Semarang for expat households and foreign-owned offices',
    body: 'Lease end dates, building lift bookings, security deposits and an invoice from a registered PT — the four things that decide an expat move, answered in one place.',
    cta: 'Read the English page',
    linkLabel: 'Movers in Semarang',
  },
};
