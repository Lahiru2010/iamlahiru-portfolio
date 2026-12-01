import { portfolioSet } from '@/data/portfolio'
import { profile, skillGroups, journey, EMAIL } from '@/data/profile'

const q = (s) => `'${String(s).replace(/'/g, "\\'")}'`

// The "Code" view shows each canvas section as source code.
// It is generated from the same data, so it always matches the Design view.
export function codeFor(section) {
  switch (section) {
    case 'home':
      return [
        `// Hero.jsx — the frame you just saw, as I'd ship it`,
        `import Portrait from './Portrait'`,
        ``,
        `export default function Hero() {`,
        `  return (`,
        `    <section className="hero">`,
        `      <p className="eyebrow">${profile.role} · ${profile.experience}</p>`,
        `      <h1>Hi, I'm Lahiru. I design it, then I build it.</h1>`,
        `      <Portrait src="/images/my-self.png" />`,
        `      <a href="#work" className="btn">See case studies</a>`,
        `    </section>`,
        `  )`,
        `}`,
      ]
    case 'work':
      return [
        `// CaseStudies.jsx — every frame on the canvas comes from this list`,
        `const caseStudies = [`,
        ...portfolioSet.map(
          (p) =>
            `  { title: ${q(p.title)}, stack: [${[...p.designTech, ...p.devTech]
              .map((t) => q(t.label))
              .join(', ')}] },`,
        ),
        `]`,
        ``,
        `export default function CaseStudies({ onSelect }) {`,
        `  return caseStudies.map((study) => (`,
        `    <Frame key={study.title} {...study} onClick={() => onSelect(study)} />`,
        `  ))`,
        `}`,
      ]
    case 'about':
      return [
        `// About.jsx`,
        `const lahiru = {`,
        `  role: ${q(profile.role)},`,
        `  experience: ${q(profile.experience)},`,
        `  location: ${q(profile.location)},`,
        ...skillGroups.map((g) => `  ${g.title.toLowerCase()}: [${g.items.map(q).join(', ')}],`),
        `  journey: [`,
        ...journey.map((j) => `    { year: ${j.year}, role: ${q(j.role)}, at: ${q(j.org)} },`),
        `  ],`,
        `}`,
        ``,
        `export default function About() {`,
        `  return <Profile {...lahiru} />`,
        `}`,
      ]
    case 'contact':
    default:
      return [
        `// Contact.jsx`,
        `import emailjs from '@emailjs/browser'`,
        ``,
        `export async function sendMessage(form) {`,
        `  await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, { publicKey })`,
        `  return 'Thanks — message sent!'`,
        `}`,
        ``,
        `// Prefer email? ${EMAIL}`,
      ]
  }
}

const KEYWORDS = new Set([
  'import', 'from', 'export', 'default', 'function', 'return', 'const', 'async', 'await', 'switch', 'case',
])

// Tiny syntax highlighter: comments, strings, JSX tags, keywords, the rest as text.
export function highlight(line) {
  const out = []
  const re = /(\/\/.*$)|('(?:\\'|[^'])*'|"[^"]*")|(<\/?[A-Za-z][\w.]*|\/?>)|([A-Za-z_]\w*)|(\s+|[^\sA-Za-z_'"<\/>]+|.)/g
  let m
  while ((m = re.exec(line))) {
    if (m[1]) out.push({ t: m[1], c: 'cm' })
    else if (m[2]) out.push({ t: m[2], c: 'st' })
    else if (m[3]) out.push({ t: m[3], c: 'tg' })
    else if (m[4]) out.push({ t: m[4], c: KEYWORDS.has(m[4]) ? 'kw' : 'tx' })
    else out.push({ t: m[5], c: 'tx' })
  }
  return out
}
