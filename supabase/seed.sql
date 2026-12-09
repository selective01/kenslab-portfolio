-- Starting content, carried over from the current portfolio and CV.
-- Everything here can be edited later from /admin.
-- Lines marked DRAFT are new wording written for the redesign: review them.

update public.profile set
  full_name        = 'Kenechukwu Emmanuel Obaji',
  display_name     = 'Ken',                                                 -- DRAFT
  brand            = 'KensLab',
  role             = 'Full-Stack Product Developer',
  typed_roles      = array['Full-Stack Product Developer','Next.js & Node.js Engineer','Fintech & SaaS Builder'],  -- DRAFT
  intro            = 'I build production-ready web products, with clean interfaces, reliable backends and payment-ready systems, that help businesses turn ideas into software people actually use.',  -- DRAFT
  intro_highlights = array['production-ready web products','reliable backends','payment-ready systems'],  -- DRAFT
  bio              = 'Full-Stack Product Developer with 3+ years of experience building production-grade SaaS applications, fintech platforms, and AI-powered tools from architecture through deployment. Proficient in React, Next.js, TypeScript, Node.js, and PostgreSQL, with hands-on experience integrating OpenAI GPT-4, third-party payment APIs, affiliate postback pipelines, and license/access management systems.',
  location         = 'Nigeria (Remote)',
  email            = 'kceeemmanuel01@gmail.com',
  phone            = '+234 913 714 5633',
  availability     = 'Available for freelance & full-time',
  is_available     = true,
  avatar_url       = '/images/profile-portrait.webp',
  cv_url           = '/Kenechukwu_Obaji_FullStackDeveloper.pdf'
where id = 1;

update public.site_settings set
  site_title       = 'KensLab | Kenechukwu Obaji, Full-Stack Product Developer',
  site_description = 'Full-stack product developer building SaaS, fintech and AI-powered web apps with React, Next.js, Node.js and PostgreSQL.',
  github_username  = 'selective01',
  hourly_rate      = '$30.00',
  contact_heading  = 'Let''s work together'
where id = 1;

insert into public.social_links (label, url, icon, sort) values
  ('GitHub',    'https://github.com/selective01', 'github', 1),
  ('LinkedIn',  'https://www.linkedin.com/in/kenechukwu-obaji-72b106269', 'linkedin', 2),
  ('WhatsApp',  'https://wa.me/2349137145633?text=Hi%20KensLab%2C%20I%20want%20to%20build%20a%20project', 'whatsapp', 3),
  ('Instagram', 'https://www.instagram.com/kceecollect01', 'instagram', 4),
  ('Email',     'mailto:kceeemmanuel01@gmail.com', 'email', 5);

insert into public.stats (label, value, suffix, sort) values
  ('Projects shipped', 20, '+', 1),
  ('Years building',    3, '+', 2),
  ('Payment gateways',  3, '',  3),
  ('Remote ready',    100, '%', 4);

insert into public.skills (name, category, featured, sort) values
  ('React','Frontend',true,1),('Next.js','Frontend',true,2),('TypeScript','Frontend',true,3),
  ('JavaScript','Frontend',false,4),('Tailwind CSS','Frontend',true,5),('Zustand','Frontend',false,6),
  ('HTML','Frontend',false,7),('CSS','Frontend',false,8),
  ('Node.js','Backend',true,10),('Express.js','Backend',false,11),('REST APIs','Backend',false,12),
  ('JWT Auth','Backend',false,13),('WebSockets','Backend',false,14),
  ('PostgreSQL','Databases',true,20),('Supabase','Databases',true,21),('MongoDB','Databases',true,22),
  ('MySQL','Databases',false,23),('Redis','Databases',false,24),
  ('OpenAI GPT-4','AI',true,30),('Claude API','AI',false,31),
  ('Vercel','DevOps',false,40),('AWS','DevOps',false,41),('Docker','DevOps',false,42),
  ('GitHub Actions','DevOps',false,43),('Cloudflare','DevOps',false,44),('Render','DevOps',false,45),
  ('Flutterwave','Payments',false,50),('Paystack','Payments',true,51),('Stripe','Payments',false,52),('NOWPayments','Payments',false,53),
  ('Git','Tools',false,60),('Postman','Tools',false,61),('Figma','Tools',false,62);

