// Starter content used until Supabase is connected (mirrors supabase/seed.sql).
import type { Profile, Skill, SocialLink, Stat } from "@/types/content";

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
