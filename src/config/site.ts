export const siteConfig = {
  companyName: "Construction and Heating Company Ltd",
  shortName: "Construction and Heating Company Ltd",
  domain: "https://constructionandheatingcompanyltd.co.uk",
  email: "info@constructionandheatingcompanyltd.co.uk",
  // TODO: Replace with client's live UK phone number
  phoneDisplay: "020 7946 0192",
  // TODO: Replace with client's live UK phone number in E.164 format
  phoneHref: "tel:+442079460192",
  // TODO: Replace with client's live UK WhatsApp/SMS or emergency dispatch number if different
  emergencyHours: "24/7 Emergency Call-Out",
  areaServed: "Greater London (SW4, SW19, SW18), Surrey (KT2), Kent (BR1) & United Kingdom",
  country: "GB",
  address: {
    streetAddress: "1, Apartment 6 Kings Avenue",
    addressLocality: "London",
    addressRegion: "Greater London",
    postalCode: "SW4 8DT",
    addressCountry: "GB",
  },
  companyNumber: "17610957",
  registeredOffice: "1, Apartment 6 Kings Avenue, London, United Kingdom, SW4 8DT",
  companyRegistration:
    "Construction and Heating Company Ltd • Registered in England & Wales No. 17610957 • Registered Office: 1, Apartment 6 Kings Avenue, London, SW4 8DT",
  // TODO: Add client's official Gas Safe Register, NICEIC & insurance numbers once issued
  accreditations: {
    gasSafe: {
      label: "Gas Safe Registered",
      registrationNumber: "",
      summary: "Domestic & Commercial Natural Gas",
      description: "Certified for domestic & commercial natural gas appliances, boilers, and CP12 landlord safety inspections.",
    },
    niceic: {
      label: "NICEIC Approved Contractor",
      registrationNumber: "",
      summary: "Electrical Testing & EICR Compliance",
      description: "Approved for EICR electrical safety testing, consumer unit upgrades, fault finding, and emergency lighting.",
    },
    insured: {
      label: "Fully Insured (£5M Public Liability)",
      registrationNumber: "",
      summary: "Full Workmanship Guarantee",
      description: "Comprehensive public liability and workmanship guarantee across all heating, gas, and electrical works.",
    },
    rapidResponse: {
      label: "24/7 Rapid Response",
      registrationNumber: "",
      summary: "365 Days a Year",
      description: "Priority emergency dispatch for boiler breakdowns, gas leaks, burst cylinders, and electrical faults.",
    },
  },
  navLinks: [
    { label: "Services", href: "#services" },
    { label: "Why Us", href: "#why-us" },
    { label: "Process", href: "#process" },
    { label: "Coverage", href: "#coverage" },
    { label: "FAQs", href: "#faqs" },
    { label: "Contact", href: "#contact" },
  ],
} as const;

export type ServiceOptionValue =
  | "Boiler Repair / Service"
  | "Heating & Hot Water"
  | "Gas Maintenance / CP12"
  | "Electrical Maintenance / EICR"
  | "Emergency Call-Out"
  | "General Maintenance";

export interface ServicePillar {
  id: string;
  title: string;
  badge: string;
  badgeTone: "amber" | "blue" | "slate";
  formValue: ServiceOptionValue;
  summary: string;
  deliverables: string[];
}

