import { BUSINESS } from "../lib/business";
import { Icon } from "./Icon";
import { Img } from "./Img";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy-950 text-white">
      {/* Ambient background: navy gradient + red glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(200,16,46,0.35),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(77,118,189,0.25),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="container-x relative grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-24">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold tracking-wide text-navy-100">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {BUSINESS.hoursNote} &middot; Winter Garden, FL
          </span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl xl:text-6xl">
            Honest auto repair
            <br />
            <span className="bg-gradient-to-r from-accent-400 to-accent-600 bg-clip-text text-transparent">
              done right.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-navy-100/90">
            {BUSINESS.name} is a local auto repair shop serving Winter Garden,
            Florida. Diagnostics, brakes, oil changes, and general repair —
            explained in plain English, before any work begins.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={`tel:${BUSINESS.phoneTel}`} className="btn-primary">
              <Icon name="phone" size={17} />
              Call {BUSINESS.phoneDisplay}
            </a>
            <a href="#contact" className="btn-outline-light">
              Request Service
            </a>
            <a href={BUSINESS.directionsUrl} target="_blank" rel="noreferrer" className="btn-ghost-dark !text-white hover:!bg-white/10">
              <Icon name="map-pin" size={17} />
              Directions
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-navy-100/85">
            <a
              href={BUSINESS.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
              aria-label={`Rated ${BUSINESS.rating} out of 5 from ${BUSINESS.reviewCount} Google reviews — open Google reviews in a new tab`}
            >
              <span className="flex text-gold-400" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Icon
                    key={i}
                    name="star"
                    size={16}
                    className={i === 5 ? "text-navy-400/60" : "fill-current"}
                  />
                ))}
              </span>
              <span>
                <strong className="font-bold text-white">{BUSINESS.rating}</strong> from{" "}
                {BUSINESS.reviewCount} Google reviews
              </span>
              <Icon
                name="external-link"
                size={14}
                className="opacity-0 transition group-hover:opacity-100"
              />
            </a>
            <span className="hidden h-4 w-px bg-white/20 sm:block" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5">
              <Icon name="clock" size={15} className="text-accent-400" />
              Open 7 days a week
            </span>
          </div>
        </div>

        <div className="relative animate-fade-up lg:justify-self-end" style={{ animationDelay: "120ms" }}>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
            <Img
              src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1100&q=80"
              alt="Mechanic in a repair shop working on a car engine"
              className="aspect-[4/3] w-full"
              fallbackClassName="bg-gradient-to-br from-navy-700 to-navy-950"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-xl border border-white/15 bg-navy-950/80 px-4 py-3 backdrop-blur">
              <div>
                <p className="font-display text-sm font-bold text-white">{BUSINESS.name}</p>
                <p className="text-xs text-navy-100/80">{BUSINESS.fullAddress}</p>
              </div>
              <a
                href={BUSINESS.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-600 text-white transition hover:bg-accent-700"
                aria-label="Get directions to the shop"
              >
                <Icon name="map-pin" size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Trust strip */}
      <div className="relative border-t border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="container-x grid grid-cols-1 gap-x-8 gap-y-4 py-5 text-sm text-navy-100/90 sm:grid-cols-3">
          <p className="inline-flex items-center gap-2.5">
            <Icon name="shield" size={18} className="shrink-0 text-accent-400" />
            Diagnostics explained in plain language
          </p>
          <p className="inline-flex items-center gap-2.5">
            <Icon name="star" size={18} className="shrink-0 fill-current text-gold-400" />
            Rated {BUSINESS.rating}&starf; — {BUSINESS.reviewCount} Google reviews
          </p>
          <p className="inline-flex items-center gap-2.5">
            <Icon name="map-pin" size={18} className="shrink-0 text-accent-400" />
            Local to Winter Garden at {BUSINESS.address.street}
          </p>
        </div>
      </div>
    </section>
  );
}
