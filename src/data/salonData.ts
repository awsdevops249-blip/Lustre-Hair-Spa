export const SALON_CONTACT = {
  brandName: 'LUSTRE HAIR SPA',
  tagline: 'THE ART OF BEAUTIFUL HAIR.',
  supportingTagline: 'Where Luxury Meets the Art of Hair Care.',
  displayPhone: '+91 98906 89178',
  telHref: 'tel:+919890689178',
  whatsappNumber: '919890689178',
  whatsappBaseUrl: 'https://wa.me/919890689178',
  // Editable business details — update with final salon location & handles
  addressLine1: '[Editable Salon Address — Suite / Floor / Building Name]',
  addressLine2: '[Editable Street, Neighbourhood, City & PIN Code]',
  openingHours: [
    { days: 'Tuesday – Friday', hours: '10:30 AM – 8:30 PM (Sample Hours)' },
    { days: 'Saturday – Sunday', hours: '10:00 AM – 9:00 PM (Sample Hours)' },
    { days: 'Monday', hours: 'By Prior Appointment / Editable Schedule' },
  ],
  instagramHandle: '@lustrehairspa',
  instagramUrl: 'https://instagram.com',
  facebookUrl: 'https://facebook.com',
} as const;

export const GENERATED_ASSETS = {
  heroModel: '/src/assets/images/hero_lustre_model_1797591872600.jpg',
  salonInterior: '/src/assets/images/about_salon_interior_1797591870594.jpg',
  hairSpaRitual: '/src/assets/images/hair_spa_ritual_1797591871300.jpg',
  productsCollection: '/src/assets/images/products_collection_render_1797591871791.jpg',
  beforeHair: '/src/assets/images/hair_transformation_before_1797591871467.jpg',
  afterHair: '/src/assets/images/hair_transformation_after_1797591873853.jpg',
  salonLoungeExperience: '/assets/aistudio/The_Afternoon_I_Learned_to_Sit_Still_fce07870.jfif',
  stylingSession: '/assets/aistudio/In_2026__saloanele_care_cresc_rapid_au_un_lucru_in__b8d64bbc.jfif',
  spaRelaxation: '/assets/aistudio/facials_7e3990ec.jfif',
  mirrorLounge: '/assets/aistudio/1150810511075575617_873afd03.jfif',
  precisionGrooming: '/assets/aistudio/man_49781c52.jfif',
} as const;

export interface AppointmentFormData {
  customerName: string;
  mobileNumber: string;
  selectedService: string;
  preferredDate: string;
  preferredTime: string;
  additionalNotes: string;
}