export const servicePillars: ServicePillar[] = [
  {
    id: "boiler-services",
    title: "Boiler Installation, Servicing & Repairs",
    badge: "Heating & Boilers",
    badgeTone: "amber",
    formValue: "Boiler Repair / Service",
    summary:
      "Fast diagnostics, manufacturer-approved installations, and annual safety servicing for all major UK boiler brands.",
    deliverables: [
      "Combi, system & regular boiler installations",
      "Annual boiler safety servicing & flue gas analysis",
      "Rapid fault diagnostics & breakdown repairs",
      "Pressure loss, ignition & circulation pump fixes",
    ],
  },
  {
    id: "central-heating-hot-water",
    title: "Central Heating & Hot Water Systems",
    badge: "Hot Water & Cylinders",
    badgeTone: "blue",
    formValue: "Heating & Hot Water",
    summary:
      "Complete maintenance for unvented and vented hot water cylinders, radiators, controls, and underfloor heating.",
    deliverables: [
      "Unvented (G3) & vented hot water cylinder servicing",
      "Smart thermostat & heating zone valve upgrades",
      "Radiator balancing, TRVs & system power flushing",
      "Wet underfloor heating manifold maintenance",
    ],
  },
  {
    id: "gas-maintenance-compliance",
    title: "Gas Maintenance & Safety Compliance",
    badge: "Gas Safe Compliance",
    badgeTone: "amber",
    formValue: "Gas Maintenance / CP12",
    summary:
      "Statutory gas safety inspections, leak detection, and compliant pipework repairs for homeowners and landlords.",
    deliverables: [
      "Landlord Gas Safety Certificates (CP12)",
      "Gas pipework repairs, purging & tightness testing",
      "Emergency gas leak detection & isolation",
      "Hob, oven & gas fire appliance safety checks",
    ],
  },
  {
    id: "electrical-maintenance-testing",
    title: "Electrical Maintenance & Testing",
    badge: "NICEIC Electrical",
    badgeTone: "blue",
    formValue: "Electrical Maintenance / EICR",
    summary:
      "Certified electrical fault-finding, testing, and upgrades keeping domestic and commercial premises safe and compliant.",
    deliverables: [
      "Electrical Installation Condition Reports (EICR)",
      "18th Edition consumer unit (fuse board) upgrades",
      "Tripping circuit fault-finding & emergency repairs",
      "Emergency lighting, smoke alarms & socket circuits",
    ],
  },
  {
    id: "planned-reactive-maintenance",
    title: "Planned & Reactive Property Maintenance",
    badge: "Multi-Trade Contracts",
    badgeTone: "slate",
    formValue: "General Maintenance",
    summary:
      "End-to-end preventative maintenance programmes for homeowners, landlords, letting agents, and commercial premises.",
    deliverables: [
      "Combined CP12 + EICR + Boiler annual bundles",
      "Priority SLA response for letting agents & portfolios",
      "Void property safety checks & pre-tenancy sign-off",
      "Single point of contact for heating, gas & electrics",
    ],
  },
];

export const whyChoosePillars = [
  {
    title: "Multi-Trade Under One Roof",
    description:
      "Gas, central heating, hot water cylinders, and certified electrical engineers coordinated through one dedicated team—no juggling multiple contractors.",
    tag: "Gas + Heating + Electric",
  },
  {
    title: "Transparent Fixed-Rate Pricing",
    description:
      "Clear upfront call-out rates and itemised written quotations before work begins. No hidden surcharges or unexpected extras.",
    tag: "No Hidden Fees",
  },
  {
    title: "Certified & Vetted UK Engineers",
    description:
      "Every attending engineer is DBS-checked, Gas Safe or NICEIC accredited, and carries calibrated diagnostic equipment for first-visit fixes.",
    tag: "Fully Accredited",
  },
  {
    title: "Rapid Emergency Response",
    description:
      "24/7 emergency dispatch for no heating, no hot water, suspected gas leaks, or dangerous electrical faults across the UK.",
    tag: "24/7 Availability",
  },
];

export const bookingSteps = [
  {
    step: "01",
    title: "Request a Quote or Call",
    description:
      "Call our 24/7 UK dispatch line or submit your postcode and fault details online in under 60 seconds.",
  },
  {
    step: "02",
    title: "Fast Engineer Dispatch",
    description:
      "We assign the nearest qualified heating, gas, or electrical engineer with clear arrival updates.",
  },
  {
    step: "03",
    title: "Certified Diagnosis & Repair",
    description:
      "Full fault-finding, transparent pricing approval, and compliant repair or servicing using quality parts.",
  },
  {
    step: "04",
    title: "Digital Certificate & Guarantee",
    description:
      "Receive your digital CP12, EICR, or service record immediately, backed by our workmanship guarantee.",
  },
];

