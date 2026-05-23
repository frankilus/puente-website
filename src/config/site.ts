// ============================================================
// PUENTE — Central configuration
// Change brand name, contact info, prices, and colors here.
// ============================================================

export const BRAND = {
  name: "Puente Health & Concierge",
  shortName: "Puente",
  tagline: "World-class care in Colombia — fully coordinated, start to finish.",
  subTagline:
    "Vetted providers. One bilingual guide. You pay the clinic directly. We handle everything else.",
  email: "hello@puente.health",
  phone: "+1 (000) 000-0000",
  instagram: "https://instagram.com/puentehealth",
  legalName: "Puente Health & Concierge LLC",
};

export const COLORS = {
  primary: "#1F3A4D",
  accent: "#2E7D74",
  background: "#EAF1F1",
  gold: "#FFCE6A",
  goldLight: "#FFF6D6",
  coral: "#E07B5A",
  white: "#FFFFFF",
  text: "#1A2B35",
};

// ------------------------------------------------------------
// PRICING TIERS
// ------------------------------------------------------------
export const TIERS = [
  {
    id: "connect",
    name: "Connect",
    priceRange: "$300 – $500",
    headline: "The essentials, done right.",
    popular: false,
    features: [
      "Vetted provider match & credential verification",
      "Appointment booking",
      "Coordinated pre-trip video consult with provider",
      "Trip-prep guide & checklist",
      "Bilingual email support",
    ],
    cta: "Start with Connect",
    note: null,
  },
  {
    id: "concierge",
    name: "Concierge",
    priceRange: "$1,200 – $2,000",
    headline: "Full-service. Worry-free.",
    popular: true,
    features: [
      "Everything in Connect",
      "Airport pickup & drop-off",
      "Vetted accommodation coordination",
      "Private local transport to all appointments",
      "Bilingual coordinator reachable on the ground",
      "Full day-by-day itinerary",
      "WhatsApp support throughout your trip",
    ],
    cta: "Book Concierge",
    note: "Most clients choose this tier.",
  },
  {
    id: "white-glove",
    name: "White-Glove",
    priceRange: "$3,000 – $5,000+",
    headline: "Fully escorted. Nothing left to chance.",
    popular: false,
    features: [
      "Everything in Concierge",
      "Coordinator accompanies you to every appointment",
      "Recovery-suitable lodging selection",
      "Companion handling & companion accommodation",
      "Curated recovery stay itinerary",
      "US aftercare coordination (partner network)",
      "Priority availability & 24/7 support",
    ],
    cta: "Inquire About White-Glove",
    note: "For complex cases, full-arch restorations, or anyone who wants maximum support.",
  },
];

// ------------------------------------------------------------
// PROCEDURE PRICE DATA  (illustrative estimates — vary by case)
// ------------------------------------------------------------
export const PROCEDURES = [
  {
    id: "implant",
    label: "Single Dental Implant",
    usPriceRange: "$3,500 – $6,500",
    colombiaPriceRange: "$900 – $1,600",
    usLow: 3500,
    usHigh: 6500,
    coLow: 900,
    coHigh: 1600,
  },
  {
    id: "all-on-4",
    label: "All-on-4 Full Arch",
    usPriceRange: "$20,000 – $30,000",
    colombiaPriceRange: "$6,300 – $9,000",
    usLow: 20000,
    usHigh: 30000,
    coLow: 6300,
    coHigh: 9000,
  },
  {
    id: "veneers",
    label: "Smile Makeover (≈20 Veneers)",
    usPriceRange: "$40,000+",
    colombiaPriceRange: "$8,000 – $10,000",
    usLow: 40000,
    usHigh: 50000,
    coLow: 8000,
    coHigh: 10000,
  },
  {
    id: "crown",
    label: "Porcelain Crown",
    usPriceRange: "$1,200 – $1,800",
    colombiaPriceRange: "$350 – $550",
    usLow: 1200,
    usHigh: 1800,
    coLow: 350,
    coHigh: 550,
  },
  {
    id: "other",
    label: "Other / Not Sure Yet",
    usPriceRange: "Varies",
    colombiaPriceRange: "Varies",
    usLow: 0,
    usHigh: 0,
    coLow: 0,
    coHigh: 0,
  },
] as const;