insert into public.experiences (role, company, company_url, location, start_date, end_date, summary, highlights, stack, images, sort) values
  ('Frontend Engineering Lead', 'Pulse', 'https://pulse-org.pages.dev/', 'Remote · Founding team', '2026-06-01', null,
   'Founding-team member with sole ownership of Pulse''s public site, an AI platform governing electrical grids in real time.',
   array[
     'Migrated the site from an early Figma/Vite mockup to production Next.js, TypeScript and Tailwind v4',
     'Set up the component architecture, design tokens and animation conventions from scratch',
     'Built a scroll-driven reactor visualization, video gallery and forecasting section',
     'Worked directly with the CEO and CTO on copy, brand and design sign-off'
   ],
   array['Next.js','TypeScript','Tailwind CSS v4','GSAP','Lenis'],
   array['/images/projects/pulse.webp'], 1),
  ('Full-Stack Developer', 'Faforlife', 'https://healthconvat.com/', 'Remote', '2025-01-01', null,
   'Builds and runs the brand''s digital product platform, plus technical/admin support and social content.',
   array[
     'Built a 15-product Next.js platform with a central data layer for fast launches',
     'Created the order pipeline with EmailJS templates and a WhatsApp deep-link CTA',
     'Raised Lighthouse performance from 68 to 80+ and set up CI/CD with GitHub Actions'
   ],
   array['Next.js','TypeScript','EmailJS','Docker','GitHub Actions'],
   array['/images/projects/healthconvat.webp'], 2);

insert into public.projects (slug, title, summary, description, cover_url, tags, category, live_url, role, client, year, problem, solution, contributions, results, featured, published, sort) values
  ('nobarity', 'Nobarity', 'Rewards & bills platform for 6 African countries',
   'A live African fintech rewards ecosystem where users earn points by completing sponsored offers and redeem them for airtime, data, electricity tokens, cable TV, and direct bank cash withdrawals. Supports 6 African countries via Flutterwave.',
   '/images/projects/nobarity.webp',
   array['Next.js 14','TypeScript','Supabase','PostgreSQL','Flutterwave','VTPass'], 'Fintech',
   'https://nobarity-web.vercel.app/', 'Full-Stack Engineer & Founder', 'Nobarity (founder-built)', 2026,
   'African users have limited options for monetizing their online time. Existing reward platforms don''t support local bill payments, local-currency payouts, or multiple African countries.',
   'A complete rewards ecosystem: users earn points from CPA offers, check-ins, spin wheel, missions and referrals, then redeem instantly for bills via VTPass or cash via Flutterwave Transfers.',
   array[
     'Built server-to-server postback pipelines for CPALead, CPAGrip and Torox with secret verification and idempotency',
     'Designed a tiered rank and rewards system with earning multipliers',
     'Designed a normalized 17-table PostgreSQL schema',
     'Built the admin panel for users, conversions, withdrawals and reporting'
   ],
   array[
     'Live platform with real user redemptions',
     'Bill payments covering airtime, data, all 10 Nigerian DISCOs and cable TV',
     'Cash withdrawals across Nigeria, Ghana, Kenya, South Africa, Tanzania and Uganda'
   ], true, true, 1),
  ('pulse', 'Pulse: The OS for Electricity', 'Public site for an AI grid-intelligence platform',
   'The public site for Pulse, an AI platform governing electrical grids in real time. Built solo as founding frontend engineer, from an early Figma/Vite mockup to a production Next.js site with scroll-driven visualizations.',
   '/images/projects/pulse.webp',
   array['Next.js 15','TypeScript','Tailwind CSS v4','GSAP','Lenis','Cloudflare Pages'], 'Web',
   'https://pulse-org.pages.dev/', 'Frontend Engineering Lead', 'Pulse (founding team)', 2026,
   'Pulse needed a production-grade public site to match its positioning, but only had an early mockup with no component architecture, tokens or animation conventions.',
   'Took sole ownership of every page and migrated it to Next.js App Router, TypeScript and Tailwind v4, with a design token system and animation conventions.',
   array[
     'Built a scroll-driven reactor visualization and forecasting section',
     'Built a grid-based page transition and a Resend-powered sign-up flow',
     'Fixed a Lenis height bug, a mobile zoom bug and a sticky-position bug'
   ],
   array['Shipped every page live as sole frontend owner'], true, true, 2),
  ('prepgenie', 'PrepGenie', 'AI exam prep SaaS for Nigerian students',
   'An AI-powered SaaS platform helping Nigerian students ace the JAMB university entrance exam, with GPT-4 question generation, 10,000+ past questions across 18 subjects, and a role-based member dashboard.',
   '/images/projects/prepgenie.webp',
   array['Next.js','TypeScript','Node.js','MongoDB','OpenAI GPT-4','AWS'], 'AI',
   'https://prepgenie-tawny.vercel.app/', 'Full-Stack Developer', '', 2025, '', '',
   array[
     'Integrated GPT-4 for an AI tutor, quiz generator and instant explanations',
     'Built a decoupled stack on AWS Amplify, EC2 and MongoDB Atlas',
     'Built Free/Pro/Annual subscriptions with Paystack billing'
   ], array[]::text[], true, true, 3),
  ('kcee-collection', 'Kcee Collection', 'Fashion e-commerce store with admin dashboard',
   'A modern fashion e-commerce platform with product management, secure Paystack payments, responsive UI, and a streamlined checkout.',
   '/images/projects/kcee-collection.webp',
   array['React','Node.js','MongoDB','Paystack'], 'E-commerce',
   'https://kcee-collection.vercel.app/', 'Full-Stack Developer', '', 2024, '', '',
   array['Built the store, JWT auth and admin dashboard','Deployed on Vercel and Render'], array[]::text[], false, true, 4),
  ('faforlife', 'Faforlife', 'Health supplement store with order pipeline',
   'A 15-product e-commerce platform for a Nigerian health supplement brand, with a centralized product data layer, EmailJS order pipeline, WhatsApp CTA, and CI/CD via GitHub Actions and Vercel.',
   '/images/projects/healthconvat.webp',
   array['Next.js 14','TypeScript','Tailwind CSS','EmailJS','Docker'], 'E-commerce',
   'https://healthconvat.com/', 'Full-Stack Developer', 'Faforlife', 2025, '', '',
   array['Improved Lighthouse performance from 68 to 80+'], array[]::text[], true, true, 5),
  ('sparkle-press', 'SparklePress', 'Booking site for a London laundry service',
   'A business website for a London-based laundry service with online booking, pricing, pickup scheduling, and EmailJS booking notifications.',
   '/images/projects/sparkle-press.webp',
   array['Next.js','TypeScript','Tailwind CSS','EmailJS'], 'Web',
   'https://sparkle-press.vercel.app/', 'Developer', '', 2025, '', '',
   array[]::text[], array[]::text[], false, true, 6),
  ('skillfund', 'SkillFund', 'Creator–investor marketplace with escrow',
   'A platform connecting creators with investors through milestone-based funding, KYC verification, escrow payments and real-time collaboration.',
   '/images/projects/skillfund.webp',
   array['React','Node.js','MongoDB','Paystack','Stripe','Socket.io'], 'Fintech',
   'https://skillfund-client.vercel.app/', 'Full-Stack / Lead Developer', '', 2025, '', '',
   array['Integrated Paystack, Stripe and USDT payments with webhooks'], array[]::text[], false, false, 7);  -- hidden, like on the current site

