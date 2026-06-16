# Mapari Gurukul International School — Website

A modern, animated, fully responsive website for **Mapari Gurukul International School, Lonar** (CBSE, English Medium · Est. 2021 · Lonar, Buldhana, Maharashtra).

Built with **Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · Framer Motion**.

## ✨ Sections

Hero (slideshow) · About / Vision & Mission · Why Choose Us · Stats counters · Academics (Pre-Primary / Primary / Secondary + special wings) · Facilities · Campus Gallery (lightbox) · Leadership · Parent Testimonials · News & Events · Admissions (CTA + process) · Contact (form + Google Map + FAQ) · Footer · Floating WhatsApp + Back-to-top.

## 🚀 Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
```

## 🔧 Editing content

All school content lives in **`src/lib/data.ts`** — name, contact details, programs,
facilities, stats, testimonials, events, FAQs, social links, and image URLs.
Update that single file to change copy across the whole site.

## 🖼️ Images — IMPORTANT

The site currently uses high-quality **stock photographs (Unsplash)** as placeholders,
because the school's original photos on Facebook/Instagram could not be downloaded
automatically. To use the school's real photographs:

1. Add the images to the `public/` folder (e.g. `public/images/hero-1.jpg`).
2. In `src/lib/data.ts`, replace the Unsplash URLs in the `images` object with your
   local paths (e.g. `/images/hero-1.jpg`).

Remote image domains are configured in `next.config.ts`.

## ☎️ Placeholder details to confirm

A few details were not publicly listed and use sensible placeholders — please confirm
and update in `src/lib/data.ts`:

- **Phone number** (`+91 98765 43210` placeholder) and **WhatsApp** number
- **Principal's name** (listed as "School Principal")
- **Stats** (student/teacher counts)
- Exact **street address** (using "Hirdav Road, Lonar — 443302" from LinkedIn/edial.in)

## 📦 Deploy

Optimised for **Vercel**: push to a Git repo and import, or run `vercel` / `vercel --prod`.
