import { SHOP_DETAILS } from "../lib/business";
import { Icon } from "./Icon";

// Presentation layer for the owner-supplied shop facts (data lives in
// lib/business.ts). Each category renders as a heading plus the exact facts.
const CATEGORIES: {
  id: keyof typeof SHOP_DETAILS;
  title: string;
  icon: "check" | "wrench" | "droplets" | "car" | "credit-card";
}[] = [
  { id: "accessibility", title: "Accessibility", icon: "check" },
  { id: "serviceOptions", title: "Service options", icon: "wrench" },
  { id: "offerings", title: "Offerings", icon: "droplets" },
  { id: "amenities", title: "Amenities", icon: "car" },
  { id: "payments", title: "Payments", icon: "credit-card" },
];

export function ShopDetails() {
  return (
    <section
      id="shop-details"
      aria-labelledby="shop-details-heading"
      className="bg-navy-50/50 py-16 sm:py-20"
    >
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Shop details</span>
          <h2 id="shop-details-heading" className="h-display mt-4">
            Good to know before you visit
          </h2>
          <p className="mt-4 text-navy-700">
            The practical facts about the shop — accessibility, services, and
            how to pay.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CATEGORIES.map((c) => (
            <div key={c.id} className="card flex h-full flex-col p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-accent-400">
                <Icon name={c.icon} size={18} />
              </span>
              <h3 className="mt-3 font-display text-sm font-bold tracking-wide text-navy-950 uppercase">
                {c.title}
              </h3>
              <ul className="mt-2 space-y-1">
                {SHOP_DETAILS[c.id].map((item) => (
                  <li key={item} className="text-sm leading-relaxed text-navy-700">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
