import { useEffect, useState } from "react";
import { BUSINESS, NAV_LINKS } from "../lib/business";
import { Icon } from "./Icon";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-shadow duration-300 ${
        scrolled ? "shadow-lift" : ""
      } bg-navy-950/95 text-white backdrop-blur supports-[backdrop-filter]:bg-navy-950/90`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          className="flex min-w-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
          aria-label={`${BUSINESS.name} — back to top`}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-600 shadow-lift">
            <Icon name="wrench" size={18} className="text-white" />
          </span>
          <span className="truncate font-display text-lg font-bold tracking-tight">
            JR&rsquo;s <span className="text-accent-400">Auto Repair</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-semibold text-navy-100 transition hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="btn-primary ml-2 !py-2.5"
            aria-label={`Call ${BUSINESS.name} at ${BUSINESS.phoneDisplay}`}
          >
            <Icon name="phone" size={16} />
            <span className="hidden xl:inline">{BUSINESS.phoneDisplay}</span>
            <span className="xl:hidden">Call</span>
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white transition hover:bg-white/10 lg:hidden"
        >
          <Icon name={menuOpen ? "x" : "menu"} size={22} />
        </button>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="animate-fade-in border-t border-white/10 bg-navy-950 px-4 pb-4 pt-2 lg:hidden"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-3 text-sm font-semibold text-navy-100 transition hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="btn-primary mt-2 w-full"
            aria-label={`Call ${BUSINESS.name} at ${BUSINESS.phoneDisplay}`}
          >
            <Icon name="phone" size={16} />
            Call {BUSINESS.phoneDisplay}
          </a>
        </nav>
      ) : null}
    </header>
  );
}