export type ProcedureId = (typeof PROCEDURES)[number]["id"];

// ------------------------------------------------------------
// MARKET STATS (savings strip)
// ------------------------------------------------------------
export const STATS = [
  { value: "70%", label: "Average savings vs. US prices" },
  { value: "780K+", label: "Americans traveled abroad for dental care in 2024" },
  { value: "$15K–$30K", label: "Typical savings on a meaningful case" },
  { value: "100%", label: "Client pays clinic directly — Puente never holds your funds" },
];

// ------------------------------------------------------------
// HOW IT WORKS STEPS
// ------------------------------------------------------------
export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Free Consult",
    description:
      "Tell us what you need. We scope your options, walk you through realistic provider matches, and show you exactly what you'd save — no obligation.",
  },
  {
    step: "02",
    title: "We Vet & Match",
    description:
      "We run credential verification, malpractice checks, and collect before/afters on every provider before recommending them. You get a clear plan and all-in quote.",
  },
  {
    step: "03",
    title: "We Coordinate Everything",
    description:
      "Travel, accommodation, private transport, an interpreter, and a bilingual coordinator with you on the ground. Every detail handled.",
  },
  {
    step: "04",
    title: "Care & Home",
    description:
      "We're beside you through treatment and recovery. Back home, our US aftercare partner network is on standby for any follow-up you need.",
  },
];

// ------------------------------------------------------------
// TRUST POINTS
// ------------------------------------------------------------
export const TRUST_POINTS = [
  {
    icon: "shield",
    title: "Credential-verified providers only",
    description:
      "Every clinic passes our vetting protocol — licenses, malpractice history, and case portfolios reviewed before any recommendation.",
  },
  {
    icon: "person",
    title: "One accountable point of contact",
    description:
      "A single bilingual coordinator knows your name, your case, and has your back from first call through recovery.",
  },
  {
    icon: "globe",
    title: "Bilingual support, start to finish",
    description:
      "We speak your language and the provider's. Zero miscommunication risk. Translation at every appointment.",
  },
  {
    icon: "currency",
    title: "You pay the clinic directly",
    description:
      "Puente never holds your medical funds. Your payment goes straight to your provider — no middleman risk.",
  },
  {
    icon: "transparent",
    title: "Transparent, all-in pricing",
    description:
      "One quote covers all Puente services. No hidden fees. You know exactly what you're spending before you book a flight.",
  },
  {
    icon: "home",
    title: "US aftercare partner network",
    description:
      "If you need a follow-up when you're back home, we connect you with US-based partners familiar with your procedure and provider.",
  },
];

// ------------------------------------------------------------
// SERVICE CATEGORIES
// ------------------------------------------------------------
export const CATEGORIES = [
  {
    id: "dental",
    name: "Dental",
    status: "available",
    icon: "tooth",
    headline: "Implants, veneers, full-arch restorations.",
    description:
      "The highest savings, the clearest outcomes. From a single implant to a complete smile makeover.",
  },
  {
    id: "wellness",
    name: "Wellness",
    status: "coming-soon",
    icon: "leaf",
    headline: "Retreats, IV therapy, aesthetics.",
    description: "Curated wellness experiences with vetted practitioners.",
  },
  {
    id: "medical",
    name: "Medical",
    status: "coming-soon",
    icon: "heart",
    headline: "Specialist consultations & procedures.",
    description: "Access to board-certified specialists at a fraction of US costs.",
  },
  {
    id: "stays",
    name: "Stays & Transport",
    status: "coming-soon",
    icon: "home",
    headline: "Recovery-suitable accommodations & private transport.",
    description: "Vetted stays in Medellín, Bogotá, and Cartagena.",
  },
  {
    id: "products",
    name: "Curated Products",
    status: "coming-soon",
    icon: "box",
    headline: "Quality Colombian goods, delivered.",
    description: "Products that are hard to find or overpriced in the US.",
  },
];

