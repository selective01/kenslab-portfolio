export type Profile = {
  full_name: string;
  display_name: string;
  brand: string;
  role: string;
  typed_roles: string[];
  intro: string;
  intro_highlights: string[];
  bio: string;
  location: string;
  email: string;
  phone: string;
  availability: string;
  is_available: boolean;
  avatar_url: string | null;
  cv_url: string | null;
};

export type SiteSettings = {
  site_title: string;
  site_description: string;
  og_image_url: string | null;
  github_username: string;
  hourly_rate: string | null;
  contact_heading: string;
};

export type SocialLink = { id: string; label: string; url: string; icon: string; sort: number };
export type Stat = { id: string; label: string; value: number; suffix: string; sort: number };
export type Skill = { id: string; name: string; category: string; icon: string; featured: boolean; sort: number };

export type Experience = {
  id: string;
  role: string;
  company: string;
  company_url: string | null;
  location: string;
  start_date: string;
  end_date: string | null;
  summary: string;
  highlights: string[];
  stack: string[];
  images: string[];
  published: boolean;
  sort: number;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  cover_url: string | null;
  gallery: string[];
  tags: string[];
  category: string;
  live_url: string | null;
  repo_url: string | null;
  role: string;
  client: string;
  year: number | null;
  problem: string;
  solution: string;
  contributions: string[];
  results: string[];
  metrics: { value: string; label: string }[];
  featured: boolean;
  published: boolean;
  sort: number;
};

export type Service = {
  id: string;
  title: string;
  subtitle: string;
  timeline: string;
  features: string[];
  cta_label: string;
  featured: boolean;
  sort: number;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar_url: string | null;
  sort: number;
};

export type Faq = { id: string; question: string; answer: string; sort: number };
