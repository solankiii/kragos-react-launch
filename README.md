# Kragos Technologies — Website

## Tech Stack
- React + Vite + TypeScript
- Tailwind CSS + shadcn/ui
- Framer Motion for animations
- Swiper.js for carousels

---

## 🎬 How to Replace the Hero Video

1. Place your MP4 file in `src/assets/` (e.g., `src/assets/hero-video.mp4`)
2. In each page file, update the `HeroVideo` component's `videoSrc` prop:
   ```tsx
   import heroVideo from "@/assets/hero-video.mp4";
   <HeroVideo videoSrc={heroVideo} posterSrc={heroBg} ... />
   ```
3. The `posterSrc` is a fallback image shown while video loads.

---

## 📝 How the Client Edits Content (No Code Changes)

All website content is stored in **JSON files** under `public/content/`:

| File | What it controls |
|------|-----------------|
| `public/content/home.json` | Home page hero, stats, services, why-choose |
| `public/content/about.json` | About page hero, intro, mission/vision/values |
| `public/content/contact.json` | Contact page hero text |
| `public/content/products.json` | All product names, descriptions, features |
| `public/content/testimonials.json` | Testimonials carousel items |

### To edit text:
1. Open the JSON file in any text editor
2. Change the text values (keep quotes intact)
3. Save and redeploy

### To add/remove a testimonial:
1. Open `public/content/testimonials.json`
2. Add or remove an object with: `name`, `title`, `company`, `videoUrl`, `thumbnailUrl`, `quote`
3. For video testimonials, provide a YouTube/Vimeo embed URL in `videoUrl` and a thumbnail image URL in `thumbnailUrl`

---

## 📦 Where Product Content Lives

- **Product list + details:** `src/data/siteData.ts` → `products` array
- **Product features:** `src/pages/ProductPage.tsx` → `productFeatures` object
- **JSON mirror:** `public/content/products.json`

Product pages are at `/products/[slug]` (e.g., `/products/kragos-erp`).

---

## 🧩 Key Components

| Component | Path | Purpose |
|-----------|------|---------|
| `HeroVideo` | `src/components/shared/HeroVideo.tsx` | Reusable video hero with parallax |
| `AnimatedHeading` | `src/components/shared/AnimatedHeading.tsx` | Heading animations (slideUp, slideLeft, fadeIn, staggerWords) |
| `StatsCounter` | `src/components/shared/StatsCounter.tsx` | Count-up animation for stats |
| `TestimonialsCarousel` | `src/components/shared/TestimonialsCarousel.tsx` | Swiper carousel + video modal |

---

## Deployment
Open [Lovable](https://lovable.dev) and click Share → Publish.
