export interface ProjectTheme {
  /** Card's resting background. */
  bg: string;
  /** Primary color: border, hover glow, bold responsibility tags. */
  accent: string;
  /** Soft tint of accent: muted tool tags. */
  accentSoft: string;
  /** Hover color-wash gradient, pale to rich. */
  fillFrom: string;
  fillTo: string;
  /** Icon badge background (solid or gradient CSS string). */
  iconBg: string;
  /** Fallback initials (used as alt text / non-visual fallback). */
  mark: string;
  image?: string;
  /** CSS object-position for the hero `image`; defaults to "left top". */
  imagePosition?: string;
  /** How the hero `image` should fill its frame; defaults to "cover". */
  imageFit?: "cover" | "contain";
  /** Real project/company logo. Used as the corner badge, and as the
   * centered card hero (on the fillFrom/fillTo gradient) for projects
   * with no photo `image` to show. */
  logo?: string;
}

export const caseStudyTheme: Record<string, ProjectTheme> = {
  "flex-academy": {
    bg: "#f4f1e8",
    accent: "#526dff",
    accentSoft: "#dfe4ff",
    fillFrom: "#071b14",
    fillTo: "#3557f4",
    iconBg: "linear-gradient(135deg, #3557f4, #061811)",
    mark: "FA",
    image: "/case-studies/flex-academy/live-hero.webp",
    imagePosition: "left top",
  },
  "clean-ops": {
    bg: "#e5e0d5",
    accent: "#5fa890",
    accentSoft: "#c7d2cb",
    fillFrom: "#0c2b26",
    fillTo: "#163d36",
    iconBg: "linear-gradient(135deg, #163d36, #0c2b26)",
    mark: "C/O",
    image: "/case-studies/clean-ops/schedule.webp",
    imagePosition: "left top",
  },
  chronicle: {
    bg: "#eef1e9",
    accent: "#2e4a6b",
    accentSoft: "#dbe3ee",
    fillFrom: "#eef2f8",
    fillTo: "#5c7ea3",
    iconBg: "linear-gradient(135deg, #5c7ea3, #1f3a52)",
    mark: "CH",
    image: "/case-studies/chronicle/map-concert-of-europe-1815.jpg",
  },
  roomease: {
    bg: "#f5f1e6",
    accent: "#c9941a",
    accentSoft: "#f7ecd0",
    fillFrom: "#fdf3d9",
    fillTo: "#eab848",
    iconBg: "linear-gradient(135deg, #f0b429, #8a5a0a)",
    mark: "RE",
    image: "/case-studies/roomease/hero.png",
    imagePosition: "center 30%",
  },
  "hera-fertility": {
    bg: "#e9edf2",
    accent: "#3a6b93",
    accentSoft: "#dbe7f0",
    fillFrom: "#eaf2f8",
    fillTo: "#6fa0c4",
    iconBg: "linear-gradient(135deg, #5a92bf, #1f3a52)",
    mark: "HF",
    logo: "/case-studies/hera/hera-logo.png",
  },
  greenhouse: {
    bg: "#eef2e2",
    accent: "#2f9e6e",
    accentSoft: "#d8f0e4",
    fillFrom: "#e6f6ee",
    fillTo: "#4bc192",
    iconBg: "linear-gradient(135deg, #3fb37f, #1c5c3f)",
    mark: "GH",
    image: "/case-studies/greenhouse/greenhouse-hero-collage.jpg",
  },
  forcen: {
    bg: "#f5f1ea",
    accent: "#d9871f",
    accentSoft: "#f0e6d5",
    fillFrom: "#fdf1de",
    fillTo: "#eaa64a",
    iconBg: "linear-gradient(135deg, #c9ccd0, #2b2e33)",
    mark: "FN",
    image: "/case-studies/forceN/homepage-hero.png",
    imagePosition: "center 40%",
    logo: "/case-studies/forceN/forcen-logo.jpg",
  },
  "pill-pal": {
    bg: "#efe9f6",
    accent: "#6a4a99",
    accentSoft: "#e7dff2",
    fillFrom: "#f3eefa",
    fillTo: "#a983d1",
    iconBg: "linear-gradient(135deg, #9b7bc4, #4a2f73)",
    mark: "PP",
    image: "/case-studies/pill-pal/wireframe-mymeds-list.png",
    imageFit: "contain",
    imagePosition: "center",
  },
  pathpeer: {
    bg: "#fdece0",
    accent: "#c9591a",
    accentSoft: "#f8ddc9",
    fillFrom: "#fdece0",
    fillTo: "#f0a066",
    iconBg: "linear-gradient(135deg, #f0954a, #a3430f)",
    mark: "PA",
    image: "/case-studies/pathpeer/pathpeer-hero-home.png",
    logo: "/case-studies/pathpeer/pathpeer-logo.jpg",
  },
  informatica: {
    bg: "#eaf3fb",
    accent: "#4a7fab",
    accentSoft: "#dbe9f5",
    fillFrom: "#eaf3fb",
    fillTo: "#7fb0dd",
    iconBg: "linear-gradient(135deg, #7fb0dd, #b23a3a)",
    mark: "IN",
    logo: "/case-studies/informatica/informatica-logo.png",
  },
  "uwmsa-redesign": {
    bg: "#f6f1e6",
    accent: "#b8892f",
    accentSoft: "#f0e4c9",
    fillFrom: "#f8efd7",
    fillTo: "#d8a648",
    iconBg: "linear-gradient(135deg, #d8a648, #8a5f16)",
    mark: "UW",
  },
  "cities-of-east": {
    bg: "#f4ecdd",
    accent: "#a96f30",
    accentSoft: "#eaddc6",
    fillFrom: "#f3e7d2",
    fillTo: "#c79350",
    iconBg: "linear-gradient(135deg, #c79350, #7a4d1c)",
    mark: "CE",
  },
  "uwosp-redesign": {
    bg: "#eef2fb",
    accent: "#2f5fd8",
    accentSoft: "#dbe4fb",
    fillFrom: "#e6edfc",
    fillTo: "#6f92e8",
    iconBg: "linear-gradient(135deg, #4f74e0, #21387f)",
    mark: "OS",
  },
};
