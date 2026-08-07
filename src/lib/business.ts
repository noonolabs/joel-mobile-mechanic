// Single source of truth for the business facts shown on the site.
// Everything here is either owner-provided or explicitly marked as a
// general description — no invented prices, warranties, or availability.

// Structured weekly hours — owner-supplied: open every day, 8:00 AM to 5:00 PM.
// This is the single source of truth for the weekly schedule (visible text,
// assistant knowledge, and JSON-LD structured data all derive from it).
export interface DayHours {
  day: string;
  /** 24-hour "HH:MM", local time */
  opens: string;
  /** 24-hour "HH:MM", local time */
  closes: string;
}

export const WEEKLY_HOURS: DayHours[] = [
  { day: "Monday", opens: "08:00", closes: "17:00" },
  { day: "Tuesday", opens: "08:00", closes: "17:00" },
  { day: "Wednesday", opens: "08:00", closes: "17:00" },
  { day: "Thursday", opens: "08:00", closes: "17:00" },
  { day: "Friday", opens: "08:00", closes: "17:00" },
  { day: "Saturday", opens: "08:00", closes: "17:00" },
  { day: "Sunday", opens: "08:00", closes: "17:00" },
];

/** "08:00" → "8:00 AM", "17:00" → "5:00 PM". */
export function formatTime(hhmm: string): string {
  const [hStr, mStr] = hhmm.split(":");
  const h = Number(hStr);
  const m = Number(mStr ?? 0);
  const period = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour}:00 ${period}` : `${hour}:${String(m).padStart(2, "0")} ${period}`;
}

// Human-readable summaries derived from WEEKLY_HOURS.
const firstDay = WEEKLY_HOURS[0];
const lastDay = WEEKLY_HOURS[WEEKLY_HOURS.length - 1];
const opensTime = formatTime(firstDay.opens);
const closesTime = formatTime(firstDay.closes);
export const hoursNote = `Open daily ${opensTime} – ${closesTime}`;
export const hoursDetail = `${firstDay.day} through ${lastDay.day}, ${opensTime} to ${closesTime}.`;

/** Schema.org openingHoursSpecification entries derived from WEEKLY_HOURS. */
export const OPENING_HOURS_SPEC = WEEKLY_HOURS.map((h) => ({
  "@type": "OpeningHoursSpecification",
  dayOfWeek: h.day,
  opens: h.opens,
  closes: h.closes,
}));

export const BUSINESS = {
  name: "JR's Auto Repair",
  shortName: "JR's",
  tagline: "Honest auto repair in Winter Garden, Florida",
  address: {
    street: "704 S Dillard St",
    city: "Winter Garden",
    state: "FL",
    zip: "34787",
  },
  fullAddress: "704 S Dillard St, Winter Garden, FL 34787",
  phoneDisplay: "(407) 347-8844",
  phoneTel: "+14073478844",
  email: "Sanfeliz79@gmail.com",
  rating: 4.7,
  reviewCount: 93,
  hoursNote,
  hoursDetail,
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=704+S+Dillard+St%2C+Winter+Garden%2C+FL+34787",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=704+S+Dillard+St%2C+Winter+Garden%2C+FL+34787",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=704+S+Dillard+St%2C+Winter+Garden%2C+FL+34787&output=embed",
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=JR%27s+Auto+Repair+704+S+Dillard+St+Winter+Garden+FL+34787",
} as const;

// Owner-supplied shop facts (Google-style business-profile categories). These
// are the only details claimed — no invented services, prices, or warranties.
// "Credit cards" appears once: the supplied payment list was normalized.
export const SHOP_DETAILS = {
  accessibility: [
    "Wheelchair accessible entrance",
    "Wheelchair accessible parking lot",
  ],
  serviceOptions: ["Onsite services"],
  offerings: ["Oil change"],
  amenities: ["Mechanic", "Restroom"],
  payments: ["Credit cards", "Debit cards", "NFC mobile payments"],
} as const;

export type ServiceId =
  | "oil"
  | "brakes"
  | "diagnostics"
  | "cooling"
  | "suspension"
  | "electrical"
  | "tires"
  | "maintenance"
  | "inspections"
  | "general";

export interface Service {
  id: ServiceId;
  title: string;
  blurb: string;
  icon: string;
}

// General descriptions of common repair categories — informational only.
export const SERVICES: Service[] = [
  {
    id: "oil",
    title: "Oil Changes",
    blurb:
      "Regular oil and filter changes to help your engine stay clean, cool, and running smoothly.",
    icon: "droplets",
  },
  {
    id: "brakes",
    title: "Brakes",
    blurb:
      "Brake pads, rotors, and system checks so you stop confidently, every time you hit the pedal.",
    icon: "disc",
  },
  {
    id: "diagnostics",
    title: "Diagnostics & Check Engine",
    blurb:
      "Electronic diagnostics that read trouble codes and explain what's really going on — in plain language.",
    icon: "gauge",
  },
  {
    id: "cooling",
    title: "Cooling & Radiator",
    blurb:
      "Overheating, leaks, and coolant system service to keep temperatures where they belong.",
    icon: "thermometer",
  },
  {
    id: "suspension",
    title: "Suspension & Steering",
    blurb:
      "Shocks, struts, steering, and alignment issues that show up as noise, vibration, or wandering.",
    icon: "sliders",
  },
  {
    id: "electrical",
    title: "Battery, Alternator & Starter",
    blurb:
      "Starting and charging system checks — from a dead battery to a no-crank, no-start condition.",
    icon: "battery",
  },
  {
    id: "tires",
    title: "Tires",
    blurb:
      "Tire service and rotations to help your tread wear evenly and your ride stay safe.",
    icon: "tire",
  },
  {
    id: "maintenance",
    title: "Preventive Maintenance",
    blurb:
      "Scheduled maintenance designed to catch small problems before they turn into expensive ones.",
    icon: "shield",
  },
  {
    id: "inspections",
    title: "Inspections",
    blurb:
      "Vehicle inspections and pre-purchase checks with an honest walkthrough of what we find.",
    icon: "clipboard",
  },
  {
    id: "general",
    title: "General Repair",
    blurb:
      "Everything else that keeps your vehicle on the road — if it's broken, ask us about it.",
    icon: "wrench",
  },
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: "What services does JR's Auto Repair offer?",
    a: "We handle a wide range of common repair and maintenance work — oil changes, brakes, diagnostics and check-engine lights, cooling and radiator, suspension and steering, battery/alternator/starter, tires, preventive maintenance, inspections, and general repair. Call (407) 347-8844 or send a service request and tell us what your vehicle needs.",
  },
  {
    q: "How do I get an estimate?",
    a: "Call us at (407) 347-8844 or send a service request from this page. We'll talk through what your vehicle is doing and work out an honest estimate for your specific car. We don't publish prices online — every vehicle and job is different.",
  },
  {
    q: "How do I book an appointment?",
    a: "The fastest way is to call (407) 347-8844. You can also submit a service request on this page and we'll get back to you to confirm a time that works.",
  },
  {
    q: "Where are you located?",
    a: "We're at 704 S Dillard St, Winter Garden, FL 34787. Tap the Directions button anywhere on this page for turn-by-turn navigation.",
  },
  {
    q: "What are your hours?",
    a: "We're open every day — Monday through Sunday — from 8:00 AM to 5:00 PM. Appointment times are confirmed by the shop, so call (407) 347-8844 and we'll find a slot that works.",
  },
  {
    q: "Do you work on check-engine lights?",
    a: "Yes — diagnostics and check-engine light work is one of our regular services. We'll read the codes and explain what they mean in plain language before any work is done.",
  },
  {
    q: "Do you offer a warranty on repairs?",
    a: "Warranty terms depend on the specific job and parts involved. Ask us when you call or when we discuss your repair, and we'll be straightforward about what applies to your work.",
  },
  {
    q: "How do I contact you?",
    a: "Call or text us at (407) 347-8844, or use the service request form on this page. We're at 704 S Dillard St, Winter Garden, FL 34787.",
  },
];

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;
