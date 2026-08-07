import { SERVICES } from "../lib/business";
import { Icon } from "./Icon";

export function Services() {
  return (
    <section id="services" className="bg-navy-50/60 py-16 sm:py-20">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">What we do</span>
          <h2 className="h-display mt-4">Repair &amp; maintenance services</h2>
          <p className="mt-4 text-navy-700">
            From routine oil changes to full diagnostics — if it involves keeping
            your vehicle on the road, ask us about it.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {SERVICES.map((service, i) => (
            <article
              key={service.id}
              className="card group flex flex-col p-5 transition-all duration-200 hover:-translate-y-1 hover:border-accent-200 hover:shadow-lift"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-accent-400 transition-colors duration-200 group-hover:bg-accent-600 group-hover:text-white">
                <Icon name={service.icon as never} size={22} />
              </span>
              <h3 className="mt-4 font-display text-base font-bold text-navy-950">
                {service.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-600">
                {service.blurb}
              </p>
              <a
                href="#contact"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-600 transition group-hover:gap-2.5"
                aria-label={`Request ${service.title.toLowerCase()} service`}
              >
                Request service
                <Icon name="arrow-right" size={15} />
              </a>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-navy-500">
          Service descriptions are general guidance, not a price list. Call{" "}
          <a href="tel:+14073478844" className="font-semibold text-navy-700 underline underline-offset-2">
            (407) 347-8844
          </a>{" "}
          or request service and we&rsquo;ll talk about your vehicle specifically.
        </p>
      </div>
    </section>
  );
}
