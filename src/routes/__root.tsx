import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import appCss from "~/styles/app.css?url";

const SITE_URL = "https://2a3eb8e8df48a90767457d3006eb78aa.ctonew.app";
const TITLE = "Joel Mobile Mechanic | Mobile Auto Repair in Kissimmee, FL";
const DESCRIPTION =
  "Joel Mobile Mechanic brings professional mobile auto repair to your driveway in Kissimmee, Florida — no towing, no waiting rooms. Call or text (407) 508-1801 for diagnostics, brakes, batteries, and more.";
const OG_IMAGE =
  "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=80";

const FAVICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E%F0%9F%94%A7%3C/text%3E%3C/svg%3E";

const schema = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: "Joel Mobile Mechanic",
  description:
    "Mobile auto repair service in Kissimmee, Florida. Joel Mobile Mechanic brings professional auto repair to your location.",
  url: SITE_URL,
  image: OG_IMAGE,
  telephone: "+14075081801",
  address: {
    "@type": "PostalAddress",
    streetAddress: "78 Venus Dr",
    addressLocality: "Kissimmee",
    addressRegion: "FL",
    postalCode: "34746",
    addressCountry: "US",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.6",
    reviewCount: "161",
    bestRating: "5",
  },
  areaServed: "Kissimmee, Florida",
};

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "theme-color", content: "#090b0e" },
      { name: "robots", content: "index, follow" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Joel Mobile Mechanic" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: FAVICON },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap",
      },
      { rel: "canonical", href: SITE_URL },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(schema) }],
  }),
  notFoundComponent: () => (
    <main className="flex min-h-dvh items-center justify-center px-6">
      <p className="text-graphite-300">Page not found.</p>
    </main>
  ),
  component: RootComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-gold-400 focus:px-4 focus:py-2 focus:font-semibold focus:text-graphite-950"
        >
          Skip to content
        </a>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
