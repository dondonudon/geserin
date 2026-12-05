import type { Dictionary } from './types';

/**
 * English copy.
 *
 * Mirrors `id.ts` field for field — the `satisfies Dictionary` clause makes a
 * missing or misspelled key a type error rather than a blank spot on the page.
 * Prices stay in IDR on purpose: the quote, the invoice and the crew all work
 * in rupiah, so converting would only mislead.
 */
export const en: Dictionary = {
  locale: 'en',
  htmlLang: 'en',
  ogLocale: 'en_US',
  path: '/en',
  alternatePath: '/',

  meta: {
    title: 'English-Speaking Moving Company in Semarang | Geserin',
    description:
      'English-language guide to Geserin moving services in Semarang: house, office, apartment and inter-city moves, with a fixed price agreed upfront.',
    keywords: [
      'moving company semarang',
      'home moving semarang',
      'office moving semarang',
      'apartment moving semarang',
      'room moving semarang',
      'packing service central java',
      'intercity moving indonesia',
      'moving truck semarang',
    ],
    ogImageAlt: 'Geserin — moving services in Semarang: home, room, office and inter-city',
    shortDescription: 'Moving services in Semarang: home, room, apartment, office & inter-city.',
  },

  a11y: {
    skipToContent: 'Skip to main content',
    primaryNav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    backToTop: 'back to top',
    backToHome: 'back to home',
    languageLabel: 'Site language',
    waChatAria: 'Chat with Geserin on WhatsApp at {number}',
  },

  nav: {
    why: 'Why Geserin',
    packages: 'Packages',
    estimator: 'Cost Estimate',
    process: 'How It Works',
    coverage: 'Coverage',
    faq: 'FAQ',
  },

  cta: {
    consult: 'Free Consult',
    consultLong: 'Consult on WhatsApp',
    survey: 'Free Survey & Consultation',
    calculate: 'Calculate My Estimate',
    calculateShort: 'Get a Price',
    chat: 'Chat on WhatsApp',
    checkPrice: 'See Pricing',
    askRoute: 'Ask About a Route',
    askAdmin: 'Ask Our Team',
  },

  wa: {
    navbar: 'Hello *Geserin*, I would like to ask about moving dates and pricing.',
    mobileMenu: 'Hello *Geserin*, I would like to ask about moving dates and pricing.',
    hero: 'Hello *Geserin*, I would like a consultation and a free survey for my move.',
    coverage: 'Hello *Geserin*, I would like to ask about a moving route between these locations.',
    faq: 'Hello *Geserin*, I have another question about your moving service.',
    footer: 'Hello *Geserin*, I would like to ask about moving dates and pricing.',
    stickyBar: 'Hello *Geserin*, I would like to ask about dates and an estimate for my move.',
    notFound: 'Hello *Geserin*, I would like to ask about your moving service.',
  },

  hero: {
    badges: {
      default: 'Moving Services in Semarang — Home, Room, Office & Inter-City',
      kantor: 'Office, Retail & Commercial Moving in Semarang',
      kos: 'Room & Apartment Moving in Semarang',
      rumah: 'Family Home Moving in Semarang & Beyond',
    },
    headlines: {
      default: [
        { text: 'Moving Services in Semarang, ' },
        { text: 'Handled', accent: true },
        { text: ' ' },
        { text: 'End to End.', accent: true },
      ],
      kantor: [
        { text: 'Office Relocation That Never ' },
        { text: 'Interrupts ', break: true },
        { text: 'Your Operations', accent: true },
        { text: '.' },
      ],
      kos: [
        { text: 'Room & Apartment Moves, ' },
        { text: 'Fast and Simple', accent: true, break: true },
        { text: ' — Fully Handled.' },
      ],
      rumah: [
        { text: 'Family Home Moving, ' },
        { text: 'From', break: true },
        { text: ' Packing', accent: true },
        { text: ' to ' },
        { text: 'Final Setup.', accent: true },
      ],
    },
    intro: [
      {
        text: 'Leave behind exhausting moves and the constant worry about scratched furniture. Experienced crews working with ',
      },
      { text: 'Geserin', strong: true },
      { text: ' handle ' },
      { text: 'packing', em: true },
      {
        text: ' with heavy-duty materials, takes apart and rebuilds your furniture, and sets up your new place — all at a price agreed upfront.',
      },
    ],
    microcopy:
      'Free consultation & survey in Semarang • Admin replies in under 5 minutes • Transparent pricing upfront',
    trustOrder: ['safe', 'fleet', 'price'],
    trust: {
      safe: { title: '100% Covered', caption: 'Protection & guarantee' },
      fleet: { title: 'Fleet', caption: 'Blind Van to CDD' },
      price: { title: 'Fixed Price', caption: 'No hidden charges' },
    },
    card: {
      eyebrow: 'The Geserin Standard',
      title: 'Move Checklist, Handled End to End',
      badge: 'Scheduled',
      origin: 'Banyumanik, Semarang',
      destination: 'New Home',
      checklistOrder: ['furniture', 'boxing', 'loading', 'unload'],
      checklist: {
        furniture: {
          title: 'Furniture Wrap & Protection',
          description: 'Sofas, mattresses and wardrobes wrapped in bubble wrap and moving blankets.',
        },
        boxing: {
          title: 'Room-by-Room Box Labelling',
          description: 'Every box gets a room code and a contents list so nothing ends up misplaced.',
        },
        loading: {
          title: 'Loading & Load Planning',
          description: 'Items are loaded and arranged in the fleet to suit your volume and route.',
        },
        unload: {
          title: 'Unloading & Reassembly',
          description: 'Beds and wardrobes are rebuilt exactly where you want them.',
        },
      },
      crewTitle: 'Trained Crew',
      crewCaption: 'Packing materials included',
    },
  },

  differentiators: {
    eyebrow: 'A New Standard for Moving',
    title: 'Why Move With Geserin?',
    description:
      'We design a moving process that is organised and measured — not just a bare truck rental with no protection for your belongings.',
    order: ['packing', 'price', 'assembly', 'inventory'],
    items: {
      packing: {
        title: 'Everything Handled (Full Packing)',
        description:
          'Heavy-duty boxes, bubble wrap, stretch film and protective blankets are all supplied by us. You never have to shop for packing materials yourself.',
      },
      price: {
        title: 'Transparent Pricing Upfront',
        description:
          'Fleet, crew and material costs are agreed before moving day. No renegotiation drama and no surprise charges at the site.',
      },
      assembly: {
        title: 'Furniture Disassembly & Reassembly',
        description:
          'Our crew carries the tools to take apart large wardrobes, bed frames and desks — and to put them back together precisely.',
      },
      inventory: {
        title: 'Inventory Checklist & Guarantee',
        description:
          'Box counts and fragile items are recorded on loading and unloading, backed by a protection guarantee for your peace of mind.',
      },
    },
  },

  packages: {
    eyebrow: 'Flexible Service Options',
    title: 'Pick the Package That Fits Your Move',
    description:
      'From a single room in the Semarang campus districts to an inter-city office relocation.',
    featuredBadge: 'Most Popular',
    footnote: 'Fills in the estimate below',
    priceLink: 'Need the full matrix by property type and distance zone? See the price list.',
    order: ['kos', 'rumah2', 'kantor'],
    items: {
      kos: {
        eyebrow: 'Quick & Practical',
        title: 'Room & Apartment Move',
        description: 'Ideal for students, young professionals, or studio and 1-bedroom units.',
        priceLabel: 'Starting from',
        price: '{paketKos}',
        priceNote: '/ in-city trip',
        features: [
          'Blind van or box pick-up',
          'Two quick, friendly movers',
          'Five standard boxes and stretch film included',
          'Carried right into your unit or room',
        ],
        cta: 'Estimate This Package',
      },
      rumah2: {
        eyebrow: 'Completely Handled',
        title: 'Family Home Move',
        description: 'A complete moving solution for a 2–4 bedroom home and everything in it.',
        priceLabel: 'Starting from',
        price: '{paketRumah2}',
        priceNote: '/ all-in package',
        features: [
          'Large-capacity Engkel or CDD box truck',
          'Four to five packing specialists and furniture technicians',
          'Full packing materials (boxes, bubble wrap, tape)',
          'Wardrobes and beds dismantled, rebuilt and rearranged',
        ],
        cta: 'Estimate This Package',
      },
      kantor: {
        eyebrow: 'Corporate & B2B',
        title: 'Office & Business Move',
        description:
          'Relocate an office, shophouse, clinic or warehouse without disrupting business hours.',
        priceLabel: 'Quote based on volume',
        price: 'Custom',
        priceNote: '/ free on-site survey',
        features: [
          'Flexible scheduling (nights or weekends)',
          'Labelling and inventory by division or desk',
          'Special protection for IT equipment, servers and archives',
          'Formal quotes and company invoices supported',
        ],
        cta: 'Book an Office Survey',
      },
    },
  },

  services: {
    eyebrow: 'Geserin Services',
    title: 'Moving in Semarang, Whatever the Scale',
    description:
      'From a single rented room to an office relocation or an inter-city delivery. The detail pages are written in Indonesian — the English page above covers all seven in one place.',
    order: ['rumah', 'kantor', 'kos', 'apartemen', 'murah', 'packing', 'antar-kota'],
    items: {
      rumah: {
        title: 'Home Moving in Semarang',
        description: 'A full house, full packing, and furniture assembly included.',
        ctaLabel: 'See home moving',
      },
      kantor: {
        title: 'Office Moving in Semarang',
        description: 'Relocating shops, offices, clinics and warehouses without downtime.',
        ctaLabel: 'See office moving',
      },
      kos: {
        title: 'Room & Studio Moving in Semarang',
        description: 'One room or studio, blind van and two crew, from {paketKos}.',
        ctaLabel: 'See room moving',
      },
      apartemen: {
        title: 'Apartment Moving in Semarang',
        description: 'Lift booking, loading dock and corridor protection handled.',
        ctaLabel: 'See apartment moving',
      },
      murah: {
        title: 'Budget Moving in Semarang',
        description: 'Transport-only or fully handled — a clear price either way.',
        ctaLabel: 'See budget options',
      },
      packing: {
        title: 'Packing Services in Semarang',
        description: 'Fragile, electronics, furniture and wooden-crate packing by the crew.',
        ctaLabel: 'See packing services',
      },
      'antar-kota': {
        title: 'Inter-City Moving',
        description: 'Routes across Central Java, DIY, Greater Jakarta, Bandung and Surabaya.',
        ctaLabel: 'See inter-city routes',
      },
    },
    footerHeading: 'Services',
    priceLabel: 'Price list',
    relatedHeading: 'Other services often booked together',
    relatedDescription:
      'The same crew can combine services on one schedule — for example a home move and an office move in the same week.',
    breadcrumbHome: 'Home',
    breadcrumbLabel: 'Breadcrumb',
  },

  routes: {
    eyebrow: 'Inter-City Routes',
    title: 'Inter-City Moving Routes from Semarang',
    description:
      'The seven routes we run most often, each with its own distance, travel time and price band.',
    factsHeading: 'Route summary',
    items: {
      jakarta: {
        title: 'Semarang – Jakarta Moving',
        description: '±450 km on the Trans Java toll road, enclosed box truck.',
        ctaLabel: 'See the Jakarta route',
      },
      surabaya: {
        title: 'Semarang – Surabaya Moving',
        description: '±300 km, usually finished within one working day.',
        ctaLabel: 'See the Surabaya route',
      },
      bandung: {
        title: 'Semarang – Bandung Moving',
        description: '±430 km via Cipularang, one night on the road.',
        ctaLabel: 'See the Bandung route',
      },
      solo: {
        title: 'Semarang – Solo Moving',
        description: '±100 km, leave in the morning and arrive before afternoon.',
        ctaLabel: 'See the Solo route',
      },
      jogja: {
        title: 'Semarang – Yogyakarta Moving',
        description: '±130 km, the route we run most often.',
        ctaLabel: 'See the Yogyakarta route',
      },
      malang: {
        title: 'Semarang – Malang Moving',
        description: '±380 km via Surabaya, arriving the next day.',
        ctaLabel: 'See the Malang route',
      },
      bali: {
        title: 'Semarang – Bali Moving',
        description: '±700 km via the Trans Java toll road and the Ketapang–Gilimanuk ferry, arriving in two days.',
        ctaLabel: 'See the Bali route',
      },
    },
    relatedHeading: 'Other routes from Semarang',
    footerHeading: 'Inter-City Routes',
    relatedDescription: 'The same fleet can cover different routes in the same week.',
  },

  estimator: {
    eyebrow: 'Quick Calculator',
    title: 'Fleet Recommendation & Cost Estimate',
    description:
      'Choose your property size and route to see the recommended truck, crew size and an instant cost range.',
    propertyLegend: 'Property Type & Size',
    routeLegend: 'Moving Route Zone',
    addonsLegend: 'Add-Ons (Optional)',
    destinationLabel: 'Destination city',
    destinationOptional: '(optional)',
    destinationPlaceholder: 'e.g. South Jakarta',
    destinationHelper:
      'Any route outside these zones still works. Type your destination city and our team will quote it.',
    dateLabel: 'Planned Moving Date',
    dateNote: 'Leave blank if you are unsure — we will check fleet availability for you.',
    contactLegend: 'Contact Details',
    contactOptional: '(optional)',
    contactHelper:
      'Add your name and WhatsApp number so our team can prepare a quote and reach you even if the chat is not sent.',
    nameLabel: 'Name',
    namePlaceholder: 'Your name',
    phoneLabel: 'WhatsApp number',
    phonePlaceholder: '08xxxxxxxxxx',
    addons: {
      packing: {
        title: 'Full Packing & Materials',
        description: 'Heavy-duty boxes, bubble wrap, tape and packing labour',
        feeLabel: '+Handled',
      },
      furniture: {
        title: 'Large Furniture Assembly',
        description: '2–4 door wardrobes, bed frames, desks',
        feeLabel: 'Technician',
      },
    },
    noAddons: 'Standard handling',
    resultEyebrow: 'Your Estimate',
    fleetLabel: 'Recommended Fleet',
    crewLabel: 'Crew Size',
    protectionLabel: 'Item Protection',
    protectionValue: 'Included',
    priceLabel: 'Estimated Cost Range',
    quoteLabel: 'Cost by Destination',
    quoteRange: 'Quoted per destination',
    quoteNote:
      'We do not publish a rate for this route and property size. Send your item list on WhatsApp — our team replies with a written quote.',
    quoteCell: 'On request',
    quoteMessage: 'No published range — quote requested',
    note: '*A starting estimate based on average volume. The final price is locked after an item list review or a free survey.',
    zoneLabel: 'Zone',
    destinationSummaryLabel: 'Destination',
    cta: 'Lock My Price & Date on WhatsApp',
    subtext: 'Our team replies with the full breakdown',
    properties: {
      kos: {
        label: 'Room / Studio',
        subtitle: 'One room, personal belongings',
        fleet: 'Blind van / box pick-up',
        crew: '2 people',
      },
      rumah1: {
        label: 'Home, 1–2 Bedrooms',
        subtitle: 'Standard family furniture',
        fleet: 'Engkel box truck (4 wheels)',
        crew: '3 – 4 people',
      },
      rumah2: {
        label: 'Home, 3+ Bedrooms',
        subtitle: 'Full home contents & electronics',
        fleet: 'CDD box truck (6 wheels)',
        crew: '4 – 5 people',
      },
      kantor: {
        label: 'Office / Shophouse',
        subtitle: 'Desks, archives & equipment',
        fleet: 'Engkel / CDD box truck',
        crew: '4 – 6 people',
      },
    },
    routes: {
      dalam_kota: {
        label: 'Semarang City & Surroundings',
        segmentLabel: 'In-City',
        hint: 'Ungaran, Mranggen, Kaliwungu and every district of Semarang.',
      },
      jateng_diy: {
        label: 'Central Java & Yogyakarta',
        segmentLabel: 'Central Java',
        hint: 'Solo, Yogyakarta, Magelang, Kudus, Pekalongan, Tegal.',
      },
      antar_provinsi: {
        label: 'Inter-Province',
        segmentLabel: 'Inter-Province',
        hint: 'Greater Jakarta, Bandung, Surabaya, Malang. Another route? Type your destination.',
      },
    },
    message: {
      intro:
        'Hello *Geserin*, I used the English site to estimate my move and would like a quote:',
      property: 'Property',
      route: 'Route zone',
      destination: 'Destination',
      fleet: 'Fleet',
      addons: 'Add-ons',
      date: 'Planned date',
      estimate: 'Website estimate',
      emptyDestination: 'Not specified',
      emptyDate: 'Not set',
      outro: 'Please let me know your availability and the next steps. Thank you!',
    },
  },

  process: {
    eyebrow: 'A Systematic Process',
    title: 'Four Steps, Zero Hassle',
    order: ['consult', 'lock', 'load', 'deliver'],
    steps: {
      consult: {
        title: 'Consultation & Item Check',
        description:
          'Send photos or a video of your items on WhatsApp, or book a free survey at your place in Semarang so we can size the fleet.',
      },
      lock: {
        title: 'Lock the Date & Price',
        description:
          'Receive a formal, transparent quote. Pick the date and arrival window that suit you.',
      },
      load: {
        title: 'Packing & Loading',
        description:
          'The crew arrives on time with packing materials, takes furniture apart, labels the boxes and loads everything into the fleet.',
      },
      deliver: {
        title: 'Delivery & Setup',
        description:
          'Items are unloaded by room label, furniture is rebuilt, and everything is checked with you until the job is done.',
      },
    },
  },

  coverage: {
    eyebrow: 'Operational Coverage',
    title: 'Based in Semarang, Serving the City & Inter-Province',
    description:
      'The crews and trucks on every move start from Semarang. In-city, between regencies or across provinces — the route is quoted openly from the start.',
    order: ['semarang', 'jateng', 'antar'],
    areas: {
      semarang: { title: 'Semarang City', subtitle: 'Same-day & daily slots' },
      jateng: { title: 'Central Java & Yogyakarta', subtitle: 'Regular inter-city routes' },
      antar: { title: 'Inter-Province', subtitle: 'Long-distance fleet' },
    },
    fallbackTitle: 'Do not see your route?',
    fallbackDescription: 'Send us your origin and destination and we will price the route.',
    mapTitle: 'Geserin in Semarang',
    mapCta: 'Show the Map',
    mapNote: 'Interactive map from Google Maps',
    mapFrameTitle: 'Map of the Geserin location in Semarang',
  },

  faq: {
    eyebrow: 'Frequently Asked',
    title: 'What Customers Ask Us',
    items: [
      {
        id: 'material-packing',
        question: 'Does Geserin provide the boxes, bubble wrap and tape?',
        answer:
          'Yes. If you choose the Full Packing package, everything from double-wall corrugated boxes, bubble wrap and stretch film to protective furniture blankets is supplied and handled on site. You never have to buy packing materials yourself.',
      },
      {
        id: 'cuaca-hujan',
        question: 'What happens if it rains during the move?',
        answer:
          'Our fleet includes both closed-box and open-box units. For items sensitive to rain or dust — electronics, mattresses and documents — tell us during the consultation and we will schedule a closed-box unit subject to fleet and route availability. With Full Packing, items are also wrapped in protective material before loading.',
      },
      {
        id: 'luar-kota',
        question: 'Do you handle moves out of town from Semarang?',
        answer:
          'Yes. Alongside in-city Semarang routes (Tembalang, Banyumanik, Ngaliyan, Pedurungan, West/East/Central Semarang), we regularly run Central Java and Yogyakarta routes (Solo, Yogyakarta, Magelang, Kudus, Tegal) plus inter-province moves to Greater Jakarta, Bandung and Surabaya.',
      },
      {
        id: 'lead-time',
        question: 'How far in advance should I book?',
        answer:
          'For a full home or office move we recommend booking at least 3–5 days ahead so the fleet and crew schedule can be locked. For a last-minute move within the city, message us on WhatsApp to check same-day availability.',
      },
      {
        id: 'barang-pecah-belah',
        question: 'How are fragile items and electronics protected?',
        answer:
          'Fragile items and electronics are wrapped in multiple layers of bubble wrap, labelled FRAGILE, then placed where nothing can be stacked on top. Box and item counts are recorded on loading and unloading as a shared inventory.',
      },
      {
        id: 'tambah-kru',
        question: 'Can I add crew or trucks if I need them?',
        answer:
          'Yes. Crew and fleet are sized to your volume, including when the old or new location has stairs, a small lift or tight parking access. Tell us the conditions during the consultation or free survey so the team arrives fully equipped.',
      },
    ],
    helpTitle: 'Still have questions?',
    helpDescription: 'Our team can help you pick the right package and schedule.',
  },

  reviews: {
    eyebrow: 'Customer Reviews',
    title: 'What Geserin customers say',
    description:
      'Real reviews from customers who moved with us in Semarang, taken straight from Google.',
    ratingOutOfFive: 'out of 5',
    countSuffix: 'reviews on Google',
    sourceLabel: 'Reviews from Google',
    viewAllLabel: 'See all reviews',
    starsAria: '{rating} out of 5 stars',
  },

  summary: {
    label: 'Summary',
    homeLead:
      'Geserin is a house, kos, apartment and office moving service in Semarang with full packing, furniture disassembly and reassembly, and a fixed price agreed before the move.',
    localPrices:
      'A room move starts at {kos}, a one-to-two bedroom home at {rumah1}, and a three-bedroom home at {rumah2}.',
    routePrices:
      'On this route a room move starts at {min} and a full family home reaches {max}.',
    routeQuote:
      'On this route the cost depends on destination and volume — ask for a written quote on WhatsApp.',
    coverage: 'Serving {areas}. Open 24 hours, free consultation and survey.',
  },

  footer: {
    aboutLabel: 'About us',
    tagline:
      'A moving partner for homes, rooms, apartments and offices based in Semarang — focused on keeping your belongings safe, arriving on time and quoting honestly from the start.',
    serviceLine: 'Professional Moving & Packing in Semarang',
    contactHeading: 'Operations & Contact',
    mapsLabel: 'View on Google Maps',
    hours: 'Open 24 hours, every day',
    copyright: '© {year} Geserin (geserin.com). All rights reserved.',
    operatedBy: 'Operated by {legalName}',
    bottomLine: 'Professional Moving & Packing • Semarang • Central Java • Inter-City',
  },

  notFound: {
    title: 'Page not found',
    description:
      'The link you followed may have moved. Head back to the homepage, or just ask our team about your move.',
  },

  review: {
    metaTitle: 'Review Geserin on Google',
    metaDescription:
      'Thank you for trusting Geserin with your move. Take 30 seconds to leave a Google review—yours helps other people in Semarang find a moving service they can trust.',
    ogImageAlt: 'Geserin — leave a Google review',
    eyebrow: 'Customer reviews',
    title: 'Thank you for moving with Geserin',
    description:
      'A short review helps other people in Semarang find a moving service they can trust. It takes less than a minute.',
    cta: 'Write a review on Google',
    note: 'This opens the Google Maps review form for Geserin.',
  },
};
