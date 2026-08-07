import { BUSINESS, NAV_LINKS } from "../lib/business";
import { Icon } from "./Icon";

export function Footer() {
  return (
    <footer className="bg-navy-950 pb-28 pt-14 text-navy-100 lg:pb-14">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a href="#top" className="inline-flex items-center gap-2.5" aria-label="Back to top">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-600 text-white">
                <Icon name="wrench" size={18} />
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-white">
                JR&rsquo;s <span className="text-accent-400">Auto Repair</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-navy-200/80">
              Honest auto repair in Winter Garden, Florida. Diagnostics, brakes,
              oil changes, and general repair — explained in plain English.
            </p>
            <div className="mt-5 flex items-center gap-2 text-sm">
              <span className="flex text-gold-400" aria-hidden="true">
                {[1, 2, 3, 4].map((i) => (
                  <Icon key={i} name="star" size={14} className="fill-current" />
                ))}
                <Icon name="star" size={14} className="text-navy-400/60" />
              </span>
              <span className="text-navy-200/80">
                {BUSINESS.rating}&starf; &middot; {BUSINESS.reviewCount} Google reviews
              </span>
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-navy-200/80 transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={BUSINESS.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-2.5 text-navy-200/80 transition hover:text-white"
                >
                  <Icon name="map-pin" size={16} className="mt-0.5 shrink-0 text-accent-400" />
                  {BUSINESS.fullAddress}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${BUSINESS.phoneTel}`}
                  className="flex items-center gap-2.5 text-navy-200/80 transition hover:text-white"
                >
                  <Icon name="phone" size={16} className="shrink-0 text-accent-400" />
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="flex items-center gap-2.5 text-navy-200/80 transition hover:text-white"
                >
                  <Icon name="mail" size={16} className="shrink-0 text-accent-400" />
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-navy-200/80">
                <Icon name="clock" size={16} className="mt-0.5 shrink-0 text-accent-400" />
                <span>
                  {BUSINESS.hoursNote}
                  <span className="block text-xs text-navy-300/70">{BUSINESS.hoursDetail}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-navy-300/70 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <span aria-hidden="true" />
        </div>
      </div>
    </footer>
  );
}
