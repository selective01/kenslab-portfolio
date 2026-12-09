// Starter content used until Supabase is connected (mirrors supabase/seed.sql).
import type { Experience, Profile, Skill, SocialLink, Stat } from "@/types/content";

export const FALLBACK_PROFILE: Profile = {
  full_name: "Kenechukwu Emmanuel Obaji",
  display_name: "Ken",
  brand: "KensLab",
  role: "Full-Stack Product Developer",
  typed_roles: ["Full-Stack Product Developer", "Next.js & Node.js Engineer", "Fintech & SaaS Builder"],
  intro:
    "I build production-ready web products, with clean interfaces, reliable backends and payment-ready systems, that help businesses turn ideas into software people actually use.",
  intro_highlights: ["production-ready web products", "reliable backends", "payment-ready systems"],
  bio: "",
  location: "Nigeria (Remote)",
  email: "kceeemmanuel01@gmail.com",
  phone: "",
  availability: "Available for work",
  is_available: true,
  avatar_url: "/images/profile-portrait.webp",
  cv_url: "/Kenechukwu_Obaji_FullStackDeveloper.pdf",
};

export const FALLBACK_SOCIALS: SocialLink[] = [
  { id: "gh", label: "GitHub", url: "https://github.com/selective01", icon: "github", sort: 1 },
  { id: "li", label: "LinkedIn", url: "https://www.linkedin.com/in/kenechukwu-obaji-72b106269", icon: "linkedin", sort: 2 },
  { id: "wa", label: "WhatsApp", url: "https://wa.me/2349137145633", icon: "whatsapp", sort: 3 },
  { id: "ig", label: "Instagram", url: "https://www.instagram.com/kceecollect01", icon: "instagram", sort: 4 },
];

const SKILL_ROWS: [string, string, boolean][] = [
  ["React", "Frontend", true], ["Next.js", "Frontend", true], ["TypeScript", "Frontend", true], ["JavaScript", "Frontend", false],
  ["Tailwind CSS", "Frontend", true], ["Zustand", "Frontend", false],
  ["Node.js", "Backend", true], ["Express.js", "Backend", false], ["REST APIs", "Backend", false], ["JWT Auth", "Backend", false], ["WebSockets", "Backend", false],
  ["PostgreSQL", "Databases", true], ["Supabase", "Databases", true], ["MongoDB", "Databases", true], ["MySQL", "Databases", false], ["Redis", "Databases", false],
  ["OpenAI GPT-4", "AI", true], ["Claude API", "AI", false],
  ["Flutterwave", "Payments", false], ["Paystack", "Payments", true], ["Stripe", "Payments", false], ["NOWPayments", "Payments", false],
  ["Vercel", "DevOps", false], ["AWS", "DevOps", false], ["Docker", "DevOps", false], ["GitHub Actions", "DevOps", false], ["Cloudflare", "DevOps", false],
  ["Git", "Tools", false], ["Postman", "Tools", false], ["Figma", "Tools", false],
];

export const FALLBACK_SKILLS: Skill[] = SKILL_ROWS.map(([name, category, featured], i) => ({
  id: name, name, category, icon: "", featured, sort: i,
}));

export const FALLBACK_STATS: Stat[] = [
  { id: "p", label: "Projects shipped", value: 20, suffix: "+", sort: 1 },
  { id: "y", label: "Years building", value: 3, suffix: "+", sort: 2 },
  { id: "g", label: "Payment gateways", value: 3, suffix: "", sort: 3 },
  { id: "r", label: "Remote ready", value: 100, suffix: "%", sort: 4 },
];

export const FALLBACK_EXPERIENCES: Experience[] = [
  {
    id: "pulse", role: "Frontend Engineering Lead", company: "Pulse", company_url: "https://pulse-org.pages.dev/",
    location: "Remote · Founding team", start_date: "2026-06-01", end_date: null,
    summary: "Founding-team member with sole ownership of Pulse's public site, an AI platform governing electrical grids in real time.",
    highlights: [
      "Migrated the site from an early Figma/Vite mockup to production Next.js, TypeScript and Tailwind v4",
      "Set up the component architecture, design tokens and animation conventions from scratch",
      "Built a scroll-driven reactor visualization, video gallery and forecasting section",
      "Worked directly with the CEO and CTO on copy, brand and design sign-off",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS v4", "GSAP", "Lenis"],
    images: ["/images/projects/pulse.webp"], published: true, sort: 1,
  },
  {
    id: "faforlife", role: "Full-Stack Developer", company: "Faforlife", company_url: "https://healthconvat.com/",
    location: "Remote", start_date: "2025-01-01", end_date: null,
    summary: "Builds and runs the brand's digital product platform, plus technical/admin support and social content.",
    highlights: [
      "Built a 15-product Next.js platform with a central data layer for fast launches",
      "Created the order pipeline with EmailJS templates and a WhatsApp deep-link CTA",
      "Raised Lighthouse performance from 68 to 80+ and set up CI/CD with GitHub Actions",
    ],
    stack: ["Next.js", "TypeScript", "EmailJS", "Docker", "GitHub Actions"],
    images: ["/images/projects/healthconvat.webp"], published: true, sort: 2,
  },
];
