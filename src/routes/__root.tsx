import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "~/styles/app.css?url";

const FAVICON = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0a1124"/><path d="M41.4 18.1a1 1 0 0 0 0 1.4l4.8 4.8a1 1 0 0 0 1.4 0l11.3-11.3a18 18 0 0 1-23.8 23.8L13.2 46.9a6.36 6.36 0 0 1-9-9l9.9-9.9a18 18 0 0 1 23.8-23.8z" fill="#c8102e"/></svg>`,
)}`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title:
          "JR's Auto Repair | Honest Auto Repair in Winter Garden, FL",
      },
      {
        name: "description",
        content:
          "JR's Auto Repair in Winter Garden, FL — diagnostics, brakes, oil changes, and general repair at 704 S Dillard St. Rated 4.7 stars from 93 Google reviews. Call (407) 347-8844.",
      },
      {
        name: "keywords",
        content:
          "auto repair, auto shop, mechanic, Winter Garden, FL, oil change, brakes, diagnostics, check engine, JR's Auto Repair",
      },
      { name: "theme-color", content: "#0a1124" },
      { name: "robots", content: "index, follow" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "JR's Auto Repair" },
      {
        property: "og:title",
        content: "JR's Auto Repair | Honest Auto Repair in Winter Garden, FL",
      },
      {
        property: "og:description",
        content:
          "Local auto repair in Winter Garden, FL. Diagnostics, brakes, oil changes, and general repair — explained in plain English. Call (407) 347-8844.",
      },
      {
        property: "og:image",
        content:
          "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1200&q=80",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: FAVICON },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      { rel: "preconnect", href: "https://images.unsplash.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap",
      },
    ],
  }),
  notFoundComponent: () => <div>Page not found</div>,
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
        {children}
        <Scripts />
      </body>
    </html>
  );
}
