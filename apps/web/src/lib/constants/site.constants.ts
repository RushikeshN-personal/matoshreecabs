// Canonical production origin, no trailing slash.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.matoshreecabs.com"
).replace(/\/+$/, "");

export const SITE = {
  name: "Matoshree Cabs",
  tagline: "Cabs across Maharashtra for Outstation, Airport & Local Trips",
  logo: "/logo.png",
  // Used by the "Book on Call" tel: link.
  phone: "+919421171814",
  phoneDisplay: "+91 9421171814",
  // WhatsApp — digits only (country code + number, no +), for wa.me links.
  whatsapp: "919421171814",
  email: "info@matoshreecabs.com",
} as const;