export function buildAppointmentWhatsAppUrl(data: AppointmentFormData): string {
  const message = [
    'Hello LUSTRE HAIR SPA!',
    '',
    'I would like to book an appointment.',
    '',
    `Customer Name: ${data.customerName.trim()}`,
    `Mobile Number: ${data.mobileNumber.trim()}`,
    `Selected Service: ${data.selectedService}`,
    `Preferred Date: ${data.preferredDate}`,
    `Preferred Time: ${data.preferredTime}`,
    `Additional Notes: ${data.additionalNotes.trim() || 'None'}`,
    '',
    'Please confirm my appointment.',
    '',
    'Thank you!',
  ].join('\n');

  return `${SALON_CONTACT.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildDirectWhatsAppUrl(subject: string): string {
  const message = [
    'Hello LUSTRE HAIR SPA!',
    '',
    subject,
    '',
    'Please share available appointment slots and details.',
    '',
    'Thank you!',
  ].join('\n');

  return `${SALON_CONTACT.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export type ServiceCategory = 'All' | 'Spa & Scalp' | 'Repair & Smoothing' | 'Colour & Styling';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  samplePrice: string;
  duration: string;
  highlights: string[];
  image?: string;
  editorialEyebrow?: string;
  editorialTitle?: string;
  imageFocus: string;
  tonalOverlay: string;
}

export const SIGNATURE_SERVICES: ServiceItem[] = [
  {
    id: 'luxury-hair-spa',
    number: '01',
    title: 'Luxury Hair Spa',
    category: 'Spa & Scalp',
    shortDescription:
      'A multi-step restorative bath, warm botanical mist, and signature acupressure scalp ritual.',
    fullDescription:
      'Our flagship spa ritual pairs concentrated lipid-rich masques with gentle steam therapy and rhythmic scalp massage to restore softness, elasticity, and luminous movement.',
    samplePrice: 'Sample from ₹2,800',
    duration: '60 – 75 mins',
    highlights: [
      'Diagnostic scalp and strand consultation',
      'Warm aromatic towel compress and mist infusion',
      'Restorative lipid masque with pressure-point massage',
      'Velvet blow-dry finish',
    ],
    image: GENERATED_ASSETS.hairSpaRitual,
    imageFocus: 'object-[50%_30%]',
    tonalOverlay: 'from-[#18271F]/80 via-[#18271F]/20 to-transparent',
  },
  {
    id: 'deep-conditioning',
    number: '02',
    title: 'Deep Conditioning',
    category: 'Spa & Scalp',
    shortDescription:
      'Intensive moisture replenishment tailored for dry, colour-treated, or heat-fatigued strands.',
    fullDescription:
      'Designed to penetrate the hair cortex with moisture-binding proteins and botanical oils, leaving parched hair supple, detangled, and resilient against daily humidity.',
    samplePrice: 'Sample from ₹1,800',
    duration: '45 mins',
    highlights: [
      'Clarifying warm-water preparation cleanse',
      'Custom hydration emulsion sealed under gentle steam',
      'Cuticle-smoothing cool rinse',
    ],
    image: GENERATED_ASSETS.mirrorLounge,
    imageFocus: 'object-center',
    tonalOverlay: 'from-[#18271F]/80 via-[#18271F]/20 to-transparent',
  },
  {
    id: 'keratin-treatment',
    number: '03',
    title: 'Keratin Treatment',
    category: 'Repair & Smoothing',
    shortDescription:
      'Frizz-taming protein infusion for sleek manageability and mirror-like light reflection.',
    fullDescription:
      'A refined smoothing ritual that replenishes structural keratin along porous cuticles, cutting daily styling time while preserving natural body and touchable softness.',
    samplePrice: 'Sample from ₹6,500',
    duration: '150 – 180 mins',
    highlights: [
      'Precision porosity assessment prior to application',
      'Controlled thermal sealing pass for enduring smoothness',
      'Aftercare guidance for lasting brilliance',
    ],
    image: undefined,
    editorialEyebrow: 'Thermal Protein Infusion',
    editorialTitle: 'Mirror-Smooth Silk Seal',
    imageFocus: 'object-center',
    tonalOverlay: 'from-[#18271F]/75 via-transparent to-transparent',
  },
  {
    id: 'hair-smoothening',
    number: '04',
    title: 'Hair Smoothening',
    category: 'Repair & Smoothing',
    shortDescription:
      'Silky alignment for unruly waves and coarse textures with fluid, weightless drape.',
    fullDescription:
      'Tailored bond-balancing care that relaxes excess volume and softens frizz without stiff flatness, leaving hair naturally poised from root to tip.',
    samplePrice: 'Sample from ₹5,800',
    duration: '150 – 210 mins',
    highlights: [
      'Strand elasticity check before formulation',
      'Section-by-section silk alignment',
      'Nourishing post-service lipid seal',
    ],
    image: GENERATED_ASSETS.heroModel,
    imageFocus: 'object-[68%_35%]',
    tonalOverlay: 'from-[#18271F]/80 via-[#18271F]/20 to-transparent',
  },
  {
    id: 'hair-botox',
    number: '05',
    title: 'Hair Botox',
    category: 'Repair & Smoothing',
    shortDescription:
      'Rejuvenating amino-acid and collagen complex that plumps thinning, brittle fibres.',
    fullDescription:
      'An intensive non-chemical restorative ritual that fills microscopic gaps in the hair fibre, reviving bounce, density, and youthful lustre across stressed lengths.',
    samplePrice: 'Sample from ₹5,200',
    duration: '120 – 150 mins',
    highlights: [
      'Concentrated amino, vitamin, and caviar-lipid serum',
      'Deep thermal absorption ritual',
      'Weightless mirror-shine blow-dry',
    ],
    image: GENERATED_ASSETS.productsCollection,
    imageFocus: 'object-[78%_48%]',
    tonalOverlay: 'from-[#18271F]/85 via-[#18271F]/20 to-transparent',
  },
  {
    id: 'scalp-detox',
    number: '06',
    title: 'Scalp Detox',
    category: 'Spa & Scalp',
    shortDescription:
      'Purifying exfoliation and botanical balance to soothe sensitivity and awaken roots.',
    fullDescription:
      'A clarifying sanctuary treatment that gently lifts product build-up, urban residue, and excess sebum while calming the scalp barrier with cooling mineral infusions.',
    samplePrice: 'Sample from ₹2,200',
    duration: '50 mins',
    highlights: [
      'Micro-exfoliating scalp polish',
      'Purifying clay & botanical hydro-mist',
      'Circulation-boosting fingertip massage',
    ],
    image: GENERATED_ASSETS.hairSpaRitual,
    imageFocus: 'object-[42%_42%]',
    tonalOverlay: 'from-[#18271F]/80 via-[#18271F]/25 to-transparent',
  },
  {
    id: 'hair-colour',
    number: '07',
    title: 'Hair Colour',
    category: 'Colour & Styling',
    shortDescription:
      'Bespoke root-touch or tonal refresh formulated for rich saturation and gentle care.',
    fullDescription:
      'Custom-blended ammonia-conscious pigments paired with protective bond-care boosters so your colour reads vibrant, dimensional, and remarkably glossy.',
    samplePrice: 'Sample from ₹3,200',
    duration: '90 – 120 mins',
    highlights: [
      'Skin-undertone and pigment consultation',
      'Protective scalp barrier application',
      'pH-balancing colour-lock rinse',
    ],
    image: GENERATED_ASSETS.salonLoungeExperience,
    imageFocus: 'object-[50%_22%]',
    tonalOverlay: 'from-[#18271F]/75 via-[#18271F]/15 to-transparent',
  },
  {
    id: 'global-hair-colour',
    number: '08',
    title: 'Global Hair Colour',
    category: 'Colour & Styling',
    shortDescription:
      'Seamless full-head colour artistry from espresso richness to sunlit honey brunettes.',
    fullDescription:
      'Even, luminous root-to-end pigment placement engineered to reflect light evenly across every strand while safeguarding cuticle integrity.',
    samplePrice: 'Sample from ₹4,800',
    duration: '120 – 150 mins',
    highlights: [
      'Custom multi-tone formula mapping',
      'In-colour conditioning bond protection',
      'Gloss-enhancing finish and style',
    ],
    image: GENERATED_ASSETS.afterHair,
    imageFocus: 'object-[48%_55%]',
    tonalOverlay: 'from-[#18271F]/80 via-[#18271F]/20 to-transparent',
  },
  {
    id: 'highlights',
    number: '09',
    title: 'Highlights',
    category: 'Colour & Styling',
    shortDescription:
      'Hand-painted balayage, babylights, and sunlit ribbons crafted for effortless grow-out.',
    fullDescription:
      'Architectural placement of light and shadow tailored to your natural movement and facial framing, toned to champagne, caramel, or espresso warmth.',
    samplePrice: 'Sample from ₹5,500',
    duration: '150 – 210 mins',
    highlights: [
      'Customized foil or freehand balayage mapping',
      'Gentle lift with bond-reinforcing additives',
      'Custom pearl or champagne gloss toning',
    ],
    image: undefined,
    imageFocus: 'object-center',
    tonalOverlay: 'from-[#18271F]/80 via-[#18271F]/25 to-transparent',
  },
  {
    id: 'haircut-styling',
    number: '10',
    title: 'Haircut & Styling',
    category: 'Colour & Styling',
    shortDescription:
      'Precision silhouette cutting and editorial blowouts sculpted to flatter your features.',
    fullDescription:
      'Beginning with an unhurried posture and texture consultation, our stylists craft balanced layers and bespoke finishes designed to hold elegance effortlessly.',
    samplePrice: 'Sample from ₹1,500',
    duration: '60 mins',
    highlights: [
      'Face-framing & texture architecture consultation',
      'Relaxing wash ritual at the lounge station',
      'Signature round-brush blowout or soft waves',
    ],
    image: GENERATED_ASSETS.stylingSession,
    imageFocus: 'object-[50%_22%]',
    tonalOverlay: 'from-[#18271F]/80 via-[#18271F]/20 to-transparent',
  },
  {
    id: 'hair-repair-treatment',
    number: '11',
    title: 'Hair Repair Treatment',
    category: 'Repair & Smoothing',
    shortDescription:
      'Targeted molecular bond reconstruction for over-processed, fragile, or breakage-prone hair.',
    fullDescription:
      'A restorative clinical-grade salon therapy designed to reconnect compromised disulphide bonds, restoring strength, elasticity, and smooth cuticle alignment.',
    samplePrice: 'Sample from ₹3,600',
    duration: '60 mins',
    highlights: [
      'Damage-zone mapping from mid-lengths to ends',
      'Multi-phase bond-rebuilding infusion',
      'Protective thermal-shield blow-dry',
    ],
    image: GENERATED_ASSETS.productsCollection,
    imageFocus: 'object-[54%_68%]',
    tonalOverlay: 'from-[#18271F]/85 via-[#18271F]/20 to-transparent',
  },
  {
    id: 'head-massage',
    number: '12',
    title: 'Head Massage',
    category: 'Spa & Scalp',
    shortDescription:
      'Warm botanical oil therapy with slow, grounding cranial, neck, and shoulder release.',
    fullDescription:
      'An unhurried sanctuary ritual blending warm cold-pressed oils with slow, deliberate cranial pressure techniques to ease tension and nourish the scalp.',
    samplePrice: 'Sample from ₹1,400',
    duration: '40 mins',
    highlights: [
      'Choice of warm aromatic botanical oil blend',
      'Temples, crown, nape, and upper-shoulder release',
      'Optional steamed towel wrap',
    ],
    image: GENERATED_ASSETS.spaRelaxation,
    imageFocus: 'object-[50%_25%]',
    tonalOverlay: 'from-[#18271F]/80 via-[#18271F]/20 to-transparent',
  },
];

export const SPA_EXPERIENCE_PILLARS = [
  {
    step: '01',
    title: 'Private Wash Lounge',
    detail: 'Reclining ergonomic basins in low-lit emerald alcoves designed for complete stillness.',
  },
  {
    step: '02',
    title: 'Botanical Oil & Mask Infusion',
    detail: 'Freshly measured lipid masks and warm aromatic concentrates tailored to your scalp condition.',
  },
  {
    step: '03',
    title: 'Rhythmic Cranial Massage',
    detail: 'Slow, deliberate acupressure techniques that relieve tension while encouraging micro-circulation.',
  },
  {
    step: '04',
    title: 'Controlled Micro-Mist Steam',
    detail: 'Gentle vapour opens the outer cuticle without harsh heat, allowing nutrients to settle deeply.',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    id: 'consultation',
    title: 'Personalized Hair Consultation',
    description:
      'Every appointment begins with an unhurried assessment of scalp health, porosity, and daily styling habits.',
  },
  {
    id: 'professional-care',
    title: 'Professional Hair Care',
    description:
      'Refined techniques executed with patience, precision timing, and attentive care for every hair texture.',
  },
  {
    id: 'product-selection',
    title: 'Premium Product Selection',
    description:
      'Thoughtfully curated luxury formulations free from harsh stripping agents, chosen for lasting lustre.',
  },
  {
    id: 'hygienic-environment',
    title: 'Hygienic Environment',
    description:
      'Sanitized tools, freshly laundered linens, and immaculate suites prepared individually for every guest.',
  },
  {
    id: 'relaxing-experience',
    title: 'Relaxing Experience',
    description:
      'Soft acoustic serenity, warm botanical aromas, and unhurried service that feels like a true retreat.',
  },
  {
    id: 'personalized-styling',
    title: 'Personalized Styling',
    description:
      'Tailored silhouettes and effortless blowouts crafted to complement your natural movement and lifestyle.',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  aspectClass: string;
  imagePosition: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-styling-session',
    title: 'Bespoke Blowout & Wave Styling',
    category: 'Hair Styling',
    caption: 'Unhurried satin-robe hospitality paired with luminous, bouncy waves at our styling bar.',
    image: GENERATED_ASSETS.stylingSession,
    aspectClass: 'aspect-[4/3]',
    imagePosition: 'object-[50%_25%]',
  },
  {
    id: 'gallery-mirror-lounge',
    title: 'Botanical Mirror Lounge',
    category: 'Salon Interior',
    caption: 'Warm timber stations, circular halo mirrors, and living greenery for serene consultations.',
    image: GENERATED_ASSETS.mirrorLounge,
    aspectClass: 'aspect-[3/4]',
    imagePosition: 'object-center',
  },
  {
    id: 'gallery-spa-relax',
    title: 'Candlelit Beauty & Relax Suite',
    category: 'Spa & Relaxation',
    caption: 'Warm towel wraps, floral aromatics, and restorative spa rituals designed for quiet calm.',
    image: GENERATED_ASSETS.spaRelaxation,
    aspectClass: 'aspect-[3/4]',
    imagePosition: 'object-top',
  },
  {
    id: 'gallery-lounge-care',
    title: 'Complete Salon Care Experience',
    category: 'Hair & Beauty Care',
    caption: 'Personalized hair finishing, facial comfort, and attentive detail in a warm studio glow.',
    image: GENERATED_ASSETS.salonLoungeExperience,
    aspectClass: 'aspect-[4/3]',
    imagePosition: 'object-[50%_20%]',
  },
  {
    id: 'gallery-precision-grooming',
    title: 'Precision Cut & Grooming',
    category: 'Haircut & Styling',
    caption: 'Clean architectural fades, scissor work, and tailored grooming by master stylists.',
    image: GENERATED_ASSETS.precisionGrooming,
    aspectClass: 'aspect-[3/4]',
    imagePosition: 'object-top',
  },
  {
    id: 'gallery-interior',
    title: 'The Royal Emerald Sanctuary',
    category: 'Salon Interior',
    caption: 'Ivory marble reception, sculpted brass mirrors, and serene emerald architectural detailing.',
    image: GENERATED_ASSETS.salonInterior,
    aspectClass: 'aspect-[4/3]',
    imagePosition: 'object-center',
  },
  {
    id: 'gallery-spa',
    title: 'Restorative Scalp Ritual',
    category: 'Hair Spa',
    caption: 'Calm, unhurried wash-lounge therapies combining botanical masks and rhythmic scalp massage.',
    image: GENERATED_ASSETS.hairSpaRitual,
    aspectClass: 'aspect-[4/5]',
    imagePosition: 'object-[48%_32%]',
  },
  {
    id: 'gallery-colour',
    title: 'Dimensional Espresso & Shine',
    category: 'Hair Colour',
    caption: 'Custom-toned richness designed to catch light softly across healthy, sealed cuticles.',
    image: GENERATED_ASSETS.afterHair,
    aspectClass: 'aspect-[4/3]',
    imagePosition: 'object-[50%_30%]',
  },
  {
    id: 'gallery-products',
    title: 'Curated Home Rituals',
    category: 'Hair Care Products',
    caption: 'Sulfate-gentle cleansers, restorative masks, and cold-pressed serums for ritual continuity.',
    image: GENERATED_ASSETS.productsCollection,
    aspectClass: 'aspect-[4/3]',
    imagePosition: 'object-center',
  },
];

export interface LuxuryProduct {
  id: string;
  name: string;
  category: string;
  volume: string;
  description: string;
  keyFocus: string;
}

export const LUXURY_PRODUCTS: LuxuryProduct[] = [
  {
    id: 'shampoo',
    name: 'Lustre Nourishing Shampoo',
    category: 'Gentle Cleanser',
    volume: '250 ml',
    description:
      'Low-lather botanical cleanse that lifts impurities without disturbing natural scalp oils or colour vibrancy.',
    keyFocus: 'Silk-amino gentle cleansing',
  },
  {
    id: 'conditioner',
    name: 'Restorative Velvet Conditioner',
    category: 'Daily Hydration',
    volume: '250 ml',
    description:
      'Weightless detangling emulsion that smooths raised cuticles and imparts an immediate satin slip.',
    keyFocus: 'Cuticle-sealing moisture',
  },
  {
    id: 'serum',
    name: 'Illuminating Elixir Hair Serum',
    category: 'Finishing Oil',
    volume: '50 ml',
    description:
      'Concentrated dry-touch botanical serum that shields against thermal styling while adding mirror shine.',
    keyFocus: 'Frizz control & heat protection',
  },
  {
    id: 'hair-mask',
    name: 'Emerald Reserve Hair Mask',
    category: 'Weekly Ritual',
    volume: '200 ml',
    description:
      'Whipped lipid and ceramide masque formulated for weekly deep repair on parched or treated lengths.',
    keyFocus: 'Deep fibre elasticity',
  },
  {
    id: 'treatment',
    name: 'Intensive Bond Repair Complex',
    category: 'Leave-In Therapy',
    volume: '150 ml',
    description:
      'Overnight and pre-blowout strengthening cream designed to fortify fragile ends against breakage.',
    keyFocus: 'Structural strength & softness',
  },
];

export interface PackagePlan {
  id: string;
  name: string;
  subtitle: string;
  samplePrice: string;
  duration: string;
  featured?: boolean;
  features: string[];
}

export const MEMBERSHIP_PACKAGES: PackagePlan[] = [
  {
    id: 'essential-glow',
    name: 'ESSENTIAL GLOW',
    subtitle: 'Ideal for monthly hydration & effortless polish',
    samplePrice: 'Sample ₹3,800',
    duration: 'Approx. 90 mins',
    features: [
      'Personalized scalp & hair consultation',
      'Deep Conditioning moisture ritual',
      'Warm botanical head massage (20 mins)',
      'Signature wash & velvet blow-dry finish',
    ],
  },
  {
    id: 'signature-luxury',
    name: 'SIGNATURE LUXURY',
    subtitle: 'Our signature balance of scalp therapy & styling',
    samplePrice: 'Sample ₹5,900',
    duration: 'Approx. 120 mins',
    featured: true,
    features: [
      'Scalp Detox micro-exfoliation ritual',
      'Luxury Hair Spa with micro-mist infusion',
      'Rhythmic cranial, neck & shoulder massage',
      'Precision haircut & editorial blowout styling',
      'Illuminating serum finishing ritual',
    ],
  },
  {
    id: 'royal-hair-ritual',
    name: 'ROYAL HAIR RITUAL',
    subtitle: 'Complete restorative immersion from root to tip',
    samplePrice: 'Sample ₹9,500',
    duration: 'Approx. 180 mins',
    features: [
      'Comprehensive fibre & scalp diagnostic review',
      'Intensive Hair Repair bond-rebuilding therapy',
      'Luxury Hair Spa & warm aromatic oil massage',
      'Custom gloss toning or shine glaze treatment',
      'Precision haircut & signature wave styling',
    ],
  },
];

export const SAMPLE_TESTIMONIALS = [
  {
    id: 'sample-1',
    label: 'Sample Guest Impression',
    quote:
      'From the quiet emerald wash suite to the unhurried scalp massage, the entire visit felt restorative rather than rushed. My hair felt noticeably softer and lighter for days.',
    author: 'Sample Guest A. S.',
    ritual: 'Luxury Hair Spa & Blowout',
  },
  {
    id: 'sample-2',
    label: 'Sample Guest Impression',
    quote:
      'The stylist took time to examine my hair texture before recommending Hair Botox instead of a harsher treatment. The natural shine without heavy flatness was exactly what I wanted.',
    author: 'Sample Guest M. K.',
    ritual: 'Hair Botox & Trim',
  },
  {
    id: 'sample-3',
    label: 'Sample Guest Impression',
    quote:
      'Booking via WhatsApp was seamless and clear, and the salon atmosphere itself is immaculate, calm, and thoughtfully designed down to every towel and aroma.',
    author: 'Sample Guest R. D.',
    ritual: 'Scalp Detox & Styling',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Which hair spa is suitable for my hair?',
    answer:
      'Every guest receives a complimentary visual scalp and strand consultation before treatment begins. Dry or colour-treated strands typically benefit from Deep Conditioning or our Luxury Hair Spa, while build-up or oiliness responds best to Scalp Detox, and fragile lengths benefit from Hair Repair Treatment.',
  },
  {
    question: 'How long does a treatment take?',
    answer:
      'Express rituals such as Head Massage or Deep Conditioning take approximately 40 to 45 minutes. Our signature Luxury Hair Spa takes 60 to 75 minutes, while smoothing therapies like Keratin or Hair Botox range from 2 to 3 hours depending on hair length and density.',
  },
  {
    question: 'Do I need an appointment?',
    answer:
      'We strongly recommend reserving an appointment in advance so your suite, stylist, and customized formulations are prepared exclusively for your arrival. Same-day availability can also be checked directly via WhatsApp.',
  },
  {
    question: 'Can I book through WhatsApp?',
    answer:
      'Yes. You may submit the appointment form on this page or tap any Book Now button to open a prefilled WhatsApp message directly with our concierge desk on +91 98906 89178. Final slot confirmation is sent in our WhatsApp reply.',
  },
  {
    question: 'Are services suitable for all hair types?',
    answer:
      'Yes. Our rituals and formulations are adapted to straight, wavy, curly, coarse, fine, natural, and colour-treated hair textures, ensuring balanced nourishment without weighing down delicate strands.',
  },
  {
    question: 'Can I reschedule my appointment?',
    answer:
      'Certainly. Simply send us a message on WhatsApp (+91 98906 89178) or call us prior to your scheduled visit and our reception team will gladly arrange a new time that suits your calendar.',
  },
];
