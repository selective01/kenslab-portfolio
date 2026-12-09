// Starter content used until Supabase is connected (mirrors supabase/seed.sql).
import type { Experience, Profile, Project, Skill, SocialLink, Stat } from "@/types/content";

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

const project = (p: Partial<Project> & Pick<Project, "slug" | "title" | "summary">, sort: number): Project => ({
  id: p.slug, description: "", cover_url: null, gallery: [], tags: [], category: "", live_url: null, repo_url: null,
  role: "", client: "", year: null, problem: "", solution: "", contributions: [], results: [], metrics: [],
  featured: false, published: true, sort, ...p,
});

export const FALLBACK_PROJECTS: Project[] = [
  project({
    slug: "nobarity", title: "Nobarity", summary: "Rewards & bills platform for 6 African countries",
    description: "A live African fintech rewards ecosystem where users earn points by completing sponsored offers and redeem them for airtime, data, electricity tokens, cable TV, and direct bank cash withdrawals. Supports 6 African countries via Flutterwave.",
    cover_url: "/images/projects/nobarity.webp", category: "Fintech", year: 2026,
    tags: ["Next.js 14", "TypeScript", "Supabase", "PostgreSQL", "Flutterwave", "VTPass"],
    live_url: "https://nobarity-web.vercel.app/", role: "Full-Stack Engineer & Founder", client: "Nobarity (founder-built)",
    problem: "African users have limited options for monetizing their online time. Existing reward platforms don't support local bill payments, local-currency payouts, or multiple African countries.",
    solution: "A complete rewards ecosystem: users earn points from CPA offers, check-ins, spin wheel, missions and referrals, then redeem instantly for bills via VTPass or cash via Flutterwave Transfers.",
    contributions: [
      "Built server-to-server postback pipelines for CPALead, CPAGrip and Torox with secret verification and idempotency",
      "Designed a tiered rank and rewards system with earning multipliers",
      "Designed a normalized 17-table PostgreSQL schema",
      "Built the admin panel for users, conversions, withdrawals and reporting",
    ],
    results: [
      "Live platform with real user redemptions",
      "Bill payments covering airtime, data, all 10 Nigerian DISCOs and cable TV",
      "Cash withdrawals across Nigeria, Ghana, Kenya, South Africa, Tanzania and Uganda",
    ],
    metrics: [{ value: "6", label: "countries" }, { value: "17", label: "database tables" }],
    featured: true,
  }, 1),
  project({
    slug: "pulse", title: "Pulse: The OS for Electricity", summary: "Public site for an AI grid-intelligence platform",
    description: "The public site for Pulse, an AI platform governing electrical grids in real time. Built solo as founding frontend engineer, from an early Figma/Vite mockup to a production Next.js site with scroll-driven visualizations.",
    cover_url: "/images/projects/pulse.webp", category: "Web", year: 2026,
    tags: ["Next.js 15", "TypeScript", "Tailwind CSS v4", "GSAP", "Lenis", "Cloudflare Pages"],
    live_url: "https://pulse-org.pages.dev/", role: "Frontend Engineering Lead", client: "Pulse (founding team)",
    problem: "Pulse needed a production-grade public site to match its positioning, but only had an early mockup with no component architecture, tokens or animation conventions.",
    solution: "Took sole ownership of every page and migrated it to Next.js App Router, TypeScript and Tailwind v4, with a design token system and animation conventions.",
    contributions: [
      "Built a scroll-driven reactor visualization and forecasting section",
      "Built a grid-based page transition and a Resend-powered sign-up flow",
      "Fixed a Lenis height bug, a mobile zoom bug and a sticky-position bug",
    ],
    results: ["Shipped every page live as sole frontend owner"],
    metrics: [{ value: "7", label: "pages shipped" }, { value: "1", label: "frontend owner" }],
    featured: true,
  }, 2),
  project({
    slug: "prepgenie", title: "PrepGenie", summary: "AI exam prep SaaS for Nigerian students",
    description: "An AI-powered SaaS platform helping Nigerian students ace the JAMB university entrance exam, with GPT-4 question generation, 10,000+ past questions across 18 subjects, and a role-based member dashboard.",
    cover_url: "/images/projects/prepgenie.webp", category: "AI", year: 2025,
    tags: ["Next.js", "TypeScript", "Node.js", "MongoDB", "OpenAI GPT-4", "AWS"],
    live_url: "https://prepgenie-tawny.vercel.app/", role: "Full-Stack Developer",
    contributions: [
      "Integrated GPT-4 for an AI tutor, quiz generator and instant explanations",
      "Built a decoupled stack on AWS Amplify, EC2 and MongoDB Atlas",
      "Built Free/Pro/Annual subscriptions with Paystack billing",
    ],
    metrics: [{ value: "10k+", label: "questions" }, { value: "18", label: "subjects" }],
    featured: true,
  }, 3),
  project({
    slug: "kcee-collection", title: "Kcee Collection", summary: "Fashion e-commerce store with admin dashboard",
    description: "A modern fashion e-commerce platform with product management, secure Paystack payments, responsive UI, and a streamlined checkout.",
    cover_url: "/images/projects/kcee-collection.webp", category: "E-commerce", year: 2024,
    tags: ["React", "Node.js", "MongoDB", "Paystack"], live_url: "https://kcee-collection.vercel.app/", role: "Full-Stack Developer",
    contributions: ["Built the store, JWT auth and admin dashboard", "Deployed on Vercel and Render"],
  }, 4),
  project({
    slug: "faforlife", title: "Faforlife", summary: "Health supplement store with order pipeline",
    description: "A 15-product e-commerce platform for a Nigerian health supplement brand, with a centralized product data layer, EmailJS order pipeline, WhatsApp CTA, and CI/CD via GitHub Actions and Vercel.",
    cover_url: "/images/projects/healthconvat.webp", category: "E-commerce", year: 2025,
    tags: ["Next.js 14", "TypeScript", "Tailwind CSS", "EmailJS", "Docker"], live_url: "https://healthconvat.com/",
    role: "Full-Stack Developer", client: "Faforlife",
    contributions: ["Improved Lighthouse performance from 68 to 80+"],
    metrics: [{ value: "15", label: "products" }, { value: "80+", label: "Lighthouse score" }],
    featured: true,
  }, 5),
  project({
    slug: "sparkle-press", title: "SparklePress", summary: "Booking site for a London laundry service",
    description: "A business website for a London-based laundry service with online booking, pricing, pickup scheduling, and EmailJS booking notifications.",
    cover_url: "/images/projects/sparkle-press.webp", category: "Web", year: 2025,
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "EmailJS"], live_url: "https://sparkle-press.vercel.app/", role: "Developer",
  }, 6),
];
