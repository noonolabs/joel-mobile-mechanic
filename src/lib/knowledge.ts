import { BUSINESS, SERVICES } from "./business";

// Local knowledge base used by both JR AI (chat) and the Voice Assistant.
// Answers are deliberately honest: informational guidance only, never
// fabricated prices, availability, or confirmed appointments.

export interface KbTopic {
  id: string;
  keywords: string[];
  answer: string;
  /** Optional extra actions to surface under the reply. */
  actions?: { label: string; href: string }[];
}

const serviceList = SERVICES.map((s) => s.title.toLowerCase()).join(", ");

export const KB: KbTopic[] = [
  {
    id: "welcome",
    keywords: ["hi", "hello", "hey", "good morning", "good afternoon", "howdy", "yo"],
    answer: `Hi there! I'm JR AI, the assistant for ${BUSINESS.name} in Winter Garden, FL. I can help with services, hours, directions, and getting in touch. What do you need?`,
    actions: [
      { label: "Call us", href: `tel:${BUSINESS.phoneTel}` },
      { label: "Request service", href: "#contact" },
    ],
  },
  {
    id: "services",
    keywords: [
      "service",
      "services",
      "offer",
      "what do you do",
      "repair",
      "fix",
      "work on",
      "do you do",
      "provide",
    ],
    answer: `We handle: ${serviceList}. This is a general guide, not a price list — call us at ${BUSINESS.phoneDisplay} or send a service request and we'll talk about your vehicle specifically.`,
    actions: [
      { label: "See services", href: "#services" },
      { label: "Request service", href: "#contact" },
    ],
  },
  {
    id: "hours",
    keywords: ["hour", "hours", "open", "close", "closing", "closes", "time", "when are you", "today"],
    answer: `We're open every day — Monday through Sunday — from 8:00 AM to 5:00 PM. Appointment availability is confirmed by the shop, so call ${BUSINESS.phoneDisplay} and we'll find a time that works.`,
    actions: [{ label: "Call us", href: `tel:${BUSINESS.phoneTel}` }],
  },
  {
    id: "location",
    keywords: [
      "where",
      "location",
      "located",
      "address",
      "find you",
      "find us",
      "directions",
      "get there",
      "drive",
      "map",
      "winter garden",
      "dillard",
    ],
    answer: `We're at ${BUSINESS.fullAddress}. Tap "Get directions" and it'll open turn-by-turn navigation for you.`,
    actions: [{ label: "Get directions", href: BUSINESS.directionsUrl }],
  },
  {
    id: "contact",
    keywords: ["call", "phone", "number", "contact", "reach", "text", "talk", "speak", "email"],
    answer: `The best way to reach us is by phone at ${BUSINESS.phoneDisplay}. You can also send a service request from this page and we'll get back to you.`,
    actions: [
      { label: "Call now", href: `tel:${BUSINESS.phoneTel}` },
      { label: "Request service", href: "#contact" },
    ],
  },
  {
    id: "price",
    keywords: [
      "price",
      "prices",
      "cost",
      "how much",
      "quote",
      "estimate",
      "expensive",
      "cheap",
      "rate",
      "charges",
    ],
    answer: `We don't list prices online because every vehicle and job is different. Call ${BUSINESS.phoneDisplay} or send a service request and we'll give you an honest estimate for your car before any work is done.`,
    actions: [
      { label: "Call for estimate", href: `tel:${BUSINESS.phoneTel}` },
      { label: "Request service", href: "#contact" },
    ],
  },
  {
    id: "appointment",
    keywords: [
      "appointment",
      "book",
      "booking",
      "schedule",
      "reserve",
      "slot",
      "available",
      "availability",
      "come in",
      "bring in",
      "visit",
    ],
    answer: `Call ${BUSINESS.phoneDisplay} to book a time that works for you. You can also submit a service request on this page and we'll confirm details when we get back to you.`,
    actions: [
      { label: "Call to book", href: `tel:${BUSINESS.phoneTel}` },
      { label: "Request service", href: "#contact" },
    ],
  },
  {
    id: "oil",
    keywords: ["oil", "oil change", "lube"],
    answer: `Yes, oil changes are one of our regular services. Call ${BUSINESS.phoneDisplay} or request service and we'll confirm what your vehicle needs.`,
    actions: [{ label: "Request service", href: "#contact" }],
  },
  {
    id: "brakes",
    keywords: ["brake", "brakes", "braking", "squeak", "grind", "rotor", "pad"],
    answer: `Yes, we do brake work — pads, rotors, and full brake system checks. If your brakes are squeaking or grinding, call ${BUSINESS.phoneDisplay} and we'll take a look.`,
    actions: [{ label: "Request service", href: "#contact" }],
  },
  {
    id: "diagnostics",
    keywords: [
      "diagnostic",
      "check engine",
      "engine light",
      "code",
      "codes",
      "scan",
      "scanner",
      "warning light",
      "check light",
    ],
    answer: `Yes, we run diagnostics and check-engine code scans, and we'll explain what the codes mean in plain language before any work starts. Call ${BUSINESS.phoneDisplay} to set it up.`,
    actions: [{ label: "Request service", href: "#contact" }],
  },
  {
    id: "cooling",
    keywords: ["overheat", "overheating", "coolant", "radiator", "cooling", "hot", "temperature", "leak", "leaking"],
    answer: `Yes — we handle cooling system and radiator work, including overheating issues and coolant leaks. Call ${BUSINESS.phoneDisplay} and describe what's happening.`,
    actions: [{ label: "Request service", href: "#contact" }],
  },
  {
    id: "suspension",
    keywords: ["suspension", "steering", "shock", "struts", "align", "alignment", "vibration", "wobble", "rattle", "noise"],
    answer: `Yes, we work on suspension and steering — shocks, struts, steering issues, and the noises and vibrations they cause. Call ${BUSINESS.phoneDisplay} and we'll figure it out.`,
    actions: [{ label: "Request service", href: "#contact" }],
  },
  {
    id: "battery",
    keywords: ["battery", "alternator", "starter", "crank", "no start", "jump", "dead", "electrical"],
    answer: `Yes — batteries, alternators, starters, and no-start conditions are all in our wheelhouse. Call ${BUSINESS.phoneDisplay} and describe the symptom.`,
    actions: [{ label: "Request service", href: "#contact" }],
  },
  {
    id: "tires",
    keywords: ["tire", "tires", "tyre", "tyres", "rotation", "rotate", "tread", "flat"],
    answer: `Yes, we offer tire service and rotations. Call ${BUSINESS.phoneDisplay} or request service and we'll help with what you need.`,
    actions: [{ label: "Request service", href: "#contact" }],
  },
  {
    id: "maintenance",
    keywords: ["maintenance", "preventive", "preventative", "tune", "tune up", "checkup", "check up", "schedule"],
    answer: `Yes, preventive maintenance is one of our specialties — catching small problems before they get expensive. Call ${BUSINESS.phoneDisplay} and we'll recommend what makes sense for your vehicle.`,
    actions: [{ label: "Request service", href: "#contact" }],
  },
  {
    id: "inspections",
    keywords: ["inspection", "inspections", "pre purchase", "pre-purchase", "buying", "used car", "check over"],
    answer: `Yes, we do vehicle inspections. We'll walk you through what we find, honestly. Call ${BUSINESS.phoneDisplay} to arrange one.`,
    actions: [{ label: "Request service", href: "#contact" }],
  },
  {
    id: "reviews",
    keywords: ["review", "reviews", "rating", "rated", "stars", "google", "reputation", "reliable", "trust"],
    answer: `We're rated ${BUSINESS.rating} out of 5 from ${BUSINESS.reviewCount} Google reviews. You can read them on Google, or better yet — stop by and judge for yourself.`,
    actions: [{ label: "Read Google reviews", href: BUSINESS.googleReviewsUrl }],
  },
  {
    id: "warranty",
    keywords: ["warranty", "guarantee", "guaranteed", "covered", "coverage"],
    answer: `Warranty terms depend on the specific job and the parts involved, so I won't guess at them here. Ask us when you call about your repair and we'll be straight with you about what applies.`,
    actions: [{ label: "Call us", href: `tel:${BUSINESS.phoneTel}` }],
  },
  {
    id: "shop-details",
    keywords: [
      "wheelchair",
      "accessible",
      "accessibility",
      "handicap",
      "entrance",
      "parking",
      "restroom",
      "bathroom",
      "amenities",
      "mechanic",
      "onsite",
      "on site",
      "accept",
      "accepted",
      "credit card",
      "debit",
      "nfc",
      "mobile payment",
      "pay",
      "payment",
    ],
    answer: `Here's what to expect at the shop: a wheelchair accessible entrance, wheelchair accessible parking, onsite services, oil changes, a mechanic on site, and a restroom. We accept credit cards, debit cards, and NFC mobile payments. Call ${BUSINESS.phoneDisplay} to confirm anything before you visit.`,
    actions: [{ label: "Call us", href: `tel:${BUSINESS.phoneTel}` }],
  },
  {
    id: "who",
    keywords: ["who are you", "what are you", "are you a robot", "are you ai", "real person", "human", "jr ai", "assistant"],
    answer: `I'm JR AI — the website assistant for ${BUSINESS.name}. I work from a built-in knowledge base about the shop, so I can answer common questions fast. For anything specific, call ${BUSINESS.phoneDisplay} and you'll get a real person.`,
    actions: [{ label: "Call us", href: `tel:${BUSINESS.phoneTel}` }],
  },
  {
    id: "thanks",
    keywords: ["thank", "thanks", "appreciate", "great", "awesome", "cool", "perfect", "helpful"],
    answer: `You're welcome! Anything else I can help with — or call ${BUSINESS.phoneDisplay} when you're ready to talk to the team.`,
  },
  {
    id: "bye",
    keywords: ["bye", "goodbye", "see you", "later", "cya"],
    answer: `Thanks for stopping by! When you're ready, call ${BUSINESS.phoneDisplay} or send a service request and we'll take care of you.`,
  },
];

