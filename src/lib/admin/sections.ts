/**
 * Every editable part of the site, described once.
 * The admin list pages, forms and save action are all driven from this file,
 * so adding a field here (and a column in Supabase) is all it takes to edit it.
 */

export type FieldType =
  | "text" | "textarea" | "url" | "email" | "number" | "date" | "bool"
  | "list" | "metrics" | "image" | "images" | "file" | "select";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  help?: string;
  required?: boolean;
  /** Empty value is saved as null instead of "". */
  nullable?: boolean;
  options?: string[];
  placeholder?: string;
  /** Half-width on wide screens. */
  half?: boolean;
  rows?: number;
};

export type Section = {
  key: string;
  table: string;
  title: string;
  singular: string;
  description: string;
  single?: boolean;
  /** Field shown as the row title in lists. */
  titleField: string;
  subtitleField?: string;
  imageField?: string;
  /** Lists are ordered by the `sort` column and can be reordered. */
  orderable?: boolean;
  /** Field holding the published toggle, if any. */
  publishedField?: string;
  fields: Field[];
};

export const SECTIONS: Section[] = [
  {
    key: "profile",
    table: "profile",
    title: "Profile",
    singular: "Profile",
    description: "Your name, hero text, intro, photo, CV and contact details.",
    single: true,
    titleField: "full_name",
    fields: [
      { name: "full_name", label: "Full name", type: "text", required: true, half: true },
      { name: "display_name", label: "Short name", type: "text", half: true, help: "Optional nickname, e.g. Ken. The hero shows the first word of your full name." },
      { name: "brand", label: "Brand", type: "text", half: true },
      { name: "role", label: "Main title", type: "text", half: true, placeholder: "Full-Stack Product Developer" },
      { name: "typed_roles", label: "Typed roles in the hero", type: "list", help: "One per line. They type out in turn." },
      { name: "intro", label: "Intro sentence", type: "textarea", rows: 4, help: "The large text that lights up as visitors scroll." },
      { name: "intro_highlights", label: "Highlighted phrases", type: "list", help: "One per line. Each must appear word-for-word in the intro; they show in orange." },
      { name: "bio", label: "Short bio", type: "textarea", rows: 4 },
      { name: "avatar_url", label: "Portrait photo", type: "image", nullable: true },
      { name: "cv_url", label: "CV (PDF)", type: "file", nullable: true },
      { name: "email", label: "Email", type: "email", half: true },
      { name: "phone", label: "Phone / WhatsApp", type: "text", half: true },
      { name: "location", label: "Location", type: "text", half: true, placeholder: "Nigeria (Remote)" },
      { name: "availability", label: "Availability text", type: "text", half: true, placeholder: "Available for work" },
      { name: "is_available", label: "Show me as available (green dot)", type: "bool" },
    ],
  },
  {
    key: "projects",
    table: "projects",
    title: "Projects",
    singular: "Project",
    description: "Everything on the homepage Work section, /projects and each case study page.",
    titleField: "title",
    subtitleField: "category",
    imageField: "cover_url",
    orderable: true,
    publishedField: "published",
    fields: [
      { name: "title", label: "Title", type: "text", required: true, half: true },
      { name: "slug", label: "URL name", type: "text", half: true, help: "Used in /projects/… Leave empty to make one from the title." },
      { name: "summary", label: "One-line summary", type: "text", help: "Shown on cards." },
      { name: "description", label: "Overview", type: "textarea", rows: 4 },
      { name: "category", label: "Category", type: "text", half: true, help: "Used by the filters on /projects.", placeholder: "Fintech" },
      { name: "year", label: "Year", type: "number", half: true, nullable: true },
      { name: "role", label: "Your role", type: "text", half: true },
      { name: "client", label: "Client", type: "text", half: true },
      { name: "live_url", label: "Live site link", type: "url", half: true, nullable: true },
      { name: "repo_url", label: "Code link", type: "url", half: true, nullable: true },
      { name: "cover_url", label: "Cover image", type: "image", nullable: true },
      { name: "gallery", label: "Gallery images", type: "images" },
      { name: "tags", label: "Tech used", type: "list", help: "One per line." },
      { name: "problem", label: "The problem", type: "textarea", rows: 3 },
      { name: "solution", label: "The solution", type: "textarea", rows: 3 },
      { name: "contributions", label: "What you did", type: "list", help: "One per line." },
      { name: "results", label: "Results", type: "list", help: "One per line." },
      { name: "metrics", label: "Big numbers", type: "metrics", help: "One per line as  value | label  e.g.  6 | countries" },
      { name: "featured", label: "Show on the homepage (Selected projects)", type: "bool" },
      { name: "published", label: "Published", type: "bool" },
    ],
  },
  {
    key: "experience",
    table: "experiences",
    title: "Experience",
    singular: "Role",
    description: "The cards in the horizontal experience slider.",
    titleField: "company",
    subtitleField: "role",
    imageField: "images",
    orderable: true,
    publishedField: "published",
    fields: [
      { name: "company", label: "Company", type: "text", required: true, half: true },
      { name: "role", label: "Role", type: "text", required: true, half: true },
      { name: "company_url", label: "Company website", type: "url", half: true, nullable: true },
      { name: "location", label: "Location", type: "text", half: true, placeholder: "Remote" },
      { name: "start_date", label: "Start date", type: "date", required: true, half: true },
      { name: "end_date", label: "End date", type: "date", half: true, nullable: true, help: "Leave empty if you still work here." },
      { name: "summary", label: "Summary", type: "textarea", rows: 3 },
      { name: "highlights", label: "Highlights", type: "list", help: "One per line." },
      { name: "stack", label: "Tech used", type: "list", help: "One per line." },
      { name: "images", label: "Photos / screenshots", type: "images" },
      { name: "published", label: "Published", type: "bool" },
    ],
  },
  {
    key: "skills",
    table: "skills",
    title: "Skills",
    singular: "Skill",
    description: "The tech stack chips and the orange marquee.",
    titleField: "name",
    subtitleField: "category",
    orderable: true,
    fields: [
      { name: "name", label: "Name", type: "text", required: true, half: true },
      { name: "category", label: "Group", type: "text", half: true, placeholder: "Frontend" },
      { name: "featured", label: "Featured (orange border + marquee)", type: "bool" },
    ],
  },
  {
    key: "stats",
    table: "stats",
    title: "Stats",
    singular: "Stat",
    description: "The counting numbers in the About section.",
    titleField: "label",
    subtitleField: "value",
    orderable: true,
    fields: [
      { name: "value", label: "Number", type: "number", required: true, half: true },
      { name: "suffix", label: "After the number", type: "text", half: true, placeholder: "+" },
      { name: "label", label: "Label", type: "text", required: true, placeholder: "Projects shipped" },
    ],
  },
  {
    key: "socials",
    table: "social_links",
    title: "Social links",
    singular: "Link",
    description: "Shown in the hero, menu and contact footer.",
    titleField: "label",
    subtitleField: "url",
    orderable: true,
    fields: [
      { name: "label", label: "Label", type: "text", required: true, half: true, placeholder: "GitHub" },
      { name: "icon", label: "Icon", type: "select", half: true, options: ["github", "linkedin", "x", "whatsapp", "instagram", "email", "other"] },
      { name: "url", label: "Link", type: "url", required: true },
    ],
  },
  {
    key: "services",
    table: "services",
    title: "Services",
    singular: "Service",
    description: "What clients can hire you for.",
    titleField: "title",
    subtitleField: "timeline",
    orderable: true,
    fields: [
      { name: "title", label: "Title", type: "text", required: true, half: true },
      { name: "timeline", label: "Timeline", type: "text", half: true, placeholder: "2–4 weeks" },
      { name: "subtitle", label: "Short description", type: "textarea", rows: 2 },
      { name: "features", label: "What's included", type: "list", help: "One per line." },
      { name: "cta_label", label: "Button text", type: "text", half: true },
      { name: "featured", label: "Highlight this one", type: "bool" },
    ],
  },
  {
    key: "testimonials",
    table: "testimonials",
    title: "Testimonials",
    singular: "Testimonial",
    description: "Quotes from clients and colleagues.",
    titleField: "name",
    subtitleField: "company",
    imageField: "avatar_url",
    orderable: true,
    publishedField: "published",
    fields: [
      { name: "name", label: "Name", type: "text", required: true, half: true },
      { name: "role", label: "Their role", type: "text", half: true },
      { name: "company", label: "Company", type: "text", half: true },
      { name: "avatar_url", label: "Photo", type: "image", nullable: true },
      { name: "quote", label: "Quote", type: "textarea", required: true, rows: 4 },
      { name: "published", label: "Published", type: "bool" },
    ],
  },
  {
    key: "faqs",
    table: "faqs",
    title: "FAQs",
    singular: "Question",
    description: "Common questions from clients.",
    titleField: "question",
    orderable: true,
    fields: [
      { name: "question", label: "Question", type: "text", required: true },
      { name: "answer", label: "Answer", type: "textarea", required: true, rows: 4 },
    ],
  },
  {
    key: "blog",
    table: "posts",
    title: "Blog",
    singular: "Post",
    description: "Articles, written in Markdown.",
    titleField: "title",
    subtitleField: "published_at",
    imageField: "cover_url",
    publishedField: "published",
    fields: [
      { name: "title", label: "Title", type: "text", required: true, half: true },
      { name: "slug", label: "URL name", type: "text", half: true, help: "Leave empty to make one from the title." },
      { name: "excerpt", label: "Excerpt", type: "textarea", rows: 2 },
      { name: "cover_url", label: "Cover image", type: "image", nullable: true },
      { name: "body_md", label: "Post (Markdown)", type: "textarea", rows: 18 },
      { name: "tags", label: "Tags", type: "list", help: "One per line." },
      { name: "read_time", label: "Read time", type: "text", half: true, placeholder: "5 min read" },
      { name: "published_at", label: "Publish date", type: "date", half: true, nullable: true },
      { name: "published", label: "Published", type: "bool" },
    ],
  },
  {
    key: "settings",
    table: "site_settings",
    title: "Settings",
    singular: "Settings",
    description: "Site title, search description, share image, GitHub and contact heading.",
    single: true,
    titleField: "site_title",
    fields: [
      { name: "site_title", label: "Site title", type: "text", required: true, half: true },
      { name: "github_username", label: "GitHub username", type: "text", half: true, help: "For the activity graph." },
      { name: "site_description", label: "Search description", type: "textarea", rows: 2, help: "Shown on Google and link previews." },
      { name: "og_image_url", label: "Share image", type: "image", nullable: true, help: "1200×630 works best." },
      { name: "contact_heading", label: "Contact heading", type: "text", half: true, help: "The last word shows in orange." },
      { name: "hourly_rate", label: "Hourly rate", type: "text", half: true, nullable: true, placeholder: "$30/hr" },
    ],
  },
];

export const NAV_GROUPS: { label: string; keys: string[] }[] = [
  { label: "About you", keys: ["profile", "experience", "skills", "stats", "socials"] },
  { label: "Work", keys: ["projects", "services", "testimonials", "faqs", "blog"] },
  { label: "Site", keys: ["settings"] },
];

export function getSection(key: string) {
  return SECTIONS.find((s) => s.key === key);
}
