export const profile = {
  name: "Shayan Hamidi",
  title: "Frontend Lead",
  location: "Tehran · Open to relocation",
  email: "sha.hamidi10@gmail.com",
  linkedin: "https://www.linkedin.com/in/shayan-hamidi2001/",
  github: "https://github.com/shayan-hamidi",
  telegram: "https://t.me/about_shine",
  summary:
    "Five years shipping production frontends — from Iran’s national tax platform to international media products and an enterprise AI shell. I lead teams, own hard UI systems, and keep the stack honest. I am enthusiastic about international projects and would love to relocate.",
};

export type Project = {
  id: string;
  name: string;
  dates: string;
  role: string;
  team?: string;
  intl?: boolean;
  stack: string[];
  points: string[];
  link?: string;
};

export type Sample = {
  id: string;
  name: string;
  summary: string;
  stack: string[];
  link: string;
  demo: string;
  image: string;
};

export const samples: Sample[] = [
  {
    id: "admin-dashboard-designer",
    name: "Admin Dashboard Designer",
    summary:
      "An arrangeable admin desk for a fictional company, Northline. Pulse, renewals, a read-only account file, and signal feeds. Sample data, not a live ledger.",
    stack: ["Next.js", "TypeScript", "CSS"],
    link: "https://github.com/shayan-hamidi/admin-dashboard-designer",
    demo: "https://admin-dashboard-designer.vercel.app",
    image: "/samples/admin-dashboard-designer.jpg",
  },
  {
    id: "inkora",
    name: "Inkora",
    summary:
      "A tattoo discovery product: gallery, favorites, collections, and an AI studio for concepts. Still in progress.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Supabase", "GSAP", "Motion"],
    link: "https://github.com/shayan-hamidi/Inkora",
    demo: "https://inkora-rust.vercel.app",
    image: "/samples/inkora.jpg",
  },
  {
    id: "sightline",
    name: "Sightline",
    summary:
      "Seat booking for a stadium and a cinema. Each room has its own form, then a 3D seat facing the match or the film. The screen plays the Sintel trailer.",
    stack: ["Vite", "TypeScript", "React Three Fiber", "react-spring"],
    link: "https://github.com/shayan-hamidi/sightline",
    demo: "https://shayan-sightline.vercel.app",
    image: "/samples/sightline.jpg",
  },
];

export type Certificate = {
  id: string;
  name: string;
  issuer: string;
  issued: string;
  url?: string;
};

export const certificates: Certificate[] = [
  {
    id: "html-css-depth",
    name: "HTML and CSS in Depth",
    issuer: "Meta",
    issued: "Jan 2023",
    url: "https://www.coursera.org/verify/XC27XPM7DBUS",
  },
  {
    id: "react-basics",
    name: "React Basics",
    issuer: "Meta",
    issued: "Jan 2023",
    url: "https://www.coursera.org/verify/PMCR7S9FVUC9",
  },
  {
    id: "version-control",
    name: "Version Control",
    issuer: "Meta",
    issued: "Jan 2023",
    url: "https://www.coursera.org/verify/NGPXWCHSA9BU",
  },
  {
    id: "advanced-react",
    name: "Advanced React.js",
    issuer: "Meta",
    issued: "Dec 2022",
    url: "https://www.coursera.org/verify/Q3N59NPXTXAH",
  },
  {
    id: "intro-frontend",
    name: "Introduction to Front-End Development",
    issuer: "Meta",
    issued: "Dec 2022",
    url: "https://www.coursera.org/verify/H3TKULXC9M5C",
  },
  {
    id: "programming-js",
    name: "Programming with JavaScript",
    issuer: "Meta",
    issued: "Dec 2022",
    url: "https://www.coursera.org/verify/LE5KTBMJPFK3",
  },
];

export const libraries = [
  "React",
  "Next.js",
  "Vue 3",
  "TypeScript",
  "Vite",
  "MUI",
  "Tailwind",
  "Vuetify",
  "TanStack Query",
  "React Hook Form",
  "React Native",
  "Expo",
  "Vitest",
  "i18n",
  "Axios",
  "BPMN",
];

