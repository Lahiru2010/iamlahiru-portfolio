# iamlahiru — Portfolio (Next.js)

Lahiru Chathuranga's portfolio, converted from Vue 3 + Vite to **Next.js (App Router)**.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On https://vercel.com → **Add New… → Project** → import the repo.
3. Framework preset: **Next.js** (auto-detected). Keep the default build settings.
4. Click **Deploy**.

### Optional environment variables (Vercel → Project → Settings → Environment Variables)

| Name | Default (already in code) |
| --- | --- |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | `service_ukxsp76` |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | `template_3cj5g56` |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | `236kTlwoPbKFTBmNt` |

## Project structure

```
src/
  app/            layout.js (fonts, metadata), page.js, globals.scss, favicon.ico
  components/     Header, Home, About, Portfolio, Modal, Contact (+ small helpers)
  data/           portfolio.js (portfolio items), about.js (skills, resume link)
  styles/         SCSS copied from the Vue project
public/images/    all images (logo, brain, portfolio covers, tech icons…)
```

## What changed from the Vue version

| Vue | Next.js |
| --- | --- |
| Vuex store | React state in `HomeView.jsx`, passed as props |
| `@vueuse/motion` | `framer-motion` |
| `floating-vue` tooltips | `components/Tooltip.jsx` (same look) |
| `vue-number-animation` | `components/CountUp.jsx` |
| `vue-typewriter-effect` | `components/Typewriter.jsx` |
| Bootstrap JS (navbar collapse) | React state toggle (Bootstrap CSS kept) |
| Google Fonts `@import` | `next/font/google` (Barlow) |
# iamlahiru-portfolio
