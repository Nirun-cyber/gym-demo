# FORGE FITNESS — Coimbatore Gym Showcase

A frontend-only, commercial homepage showcase for **FORGE FITNESS**, a fictional premium unisex gym in Coimbatore, India.

## Tech Stack

- **React 19** + **Vite 6** + **TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **GSAP** + **ScrollTrigger**
- **Swiper.js**
- **Lucide React**
- Self-hosted **Anton** & **Manrope** fonts (`@fontsource`)
- **Sharp** image optimization script (`.avif` & responsive `.webp`)

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

Re-run image optimization after dropping new source images into `raw-assets/`:

```bash
npm run optimize:images
```

## Configuration & Demo Mode

All business copy, colors, pricing, images, contact details, WhatsApp numbers, and `demoMode` live in [`src/config/siteConfig.ts`](src/config/siteConfig.ts).

- When `demoMode: true`, membership enquiries, the free trial form, and the floating WhatsApp button open a local preview modal showing the formatted message and encoded `wa.me` URL without contacting real numbers.
- Set `demoMode: false` and update `contact.whatsappNumber` before deploying for a real gym.

> Note: Business details, address, phone number, schedules, and membership pricing are fictional sample details for showcase purposes.
