import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { useState, useEffect, useRef, Fragment as Fragment$1 } from "react";
const PHONE_DISPLAY = "(407) 508-1801";
const PHONE_TEL = "tel:+14075081801";
const PHONE_SMS = "sms:+14075081801";
const ADDRESS_LINE = "78 Venus Dr, Kissimmee, FL 34746";
const MAPS_DIRECTIONS = "https://www.google.com/maps/dir/?api=1&destination=78+Venus+Dr%2C+Kissimmee%2C+FL+34746";
const MAPS_BUSINESS = "https://www.google.com/maps/search/?api=1&query=Joel+Mobile+Mechanic%2C+78+Venus+Dr%2C+Kissimmee%2C+FL+34746";
const MAPS_EMBED = "https://maps.google.com/maps?q=78%20Venus%20Dr%2C%20Kissimmee%2C%20FL%2034746&t=&z=13&ie=UTF8&iwloc=&output=embed";
const REVIEWS_URL = "https://www.google.com/maps/search/?api=1&query=Joel+Mobile+Mechanic+Kissimmee+FL";
const RATING = "4.6";
const REVIEW_COUNT = "161";
const smsLink = (body) => `sms:+14075081801?&body=${encodeURIComponent(body)}`;
const PATHS = {
  phone: /* @__PURE__ */ jsx("path", { d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" }),
  sms: /* @__PURE__ */ jsx("path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" }),
  star: /* @__PURE__ */ jsx("path", { d: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" }),
  pin: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" }),
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "10", r: "3" })
  ] }),
  navigation: /* @__PURE__ */ jsx("path", { d: "m3 11 19-9-9 19-2-8-8-2z" }),
  wrench: /* @__PURE__ */ jsx("path", { d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" }),
  arrowRight: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M5 12h14" }),
    /* @__PURE__ */ jsx("path", { d: "m12 5 7 7-7 7" })
  ] }),
  menu: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M4 6h16" }),
    /* @__PURE__ */ jsx("path", { d: "M4 12h16" }),
    /* @__PURE__ */ jsx("path", { d: "M4 18h16" })
  ] }),
  x: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M18 6 6 18" }),
    /* @__PURE__ */ jsx("path", { d: "m6 6 12 12" })
  ] }),
  send: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "m22 2-7 20-4-9-9-4z" }),
    /* @__PURE__ */ jsx("path", { d: "M22 2 11 13" })
  ] }),
  check: /* @__PURE__ */ jsx("path", { d: "M20 6 9 17l-5-5" }),
  chevronDown: /* @__PURE__ */ jsx("path", { d: "m6 9 6 6 6-6" }),
  car: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" }),
    /* @__PURE__ */ jsx("circle", { cx: "7", cy: "17", r: "2" }),
    /* @__PURE__ */ jsx("path", { d: "M9 17h6" }),
    /* @__PURE__ */ jsx("circle", { cx: "17", cy: "17", r: "2" })
  ] }),
  alert: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M12 16h.01" }),
    /* @__PURE__ */ jsx("path", { d: "M12 8v4" }),
    /* @__PURE__ */ jsx("path", { d: "M10.3 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.7 3.86a2 2 0 0 0-3.4 0z" })
  ] }),
  clock: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ jsx("path", { d: "M12 6v6l4 2" })
  ] }),
  shield: /* @__PURE__ */ jsx("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" }),
  home: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }),
    /* @__PURE__ */ jsx("path", { d: "M9 22V12h6v10" })
  ] }),
  thumbsUp: /* @__PURE__ */ jsx("path", { d: "M7 10v12M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" }),
  camera: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" }),
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "13", r: "3" })
  ] }),
  info: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ jsx("path", { d: "M12 16v-4" }),
    /* @__PURE__ */ jsx("path", { d: "M12 8h.01" })
  ] }),
  chat: /* @__PURE__ */ jsx("path", { d: "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" }),
  route: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("circle", { cx: "6", cy: "19", r: "3" }),
    /* @__PURE__ */ jsx("path", { d: "M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" }),
    /* @__PURE__ */ jsx("circle", { cx: "18", cy: "5", r: "3" })
  ] }),
  pulse: /* @__PURE__ */ jsx("path", { d: "M22 12h-4l-3 9L9 3l-3 9H2" }),
  battery: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("rect", { x: "2", y: "7", width: "16", height: "10", rx: "2" }),
    /* @__PURE__ */ jsx("path", { d: "M22 11v2" }),
    /* @__PURE__ */ jsx("path", { d: "M6 11v2" }),
    /* @__PURE__ */ jsx("path", { d: "M10 11v2" }),
    /* @__PURE__ */ jsx("path", { d: "M14 11v2" })
  ] }),
  zap: /* @__PURE__ */ jsx("path", { d: "M13 2 3 14h9l-1 8 10-12h-9l1-8z" }),
  disc: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "6" }),
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "2" })
  ] }),
  droplet: /* @__PURE__ */ jsx("path", { d: "M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" }),
  rotate: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M21 12a9 9 0 1 1-2.64-6.36" }),
    /* @__PURE__ */ jsx("path", { d: "M21 3v6h-6" })
  ] }),
  thermometer: /* @__PURE__ */ jsx("path", { d: "M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" }),
  snow: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M12 2v20" }),
    /* @__PURE__ */ jsx("path", { d: "M4.2 6.5l15.6 11" }),
    /* @__PURE__ */ jsx("path", { d: "M4.2 17.5l15.6-11" }),
    /* @__PURE__ */ jsx("path", { d: "M12 2 9.5 4.5" }),
    /* @__PURE__ */ jsx("path", { d: "M12 2l2.5 2.5" }),
    /* @__PURE__ */ jsx("path", { d: "M12 22l-2.5-2.5" }),
    /* @__PURE__ */ jsx("path", { d: "M12 22l2.5-2.5" })
  ] }),
  sparkles: /* @__PURE__ */ jsx("path", { d: "M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4L12 3z" }),
  moveVertical: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M8 18l4 4 4-4" }),
    /* @__PURE__ */ jsx("path", { d: "M8 6l4-4 4 4" }),
    /* @__PURE__ */ jsx("path", { d: "M12 2v20" })
  ] }),
  fuel: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M3 22h12" }),
    /* @__PURE__ */ jsx("path", { d: "M14 22V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v17" }),
    /* @__PURE__ */ jsx("path", { d: "M3 9h11" }),
    /* @__PURE__ */ jsx("path", { d: "M14 13h3a2 2 0 0 1 2 2v3a1.5 1.5 0 0 0 3 0V9l-3-3" })
  ] }),
  search: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("circle", { cx: "11", cy: "11", r: "8" }),
    /* @__PURE__ */ jsx("path", { d: "m21 21-4.3-4.3" })
  ] }),
  mic: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" }),
    /* @__PURE__ */ jsx("path", { d: "M19 10v2a7 7 0 0 1-14 0v-2" }),
    /* @__PURE__ */ jsx("path", { d: "M12 19v3" })
  ] }),
  volume2: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5z" }),
    /* @__PURE__ */ jsx("path", { d: "M16 9a5 5 0 0 1 0 6" }),
    /* @__PURE__ */ jsx("path", { d: "M19.4 18.4a9 9 0 0 0 0-12.7" })
  ] })
};
function Icon({
  name,
  className = "h-5 w-5"
}) {
  return /* @__PURE__ */ jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", className, "aria-hidden": "true", children: PATHS[name] });
}
function StarIcon({
  className = "h-5 w-5",
  half = false
}) {
  return /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 24 24", className, "aria-hidden": "true", children: [
    /* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsxs("linearGradient", { id: "half-star-grad", x1: "0", y1: "0", x2: "1", y2: "0", children: [
      /* @__PURE__ */ jsx("stop", { offset: "50%", stopColor: "currentColor" }),
      /* @__PURE__ */ jsx("stop", { offset: "50%", stopColor: "rgba(255,255,255,0.18)" })
    ] }) }),
    /* @__PURE__ */ jsx("path", { fill: half ? "url(#half-star-grad)" : "currentColor", d: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" })
  ] });
}
function RatingRow({
  className = "h-5 w-5"
}) {
  return /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-0.5 text-gold-400", "aria-hidden": "true", children: [
    /* @__PURE__ */ jsx(StarIcon, { className }),
    /* @__PURE__ */ jsx(StarIcon, { className }),
    /* @__PURE__ */ jsx(StarIcon, { className }),
    /* @__PURE__ */ jsx(StarIcon, { className }),
    /* @__PURE__ */ jsx(StarIcon, { className, half: true })
  ] });
}
const SERVICES = [{
  id: "brakes",
  icon: "disc",
  title: "Brake Work",
  blurb: "Brake pads, rotors, calipers, and electronic parking-brake-related work."
}, {
  id: "starter",
  icon: "zap",
  title: "Starter Replacement/Repair",
  blurb: "Replacement or repair of a failing starter."
}, {
  id: "alternator",
  icon: "battery",
  title: "Alternator Work",
  blurb: "Alternator replacement for your vehicle."
}, {
  id: "electrical",
  icon: "alert",
  title: "Electrical Troubleshooting/Repair",
  blurb: "Troubleshooting and repair of electrical problems — including ones that have persisted for months."
}, {
  id: "diagnostics",
  icon: "search",
  title: "Diagnostics/Troubleshooting",
  blurb: "Troubleshooting and diagnosis — including diagnostic checks before the trip and after repairs."
}, {
  id: "spark-plugs",
  icon: "sparkles",
  title: "Spark Plugs",
  blurb: "Spark plug replacement and related service."
}, {
  id: "mobile-service",
  icon: "car",
  title: "Mobile Mechanic Service",
  blurb: "Coming to your vehicle — service performed wherever your vehicle is parked."
}, {
  id: "other",
  icon: "wrench",
  title: "Other",
  blurb: "Not in the list above? Tell Joel what your vehicle needs."
}];
const STEPS = [{
  icon: "phone",
  title: "Reach out",
  text: "Call, text, or request an estimate. Tell Joel what's going on with your vehicle."
}, {
  icon: "sms",
  title: "Describe the issue",
  text: "Share the symptoms, your vehicle's year / make / model, and where it's parked."
}, {
  icon: "route",
  title: "Joel comes to you",
  text: "Joel heads to your location in the Kissimmee area with the tools needed for the job."
}, {
  icon: "wrench",
  title: "Diagnose & fix on site",
  text: "Common repairs are diagnosed and completed right where your vehicle sits."
}, {
  icon: "check",
  title: "Back on the road",
  text: "You're driving again — without a tow, without a trip to the shop."
}];
const WHY = [{
  icon: "wrench",
  title: "Professional service",
  text: "Professional-grade mobile auto repair brought to your driveway — done right, on site."
}, {
  icon: "home",
  title: "Convenient by design",
  text: "No towing, no waiting rooms, no sitting at a shop. We come to where your vehicle is."
}, {
  icon: "clock",
  title: "One call away",
  text: "Call or text (407) 508-1801. Fast to reach, easy to talk to, straight answers."
}, {
  icon: "thumbsUp",
  title: "Trusted locally",
  text: `Rated ${RATING} on Google from ${REVIEW_COUNT} reviews — a Kissimmee mobile mechanic neighbors rely on.`
}];
const NAV_LINKS = [{
  href: "#services",
  label: "Services"
}, {
  href: "#how-it-works",
  label: "How It Works"
}, {
  href: "#why-joel",
  label: "Why Joel"
}, {
  href: "#reviews",
  label: "Reviews"
}, {
  href: "#service-area",
  label: "Service Area"
}, {
  href: "#estimate",
  label: "Estimate"
}];
const CHAT_OPENING = {
  role: "bot",
  text: "Hi, I'm Joel's site assistant. I can tell you about services, how mobile repair works, and how to get in touch. What do you need?"
};
const CHAT_RULES = [{
  keys: ["hello", " hi", "hey", "howdy", "good morning", "good afternoon", "good evening"],
  reply: "Hi there! I'm Joel's site assistant. Ask me about services, how mobile repair works, or how to get in touch. For quick answers, call or text Joel at (407) 508-1801."
}, {
  keys: ["price", "pricing", "cost", "how much", "quote", "estimate", "cheap", "expensive", "rate"],
  reply: "Joel provides estimates based on your vehicle and the work it needs, so there's no one-size-fits-all price to quote here. The fastest way to get an accurate estimate is to request one — use the estimate form on this page, or call/text Joel at (407) 508-1801."
}, {
  keys: ["how it works", "how does it work", "process", "steps", "step", "how do i", "how do you", "procedure"],
  reply: "It's simple: 1) Reach out — call, text, or request an estimate. 2) Describe the issue and your vehicle. 3) Joel comes to your location in the Kissimmee area. 4) He diagnoses and fixes it on site. 5) You're back on the road. No towing, no shop wait."
}, {
  keys: ["brake", "oil", "battery", "starter", "alternator", "ac ", "a/c", "air conditioning", "coolant", "radiator", "thermostat", "belt", "hose", "spark", "ignition", "suspension", "steering", "shock", "strut", "fuel", "pump", "diagnostic", "check engine", "inspection", "service"],
  reply: "Joel's services are: brake work, starter replacement/repair, alternator work, electrical troubleshooting/repair, diagnostics and troubleshooting, spark plugs, and mobile mechanic service — plus Other if your issue isn't in that list. Which one do you need? You can also tap 'Request this service' on any card in the Services section, or use the estimate form."
}, {
  keys: ["area", "serve", "kissimmee", "near me", "coverage", "radius", "distance"],
  reply: "Joel Mobile Mechanic provides mobile auto repair in the Kissimmee, Florida area. To confirm service for your exact location, call or text Joel at (407) 508-1801."
}, {
  keys: ["where", "location", "address", "come to", "drive", "base", "headquarters"],
  reply: `Joel is based at ${ADDRESS_LINE} and comes to your vehicle for mobile service. Tap "Directions" on this page to open the address in Google Maps.`
}, {
  keys: ["available", "availability", "today", "tomorrow", "when", "hours", "open", "closed", "appointment", "schedule", "book"],
  reply: "I can't confirm live availability from this website. Call or text Joel at (407) 508-1801 — he'll let you know when he can get to you."
}, {
  keys: ["tow", "towing", "haul"],
  reply: "No towing needed — that's the whole point of mobile service. Joel comes to your vehicle and handles the work where it's parked."
}, {
  keys: ["review", "rating", "rate", "star", "reputation"],
  reply: `Joel Mobile Mechanic holds a ${RATING}-star rating on Google from ${REVIEW_COUNT} reviews. You can read them from the Reviews section on this page.`
}, {
  keys: ["warranty", "guarantee", "guaranteed", "insurance", "licensed", "certified", "bonded"],
  reply: "For warranty, guarantee, licensing, or certification details, call or text Joel directly at (407) 508-1801 — he'll give you the straight answer."
}, {
  keys: ["contact", "call", "phone", "number", "text", "sms", "email", "reach", "talk", "speak"],
  reply: `You can reach Joel by phone or text at (407) 508-1801, or use the estimate form on this page. Tap "Call" or "Text" on the floating menu any time.`
}, {
  keys: ["thanks", "thank you", "appreciate", "helpful"],
  reply: "You're welcome! Anything else? And when you're ready, tap Call or Text — Joel's line is (407) 508-1801."
}];
const CHAT_FALLBACK = "I'm not completely sure about that. The best option is to call Joel directly at (407) 508-1801.";
const HUMAN_KEYS = ["real person", "speak to anyone", "speak with anyone", "talk to anyone", "talk with anyone", "real human", "human", "representative", "talk to joel", "talk with joel", "speak to joel", "speak with joel", "call someone", "call a person", "talk to someone", "speak to someone"];
const HUMAN_REPLY = "This is an automated website assistant, not a live agent — I can't connect you to anyone. If you want to speak with a real person, call Joel directly at (407) 508-1801.";
function chatAnswer(question) {
  const t = question.toLowerCase();
  for (const rule of CHAT_RULES) {
    if (rule.keys.some((k) => t.includes(k))) return rule.reply;
  }
  return CHAT_FALLBACK;
}
function answerFor(question) {
  const t = question.toLowerCase();
  if (HUMAN_KEYS.some((k) => t.includes(k))) {
    return {
      text: HUMAN_REPLY,
      escalation: true
    };
  }
  return {
    text: chatAnswer(question),
    escalation: false
  };
}
function getSpeechRecognition() {
  if (typeof window === "undefined") return null;
  const w = window;
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}
function getSpeechSynth() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  return window.speechSynthesis;
}
function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".reveal"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in-view"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      }
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
const revealDelay = (i) => ({
  transitionDelay: `${i * 70}ms`
});
function SectionHeading({
  eyebrow,
  title,
  sub,
  center = false
}) {
  return /* @__PURE__ */ jsxs("div", { className: `reveal mb-12 max-w-2xl ${center ? "mx-auto text-center" : ""}`, children: [
    /* @__PURE__ */ jsxs("p", { className: `eyebrow ${center ? "justify-center" : ""}`, children: [
      /* @__PURE__ */ jsx("span", { "aria-hidden": "true", className: "h-px w-6 bg-ember-500" }),
      eyebrow,
      center && /* @__PURE__ */ jsx("span", { "aria-hidden": "true", className: "h-px w-6 bg-ember-500" })
    ] }),
    /* @__PURE__ */ jsx("h2", { className: "h2-display mt-3", children: title }),
    sub && /* @__PURE__ */ jsx("p", { className: "mt-4 text-graphite-300", children: sub })
  ] });
}
function Header({
  mobileOpen,
  setMobileOpen,
  scrolled
}) {
  return /* @__PURE__ */ jsxs("header", { className: `sticky top-0 z-50 transition-all duration-300 ${scrolled || mobileOpen ? "border-b border-graphite-800 bg-graphite-950/90 shadow-lg shadow-black/30 backdrop-blur" : "border-b border-transparent bg-gradient-to-b from-graphite-950/80 to-transparent"}`, children: [
    /* @__PURE__ */ jsxs("div", { className: "container-x flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]", children: [
      /* @__PURE__ */ jsxs("a", { href: "#top", className: "flex items-center gap-2.5", "aria-label": "Joel Mobile Mechanic — home", children: [
        /* @__PURE__ */ jsx("span", { className: "flex h-9 w-9 items-center justify-center rounded-md bg-ember-500 text-white shadow-md shadow-ember-600/30", children: /* @__PURE__ */ jsx(Icon, { name: "wrench", className: "h-5 w-5" }) }),
        /* @__PURE__ */ jsxs("span", { className: "leading-tight", children: [
          /* @__PURE__ */ jsxs("span", { className: "block font-display text-lg font-bold tracking-wider text-white uppercase", children: [
            "Joel ",
            /* @__PURE__ */ jsx("span", { className: "text-ember-400", children: "Mobile" }),
            " Mechanic"
          ] }),
          /* @__PURE__ */ jsx("span", { className: "block text-[10px] font-medium tracking-[0.18em] text-graphite-400 uppercase", children: "Kissimmee, FL" })
        ] })
      ] }),
      /* @__PURE__ */ jsx("nav", { "aria-label": "Main", className: "hidden items-center gap-6 lg:flex", children: NAV_LINKS.map((l) => /* @__PURE__ */ jsx("a", { href: l.href, className: "text-sm font-medium text-graphite-300 transition-colors hover:text-gold-300", children: l.label }, l.href)) }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ jsxs("a", { href: PHONE_TEL, className: "btn btn-red hidden px-4 py-2.5 text-sm md:inline-flex", children: [
          /* @__PURE__ */ jsx(Icon, { name: "phone", className: "h-4 w-4" }),
          "Call ",
          PHONE_DISPLAY
        ] }),
        /* @__PURE__ */ jsx("button", { type: "button", onClick: () => setMobileOpen(!mobileOpen), "aria-expanded": mobileOpen, "aria-controls": "mobile-menu", "aria-label": mobileOpen ? "Close menu" : "Open menu", className: "flex h-10 w-10 items-center justify-center rounded-md border border-graphite-700 text-graphite-200 transition-colors hover:text-white lg:hidden", children: /* @__PURE__ */ jsx(Icon, { name: mobileOpen ? "x" : "menu", className: "h-5 w-5" }) })
      ] })
    ] }),
    mobileOpen && /* @__PURE__ */ jsx("nav", { id: "mobile-menu", "aria-label": "Mobile", className: "border-t border-graphite-800 bg-graphite-950/95 backdrop-blur lg:hidden", children: /* @__PURE__ */ jsxs("div", { className: "container-x flex flex-col py-4", children: [
      NAV_LINKS.map((l) => /* @__PURE__ */ jsxs("a", { href: l.href, onClick: () => setMobileOpen(false), className: "flex items-center justify-between border-b border-graphite-800/70 py-3.5 text-base font-medium text-graphite-100 transition-colors hover:text-gold-300", children: [
        l.label,
        /* @__PURE__ */ jsx(Icon, { name: "arrowRight", className: "h-4 w-4 text-graphite-500" })
      ] }, l.href)),
      /* @__PURE__ */ jsxs("div", { className: "mt-4 grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxs("a", { href: PHONE_TEL, className: "btn btn-red", onClick: () => setMobileOpen(false), children: [
          /* @__PURE__ */ jsx(Icon, { name: "phone", className: "h-4 w-4" }),
          " Call"
        ] }),
        /* @__PURE__ */ jsxs("a", { href: PHONE_SMS, className: "btn btn-ghost", onClick: () => setMobileOpen(false), children: [
          /* @__PURE__ */ jsx(Icon, { name: "sms", className: "h-4 w-4" }),
          " Text"
        ] })
      ] })
    ] }) })
  ] });
}
function Hero({
  onEstimate
}) {
  return /* @__PURE__ */ jsxs("section", { id: "top", "aria-label": "Welcome", className: "relative isolate flex min-h-[92svh] items-center overflow-hidden", children: [
    /* @__PURE__ */ jsx("img", { src: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=2000&q=80", alt: "A mechanic working on a car engine", className: "absolute inset-0 -z-20 h-full w-full object-cover", fetchPriority: "high" }),
    /* @__PURE__ */ jsx("div", { "aria-hidden": "true", className: "absolute inset-0 -z-10 bg-gradient-to-r from-graphite-950 via-graphite-950/85 to-graphite-950/30" }),
    /* @__PURE__ */ jsx("div", { "aria-hidden": "true", className: "absolute inset-0 -z-10 bg-gradient-to-t from-graphite-950 via-transparent to-graphite-950/40" }),
    /* @__PURE__ */ jsx("div", { "aria-hidden": "true", className: "absolute -left-32 top-1/3 -z-10 h-96 w-96 rounded-full bg-ember-500/15 blur-[120px]" }),
    /* @__PURE__ */ jsx("div", { className: "container-x pt-16 pb-24 sm:pt-20", children: /* @__PURE__ */ jsxs("div", { className: "max-w-2xl", children: [
      /* @__PURE__ */ jsxs("p", { className: "hero-anim eyebrow", children: [
        /* @__PURE__ */ jsx("span", { "aria-hidden": "true", className: "h-px w-8 bg-ember-500" }),
        "Mobile Auto Repair · Kissimmee, FL"
      ] }),
      /* @__PURE__ */ jsxs("h1", { className: "hero-anim mt-5 font-display text-6xl leading-[0.95] font-bold tracking-wide text-white uppercase sm:text-7xl lg:text-8xl", style: {
        animationDelay: "0.08s"
      }, children: [
        "The mechanic",
        /* @__PURE__ */ jsx("span", { className: "block text-ember-400", children: "who comes to you." })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "hero-anim mt-6 max-w-xl text-lg text-graphite-200 sm:text-xl", style: {
        animationDelay: "0.16s"
      }, children: "Joel Mobile Mechanic brings professional auto repair to your driveway in Kissimmee, Florida — no towing, no waiting rooms, just expert service where your vehicle is." }),
      /* @__PURE__ */ jsxs("div", { className: "hero-anim mt-9 flex flex-wrap items-center gap-3", style: {
        animationDelay: "0.24s"
      }, children: [
        /* @__PURE__ */ jsxs("a", { href: PHONE_TEL, className: "btn btn-red pulse-ring px-7 py-3.5 text-base", children: [
          /* @__PURE__ */ jsx(Icon, { name: "phone", className: "h-5 w-5" }),
          "Call Now"
        ] }),
        /* @__PURE__ */ jsxs("a", { href: PHONE_SMS, className: "btn btn-gold px-7 py-3.5 text-base", children: [
          /* @__PURE__ */ jsx(Icon, { name: "sms", className: "h-5 w-5" }),
          "Text Us"
        ] }),
        /* @__PURE__ */ jsxs("a", { href: MAPS_DIRECTIONS, target: "_blank", rel: "noopener noreferrer", className: "btn btn-ghost px-7 py-3.5 text-base", children: [
          /* @__PURE__ */ jsx(Icon, { name: "navigation", className: "h-5 w-5" }),
          "Get Directions"
        ] }),
        /* @__PURE__ */ jsxs("button", { type: "button", onClick: onEstimate, className: "btn btn-ghost px-7 py-3.5 text-base", children: [
          "Request an Estimate",
          /* @__PURE__ */ jsx(Icon, { name: "arrowRight", className: "h-4 w-4" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("ul", { className: "hero-anim mt-10 flex flex-wrap items-center gap-2.5", style: {
        animationDelay: "0.32s"
      }, "aria-label": "Quick facts", children: [
        /* @__PURE__ */ jsxs("li", { className: "chip", children: [
          /* @__PURE__ */ jsx("span", { className: "flex items-center gap-1 text-gold-400", children: /* @__PURE__ */ jsx(StarIcon, { className: "h-4 w-4" }) }),
          RATING,
          " on Google"
        ] }),
        /* @__PURE__ */ jsxs("li", { className: "chip", children: [
          REVIEW_COUNT,
          " Google reviews"
        ] }),
        /* @__PURE__ */ jsx("li", { className: "chip", children: "Mobile service" }),
        /* @__PURE__ */ jsx("li", { className: "chip", children: "Kissimmee, FL" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("a", { href: "#services", "aria-label": "Scroll to services", className: "absolute bottom-24 left-1/2 hidden -translate-x-1/2 text-graphite-400 transition-colors hover:text-gold-300 md:block", children: /* @__PURE__ */ jsx(Icon, { name: "chevronDown", className: "h-6 w-6 animate-bounce" }) })
  ] });
}
function TrustStrip() {
  const items = [{
    icon: "star",
    label: `${RATING} Google rating`
  }, {
    icon: "sms",
    label: `${REVIEW_COUNT} Google reviews`
  }, {
    icon: "route",
    label: "We come to you"
  }, {
    icon: "pin",
    label: "Kissimmee, FL"
  }];
  return /* @__PURE__ */ jsx("section", { "aria-label": "Why people trust Joel", className: "border-y border-graphite-800 bg-graphite-900", children: /* @__PURE__ */ jsx("div", { className: "container-x grid grid-cols-2 gap-px overflow-hidden lg:grid-cols-4", children: items.map((it, i) => /* @__PURE__ */ jsxs("div", { className: "reveal flex items-center justify-center gap-3 border-b border-graphite-800/60 px-4 py-6 text-center last:border-b-0 lg:border-b-0 lg:border-r lg:py-8 lg:last:border-r-0", style: revealDelay(i), children: [
    /* @__PURE__ */ jsx("span", { className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ember-500/30 bg-ember-500/10 text-ember-400", children: /* @__PURE__ */ jsx(Icon, { name: it.icon, className: "h-5 w-5" }) }),
    /* @__PURE__ */ jsx("span", { className: "text-sm font-semibold text-graphite-200", children: it.label })
  ] }, it.label)) }) });
}
function Services({
  onRequest
}) {
  return /* @__PURE__ */ jsx("section", { id: "services", "aria-labelledby": "services-title", className: "section section-grid scroll-mt-20", children: /* @__PURE__ */ jsxs("div", { className: "container-x", children: [
    /* @__PURE__ */ jsx(SectionHeading, { eyebrow: "What we do", title: "Mobile services, at your vehicle", sub: "Common auto repairs and maintenance performed at your home, office, or wherever your vehicle is parked in the Kissimmee area." }),
    /* @__PURE__ */ jsx("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3", children: SERVICES.map((s, i) => /* @__PURE__ */ jsxs("article", { className: "card reveal group flex flex-col p-6", style: revealDelay(i % 3), children: [
      /* @__PURE__ */ jsx("span", { className: "flex h-12 w-12 items-center justify-center rounded-lg border border-ember-500/25 bg-ember-500/10 text-ember-400 transition-colors duration-300 group-hover:bg-ember-500 group-hover:text-white", children: /* @__PURE__ */ jsx(Icon, { name: s.icon, className: "h-6 w-6" }) }),
      /* @__PURE__ */ jsx("h3", { className: "mt-4 font-display text-xl font-semibold tracking-wide text-white uppercase", children: s.title }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 flex-1 text-sm leading-relaxed text-graphite-300", children: s.blurb }),
      /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => onRequest(s.title), className: "mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-gold-300 transition-colors hover:text-gold-400", children: [
        "Request this service",
        /* @__PURE__ */ jsx(Icon, { name: "arrowRight", className: "h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" })
      ] })
    ] }, s.id)) })
  ] }) });
}
function NoStartCTA() {
  return /* @__PURE__ */ jsxs("section", { "aria-labelledby": "nostart-title", className: "relative isolate overflow-hidden", children: [
    /* @__PURE__ */ jsx("img", { src: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1600&q=80", alt: "", "aria-hidden": "true", loading: "lazy", className: "absolute inset-0 -z-20 h-full w-full object-cover" }),
    /* @__PURE__ */ jsx("div", { "aria-hidden": "true", className: "absolute inset-0 -z-10 bg-graphite-950/80" }),
    /* @__PURE__ */ jsx("div", { "aria-hidden": "true", className: "absolute inset-0 -z-10 bg-gradient-to-r from-graphite-950/70 via-transparent to-graphite-950/90" }),
    /* @__PURE__ */ jsx("div", { className: "container-x py-16 sm:py-24", children: /* @__PURE__ */ jsxs("div", { className: "reveal max-w-2xl", children: [
      /* @__PURE__ */ jsxs("p", { className: "eyebrow", children: [
        /* @__PURE__ */ jsx("span", { "aria-hidden": "true", className: "h-px w-6 bg-ember-500" }),
        "Emergency? Not yet."
      ] }),
      /* @__PURE__ */ jsx("h2", { id: "nostart-title", className: "mt-3 font-display text-5xl font-bold tracking-wide text-white uppercase sm:text-6xl", children: "Car won't start?" }),
      /* @__PURE__ */ jsx("p", { className: "mt-4 text-lg text-graphite-200", children: "Before you call a tow truck, call Joel. Dead batteries, failing starters, and bad alternators are common no-start causes — and many can be diagnosed and fixed right where your vehicle is parked." }),
      /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxs("a", { href: PHONE_TEL, className: "btn btn-red px-7 py-3.5 text-base", children: [
          /* @__PURE__ */ jsx(Icon, { name: "phone", className: "h-5 w-5" }),
          " Call ",
          PHONE_DISPLAY
        ] }),
        /* @__PURE__ */ jsxs("a", { href: PHONE_SMS, className: "btn btn-ghost px-7 py-3.5 text-base", children: [
          /* @__PURE__ */ jsx(Icon, { name: "sms", className: "h-5 w-5" }),
          " Text Us"
        ] })
      ] })
    ] }) })
  ] });
}
function HowItWorks() {
  return /* @__PURE__ */ jsx("section", { id: "how-it-works", "aria-labelledby": "how-title", className: "section scroll-mt-20", children: /* @__PURE__ */ jsxs("div", { className: "container-x grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx(SectionHeading, { eyebrow: "How it works", title: "Five steps to back on the road", sub: "Mobile repair is simple: reach out, and everything else happens at your vehicle." }),
      /* @__PURE__ */ jsx("ol", { className: "relative space-y-0", children: STEPS.map((s, i) => /* @__PURE__ */ jsxs("li", { className: "reveal relative flex gap-4 pb-8 last:pb-0", style: revealDelay(i), children: [
        i < STEPS.length - 1 && /* @__PURE__ */ jsx("span", { "aria-hidden": "true", className: "absolute top-12 left-6 h-[calc(100%-3rem)] w-px bg-gradient-to-b from-ember-500/50 to-graphite-700" }),
        /* @__PURE__ */ jsx("span", { className: "relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-graphite-600 bg-graphite-850 text-gold-300", children: /* @__PURE__ */ jsx(Icon, { name: s.icon, className: "h-5 w-5" }) }),
        /* @__PURE__ */ jsxs("div", { className: "pt-1", children: [
          /* @__PURE__ */ jsxs("p", { className: "text-xs font-bold tracking-[0.2em] text-ember-400 uppercase", children: [
            "Step ",
            i + 1
          ] }),
          /* @__PURE__ */ jsx("h3", { className: "mt-0.5 font-display text-xl font-semibold tracking-wide text-white uppercase", children: s.title }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm leading-relaxed text-graphite-300", children: s.text })
        ] })
      ] }, s.title)) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "reveal relative", style: revealDelay(1), children: [
      /* @__PURE__ */ jsx("div", { className: "overflow-hidden rounded-2xl border border-graphite-700 shadow-2xl shadow-black/50", children: /* @__PURE__ */ jsx("img", { src: "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=1200&q=80", alt: "A mechanic servicing a vehicle on site", loading: "lazy", className: "aspect-[4/3] w-full object-cover" }) }),
      /* @__PURE__ */ jsxs("div", { className: "absolute -bottom-6 left-6 flex items-center gap-3 rounded-xl border border-graphite-700 bg-graphite-900/95 px-5 py-4 shadow-xl backdrop-blur", children: [
        /* @__PURE__ */ jsx("span", { className: "flex h-10 w-10 items-center justify-center rounded-lg bg-gold-400/15 text-gold-400", children: /* @__PURE__ */ jsx(Icon, { name: "car", className: "h-5 w-5" }) }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "font-display text-lg font-bold text-white uppercase", children: "No towing" }),
          /* @__PURE__ */ jsx("p", { className: "text-xs text-graphite-300", children: "We bring the shop to the vehicle" })
        ] })
      ] })
    ] })
  ] }) });
}
function WhyJoel() {
  return /* @__PURE__ */ jsx("section", { id: "why-joel", "aria-labelledby": "why-title", className: "section stripes border-y border-graphite-800 bg-graphite-900 scroll-mt-20", children: /* @__PURE__ */ jsxs("div", { className: "container-x", children: [
    /* @__PURE__ */ jsx(SectionHeading, { eyebrow: "Why Joel", title: "Professional. Fast. Convenient. Trusted.", sub: "The way car repair should feel — straightforward, on time, and at your location." }),
    /* @__PURE__ */ jsx("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4", children: WHY.map((w, i) => /* @__PURE__ */ jsxs("article", { className: "card reveal p-6", style: revealDelay(i), children: [
      /* @__PURE__ */ jsx("span", { className: "flex h-12 w-12 items-center justify-center rounded-lg border border-gold-400/25 bg-gold-400/10 text-gold-400", children: /* @__PURE__ */ jsx(Icon, { name: w.icon, className: "h-6 w-6" }) }),
      /* @__PURE__ */ jsx("h3", { className: "mt-4 font-display text-xl font-semibold tracking-wide text-white uppercase", children: w.title }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm leading-relaxed text-graphite-300", children: w.text })
    ] }, w.title)) })
  ] }) });
}
function Reviews() {
  return /* @__PURE__ */ jsx("section", { id: "reviews", "aria-labelledby": "reviews-title", className: "section scroll-mt-20", children: /* @__PURE__ */ jsx("div", { className: "container-x", children: /* @__PURE__ */ jsxs("div", { className: "grid items-center gap-10 lg:grid-cols-2", children: [
    /* @__PURE__ */ jsxs("div", { className: "reveal", children: [
      /* @__PURE__ */ jsx(SectionHeading, { eyebrow: "Reviews", title: "Rated by drivers like you", sub: `Real feedback from real customers on Google — ${REVIEW_COUNT} reviews and counting.` }),
      /* @__PURE__ */ jsxs("a", { href: REVIEWS_URL, target: "_blank", rel: "noopener noreferrer", className: "group inline-flex flex-wrap items-center gap-4 rounded-xl border border-graphite-700 bg-graphite-850 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-graphite-500", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("p", { className: "font-display text-5xl font-bold text-white", children: [
            RATING,
            /* @__PURE__ */ jsx("span", { className: "text-2xl text-graphite-400", children: " / 5" })
          ] }),
          /* @__PURE__ */ jsx(RatingRow, { className: "mt-1 h-5 w-5" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
          /* @__PURE__ */ jsx("p", { className: "font-semibold text-graphite-100", children: "Google Reviews" }),
          /* @__PURE__ */ jsxs("p", { className: "text-sm text-graphite-400", children: [
            REVIEW_COUNT,
            " reviews"
          ] })
        ] }),
        /* @__PURE__ */ jsx("span", { className: "flex h-10 w-10 items-center justify-center rounded-full bg-ember-500/10 text-ember-400 transition-transform duration-300 group-hover:translate-x-1", children: /* @__PURE__ */ jsx(Icon, { name: "arrowRight", className: "h-5 w-5" }) })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "mt-4 text-xs text-graphite-500", children: "Tap to read our Google reviews — see why Kissimmee drivers call Joel first." })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "reveal grid gap-4", style: revealDelay(1), children: [{
      icon: "route",
      title: "Repair where you are",
      text: "The core of the service: Joel travels to your vehicle, so you never deal with towing or shop wait times."
    }, {
      icon: "chat",
      title: "Easy to reach",
      text: "One number for everything — call or text (407) 508-1801 and describe what's going on."
    }, {
      icon: "pin",
      title: "Kissimmee's mobile mechanic",
      text: "A local mobile auto repair service based at 78 Venus Dr, Kissimmee, FL 34746."
    }].map((c) => /* @__PURE__ */ jsxs("div", { className: "card flex items-start gap-4 p-5", children: [
      /* @__PURE__ */ jsx("span", { className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-graphite-600 bg-graphite-800 text-ember-400", children: /* @__PURE__ */ jsx(Icon, { name: c.icon, className: "h-5 w-5" }) }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h3", { className: "font-semibold text-white", children: c.title }),
        /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm leading-relaxed text-graphite-300", children: c.text })
      ] })
    ] }, c.title)) })
  ] }) }) });
}
function ServiceArea() {
  return /* @__PURE__ */ jsx("section", { id: "service-area", "aria-labelledby": "area-title", className: "section border-t border-graphite-800 bg-graphite-900 scroll-mt-20", children: /* @__PURE__ */ jsx("div", { className: "container-x", children: /* @__PURE__ */ jsxs("div", { className: "grid items-stretch gap-8 lg:grid-cols-2", children: [
    /* @__PURE__ */ jsxs("div", { className: "reveal flex flex-col justify-center", children: [
      /* @__PURE__ */ jsx(SectionHeading, { eyebrow: "Service area", title: "Kissimmee, Florida", sub: "Joel Mobile Mechanic is based at 78 Venus Dr, Kissimmee, FL 34746 — and the whole point is that he comes to you." }),
      /* @__PURE__ */ jsx("ul", { className: "space-y-3", children: [{
        icon: "pin",
        text: `${ADDRESS_LINE} — business address`
      }, {
        icon: "route",
        text: "Mobile service at your home, office, or wherever your vehicle is parked"
      }, {
        icon: "phone",
        text: `Call or text ${PHONE_DISPLAY} to confirm service for your location`
      }].map((it) => /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-3 text-graphite-200", children: [
        /* @__PURE__ */ jsx("span", { className: "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-graphite-600 bg-graphite-800 text-gold-400", children: /* @__PURE__ */ jsx(Icon, { name: it.icon, className: "h-4 w-4" }) }),
        /* @__PURE__ */ jsx("span", { className: "pt-1 text-sm", children: it.text })
      ] }, it.text)) }),
      /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxs("a", { href: MAPS_DIRECTIONS, target: "_blank", rel: "noopener noreferrer", className: "btn btn-red px-6 py-3", children: [
          /* @__PURE__ */ jsx(Icon, { name: "navigation", className: "h-5 w-5" }),
          "Get Directions"
        ] }),
        /* @__PURE__ */ jsxs("a", { href: MAPS_BUSINESS, target: "_blank", rel: "noopener noreferrer", className: "btn btn-ghost px-6 py-3", children: [
          /* @__PURE__ */ jsx(Icon, { name: "pin", className: "h-5 w-5" }),
          "Open in Google Maps"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "reveal", style: revealDelay(1), children: /* @__PURE__ */ jsxs("div", { className: "map-dark group relative h-full min-h-[22rem] overflow-hidden rounded-2xl border border-graphite-700 shadow-2xl shadow-black/40", children: [
      /* @__PURE__ */ jsx("iframe", { title: "Map showing 78 Venus Dr, Kissimmee, FL 34746", src: MAPS_EMBED, loading: "lazy", referrerPolicy: "no-referrer-when-downgrade", allowFullScreen: true, className: "h-full w-full min-h-[22rem]" }),
      /* @__PURE__ */ jsxs("div", { className: "pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-graphite-950/95 to-transparent p-4", children: [
        /* @__PURE__ */ jsxs("p", { className: "flex items-center gap-2 text-sm font-semibold text-white", children: [
          /* @__PURE__ */ jsx(Icon, { name: "pin", className: "h-4 w-4 text-ember-400" }),
          ADDRESS_LINE
        ] }),
        /* @__PURE__ */ jsxs("a", { href: MAPS_DIRECTIONS, target: "_blank", rel: "noopener noreferrer", className: "pointer-events-auto btn btn-red px-4 py-2 text-sm", children: [
          /* @__PURE__ */ jsx(Icon, { name: "navigation", className: "h-4 w-4" }),
          "Directions"
        ] })
      ] })
    ] }) })
  ] }) }) });
}
const EMPTY_FORM = {
  name: "",
  phone: "",
  email: "",
  vehicle: "",
  service: "",
  details: ""
};
function EstimateForm({
  selectedService,
  onServiceChange
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);
  const set = (k, v) => setForm((f) => ({
    ...f,
    [k]: v
  }));
  useEffect(() => {
    if (selectedService) {
      setForm((f) => ({
        ...f,
        service: selectedService
      }));
    }
  }, [selectedService]);
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };
  const summaryLines = [["Name", form.name], ["Phone", form.phone], form.email ? ["Email", form.email] : null, ["Vehicle", form.vehicle], ["Service needed", form.service || "Not sure yet — describe below"], form.details ? ["Details", form.details] : null].filter(Boolean);
  const smsBody = ["New estimate request — Joel Mobile Mechanic", ...summaryLines.map(([k, v]) => `${k}: ${v}`)].join("\n");
  const inputCls = "w-full rounded-md border border-graphite-600 bg-graphite-900 px-4 py-3 text-graphite-100 placeholder:text-graphite-500 transition-colors focus:border-gold-400 focus:outline-none";
  if (submitted) {
    return /* @__PURE__ */ jsx("section", { id: "estimate", "aria-labelledby": "estimate-title", className: "section scroll-mt-20", children: /* @__PURE__ */ jsx("div", { className: "container-x", children: /* @__PURE__ */ jsxs("div", { className: "reveal in-view mx-auto max-w-2xl rounded-2xl border border-graphite-700 bg-graphite-850 p-8 sm:p-10", children: [
      /* @__PURE__ */ jsx("span", { className: "flex h-14 w-14 items-center justify-center rounded-full bg-gold-400/15 text-gold-400", children: /* @__PURE__ */ jsx(Icon, { name: "check", className: "h-7 w-7" }) }),
      /* @__PURE__ */ jsx("h2", { className: "mt-5 font-display text-4xl font-bold tracking-wide text-white uppercase", children: "Review your request" }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 text-graphite-300", children: "This site doesn't store your information — instead, we hand your request straight to Joel's phone by text. Tap below and it opens with everything pre-filled." }),
      /* @__PURE__ */ jsx("dl", { className: "mt-6 space-y-2 rounded-lg border border-graphite-700 bg-graphite-900 p-5 text-sm", children: summaryLines.map(([k, v]) => /* @__PURE__ */ jsxs("div", { className: "flex gap-3", children: [
        /* @__PURE__ */ jsx("dt", { className: "w-32 shrink-0 font-semibold text-graphite-400", children: k }),
        /* @__PURE__ */ jsx("dd", { className: "text-graphite-100", children: v })
      ] }, k)) }),
      /* @__PURE__ */ jsxs("div", { className: "mt-7 flex flex-col gap-3 sm:flex-row", children: [
        /* @__PURE__ */ jsxs("a", { href: smsLink(smsBody), className: "btn btn-gold flex-1 px-6 py-3.5", children: [
          /* @__PURE__ */ jsx(Icon, { name: "send", className: "h-5 w-5" }),
          "Send Request by Text"
        ] }),
        /* @__PURE__ */ jsxs("a", { href: PHONE_TEL, className: "btn btn-ghost flex-1 px-6 py-3.5", children: [
          /* @__PURE__ */ jsx(Icon, { name: "phone", className: "h-5 w-5" }),
          "Call instead"
        ] })
      ] }),
      /* @__PURE__ */ jsx("button", { type: "button", onClick: () => {
        setSubmitted(false);
        setForm(EMPTY_FORM);
        onServiceChange("");
      }, className: "mt-5 text-sm font-semibold text-graphite-400 transition-colors hover:text-gold-300", children: "Start a new request" })
    ] }) }) });
  }
  return /* @__PURE__ */ jsxs("section", { id: "estimate", "aria-labelledby": "estimate-title", className: "section relative isolate overflow-hidden border-t border-graphite-800 scroll-mt-20", children: [
    /* @__PURE__ */ jsx("img", { src: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80", alt: "", "aria-hidden": "true", loading: "lazy", className: "absolute inset-0 -z-20 h-full w-full object-cover" }),
    /* @__PURE__ */ jsx("div", { "aria-hidden": "true", className: "absolute inset-0 -z-10 bg-graphite-950/90" }),
    /* @__PURE__ */ jsxs("div", { className: "container-x grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start", children: [
      /* @__PURE__ */ jsxs("div", { className: "reveal lg:sticky lg:top-28", children: [
        /* @__PURE__ */ jsx(SectionHeading, { eyebrow: "Get an estimate", title: "Tell Joel what's going on", sub: "No forms lost in cyberspace — your request is delivered straight to Joel's phone by text, ready to send." }),
        /* @__PURE__ */ jsx("ul", { className: "space-y-3", children: ["Fast, direct answers from Joel", "Tell him what's going on — noises, lights, when it happens", "Or skip the form — call or text (407) 508-1801"].map((t) => /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-3 text-graphite-200", children: [
          /* @__PURE__ */ jsx("span", { className: "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ember-500/15 text-ember-400", children: /* @__PURE__ */ jsx(Icon, { name: "check", className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ jsx("span", { className: "text-sm", children: t })
        ] }, t)) })
      ] }),
      /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "reveal card p-6 sm:p-8", style: revealDelay(1), children: [
        /* @__PURE__ */ jsxs("div", { className: "grid gap-5 sm:grid-cols-2", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("label", { htmlFor: "f-name", className: "mb-1.5 block text-sm font-semibold text-graphite-200", children: [
              "Name ",
              /* @__PURE__ */ jsx("span", { className: "text-ember-400", children: "*" })
            ] }),
            /* @__PURE__ */ jsx("input", { id: "f-name", required: true, autoComplete: "name", placeholder: "Your name", value: form.name, onChange: (e) => set("name", e.target.value), className: inputCls })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("label", { htmlFor: "f-phone", className: "mb-1.5 block text-sm font-semibold text-graphite-200", children: [
              "Phone ",
              /* @__PURE__ */ jsx("span", { className: "text-ember-400", children: "*" })
            ] }),
            /* @__PURE__ */ jsx("input", { id: "f-phone", required: true, type: "tel", autoComplete: "tel", placeholder: "(555) 000-0000", value: form.phone, onChange: (e) => set("phone", e.target.value), className: inputCls })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-5", children: [
          /* @__PURE__ */ jsxs("label", { htmlFor: "f-email", className: "mb-1.5 block text-sm font-semibold text-graphite-200", children: [
            "Email ",
            /* @__PURE__ */ jsx("span", { className: "font-normal text-graphite-500", children: "(optional)" })
          ] }),
          /* @__PURE__ */ jsx("input", { id: "f-email", type: "email", autoComplete: "email", placeholder: "you@example.com", value: form.email, onChange: (e) => set("email", e.target.value), className: inputCls })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-5", children: [
          /* @__PURE__ */ jsxs("label", { htmlFor: "f-vehicle", className: "mb-1.5 block text-sm font-semibold text-graphite-200", children: [
            "Vehicle — year, make, model ",
            /* @__PURE__ */ jsx("span", { className: "text-ember-400", children: "*" })
          ] }),
          /* @__PURE__ */ jsx("input", { id: "f-vehicle", required: true, placeholder: "e.g. 2018 Honda Civic", value: form.vehicle, onChange: (e) => set("vehicle", e.target.value), className: inputCls })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-5", children: [
          /* @__PURE__ */ jsx("label", { htmlFor: "f-service", className: "mb-1.5 block text-sm font-semibold text-graphite-200", children: "Service needed" }),
          /* @__PURE__ */ jsxs("select", { id: "f-service", value: form.service, onChange: (e) => {
            set("service", e.target.value);
            onServiceChange(e.target.value);
          }, className: inputCls, children: [
            /* @__PURE__ */ jsx("option", { value: "", children: "Not sure yet — describe it below" }),
            SERVICES.map((s) => /* @__PURE__ */ jsx("option", { value: s.title, children: s.title }, s.id))
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-5", children: [
          /* @__PURE__ */ jsxs("label", { htmlFor: "f-details", className: "mb-1.5 block text-sm font-semibold text-graphite-200", children: [
            "What's going on? ",
            /* @__PURE__ */ jsx("span", { className: "font-normal text-graphite-500", children: "(optional)" })
          ] }),
          /* @__PURE__ */ jsx("textarea", { id: "f-details", rows: 4, placeholder: "Noises, warning lights, when it happens...", value: form.details, onChange: (e) => set("details", e.target.value), className: inputCls })
        ] }),
        /* @__PURE__ */ jsxs("button", { type: "submit", className: "btn btn-red mt-7 w-full px-6 py-3.5 text-base", children: [
          "Preview My Request",
          /* @__PURE__ */ jsx(Icon, { name: "arrowRight", className: "h-5 w-5" })
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "mt-3 flex items-start gap-2 text-xs leading-relaxed text-graphite-500", children: [
          /* @__PURE__ */ jsx(Icon, { name: "info", className: "mt-0.5 h-4 w-4 shrink-0" }),
          "Nothing is uploaded to this website. Your request opens in your own text app, addressed to Joel at ",
          PHONE_DISPLAY,
          "."
        ] })
      ] })
    ] })
  ] });
}
function Footer() {
  return /* @__PURE__ */ jsxs("footer", { className: "border-t border-graphite-800 bg-graphite-950", "aria-label": "Footer", children: [
    /* @__PURE__ */ jsxs("div", { className: "container-x grid gap-10 py-14 md:grid-cols-3", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("a", { href: "#top", className: "flex items-center gap-2.5", children: [
          /* @__PURE__ */ jsx("span", { className: "flex h-9 w-9 items-center justify-center rounded-md bg-ember-500 text-white", children: /* @__PURE__ */ jsx(Icon, { name: "wrench", className: "h-5 w-5" }) }),
          /* @__PURE__ */ jsxs("span", { className: "font-display text-lg font-bold tracking-wider text-white uppercase", children: [
            "Joel ",
            /* @__PURE__ */ jsx("span", { className: "text-ember-400", children: "Mobile" }),
            " Mechanic"
          ] })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-4 text-sm leading-relaxed text-graphite-400", children: "Professional mobile auto repair in Kissimmee, Florida — no towing, no waiting rooms, done at your vehicle." }),
        /* @__PURE__ */ jsxs("p", { className: "mt-4 flex items-center gap-2 text-sm text-graphite-300", children: [
          /* @__PURE__ */ jsx(RatingRow, { className: "h-4 w-4" }),
          /* @__PURE__ */ jsx("span", { className: "font-semibold", children: RATING }),
          /* @__PURE__ */ jsxs("span", { className: "text-graphite-500", children: [
            "/ 5 · ",
            REVIEW_COUNT,
            " Google reviews"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("nav", { "aria-label": "Footer navigation", children: [
        /* @__PURE__ */ jsx("h3", { className: "text-xs font-bold tracking-[0.2em] text-graphite-400 uppercase", children: "Explore" }),
        /* @__PURE__ */ jsx("ul", { className: "mt-4 space-y-2.5", children: NAV_LINKS.map((l) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: l.href, className: "text-sm text-graphite-300 transition-colors hover:text-gold-300", children: l.label }) }, l.href)) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h3", { className: "text-xs font-bold tracking-[0.2em] text-graphite-400 uppercase", children: "Contact" }),
        /* @__PURE__ */ jsxs("ul", { className: "mt-4 space-y-3 text-sm text-graphite-300", children: [
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", { href: PHONE_TEL, className: "flex items-center gap-2.5 transition-colors hover:text-gold-300", children: [
            /* @__PURE__ */ jsx(Icon, { name: "phone", className: "h-4 w-4 text-ember-400" }),
            PHONE_DISPLAY
          ] }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", { href: PHONE_SMS, className: "flex items-center gap-2.5 transition-colors hover:text-gold-300", children: [
            /* @__PURE__ */ jsx(Icon, { name: "sms", className: "h-4 w-4 text-ember-400" }),
            "Text ",
            PHONE_DISPLAY
          ] }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", { href: MAPS_BUSINESS, target: "_blank", rel: "noopener noreferrer", className: "flex items-start gap-2.5 transition-colors hover:text-gold-300", children: [
            /* @__PURE__ */ jsx(Icon, { name: "pin", className: "mt-0.5 h-4 w-4 shrink-0 text-ember-400" }),
            ADDRESS_LINE
          ] }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", { href: REVIEWS_URL, target: "_blank", rel: "noopener noreferrer", className: "flex items-center gap-2.5 transition-colors hover:text-gold-300", children: [
            /* @__PURE__ */ jsx(Icon, { name: "thumbsUp", className: "h-4 w-4 text-ember-400" }),
            "Read our Google reviews"
          ] }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "border-t border-graphite-800/70 py-5", children: /* @__PURE__ */ jsxs("div", { className: "container-x flex flex-col items-center justify-between gap-2 text-xs text-graphite-500 sm:flex-row", children: [
      /* @__PURE__ */ jsxs("p", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " Joel Mobile Mechanic. All rights reserved."
      ] }),
      /* @__PURE__ */ jsx("p", { children: "78 Venus Dr, Kissimmee, FL 34746" })
    ] }) })
  ] });
}
function FloatingActions({
  onEstimate,
  hidden = false
}) {
  const [open, setOpen] = useState(false);
  const actions = [{
    label: "Call",
    href: PHONE_TEL,
    icon: "phone"
  }, {
    label: "Text",
    href: PHONE_SMS,
    icon: "sms"
  }, {
    label: "Directions",
    href: MAPS_DIRECTIONS,
    icon: "navigation",
    external: true
  }];
  if (hidden) return null;
  return /* @__PURE__ */ jsxs("div", { className: "fixed right-4 bottom-24 z-40 flex flex-col items-end gap-3 md:right-6 md:bottom-6", children: [
    open && /* @__PURE__ */ jsxs("div", { className: "chat-panel flex flex-col items-end gap-2.5", role: "menu", "aria-label": "Quick actions", children: [
      actions.map((a) => /* @__PURE__ */ jsxs("a", { role: "menuitem", href: a.href, target: a.external ? "_blank" : void 0, rel: a.external ? "noopener noreferrer" : void 0, onClick: () => setOpen(false), className: "flex items-center gap-2 rounded-full border border-graphite-600 bg-graphite-900 py-2 pr-4 pl-3 text-sm font-semibold text-graphite-100 shadow-xl backdrop-blur transition-all hover:border-gold-400 hover:text-gold-300", children: [
        /* @__PURE__ */ jsx("span", { className: "flex h-8 w-8 items-center justify-center rounded-full bg-ember-500/15 text-ember-400", children: /* @__PURE__ */ jsx(Icon, { name: a.icon, className: "h-4 w-4" }) }),
        a.label
      ] }, a.label)),
      /* @__PURE__ */ jsxs("button", { type: "button", role: "menuitem", onClick: () => {
        setOpen(false);
        onEstimate();
      }, className: "flex items-center gap-2 rounded-full border border-graphite-600 bg-graphite-900 py-2 pr-4 pl-3 text-sm font-semibold text-graphite-100 shadow-xl backdrop-blur transition-all hover:border-gold-400 hover:text-gold-300", children: [
        /* @__PURE__ */ jsx("span", { className: "flex h-8 w-8 items-center justify-center rounded-full bg-gold-400/15 text-gold-400", children: /* @__PURE__ */ jsx(Icon, { name: "wrench", className: "h-4 w-4" }) }),
        "Estimate"
      ] })
    ] }),
    /* @__PURE__ */ jsx("button", { type: "button", onClick: () => setOpen(!open), "aria-expanded": open, "aria-label": open ? "Close quick actions" : "Open quick actions", className: `flex h-14 w-14 items-center justify-center rounded-full text-white shadow-2xl transition-all duration-300 ${open ? "rotate-45 bg-graphite-700" : "bg-ember-500 hover:bg-ember-400"}`, children: /* @__PURE__ */ jsx(Icon, { name: open ? "x" : "menu", className: "h-6 w-6" }) })
  ] });
}
function ChatWidget({
  open,
  setOpen
}) {
  const [messages, setMessages] = useState([CHAT_OPENING]);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voiceSupported] = useState(() => getSpeechRecognition() !== null);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const recRef = useRef(null);
  const handledRef = useRef(false);
  const manualStopRef = useRef(false);
  const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: prefersReducedMotion() ? "auto" : "smooth"
    });
  }, [messages, open]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        closeChat();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, listening, speaking]);
  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => inputRef.current?.focus(), 80);
    return () => window.clearTimeout(id);
  }, [open]);
  const botSay = (text) => setMessages((m) => [...m, {
    role: "bot",
    text
  }]);
  const send = (raw, speak = false) => {
    const t = raw.trim();
    if (!t) return;
    const answer = answerFor(t);
    setMessages((m) => [...m, {
      role: "user",
      text: t
    }]);
    setInput("");
    window.setTimeout(() => {
      setMessages((m) => [...m, {
        role: "bot",
        text: answer.text,
        escalation: answer.escalation
      }]);
      if (speak) speakReply(answer.text);
    }, 450);
  };
  const cancelSpeech = () => {
    try {
      getSpeechSynth()?.cancel();
    } catch {
    }
    setSpeaking(false);
  };
  const speakReply = (text) => {
    const synth = getSpeechSynth();
    if (!synth) return;
    try {
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const voices = synth.getVoices();
      const enVoice = voices.find((v) => v.lang?.toLowerCase().startsWith("en") && v.localService) ?? voices.find((v) => v.lang?.toLowerCase().startsWith("en"));
      if (enVoice) {
        u.voice = enVoice;
        u.lang = enVoice.lang;
      } else {
        u.lang = "en-US";
      }
      u.rate = 1.05;
      u.pitch = 1;
      u.onstart = () => setSpeaking(true);
      u.onend = () => setSpeaking(false);
      u.onerror = () => setSpeaking(false);
      synth.speak(u);
    } catch {
    }
  };
  const stopListening = () => {
    manualStopRef.current = true;
    setListening(false);
    try {
      recRef.current?.stop();
    } catch {
    }
  };
  const ensureRecognition = () => {
    const Ctor = getSpeechRecognition();
    if (!Ctor) return null;
    if (recRef.current) return recRef.current;
    const rec = new Ctor();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.continuous = false;
    rec.onresult = (e) => {
      cancelSpeech();
      handledRef.current = true;
      stopListening();
      const transcript = e.results?.[0]?.[0]?.transcript ?? "";
      if (transcript.trim()) {
        send(transcript, true);
      } else {
        botSay("I didn't catch that — try tapping the mic again, or type your question below.");
      }
    };
    rec.onerror = (e) => {
      handledRef.current = true;
      stopListening();
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        botSay("I couldn't get access to your microphone — your browser may have blocked it. You can allow microphone access for this site and try again, or just type below. Joel's line is (407) 508-1801.");
      } else if (e.error === "no-speech") {
        botSay("I didn't hear anything — tap the mic and try again, or type your question below.");
      } else if (e.error === "network") {
        botSay("Voice recognition needs a network connection and it isn't available right now. Try again in a moment, or type your question below.");
      } else if (e.error !== "aborted") {
        botSay(`Voice input hit a snag (${e.error}). Try again, or type your question below.`);
      }
    };
    rec.onend = () => {
      setListening(false);
      if (!manualStopRef.current && !handledRef.current) {
        botSay("I didn't catch anything — tap the mic and try again, or type your question below.");
      }
      manualStopRef.current = false;
    };
    recRef.current = rec;
    return rec;
  };
  const toggleVoice = () => {
    if (speaking) {
      cancelSpeech();
      return;
    }
    if (listening) {
      stopListening();
      return;
    }
    const rec = ensureRecognition();
    if (!rec) {
      botSay("Voice input isn't supported in this browser, so I can't listen here. You can still type your question below — or call Joel directly at (407) 508-1801. Voice works best in Chrome, Edge, or Safari.");
      return;
    }
    handledRef.current = false;
    manualStopRef.current = false;
    setListening(true);
    try {
      rec.start();
    } catch {
      setListening(false);
    }
  };
  const closeChat = () => {
    if (listening) stopListening();
    cancelSpeech();
    setOpen(false);
  };
  const chips = ["Services", "How does it work?", "Location", "Get a quote"];
  const micLabel = speaking ? "Stop spoken reply" : listening ? "Stop listening" : voiceSupported ? "Talk to Joel AI — start voice input" : "Talk to Joel AI — voice not supported in this browser";
  const voiceTitle = speaking ? "Speaking reply…" : listening ? "Listening…" : "Talk to Joel AI";
  const voiceStatus = !voiceSupported ? "This browser can't do voice input — type below, or call Joel at (407) 508-1801." : speaking ? "Tap to stop the spoken reply." : listening ? "Speak now — tap to stop." : "Ask out loud and hear the reply, using your browser's built-in speech — no backend AI.";
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    open && /* @__PURE__ */ jsxs("div", { className: "chat-panel fixed right-4 bottom-24 z-50 flex w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-graphite-600 bg-graphite-900 shadow-2xl shadow-black/60 md:right-6 md:bottom-6", role: "dialog", "aria-label": "Joel AI assistant chat", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 border-b border-graphite-700 bg-graphite-850 px-4 py-3.5", children: [
        /* @__PURE__ */ jsxs("span", { className: "relative flex h-10 w-10 items-center justify-center rounded-full bg-ember-500 font-display text-lg font-bold text-white", children: [
          "J",
          /* @__PURE__ */ jsx("span", { "aria-hidden": "true", className: "absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full border-2 border-graphite-850 bg-gold-400" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
          /* @__PURE__ */ jsx("p", { className: "font-display text-base font-bold tracking-wide text-white uppercase", children: "Joel AI Assistant" }),
          /* @__PURE__ */ jsx("p", { className: "text-xs text-graphite-400", children: "Answers from this website only" })
        ] }),
        /* @__PURE__ */ jsx("button", { type: "button", onClick: closeChat, "aria-label": "Close chat", className: "flex h-9 w-9 items-center justify-center rounded-md text-graphite-400 transition-colors hover:bg-graphite-700 hover:text-white", children: /* @__PURE__ */ jsx(Icon, { name: "x", className: "h-5 w-5" }) })
      ] }),
      /* @__PURE__ */ jsx("div", { ref: scrollRef, role: "log", "aria-live": "polite", "aria-label": "Chat messages", className: "flex max-h-[40vh] flex-col gap-3 overflow-y-auto px-4 py-4 sm:max-h-[44vh]", children: messages.map((m, i) => /* @__PURE__ */ jsxs(Fragment$1, { children: [
        /* @__PURE__ */ jsx("div", { className: `max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${m.role === "bot" ? "self-start rounded-bl-sm border border-graphite-700 bg-graphite-850 text-graphite-200" : "self-end rounded-br-sm bg-ember-500 text-white"}`, children: m.text }),
        m.escalation && /* @__PURE__ */ jsxs("div", { role: "group", "aria-label": "Talk to a real person", className: "mt-1 max-w-[92%] self-start rounded-xl border border-gold-400/40 bg-gold-400/10 p-4", children: [
          /* @__PURE__ */ jsxs("p", { className: "flex items-center gap-1.5 font-display text-sm font-bold tracking-wide text-gold-300 uppercase", children: [
            /* @__PURE__ */ jsx(Icon, { name: "phone", className: "h-4 w-4" }),
            "Talk to a real person"
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mt-1.5 text-xs leading-relaxed text-graphite-200", children: "This assistant is automated and can't connect you to anyone. To speak with Joel directly — a real person — call him:" }),
          /* @__PURE__ */ jsxs("a", { href: PHONE_TEL, className: "btn btn-gold mt-3 w-full px-4 py-3 text-sm", children: [
            /* @__PURE__ */ jsx(Icon, { name: "phone", className: "h-4 w-4" }),
            "Call Joel ",
            PHONE_DISPLAY
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "mt-2.5 text-center text-[11px] text-graphite-400", children: [
            "Prefer text?",
            " ",
            /* @__PURE__ */ jsxs("a", { href: PHONE_SMS, className: "font-semibold text-gold-300 underline underline-offset-2 transition-colors hover:text-gold-400", children: [
              "Text Joel at ",
              PHONE_DISPLAY
            ] })
          ] })
        ] })
      ] }, i)) }),
      /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2 border-t border-graphite-700/70 px-4 pt-3", children: chips.map((c) => /* @__PURE__ */ jsx("button", { type: "button", onClick: () => send(c), className: "rounded-full border border-graphite-600 px-3 py-1 text-xs font-medium text-graphite-300 transition-colors hover:border-gold-400 hover:text-gold-300", children: c }, c)) }),
      /* @__PURE__ */ jsx("div", { className: "px-3 pt-2.5 pb-1", children: /* @__PURE__ */ jsxs("button", { type: "button", onClick: toggleVoice, "aria-pressed": listening, "aria-label": micLabel, className: `flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-all duration-300 ${listening ? "mic-pulse border-ember-500 bg-ember-500/15" : "border-graphite-600 bg-graphite-850 hover:border-gold-400 hover:bg-graphite-800"}`, children: [
        /* @__PURE__ */ jsx("span", { className: `flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${listening ? "bg-ember-500 text-white" : "bg-gold-400/15 text-gold-400"}`, children: /* @__PURE__ */ jsx(Icon, { name: speaking ? "volume2" : "mic", className: "h-5 w-5" }) }),
        /* @__PURE__ */ jsxs("span", { className: "flex-1", children: [
          /* @__PURE__ */ jsx("span", { className: `block text-sm font-semibold ${listening ? "text-white" : "text-graphite-100"}`, children: voiceTitle }),
          /* @__PURE__ */ jsx("span", { className: "block text-[11px] leading-snug text-graphite-400", children: voiceStatus })
        ] }),
        listening && /* @__PURE__ */ jsxs("span", { className: "flex items-end gap-1 pr-1", "aria-hidden": "true", children: [
          /* @__PURE__ */ jsx("span", { className: "voice-dot h-1.5 w-1.5 rounded-full bg-ember-400" }),
          /* @__PURE__ */ jsx("span", { className: "voice-dot h-2.5 w-1.5 rounded-full bg-ember-400" }),
          /* @__PURE__ */ jsx("span", { className: "voice-dot h-1.5 w-1.5 rounded-full bg-ember-400" })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxs("form", { className: "flex items-center gap-2 p-3", onSubmit: (e) => {
        e.preventDefault();
        send(input);
      }, children: [
        /* @__PURE__ */ jsx("label", { htmlFor: "chat-input", className: "sr-only", children: "Ask a question" }),
        /* @__PURE__ */ jsx("input", { id: "chat-input", ref: inputRef, value: input, onChange: (e) => setInput(e.target.value), placeholder: "Ask about services…", className: "flex-1 rounded-md border border-graphite-600 bg-graphite-950 px-3.5 py-2.5 text-sm text-graphite-100 placeholder:text-graphite-500 focus:border-gold-400 focus:outline-none" }),
        /* @__PURE__ */ jsx("button", { type: "submit", "aria-label": "Send message", className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-ember-500 text-white transition-colors hover:bg-ember-400", children: /* @__PURE__ */ jsx(Icon, { name: "send", className: "h-4 w-4" }) })
      ] }),
      /* @__PURE__ */ jsxs("p", { className: "flex items-center gap-1.5 px-4 pb-3 text-[11px] text-graphite-500", children: [
        /* @__PURE__ */ jsx(Icon, { name: "info", className: "h-3.5 w-3.5 shrink-0" }),
        "Automated website assistant — browser-based, limited to info on this page. For anything else, call (407) 508-1801."
      ] })
    ] }),
    !open && /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => setOpen(true), "aria-haspopup": "dialog", "aria-expanded": open, "aria-label": "Talk to Joel AI — ask about services or use voice", className: "fixed right-4 bottom-40 z-50 flex h-14 items-center gap-2.5 rounded-full bg-gold-400 py-3 pr-5 pl-4 text-sm font-bold tracking-wide text-graphite-950 shadow-2xl shadow-black/40 transition-all duration-300 hover:scale-[1.03] hover:bg-gold-300 hover:shadow-black/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300 md:right-24 md:bottom-6", children: [
      /* @__PURE__ */ jsx("span", { "aria-hidden": "true", className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-graphite-950/10", children: /* @__PURE__ */ jsx(Icon, { name: "mic", className: "h-5 w-5" }) }),
      "Talk to Joel AI"
    ] })
  ] });
}
function MobileBar({
  onEstimate
}) {
  return /* @__PURE__ */ jsx("nav", { "aria-label": "Quick actions", className: "fixed inset-x-0 bottom-0 z-40 border-t border-graphite-700 bg-graphite-950/90 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-4", children: [
    /* @__PURE__ */ jsxs("a", { href: PHONE_TEL, className: "flex flex-col items-center gap-1 py-2.5 text-graphite-300 transition-colors hover:text-white", children: [
      /* @__PURE__ */ jsx(Icon, { name: "phone", className: "h-5 w-5 text-ember-400" }),
      /* @__PURE__ */ jsx("span", { className: "text-[11px] font-semibold", children: "Call" })
    ] }),
    /* @__PURE__ */ jsxs("a", { href: PHONE_SMS, className: "flex flex-col items-center gap-1 py-2.5 text-graphite-300 transition-colors hover:text-white", children: [
      /* @__PURE__ */ jsx(Icon, { name: "sms", className: "h-5 w-5 text-gold-400" }),
      /* @__PURE__ */ jsx("span", { className: "text-[11px] font-semibold", children: "Text" })
    ] }),
    /* @__PURE__ */ jsxs("a", { href: MAPS_DIRECTIONS, target: "_blank", rel: "noopener noreferrer", className: "flex flex-col items-center gap-1 py-2.5 text-graphite-300 transition-colors hover:text-white", children: [
      /* @__PURE__ */ jsx(Icon, { name: "navigation", className: "h-5 w-5 text-gold-400" }),
      /* @__PURE__ */ jsx("span", { className: "text-[11px] font-semibold", children: "Directions" })
    ] }),
    /* @__PURE__ */ jsxs("button", { type: "button", onClick: onEstimate, className: "flex flex-col items-center gap-1 py-2.5 text-graphite-300 transition-colors hover:text-white", children: [
      /* @__PURE__ */ jsx(Icon, { name: "wrench", className: "h-5 w-5 text-ember-400" }),
      /* @__PURE__ */ jsx("span", { className: "text-[11px] font-semibold", children: "Estimate" })
    ] })
  ] }) });
}
function Home() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [chatOpen, setChatOpen] = useState(false);
  useReveal();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, {
      passive: true
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const close = () => setMobileNavOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);
  const scrollToEstimate = (serviceTitle = "") => {
    if (serviceTitle) setSelectedService(serviceTitle);
    setMobileNavOpen(false);
    document.getElementById("estimate")?.scrollIntoView({
      behavior: "smooth"
    });
  };
  const requestService = (title) => scrollToEstimate(title);
  return /* @__PURE__ */ jsxs("div", { id: "top", className: "min-h-dvh", children: [
    /* @__PURE__ */ jsx(Header, { mobileOpen: mobileNavOpen, setMobileOpen: setMobileNavOpen, scrolled }),
    /* @__PURE__ */ jsxs("main", { id: "main", children: [
      /* @__PURE__ */ jsx(Hero, { onEstimate: () => scrollToEstimate() }),
      /* @__PURE__ */ jsx(TrustStrip, {}),
      /* @__PURE__ */ jsx(Services, { onRequest: requestService }),
      /* @__PURE__ */ jsx(NoStartCTA, {}),
      /* @__PURE__ */ jsx(HowItWorks, {}),
      /* @__PURE__ */ jsx(WhyJoel, {}),
      /* @__PURE__ */ jsx(Reviews, {}),
      /* @__PURE__ */ jsx(ServiceArea, {}),
      /* @__PURE__ */ jsx(EstimateForm, { selectedService, onServiceChange: setSelectedService })
    ] }),
    /* @__PURE__ */ jsx(Footer, {}),
    /* @__PURE__ */ jsx(FloatingActions, { onEstimate: () => scrollToEstimate(), hidden: chatOpen }),
    /* @__PURE__ */ jsx(ChatWidget, { open: chatOpen, setOpen: setChatOpen }),
    /* @__PURE__ */ jsx(MobileBar, { onEstimate: () => scrollToEstimate() })
  ] });
}
export {
  Home as component
};
