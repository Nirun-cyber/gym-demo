export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface FacilityItem {
  label: string;
  detail: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  summary: string;
  focus: string;
  imageBase: string;
  imageAlt: string;
  objectPosition?: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: string;
  numericPrice: number;
  billingCycle: string;
  equivalentNote?: string;
  description: string;
  benefits: string[];
  featured: boolean;
  badge?: string;
  ctaLabel: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  zone: string;
  caption: string;
  imageBase: string;
  imageAlt: string;
}

export interface SiteConfig {
  demoMode: boolean;
  demoNotice: string;
  brand: {
    name: string;
    wordmarkTop: string;
    wordmarkBottom: string;
    city: string;
    region: string;
    locationLabel: string;
    tagline: string;
  };
  colors: {
    obsidian: string;
    charcoal: string;
    electricLime: string;
    offWhite: string;
    mutedGrey: string;
  };
  contact: {
    addressLine1: string;
    addressLine2: string;
    landmark: string;
    phoneDisplay: string;
    whatsappNumber: string;
    email: string;
    instagramHandle: string;
    instagramUrl: string;
    hoursShort: string;
    hoursDetail: string;
  };
  nav: NavItem[];
  hero: {
    eyebrow: string;
    headlineLines: [string, string, string];
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    highlights: string[];
    desktopImageBase: string;
    mobileImageBase: string;
    imageAlt: string;
  };
  marqueeItems: string[];
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    ctaLabel: string;
    ctaHref: string;
    primaryImageBase: string;
    primaryImageAlt: string;
    secondaryImageBase: string;
    secondaryImageAlt: string;
    facilities: FacilityItem[];
  };
  programs: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: ProgramItem[];
  };
  membership: {
    eyebrow: string;
    heading: string;
    intro: string;
    footnote: string;
    plans: MembershipPlan[];
  };
  gallery: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: GalleryItem[];
  };
  trial: {
    eyebrow: string;
    heading: string;
    description: string;
    imageBase: string;
    imageAlt: string;
    goals: string[];
    trainingTimes: string[];
    buttonLabel: string;
    helperNote: string;
  };
  floatingWhatsAppMessage: string;
}

