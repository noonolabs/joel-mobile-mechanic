import { BUSINESS } from "../lib/business";
import { Icon } from "./Icon";

export function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-navy-950 py-16 text-white sm:py-20">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,16,46,0.22),transparent_60%)]"
      />
      <div className="container-x relative">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="text-center lg:text-left">
            <span className="eyebrow !border-white/20 !bg-white/10 !text-accent-200">
              Customer reviews
            </span>
            <div className="mt-6 flex items-center justify-center gap-4 lg:justify-start">
              <span className="font-display text-7xl font-extrabold tracking-tight text-white">
                {BUSINESS.rating}
              </span>
              <div className="text-left">
                <span className="flex text-gold-400" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Icon
                      key={i}
                      name="star"
                      size={22}
                      className={i === 5 ? "text-navy-400/70" : "fill-current"}
                    />
                  ))}
                </span>
                <p className="mt-1 text-sm text-navy-100/85">
                  Average rating from{" "}
                  <strong className="font-bold text-white">{BUSINESS.reviewCount}</strong>{" "}
                  Google reviews
                </p>
              </div>
            </div>
            <p className="mx-auto mt-6 max-w-md text-navy-100/90 lg:mx-0">
              We don&rsquo;t copy customer quotes here — the honest picture is on
              Google. Read what Winter Garden drivers say about us, then stop by
              and judge for yourself.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <a
                href={BUSINESS.googleReviewsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <Icon name="external-link" size={16} />
                Read Google reviews
              </a>
              <a href={BUSINESS.directionsUrl} target="_blank" rel="noreferrer" className="btn-outline-light">
                <Icon name="map-pin" size={16} />
                Visit the shop
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <span className="flex text-gold-400" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Icon key={i} name="star" size={16} className="fill-current" />
                ))}
              </span>
              <h3 className="mt-3 font-display text-sm font-bold">Rated 4.7 out of 5</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-navy-100/80">
                Consistent strong ratings across 93 Google reviews from local drivers.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-600 text-white">
                <Icon name="wrench" size={18} />
              </span>
              <h3 className="mt-3 font-display text-sm font-bold">Real repair work</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-navy-100/80">
                Brakes, oil changes, diagnostics, and general repair — the everyday
                work that keeps Winter Garden moving.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-600 text-white">
                <Icon name="map-pin" size={18} />
              </span>
              <h3 className="mt-3 font-display text-sm font-bold">Local &amp; reachable</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-navy-100/80">
                {BUSINESS.address.street}, Winter Garden, FL — call{" "}
                <a href={`tel:${BUSINESS.phoneTel}`} className="font-semibold text-white underline underline-offset-2">
                  {BUSINESS.phoneDisplay}
                </a>{" "}
                with questions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
