export interface HeroSlide {
  image?: string; // optional: a file in apps/web/public/images/hero/, as /images/hero/<name>.webp
  gradient: string; // shown as fallback when no image is set
}

// The scroller cross-fades through these. Photos: Wikimedia Commons (CC
// BY-SA / CC BY), hotlink-safe — gradient is the fallback if one fails.
export const HERO_SLIDES: HeroSlide[] = [
  {
    image:
      "/images/hero/banner_01.webp",
    gradient: "linear-gradient(120deg,#7c2d12,#ea580c)",
  },
  {
    image:
      "/images/hero/banner_02.webp",
    gradient: "linear-gradient(120deg,#111827,#f97316)",
  },
  {
    image:
      "/images/hero/banner_03.webp",
    gradient: "linear-gradient(120deg,#9a3412,#fb923c)",
  },
];

export const HERO_ROTATE_MS = 5000;
export const HERO_HEADING_PREFIX = "Your ride from";
export const HERO_HEADING_SUFFIX = "anywhere you go";
export const HERO_CITY_ROTATE_MS = 2600;
export const HERO_SUBHEADING =
  "Local, outstation, airport and rental cabs — booked in minutes.";