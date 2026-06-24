# Park View City — Next.js Website

Dark luxury real estate website with GSAP animations, Lenis smooth scroll, and scroll-triggered reveals.

## Tech Stack
- **Next.js 14** (App Router)
- **GSAP + ScrollTrigger** — animations & scroll effects  
- **Lenis** — smooth scroll
- **CSS Modules** — scoped styling
- **Vercel** — deployment

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

### Option A — GitHub (recommended)
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Click Deploy — done ✓

### Option B — Vercel CLI
```bash
npm i -g vercel
vercel
```

## Adding Your Images

Replace placeholder backgrounds in these components with real images:

| Component | What to add |
|---|---|
| `Hero.tsx` | Hero background video or image |
| `Cities.tsx` | Lahore + Islamabad aerial photos |
| `Amenities.tsx` | Mosque, commercial, golf, lake images |

Use `next/image` for best performance:
```tsx
import Image from 'next/image'
<Image src="https://storage.googleapis.com/your-bucket/image.jpg" fill alt="..." style={{objectFit:'cover'}} />
```

## Customization

- **Colors** → `app/globals.css` (CSS variables at `:root`)
- **Content** → edit text directly in each section component
- **Amenities** → add/remove items in the `amenities` array in `Amenities.tsx`
- **Contact form** → replace the `handleSubmit` function with your API call or Formspree/EmailJS

## Project Structure
```
app/
  globals.css        ← design tokens & resets
  layout.tsx         ← root layout with Navbar + Lenis
  page.tsx           ← home page

components/
  ui/
    Navbar.tsx/css   ← fixed nav with scroll effect
    SmoothScroll.tsx ← Lenis provider
  sections/
    Hero.tsx/css     ← cinematic entrance animation
    Marquee.tsx/css  ← gold ticker strip
    About.tsx/css    ← scroll-reveal text section
    Cities.tsx/css   ← Lahore + Islamabad cards
    Amenities.tsx/css← sticky scroll section
    Stats.tsx/css    ← animated counters
    Contact.tsx/css  ← enquiry form
    Footer.tsx/css   ← footer
```
