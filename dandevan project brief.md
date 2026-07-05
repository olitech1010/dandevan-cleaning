Dandevan Website Redesign
Document 3:  Architecture Version 1.0
This is the engineering blueprint your AI agents will execute.
2. PROJECT STRUCTURE
src/
│
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── services/
│   │   ├── page.tsx
│   │   ├── residential/page.tsx
│   │   ├── commercial/page.tsx
│   │   ├── airbnb/page.tsx
│   │   ├── support/page.tsx
│   │   └── [slug]/page.tsx
│   │
│   ├── blog/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│
├── components/
│   ├── ui/
│   ├── layout/
│   ├── sections/
│   ├── forms/
│   ├── cards/
│   └── shared/
│
├── lib/
│   
│   ├── seo.ts
│   ├── utils.ts
│   └── constants.ts
│
├── content/
│   ├── services.ts
│   ├── homepage.ts
│   └── about.ts
│
├── types/
└── styles/

3. DATA ARCHITECTURE (CMS MODEL)
Service Model
type Service = {
  title: string;
  slug: string;
  category: "residential" | "commercial" | "support";
  description: string;
  features: string[];
  benefits: string[];
  seoTitle: string;
  seoDescription: string;
};

Pages CMS Structure
Home Page Schema
heroTitle
heroSubtitle
services[]
industries[]
testimonials[]
ctaText
4. COMPONENT ARCHITECTURE
Core Components
Layout Components
Navbar
Footer
MobileMenu
Section Components
HeroSection
ServicesGrid
AboutPreview
IndustriesSection
ProcessSection
CTASection
TestimonialsSection
UI Components
Button
Card
Badge
Input
Modal
5. DESIGN SYSTEM
Colors
Primary: Deep blue (trust, cleaning industry)
Secondary: Soft Blue (professional support)
Accent: Light Gray
Background: White / Off-white

Typography
Headings: Inter / Poppins
Body: Inter

Style Direction
Clean
Minimal
High trust
Corporate service feel
Slight premium tone

Animation Rules
Fade in on scroll (Framer Motion)
Subtle hover lift on cards
Smooth page transitions

6. SEO CONFIGURATION
Every page must include:
title
description
openGraph
twitter card
structured data (JSON-LD)
Example:
export const seo = {
  title: "Dandevan Cleaning Services",
  description: "Professional cleaning and support services in Nottingham",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://dandevan.co.uk",
  },
};



8. FORMS SYSTEM
Contact / Quote Form
Fields:
name
email
phone
service type
message
Validation:
Zod schema
Server action handling

9. PERFORMANCE RULES
Use Next.js Image optimization
Lazy load all sections below fold
Avoid client-side rendering unless needed
Server Components by default
Minimal bundle size


Build a production-ready Next.js 15 website for a cleaning and support services company called Dandevan.

Requirements:

1. Use Next.js App Router with TypeScript
2. Use Tailwind CSS + Shadcn UI
3. Use Framer Motion for animations
4. Create full website with these pages:
   - Home
   - About
   - Services (with subpages)
   - Residential Cleaning
   - Commercial Cleaning
   - Airbnb Cleaning
   - Support Services
   - Blog
   - Contact

5. Implement CMS-ready architecture 
6. Create reusable components:
   - HeroSection
   - ServicesGrid
   - CTASection
   - ProcessSection
   - TestimonialsSection
   - Navbar
   - Footer

7. Ensure:
   - Mobile-first design
   - SEO optimized (metadata on all pages)
   - Fast performance (server components by default)
   - Clean folder structure

8. Use provided content structure for all pages (Dandevan cleaning and support services)

9. Design style:
   - Professional cleaning company
   - Clean, modern, trust-focused UI
   - Darkblue and light blue  corporate palette
   - Minimal animations


