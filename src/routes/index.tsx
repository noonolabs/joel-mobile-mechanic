import { createFileRoute } from "@tanstack/react-router";
import { About } from "~/components/About";
import { AssistantLauncher } from "~/components/assistant/AssistantLauncher";
import { AssistantProvider } from "~/components/assistant/AssistantContext";
import { BottomBar } from "~/components/BottomBar";
import { Contact } from "~/components/Contact";
import { Faq } from "~/components/Faq";
import { Footer } from "~/components/Footer";
import { Header } from "~/components/Header";
import { Hero } from "~/components/Hero";
import { Reviews } from "~/components/Reviews";
import { Services } from "~/components/Services";
import { ShopDetails } from "~/components/ShopDetails";
import { BUSINESS, OPENING_HOURS_SPEC } from "~/lib/business";

export const Route = createFileRoute("/")({
  component: Home,
});

// LocalBusiness structured data for local SEO. Only owner-provided facts are
// included — no invented prices, warranties, or guarantees.
const LOCAL_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: BUSINESS.name,
  description:
    "Local auto repair shop in Winter Garden, FL offering diagnostics, brakes, oil changes, and general repair.",
  telephone: BUSINESS.phoneTel,
  email: BUSINESS.email,
  image:
    "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1200&q=80",
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.address.street,
    addressLocality: BUSINESS.address.city,
    addressRegion: BUSINESS.address.state,
    postalCode: BUSINESS.address.zip,
    addressCountry: "US",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: String(BUSINESS.rating),
    reviewCount: String(BUSINESS.reviewCount),
    bestRating: "5",
  },
  openingHoursSpecification: OPENING_HOURS_SPEC,
  // Owner-supplied shop facts — mirror the visible Shop Details section.
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Wheelchair accessible entrance", value: true },
    { "@type": "LocationFeatureSpecification", name: "Wheelchair accessible parking lot", value: true },
    { "@type": "LocationFeatureSpecification", name: "Mechanic", value: true },
    { "@type": "LocationFeatureSpecification", name: "Restroom", value: true },
  ],
  paymentAccepted: "Credit Cards, Debit Cards, NFC Mobile Payments",
  priceRange: "$$",
  areaServed: { "@type": "City", name: "Winter Garden" },
  sameAs: [BUSINESS.googleReviewsUrl],
};

function Home() {
  return (
    <AssistantProvider>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <About />
        <ShopDetails />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <BottomBar />
      <AssistantLauncher />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_SCHEMA) }}
      />
    </AssistantProvider>
  );
}
