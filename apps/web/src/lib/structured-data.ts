import { PICKUP_LOCATIONS } from "@matoshreecabs/shared";
import { SITE, SITE_URL } from "@/lib/constants/site.constants";
import type { RouteService } from "@/lib/constants/route-services.constants";
import type { CityPage } from "@/lib/constants/city-pages.constants";
import type { RouteFaq } from "@/lib/route-content";

const BUSINESS_ID = `${SITE_URL}/#localbusiness`;
const LOGO_URL = `${SITE_URL}${SITE.logo}`;
const CAB_PHOTO_URL =
  "https://matoshreecabs-assets-2026.s3.ap-south-1.amazonaws.com/vehicals/innova.png";

// Contact details, price range and hours sit on the LocalBusiness: schema.org
// doesn't define them for TaxiService, which is a Service.
// To add when available: streetAddress and postalCode in `address`, and a
// `sameAs` array of real profile links (Google Maps, Facebook, Instagram...).
const LOCAL_BUSINESS = {
  "@type": "LocalBusiness",
  "@id": BUSINESS_ID,
  name: SITE.name,
  url: `${SITE_URL}/`,
  logo: LOGO_URL,
  image: CAB_PHOTO_URL,
  telephone: SITE.phone,
  email: SITE.email,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
};

export function buildBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    "@id": `${SITE_URL}/#business`,
    name: SITE.name,
    url: `${SITE_URL}/`,
    logo: LOGO_URL,
    image: CAB_PHOTO_URL,
    description:
      "Cab service across Maharashtra for airport transfers, local rentals and one-way or round-trip outstation trips from Pune, Mumbai, Nashik, Nagpur, Kolhapur and more.",
    provider: LOCAL_BUSINESS,
    // Every city the booking form offers for pickup, plus Pimpri-Chinchwad,
    // which is booked as Pune.
    areaServed: [...PICKUP_LOCATIONS.map((l) => l.city), "Pimpri-Chinchwad"].map(
      (name) => ({ "@type": "City", name }),
    ),
  };
}

function faqNode(faq: RouteFaq[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function buildCityJsonLd(page: CityPage) {
  const name = `Cab Service in ${page.city}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name,
        serviceType: "Taxi service",
        url: `${SITE_URL}/cab-service/${page.slug}`,
        provider: LOCAL_BUSINESS,
        areaServed: { "@type": "City", name: page.city },
      },
      faqNode(page.faq),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name },
        ],
      },
    ],
  };
}

export function buildRouteJsonLd(
  route: RouteService,
  faq: RouteFaq[],
  sedanFare: number | null,
) {
  const url = `${SITE_URL}/services/${route.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: route.label,
        serviceType: "Outstation taxi",
        url,
        provider: LOCAL_BUSINESS,
        areaServed: [route.fromCity, route.toCity].map((name) => ({ "@type": "Place", name })),
        ...(sedanFare !== null && {
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            price: sedanFare,
            description: `Starting one-way sedan fare, ${route.fromCity} to ${route.toCity}`,
          },
        }),
      },
      faqNode(faq),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
          { "@type": "ListItem", position: 3, name: route.label },
        ],
      },
    ],
  };
}
