// Lightweight site-wide data used on every page (nav, footer, layout, contact form).
// Keep this file small: page content belongs in ./site-data, which only loads on pages that use it.
import logo from "@/assets/logo.webp";

/** The site's public address, used for canonical links and social sharing. No trailing slash. */
export const SITE_URL = "https://designphoenix.netlify.app";

/**
 * Sections visitors can't open for now. Their links show a padlock or are hidden, and their
 * addresses show a "locked" page. To unlock one, remove it from this list.
 */
export const LOCKED_SECTIONS: string[] = ["/portfolio", "/success-stories"];

export function isLocked(path: string) {
  const p = path.toLowerCase();
  return LOCKED_SECTIONS.some((s) => p === s || p.startsWith(`${s}/`));
}

export const STUDIO = {
  name: "DesignPhoenix",
  tagline: "Leading Creative Education Institute",
  email: "designphoenixavgc@gmail.com",
  phone: "+91 8220779312",
  phoneRaw: "8220779312",
  whatsappNumber: "918220779312",
  whatsapp: "https://api.whatsapp.com/send?phone=918220779312",
  whatsappApiUrl: (message?: string) =>
    `https://api.whatsapp.com/send?phone=918220779312${message ? `&text=${encodeURIComponent(message)}` : ""}`,
  address: "Hosur, Tamil Nadu",
  /** Every location, listed in the footer and on the contact page. */
  locations: ["Hosur, Tamil Nadu", "Chennai, Tamil Nadu", "Salem, Tamil Nadu"],
  logo,
  // Social profiles for the footer icons. An icon only appears once its URL is filled in.
  socials: {
    instagram: "",
    linkedin: "",
    youtube: "",
  },
};

export type Track =
  | "Creative Design"
  | "Animation & VFX"
  | "Gaming & Immersive"
  | "Film & Media"
  | "Marketing & Digital"
  | "Architecture & Visualization";

export const tracks: ("All" | Track)[] = [
  "All",
  "Creative Design",
  "Animation & VFX",
  "Gaming & Immersive",
  "Film & Media",
  "Marketing & Digital",
  "Architecture & Visualization",
];

export type CourseSummary = {
  slug: string;
  name: string;
  track: Track;
  duration: string;
};

/** Every course's name, track and duration. Full course details are in ./site-data. */
export const courseCatalog: CourseSummary[] = [
  {
    slug: "vfx-visual-effects",
    name: "VFX & Visual Effects",
    track: "Animation & VFX",
    duration: "6 & 12 Months",
  },
  {
    slug: "animation-masterclass",
    name: "Animation",
    track: "Animation & VFX",
    duration: "6 & 12 Months",
  },
  {
    slug: "game-design-development",
    name: "Game Design & Development",
    track: "Gaming & Immersive",
    duration: "6 & 12 Months",
  },
  {
    slug: "3d-modeling-design",
    name: "3D Modeling & Design",
    track: "Creative Design",
    duration: "3 & 6 Months",
  },
  {
    slug: "unreal-engine-realtime",
    name: "Unreal Engine & Real-Time 3D",
    track: "Gaming & Immersive",
    duration: "6 & 12 Months",
  },
  {
    slug: "ui-ux-product-design",
    name: "UI/UX & Product Design",
    track: "Creative Design",
    duration: "3 & 6 Months",
  },
  {
    slug: "graphic-design-visual-comm",
    name: "Graphic Design & Visual Communication",
    track: "Creative Design",
    duration: "3 & 6 Months",
  },
  {
    slug: "video-editing-post-production",
    name: "Video Editing & Post-Production",
    track: "Film & Media",
    duration: "3 & 6 Months",
  },
  {
    slug: "motion-graphics-design",
    name: "Motion Graphics & Motion Design",
    track: "Animation & VFX",
    duration: "3 & 6 Months",
  },
  {
    slug: "cinematography-filmmaking",
    name: "Cinematography & Filmmaking",
    track: "Film & Media",
    duration: "6 & 12 Months",
  },
  {
    slug: "photography-masterclass",
    name: "Photography",
    track: "Film & Media",
    duration: "3 & 6 Months",
  },
  {
    slug: "jewellery-cad-design",
    name: "Jewellery CAD & Design",
    track: "Creative Design",
    duration: "3 & 6 Months",
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    track: "Marketing & Digital",
    duration: "3 & 6 Months",
  },
  {
    slug: "multimedia-digital-media",
    name: "Multimedia & Digital Media",
    track: "Film & Media",
    duration: "3 & 6 Months",
  },
  {
    slug: "ar-vr-immersive-design",
    name: "AR/VR & Immersive Design",
    track: "Gaming & Immersive",
    duration: "6 & 12 Months",
  },
  {
    slug: "architecture-visualization",
    name: "Architecture & Visualization",
    track: "Architecture & Visualization",
    duration: "3 & 6 Months",
  },
  {
    slug: "fashion-design",
    name: "Fashion Design & 3D CAD",
    track: "Creative Design",
    duration: "6 & 12 Months",
  },
  {
    slug: "product-industrial-design",
    name: "Product & Industrial Design",
    track: "Creative Design",
    duration: "6 & 12 Months",
  },
];

export function catalogEntry(slug: string): CourseSummary {
  const entry = courseCatalog.find((c) => c.slug === slug);
  if (!entry) throw new Error(`Unknown course slug: ${slug}`);
  return entry;
}
