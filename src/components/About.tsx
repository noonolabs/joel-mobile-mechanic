import { BUSINESS } from "../lib/business";
import { Icon } from "./Icon";
import { Img } from "./Img";

const POINTS = [
  {
    icon: "gauge" as const,
    title: "Plain-English diagnostics",
    text: "We explain what's wrong, what it means, and what it takes to fix it — before any work starts.",
  },
  {
    icon: "check" as const,
    title: "Honest estimates",
    text: "We'll talk through your vehicle and give you a straight answer. No online price lists, no surprises.",
  },
  {
    icon: "map-pin" as const,
    title: "Local, on S Dillard St",
    text: `Based in Winter Garden at ${BUSINESS.address.street}, right in the heart of the community.`,
  },
  {
    icon: "star" as const,
    title: "Community-rated",
    text: `Rated ${BUSINESS.rating}&starf; from ${BUSINESS.reviewCount} Google reviews — see what drivers say on Google.`,
  },
];

export function About() {
  return (
    <section id="about" className="bg-white py-16 sm:py-20">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -left-4 -top-4 h-28 w-28 rounded-2xl border-2 border-accent-200"
          />
          <Img
            src="https://images.unsplash.com/photo-1504222490345-c075b6008014?auto=format&fit=crop&w=1000&q=80"
            alt="Mechanic in a workshop inspecting a car on a lift"
            className="relative aspect-[4/3] w-full rounded-2xl shadow-lift"
            fallbackClassName="bg-gradient-to-br from-navy-700 to-navy-950"
          />
          <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-xl border border-navy-100 bg-white px-4 py-3 shadow-lift sm:right-8">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-600 text-white">
              <Icon name="car" size={20} />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-navy-950">{BUSINESS.name}</p>
              <p className="text-xs text-navy-600">Winter Garden, FL</p>
            </div>
          </div>
        </div>

        <div>
          <span className="eyebrow">About the shop</span>
          <h2 className="h-display mt-4">
            A local shop that treats your car — and you — right
          </h2>
          <p className="mt-5 leading-relaxed text-navy-700">
            {BUSINESS.name} is an auto repair shop at {BUSINESS.fullAddress}. Whether
            it&rsquo;s a check-engine light, worn brakes, or a car that just
            doesn&rsquo;t feel right, our team works to get you back on the road
            safely — with clear communication at every step.
          </p>

          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {POINTS.map((p) => (
              <li key={p.title} className="flex gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-accent-400">
                  <Icon name={p.icon} size={19} />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-navy-950">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-navy-600">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn-primary">
              <Icon name="send" size={16} />
              Request service
            </a>
            <a href={BUSINESS.directionsUrl} target="_blank" rel="noreferrer" className="btn-outline-dark">
              <Icon name="map-pin" size={16} />
              Get directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