export const siteConfig: SiteConfig = {
  // Set to false in production with a real business WhatsApp number.
  demoMode: true,
  demoNotice:
    'Demo showcase website created for presentation. Address, phone number, schedules, and membership pricing are fictional sample details; WhatsApp links open a local preview.',

  brand: {
    name: 'FORGE FITNESS',
    wordmarkTop: 'FORGE',
    wordmarkBottom: 'FITNESS',
    city: 'Coimbatore',
    region: 'Tamil Nadu, India',
    locationLabel: 'Coimbatore, Tamil Nadu',
    tagline: 'Strength, coaching and conditioning built for consistent training.',
  },

  colors: {
    obsidian: '#090909',
    charcoal: '#161616',
    electricLime: '#CAFF33',
    offWhite: '#F5F5F5',
    mutedGrey: '#A1A1A1',
  },

  contact: {
    addressLine1: '142 Race Course Road, Near Thomas Park',
    addressLine2: 'Coimbatore, Tamil Nadu 641018',
    landmark: 'Sample demo address — RS Puram / Race Course corridor',
    phoneDisplay: '+91 90000 00000',
    whatsappNumber: '919000000000',
    email: 'hello@forgefitness-demo.in',
    instagramHandle: '@forgefitness.cbe',
    instagramUrl: 'https://instagram.com',
    hoursShort: 'Open 7 Days · 5:30 AM – 10:00 PM',
    hoursDetail: 'Mon – Sun: 5:30 AM – 10:00 PM',
  },

  nav: [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Programs', href: '#programs', id: 'programs' },
    { label: 'Membership', href: '#membership', id: 'membership' },
    { label: 'Gallery', href: '#gallery', id: 'gallery' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ],

  hero: {
    eyebrow: 'PREMIUM UNISEX GYM IN COIMBATORE',
    headlineLines: ['TRAIN HARD.', 'GET STRONG.', 'STAY CONSISTENT.'],
    description:
      'Modern equipment, personal coaching and a training space where everyone feels welcome.',
    primaryCta: { label: 'Book a Free Trial', href: '#trial' },
    secondaryCta: { label: 'Explore Memberships', href: '#membership' },
    highlights: [
      'Fully Air-Conditioned',
      'Personal Training',
      'Strength & Cardio',
      'Open 7 Days',
    ],
    desktopImageBase: '/images/hero-desktop',
    mobileImageBase: '/images/hero-mobile',
    imageAlt:
      'Muscular Indian athlete performing heavy dumbbell training inside Forge Fitness dark industrial gym',
  },

  marqueeItems: [
    'STRENGTH TRAINING',
    'PERSONAL COACHING',
    'CARDIO',
    'FUNCTIONAL FITNESS',
    'WEIGHT MANAGEMENT',
  ],

  about: {
    eyebrow: 'ABOUT THE GYM',
    heading: 'A BETTER PLACE TO TRAIN.',
    paragraphs: [
      'Forge Fitness is designed around focused daily training. Heavy-duty strength racks, calibrated free weights, dedicated conditioning turf and well-spaced cardio decks sit under one roof so sessions stay sharp even during peak hours.',
      'Certified male and female coaches work closely with first-time lifters and experienced athletes alike—guiding technique, pacing progression and keeping the floor welcoming for everyone.',
    ],
    ctaLabel: 'Explore Our Gym',
    ctaHref: '#gallery',
    primaryImageBase: '/images/about-trainer',
    primaryImageAlt:
      'Personal trainer coaching a gym member on proper lifting form inside Forge Fitness',
    secondaryImageBase: '/images/about-interior',
    secondaryImageAlt:
      'Matte black dumbbell rack and strength bench under overhead track lighting at Forge Fitness',
    facilities: [
      {
        label: 'Climate-Controlled Floor',
        detail: 'Full air-conditioning across strength, functional and cardio zones',
      },
      {
        label: 'Free Weights & Power Racks',
        detail: 'Olympic barbells, bumper plates and heavy dumbbell racks',
      },
      {
        label: 'Certified Unisex Coaching',
        detail: 'Floor guidance plus optional one-on-one personal training',
      },
      {
        label: 'Clean Recovery Facilities',
        detail: 'Modern changing rooms, lockers and hydration stations',
      },
    ],
  },

  programs: {
    eyebrow: 'TRAINING PROGRAMS',
    heading: 'TRAINING PROGRAMS',
    intro:
      'Structured training tracks tailored to how you move, lift and build long-term consistency.',
    items: [
      {
        id: 'strength',
        title: 'Strength Training',
        summary:
          'Progressive barbell, dumbbell and machine programming built to increase real strength, muscle balance and joint resilience.',
        focus: 'Power racks · Free weights · Hypertrophy',
        imageBase: '/images/program-strength',
        imageAlt: 'Indian athlete lifting a heavy barbell inside a dark steel power rack',
        objectPosition: 'center 25%',
      },
      {
        id: 'personal',
        title: 'Personal Training',
        summary:
          'Dedicated one-on-one coaching with custom training blocks, form checks, progression tracking and realistic nutrition guidance.',
        focus: '1:1 sessions · Custom plan · Weekly check-ins',
        imageBase: '/images/program-personal-temp',
        imageAlt: 'Coach guiding a member through an incline dumbbell press movement',
        objectPosition: 'center 18%',
      },
      {
        id: 'functional',
        title: 'Functional Fitness',
        summary:
          'Dynamic turf circuits combining battle ropes, sled pushes, kettlebells and core conditioning to improve speed and everyday power.',
        focus: 'Turf lane · Kettlebells · Mobility & agility',
        imageBase: '/images/program-functional-temp',
        imageAlt: 'Dark industrial steel power rack and functional training zone at Forge Fitness',
        objectPosition: 'center 42%',
      },
      {
        id: 'weight-management',
        title: 'Weight Management',
        summary:
          'Sustainable fat-loss and body-recomposition training pairing structured resistance work with paced cardio intervals and accountability.',
        focus: 'Metabolic intervals · Cardio deck · Habit tracking',
        imageBase: '/images/program-weight-temp',
        imageAlt: 'Athlete recovering between conditioning intervals inside Forge Fitness',
        objectPosition: 'center 22%',
      },
    ],
  },

  membership: {
    eyebrow: 'TRANSPARENT PRICING',
    heading: 'MEMBERSHIP PLANS',
    intro:
      'Straightforward access with no hidden floor charges. Pick a duration that matches your commitment.',
    footnote:
      'Sample demo pricing shown in INR. One-on-one personal training packages are customised separately after your initial assessment.',
    plans: [
      {
        id: 'monthly',
        name: 'Monthly',
        price: '₹1,499',
        numericPrice: 1499,
        billingCycle: '/ month',
        equivalentNote: 'Flexible month-to-month access',
        description:
          'Ideal if you want to experience the training floor, equipment and schedule before committing longer term.',
        benefits: [
          'Full access to strength & cardio floors',
          'Functional training turf & rig area',
          'General floor coaching support',
          'Locker & shower access',
        ],
        featured: false,
        ctaLabel: 'Enquire Monthly Plan',
      },
      {
        id: 'quarterly',
        name: 'Quarterly',
        price: '₹3,999',
        numericPrice: 3999,
        billingCycle: '/ 3 months',
        equivalentNote: 'Works out to ₹1,333 / month',
        description:
          'Built around a full 12-week training cycle so you can follow a structured block and measure real progress.',
        benefits: [
          'Everything included in Monthly',
          'Initial body composition & movement check',
          '12-week starter workout orientation',
          'One complimentary personal training session',
          '7-day freeze flexibility when travelling',
        ],
        featured: true,
        badge: 'Most Chosen',
        ctaLabel: 'Enquire Quarterly Plan',
      },
      {
        id: 'annual',
        name: 'Annual',
        price: '₹11,999',
        numericPrice: 11999,
        billingCycle: '/ year',
        equivalentNote: 'Works out to ₹1,000 / month',
        description:
          'Our lowest monthly equivalent for members committed to making strength and conditioning a year-round habit.',
        benefits: [
          'Everything included in Quarterly',
          'Quarterly progress & strength reassessments',
          'Two complimentary personal training sessions',
          'Two guest day-passes per year',
          '30-day membership freeze option',
        ],
        featured: false,
        ctaLabel: 'Enquire Annual Plan',
      },
    ],
  },

  gallery: {
    eyebrow: 'FACILITY TOUR',
    heading: 'INSIDE FORGE',
    intro:
      'Industrial steel, matte concrete, generous rack spacing and directional lighting built to keep distractions low.',
    items: [
      {
        id: 'strength-floor',
        title: 'Main Strength Floor',
        zone: 'Zone 01',
        caption:
          'Aligned matte black power racks, Olympic bars and competition bumper plates with ample lifting clearance.',
        imageBase: '/images/gallery-1-floor',
        imageAlt:
          'Wide architectural view of Forge Fitness main strength floor with power racks and dark rubber flooring',
      },
      {
        id: 'free-weights',
        title: 'Free Weight Bay',
        zone: 'Zone 02',
        caption:
          'Full run of urethane dumbbells paired with heavy-duty flat and incline benches under focused overhead spots.',
        imageBase: '/images/gallery-2-dumbbells',
        imageAlt:
          'Perspective view down matte black dumbbell rack and adjustable benches in a dark gym',
      },
      {
        id: 'bench-corner',
        title: 'Strength Corner & Benches',
        zone: 'Zone 03',
        caption:
          'Dedicated rack bay with adjustable stitched leather benches framed by raw charcoal concrete and directional spots.',
        imageBase: '/images/gallery-bench-corner',
        imageAlt:
          'Architectural corner view of matte black dumbbell rack and adjustable bench against concrete pillar',
      },
    ],
  },

  trial: {
    eyebrow: 'FIRST SESSION FREE',
    heading: 'COME TRAIN WITH US.',
    description:
      'Walk the floor, test the equipment and speak with a coach before deciding. Book a complimentary trial session directly via WhatsApp.',
    imageBase: '/images/trial-athlete',
    imageAlt:
      'Athlete resting with a towel around their neck on a bench between sets in Forge Fitness',
    goals: [
      'Strength & Muscle Building',
      'Fat Loss & Conditioning',
      'General Fitness',
      'Personal Training',
      'Mobility & Core Strength',
    ],
    trainingTimes: [
      'Early Morning (5:30 AM – 8:00 AM)',
      'Morning (8:00 AM – 11:30 AM)',
      'Afternoon (12:00 PM – 4:30 PM)',
      'Evening (4:30 PM – 10:00 PM)',
    ],
    buttonLabel: 'Continue to WhatsApp',
    helperNote: 'Demo mode previews your formatted WhatsApp message locally without sending.',
  },

  floatingWhatsAppMessage:
    'Hi Forge Fitness team, I would like to learn more about memberships and schedule a visit in Coimbatore.',
};