export const FALLBACK_ANSWER = `I'm not sure about that one yet — I work from a local knowledge base, so I know the basics about ${BUSINESS.name} but I can't answer everything. The fastest way to get a real answer is to call ${BUSINESS.phoneDisplay} or send a service request and the team will get back to you.`;

export interface KbResult {
  topic: KbTopic | null;
  score: number;
}

/** Simple keyword scoring over the knowledge base. */
export function matchKnowledge(input: string): KbResult {
  const text = ` ${input.toLowerCase().replace(/[^a-z0-9\s'-]/g, " ")} `;
  let best: KbTopic | null = null;
  let bestScore = 0;

  for (const topic of KB) {
    let score = 0;
    for (const kw of topic.keywords) {
      const needle = kw.toLowerCase();
      if (text.includes(` ${needle} `) || text.includes(` ${needle}s `)) {
        // Longer, more specific keywords weigh more.
        score += Math.min(needle.length, 12);
      }
    }
    // "no" / "not" before a keyword should suppress that topic.
    if (score > 0 && /\b(no|not|don't|dont|never)\s+(?:a |an )?/.test(text)) {
      // Keep it simple: only suppress if the negating word directly precedes.
      const negated = new RegExp(`\\b(no|not|don't|dont|never)\\s+(?:a |an )?${topic.keywords[0]}\\b`);
      if (negated.test(text)) score = 0;
    }
    if (score > bestScore) {
      bestScore = score;
      best = topic;
    }
  }

  return { topic: best, score: bestScore };
}

const MIN_SCORE = 3;

export function answerFor(rawInput: string): KbTopic {
  const { topic, score } = matchKnowledge(rawInput);
  if (topic && score >= MIN_SCORE) return topic;
  return { id: "fallback", keywords: [], answer: FALLBACK_ANSWER };
}

/** Suggested prompt chips shown at the top of JR AI. */
export const SUGGESTED_PROMPTS = [
  "What services do you offer?",
  "How do I get an estimate?",
  "What are your hours?",
  "How do I get to you?",
];
