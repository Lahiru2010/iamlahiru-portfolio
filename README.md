# iamlahiru-portfolio

Lahiru Chathuranga's portfolio — the whole site is a design tool ("Workspace" concept).
Built with **Next.js (App Router)**, deployed on **Vercel**.

- **Design mode**: pages & layers (left), a canvas of frames (centre), an inspector (right).
  Click any project frame to inspect it — colours, tech, live link, full preview.
- **Code mode**: the same sections shown as source files, generated from the same data.
- **Mobile**: page tabs under the top bar, inspector opens as a bottom sheet.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
```

## Edit the content (no design changes needed)

| What | File |
| --- | --- |
| Name, role, skills, journey, socials, résumé link | `src/data/profile.js` |
| Projects (case-study frames) | `src/data/portfolio.js` |
| Résumé PDF | put it at `public/resume/Resume_Lahiru_Chathuranga.pdf` |
| Colours, spacing, fonts | `src/styles/workspace.scss` (tokens at the top) |

## Project structure

```
src/
  app/                     layout.js (fonts, SEO), page.js, globals.scss, fonts/
  components/workspace/    Workspace (state), TopBar, LeftPanel, Canvas, Inspector,
                           CodeView, ContactForm, Lightbox, code.js, sections.js
  data/                    profile.js, portfolio.js
  styles/workspace.scss
public/images/             logo, photo, portfolio covers, tech icons
```

## Deploy

Push to GitHub → Vercel builds automatically. Push a branch to get a Preview URL first.

Optional env vars (Vercel → Settings → Environment Variables):
`NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
(defaults are already in `ContactForm.jsx`).
