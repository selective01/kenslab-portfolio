// Starter content used until Supabase is connected (mirrors supabase/seed.sql).
import type { Profile, Skill, SocialLink } from "@/types/content";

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

export const FALLBACK_SKILLS: Skill[] = [
  "Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Supabase", "MongoDB", "OpenAI GPT-4", "Paystack",
].map((name, i) => ({ id: name, name, category: "", icon: "", featured: true, sort: i }));