export const projects: Project[] = [
  {
    id: "falcon",
    name: "Falcon AI",
    dates: "Apr 2026 – Present",
    role: "Frontend Lead",
    team: "Team of 5",
    intl: true,
    stack: ["Next.js 16", "React 19", "TypeScript", "TanStack Query", "Feature flags", "SSO/IAM"],
    points: [
      "Enterprise source hub: crawl, email, uploads with OCR, transcription, and text extraction.",
      "Chat with ask and agentic modes — including file creation — plus Google Drive and Dropbox ingest.",
      "Feature flags instead of long-lived version branches; IAM/SSO for auth. Owned the frontend features end to end.",
    ],
  },
  {
    id: "eflix",
    name: "Eflix",
    dates: "Jan 2026 – May 2026",
    role: "Frontend Lead",
    team: "Team of 4",
    intl: true,
    stack: ["Next.js 15", "React", "TypeScript", "MUI", "TanStack Query", "Vitest"],
    points: [
      "Kids-focused streaming product: admin CMS for movies, series, episodes, trailers, posters, and banners.",
      "Custom Puck-based vitrine designer so admins shape how the public site renders.",
      "Public site on Next.js; panel on a structured React/Vite codebase.",
    ],
  },
  {
    id: "itubix",
    name: "Itubix",
    dates: "Aug 2025 – Apr 2026",
    role: "Frontend Lead",
    team: "Team of 3",
    intl: true,
    stack: ["React", "Vite", "TypeScript", "MUI", "React Native", "Streaming"],
    points: [
      "YouTube-like platform: influencer upload panel, tags, and a public viewer experience.",
      "Streaming playback and player evaluation; cleaner package/alias architecture for shared UI.",
      "Shipped a React Native companion for mobile.",
    ],
  },
  {
    id: "sana",
    name: "Sana",
    dates: "Oct 2023 – Dec 2025",
    role: "Frontend Lead",
    team: "Team of 4",
    stack: ["React", "TypeScript", "BPMN", "Form engine", "MUI", "React Query"],
    points: [
      "Process automation with BPMN2 — user-task nodes load admin-designed dynamic forms.",
      "Claimed users fill and submit to advance the workflow; heavy form-engine and cartable UX.",
      "Grew into this lead from the Vue.js developer track. Longest early lead track; still available when that team needs help.",
    ],
  },
  {
    id: "samin",
    name: "Samin",
    dates: "Mar 2023 – Sep 2023",
    role: "Vue.js Developer",
    stack: ["Vue 3", "TypeScript", "Vite", "Tailwind", "Vuetify", "BPMN2"],
    points: [
      "Company process automation — letters, leave requests, multi-role flows — kept simple with BPMN2.",
      "Customized nodes and a large conditional stepper for customer dashboard data.",
      "Learned Vue 3 and the Composition API on the job for this product.",
    ],
  },
  {
    id: "taxpayer",
    name: "Iran Taxpayer System (مودیان)",
    dates: "Mar 2022 – Mar 2023",
    role: "React Developer",
    stack: ["React", "TypeScript", "MUI", "React Hook Form", "i18n", "Vitest"],
    points: [
      "National tax platform used across the country by people and accountants.",
      "Hard data-grid and performance work under real national usage; Axios, i18n, MUI, React Hook Form.",
      "Unit tests with Vitest — built by hand before coding agents were part of the workflow.",
    ],
  },
  {
    id: "paperscore",
    name: "PaperScore",
    dates: "Aug 2022 – Mar 2023",
    role: "Next.js Developer",
    intl: true,
    stack: ["Next.js", "TypeScript", "Tailwind"],
    link: "https://paperscore.com/",
    points: [
      "International academic review platform (Austin, remote) — side engagement while at Nadin.",
      "Led the frontend migration from React to Next.js to improve SEO.",
    ],
  },
  {
    id: "pantry",
    name: "Pantry Lab",
    dates: "Aug 2024 – Jan 2025",
    role: "React Native Developer",
    intl: true,
    stack: ["Expo", "React Native", "TypeScript", "React Query"],
    points: [
      "Netherlands-based diet and pantry product — side engagement while leading at Nadin.",
      "Fridge photo to grocery insights, diets, and ingredient pricing on Expo.",
    ],
  },
];

export type Job = {
  company: string;
  role: string;
  dates: string;
  location: string;
  points: string[];
};

export const jobs: Job[] = [
  {
    company: "Nadin Soft",
    role: "Frontend Lead",
    dates: "Mar 2024 – Present",
    location: "Tehran",
    points: [
      "Lead frontend delivery across concurrent product teams (peak sizes: Sana 4, Itubix 3, Eflix 4, Falcon 5).",
      "International Donow products with foreign stakeholders — Itubix, Eflix, Falcon AI.",
      "Set standards for reviews, shared architecture, and shipping without drowning in dependencies.",
    ],
  },
  {
    company: "Nadin Soft",
    role: "Vue.js Developer",
    dates: "Aug 2023 – May 2024",
    location: "Tehran",
    points: [
      "Delivered on Vue 3 + Composition API for process-automation products.",
      "Grew into leading the Sana frontend track (BPMN + dynamic forms).",
    ],
  },
  {
    company: "Nadin Soft",
    role: "React Developer",
    dates: "Apr 2022 – Aug 2023",
    location: "Tehran",
    points: [
      "Shipped on Iran’s Taxpayer System and related React TypeScript surfaces.",
      "Performance and data-heavy UI work under real national usage.",
    ],
  },
  {
    company: "Pantry Lab",
    role: "React Native Developer",
    dates: "Aug 2024 – Jan 2025",
    location: "Netherlands · remote",
    points: ["Side engagement: Expo app for diet and pantry workflows."],
  },
  {
    company: "PaperScore",
    role: "Next.js Developer",
    dates: "Aug 2022 – Mar 2023",
    location: "Austin, US · remote",
    points: ["Side engagement: React → Next.js migration for SEO on paperscore.com."],
  },
];
