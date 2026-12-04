# iamlahiru-portfolio

Lahiru Chathuranga's portfolio — the whole site is a design tool ("Workspace" concept).
Built with **Next.js (App Router)**, deployed on **Vercel**.

- **Design mode**: pages & layers (left), a canvas of frames (centre), an inspector (right).
  Click any project frame to inspect it — colours, tech, live link, full preview.
- **Code mode**: the same sections shown as source files, generated from the same data.
- **Mobile**: page tabs under the top bar, inspector opens as a bottom sheet.
- **Case studies**: every project has its own page at `/work/<slug>` with an optional
  **before / after slider** (e.g. wireframe ↔ final UI).

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
```

## Edit the content (no design changes needed)

| What | File |
| --- | --- |
| Name, role, skills, journey, socials, résumé link | `src/data/profile.js` |
| Projects (case-study frames + pages) | `src/data/portfolio.js` |
| Before / after slider for a project | add `compare: { before, after, beforeLabel, afterLabel }` to it in `portfolio.js` |
| Problem / what I did / outcome text | add `caseStudy: { problem, role, outcome }` to it in `portfolio.js` |
| Résumé PDF | put it at `public/resume/Resume_Lahiru_Chathuranga.pdf` |
| Colours, spacing, fonts | `src/styles/workspace.scss` (tokens at the top) |

## Project structure

```
src/
  app/                     layout.js (fonts, SEO), page.js, globals.scss, fonts/
  app/work/[slug]/         one static case-study page per project
  components/workspace/    Workspace (state), TopBar, LeftPanel, Canvas, Inspector,
                           CodeView, ContactForm, code.js, sections.js
  components/case/         CaseStudy, CompareSlider, FullPreview
  data/                    profile.js, portfolio.js
  styles/workspace.scss, case.scss
public/images/             logo, photo, portfolio covers, tech icons
```

## Deploy

Push to GitHub → Vercel builds automatically. Push a branch to get a Preview URL first.

Optional env vars (Vercel → Settings → Environment Variables):
`NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
(defaults are already in `ContactForm.jsx`).