export const testimonials = [
  {
    name: "Martin & Claire Henderson",
    location: "Kingston upon Thames, Surrey (KT2)",
    serviceTag: "Worcester Bosch Combi Repair",
    rating: 5,
    quote:
      "Our Worcester Bosch Greenstar combi suffered a sudden pressure drop and F22 lock-out on a Sunday morning. The engineer arrived within 60 mins, diagnosed a failed expansion vessel and PRV, and had heating restored the same afternoon.",
  },
  {
    name: "Nadia Patel — Portfolio Landlord",
    location: "Wimbledon, Greater London (SW19)",
    serviceTag: "Landlord CP12 & EICR Bundle",
    rating: 5,
    quote:
      "We manage six period conversions across SW19 and Bromley (BR1). Having one Gas Safe and NICEIC team handle our annual CP12s, boiler servicing, and 5-year EICR inspections in a single coordinated visit saves days of chasing.",
  },
  {
    name: "Richard Gallagher",
    location: "Bromley, Kent (BR1)",
    serviceTag: "Megaflo Cylinder Servicing",
    rating: 5,
    quote:
      "Water was discharging continuously through the Megaflo tundish. Their G3-certified engineer recharged the internal air gap, replaced the faulty thermal control valve, and carried out a full unvented cylinder service.",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "How quickly can an engineer attend an emergency boiler or electrical fault?",
    answer:
      "We operate a 24/7 emergency call-out service 365 days a year. For urgent heating loss, hot water cylinder leaks, suspected gas escapes, or electrical power failures, we aim to dispatch a local certified engineer for same-day attendance—often within 1 to 3 hours depending on your UK postcode.",
  },
  {
    question: "Do you provide Landlord Gas Safety (CP12) and EICR certificates together?",
    answer:
      "Yes. Because we employ both Gas Safe registered heating engineers and NICEIC approved electricians under one roof, landlords and letting agents can book a combined CP12 Gas Safety Certificate, annual boiler service, and 5-year EICR electrical inspection in a single coordinated appointment with digital certificates issued promptly.",
  },
  {
    question: "Which boiler brands do you service and repair?",
    answer:
      "Our heating engineers service, repair, and install all major UK boiler manufacturers including Worcester Bosch, Vaillant, Ideal, Baxi, Viessmann, Glow-worm, Potterton, and Alpha. Our vans carry common diagnostic parts, seals, sensors, and valves to maximise first-visit repairs.",
  },
  {
    question: "Are your engineers qualified for unvented hot water cylinders?",
    answer:
      "Yes. Our engineers hold G3 unvented hot water qualifications, allowing us to safely install, service, and repair pressurised unvented cylinders (such as Megaflo, OSO, and Albion) as well as traditional vented copper cylinders, immersion heaters, and motorised zone valves.",
  },
  {
    question: "What areas of the UK do you cover?",
    answer:
      "We provide domestic and commercial boiler, heating, gas, and electrical maintenance across London, the South East, the Midlands, the North West, and major UK urban hubs. Enter your postcode in our booking form or call our dispatch desk for immediate local engineer availability.",
  },
  {
    question: "How does your pricing work—are there hidden call-out fees?",
    answer:
      "We operate with transparent, upfront pricing. Before any work begins, we confirm the call-out or diagnostic rate clearly, and once the fault is identified, you receive a fixed-price written quotation for any parts or further labour required—with no hidden fees.",
  },
  {
    question: "Do you offer ongoing maintenance contracts for landlords and commercial sites?",
    answer:
      "Yes. We provide tailored planned preventative maintenance (PPM) and reactive call-out programmes for landlords, letting agents, block managers, offices, and retail premises, including scheduled annual compliance renewals and priority emergency SLAs.",
  },
];

export const coverageRegions = [
  { region: "Greater London", postcodes: "Clapham (SW4), Wimbledon (SW19), Wandsworth (SW18) & all London Boroughs" },
  { region: "Surrey & Kent", postcodes: "Kingston (KT2), Guildford (GU1), Bromley (BR1), Sevenoaks (TN13)" },
  { region: "Hertfordshire & Home Counties", postcodes: "St Albans (AL1), Watford (WD17), Berkshire, Essex & Sussex" },
  { region: "Midlands & North West Hubs", postcodes: "Birmingham (B15), Manchester (M20), Leeds & Commercial Portfolios" },
];