// ------------------------------------------------------------
// DENTAL PROCEDURES LIST
// ------------------------------------------------------------
export const DENTAL_PROCEDURES = [
  {
    name: "Dental Implants",
    description:
      "Full titanium implant + crown. Single-tooth replacement that looks and functions like a natural tooth.",
    usRange: "$3,500 – $6,500",
    coRange: "$900 – $1,600",
  },
  {
    name: "All-on-4 Full Arch",
    description:
      "Complete arch restoration on four implants. Life-changing for patients with significant tooth loss.",
    usRange: "$20,000 – $30,000",
    coRange: "$6,300 – $9,000",
  },
  {
    name: "Porcelain Veneers / Smile Makeover",
    description:
      "Thin ceramic shells bonded to the front of teeth. A complete smile transformation in 2–3 visits.",
    usRange: "$40,000+ (20 veneers)",
    coRange: "$8,000 – $10,000",
  },
  {
    name: "Porcelain Crowns",
    description:
      "Full-coverage restoration for cracked, decayed, or root-canal-treated teeth.",
    usRange: "$1,200 – $1,800",
    coRange: "$350 – $550",
  },
  {
    name: "General Dentistry",
    description:
      "Cleanings, fillings, extractions, and preventive care — often combined with a larger procedure trip.",
    usRange: "Varies",
    coRange: "Significantly lower",
  },
];

// ------------------------------------------------------------
// FAQ
// ------------------------------------------------------------
export const FAQ = [
  {
    question: "Is this safe? How do you vet clinics?",
    answer:
      "Before recommending any provider, we verify their professional license with the relevant Colombian regulatory body, check for malpractice history, review their case portfolio, and — where possible — visit in person. We only recommend clinics we'd send our own family to. Colombia's top clinics serve patients from across North America and Europe and operate to international standards.",
  },
  {
    question: "Do I need to speak Spanish?",
    answer:
      "Not at all. Your Puente coordinator is bilingual and will be with you at every appointment. All communication with your clinic — pre-trip, during treatment, and follow-up — runs through us. You'll never be alone in a language you don't speak.",
  },
  {
    question: "Who pays the clinic — and does Puente hold my money?",
    answer:
      "You pay the clinic directly. Puente only charges its own coordination and concierge fee, which covers everything we do on your behalf. We never hold, process, or intermediate your medical payment. This is intentional — it protects you and keeps us accountable.",
  },
  {
    question: "What if I have a complication after I get home?",
    answer:
      "We maintain a US aftercare partner network — US-based dental and medical professionals who are familiar with procedures performed abroad and can provide follow-up care. White-Glove clients get formal aftercare coordination included; Connect and Concierge clients can access the network as needed. Most clinics we work with also offer direct follow-up via video for their international patients.",
  },
  {
    question: "How much can I really save?",
    answer:
      "Depending on the procedure, clients routinely save 60–80% vs. US prices. On a full-arch restoration or smile makeover, that's often $15,000–$30,000 in savings — even after paying for flights, accommodation, and a Puente tier. The savings calculator on this site gives you a real estimate based on your procedure.",
  },
  {
    question: "What's included in each tier?",
    answer:
      "Connect ($300–$500) covers the matching, vetting, booking, and a pre-trip provider consult. Concierge ($1,200–$2,000) adds airport pickup, vetted lodging, private transport, and a bilingual coordinator on the ground. White-Glove ($3,000–$5,000+) adds a coordinator who accompanies you to every appointment, recovery-optimized lodging, and formal US aftercare coordination.",
  },
  {
    question: "What procedures and services do you cover today, and what's coming?",
    answer:
      "Dental is live now — implants, veneers, full-arch restorations, crowns, and general dentistry. We're actively building out Wellness (retreats, aesthetics, IV therapy), Medical (specialist procedures), Stays & Transport (vetted recovery accommodations), and a Curated Products marketplace. Sign up to be notified when each category launches.",
  },
];

// ------------------------------------------------------------
// LEGAL DISCLAIMER
// ------------------------------------------------------------
export const DISCLAIMER =
  "Puente is an independent care-coordination and concierge service. We are not a medical or dental provider and do not deliver clinical care or guarantee medical outcomes. All treatment is performed by independent, licensed clinics that you contract with and pay directly. Prices shown are illustrative market ranges and vary by case.";

// ------------------------------------------------------------
// NAV LINKS
// ------------------------------------------------------------
export const NAV_LINKS = [
  { label: "How It Works", href: "/how-it-works" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Savings Calculator", href: "/calculator" },
  { label: "About", href: "/about" },
];