insert into public.services (title, subtitle, timeline, features, cta_label, featured, sort) values
  ('Custom website or web app', 'I handle the whole build, no code needed from you', 'From 1 week',
   array['Project planning','Architecture design','Backend + frontend','Testing','Deployment'], 'Start a project', true, 1),
  ('Modernizing existing projects', 'Reworking and extending your current code', 'From 2 weeks',
   array['Code audit','Architecture improvement','Performance optimization','Refactoring'], 'Improve my project', false, 2),
  ('Bug fix & support', 'Fixing bugs and improving performance', 'From 3 days',
   array['Finding & fixing bugs','Server issues','Performance optimization','Code review'], 'Get help', false, 3);

insert into public.faqs (question, answer, sort) values
  ('How do you work with clients?', 'Discovery and planning, then architecture and setup, development, testing and optimization, and finally deployment, with updates at every step.', 1),  -- DRAFT
  ('Do you take remote full-time roles?', 'Yes. I work remotely from Nigeria and am open to full-time and contract roles.', 2);  -- DRAFT

insert into public.posts (slug, title, excerpt, tags, read_time, published, published_at) values
  ('integrating-multiple-payment-gateways', 'Integrating Paystack, Stripe, and Crypto Payments in One App',
   'What I learned building a multi-provider payment system that handles NGN, USD, and USDT in the same application without losing my mind.',
   array['Paystack','Stripe','NOWPayments','Node.js'], '7 min read', true, '2026-02-10'),
  ('from-zero-to-production-nextjs', 'From Zero to Production: Deploying a Next.js + Node.js App on Vercel & Render',
   'The exact steps I use to deploy a full-stack app with CI/CD, environment variables, and zero downtime.',
   array['Next.js','Vercel','Render','DevOps'], '6 min read', true, '2026-01-15');
-- Post bodies live in content/blog/*.md and get copied in during Stage 8.
