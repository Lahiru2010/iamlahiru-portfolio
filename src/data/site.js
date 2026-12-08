// Content for the "Glow & Depth" site. Edit text here rather than in the components.

export const EMAIL = 'lahiru.cntr@gmail.com'
export const RESUME_URL = 'https://iamlahiru.com/resume/Resume_Lahiru_Chathuranga.pdf'

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/lahirucb/' },
  { label: 'Medium', href: 'https://iamlahiru.medium.com/' },
  { label: 'Dribbble', href: 'https://dribbble.com/Lahiru191' },
  { label: 'Behance', href: 'https://www.behance.net/iamlahiru' },
  { label: 'Instagram', href: 'https://www.instagram.com/lahi2010/' },
]

export const navLinks = [
  { label: 'Skills', href: '#skills' },
  { label: 'AI', href: '#ai' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Process', href: '#process' },
]

export const devSkills = ['React', 'Next.js', 'Vue.js', 'Angular', 'TypeScript', 'Supabase']
export const creativeSkills = ['UI/UX design', 'Figma', 'Prototyping', 'Design systems', 'User flows']

export const aiCards = [
  {
    icon: 'prototype',
    title: 'Prompt → prototype',
    text: 'Explore many layout and flow ideas with AI in minutes, then refine the best one by hand in Figma.',
  },
  {
    icon: 'code',
    title: 'AI pair-programming',
    text: 'Build and refactor React and Next.js faster with AI coding agents like Claude and Antigravity — every line still reviewed by me.',
  },
  {
    icon: 'spark',
    title: 'Designing AI products',
    text: 'UX for AI features people trust: assistants, chat interfaces, smart search and clear feedback when the AI is unsure.',
  },
]

// tone: 'cyan' | 'violet' | 'white' — colour of the timeline dot and date
export const experience = [
  { date: 'Dec 2021 – Present', role: 'Associate Lead UI/UX Engineer', org: 'Creative Software', tone: 'cyan' },
  { date: '2018 – 2021', role: 'Senior UI/UX Engineer', org: 'Creative Software', tone: 'violet' },
  { date: '2017 – 2018', role: 'Senior UI/UX Engineer', org: 'findmyfare', tone: 'violet' },
  { date: '2014 – 2017', role: 'Software Engineer', org: 'MillenniumIT', tone: 'violet' },
  { date: '2013 – 2014', role: 'UI/UX Engineer', org: 'BPO Connect', tone: 'violet' },
  { date: 'Education', role: 'BSc (Hons) in IT, Computer Software Engineering', org: 'SLIIT', tone: 'white' },
]

export const process = [
  { n: 1, title: 'Discover', text: 'Talk to users, map the problem, agree on what success looks like.', tone: 'violet' },
  { n: 2, title: 'Design', text: 'Flows and Figma prototypes — with AI to explore more ideas, faster — tested before any code.', tone: 'violet' },
  { n: 3, title: 'Build', text: 'React, Next.js or Vue components that match the design, pair-programmed with AI.', tone: 'cyan' },
  { n: 4, title: 'Ship', text: 'Launch, measure, and keep improving with real feedback.', tone: 'cyan' },
]

export const CAREER_START = 2013

// The Experience section: one character who levels up with every job (oldest first).
// image: public/images/journey/level/stage-N.webp · unlocks: skills/tools that job added.
// tone: 'c' dev (cyan) · 'v' design (violet) · 'm' both
export const EDUCATION = 'BSc (Hons) in IT · SLIIT'

export const levels = [
  {
    date: '2013 – 2014',
    role: 'UI/UX Engineer',
    org: 'BPO Connect',
    line: 'First job, first interfaces. A sketchbook and a lot of curiosity.',
    unlocks: ['UI design', 'HTML & CSS', 'Photoshop'],
    tone: 'v',
  },
  {
    date: '2014 – 2017',
    role: 'Software Engineer',
    org: 'MillenniumIT',
    line: 'Three years deep in engineering — learning how real products get built.',
    unlocks: ['Java & Vaadin', 'Mobile apps', 'Product engineering'],
    tone: 'c',
  },
  {
    date: '2017 – 2018',
    role: 'Senior UI/UX Engineer',
    org: 'findmyfare',
    line: 'Back to design — and now I could build what I drew.',
    unlocks: ['Angular', 'Booking-flow UX', 'Sass'],
    tone: 'v',
  },
  {
    date: '2018 – 2021',
    role: 'Senior UI/UX Engineer',
    org: 'Creative Software',
    line: 'Somewhere here, design and code became one way of working.',
    unlocks: ['Vue.js', 'Figma', 'Design systems'],
    tone: 'm',
  },
  {
    date: 'Dec 2021 – Jul 2025',
    role: 'Associate Lead UI/UX Engineer',
    org: 'Creative Software',
    line: 'Helping whole teams design it — and ship it.',
    unlocks: ['Leading UI teams', 'React & Next.js', 'Design reviews'],
    tone: 'm',
  },
  {
    date: '2025 – Now',
    role: 'Product designer & engineer',
    org: 'Hadamithuru · freelance',
    line: 'Whole products, end to end — with AI as my teammate.',
    unlocks: ['AI pair-programming', 'Next.js + Supabase', 'End-to-end products'],
    tone: 'm',
  },
]

// Hero orbit: what circles around me. `label` is the bottom-left caption — the second part is set in italic serif.
// icon: 'ux' | 'proto' | 'system' | 'code' | 'ai' | 'bolt' | 'heart' | 'years'
export const orbit = [
  { title: 'UI/UX design', sub: 'Research → flows → UI', icon: 'ux', label: ['UI/UX', 'design'] },
  { title: 'Figma prototypes', sub: 'Clickable, tested', icon: 'proto', label: ['Figma', 'prototypes'] },
  { title: 'Design systems', sub: 'Tokens & components', icon: 'system', label: ['Design', 'systems'] },
  { title: 'React & Next.js', sub: 'Production front-ends', icon: 'code', label: ['React &', 'Next.js'] },
  { title: 'AI pair-programming', sub: 'Claude, Antigravity', icon: 'ai', label: ['AI', 'pair-programming'] },
  { title: 'Supabase', sub: 'Auth, Postgres, storage', icon: 'bolt', label: ['Supabase'] },
  { title: 'Hadamithuru', sub: 'Designed & built solo', icon: 'heart', label: ['Hadamithuru'] },
  { title: '13+ years', sub: 'Since 2013', icon: 'years', label: ['13+', 'years'] },
]

// "What I do" deck on the home page (character guide). image: shown on the right of each card.
export const services = [
  {
    title: 'UX & product design',
    text: 'User research, flows and Figma prototypes tested with real people before anything is built.',
    image: '/images/work/hadamithuru/mobile.jpg',
  },
  {
    title: 'Design systems',
    text: 'Colour, type and spacing tokens plus components in Figma, so every screen stays consistent as the product grows.',
    image: '/images/portfolio/profileflow_cover.png',
  },
  {
    title: 'React & Next.js',
    text: 'Production front-ends that match the design: fast, accessible and built from reusable components.',
    image: '/images/work/hadamithuru/home.jpg',
  },
  {
    title: 'Supabase back-ends',
    text: 'Auth, Postgres and storage behind the UI, so a design can become a real product — not just a prototype.',
    image: '/images/work/hadamithuru/verified.jpg',
  },
  {
    title: 'AI pair-programming',
    text: 'Claude and Antigravity as teammates to explore and build faster — every line still reviewed by me.',
    image: '/images/work/hadamithuru/horoscope.jpg',
  },
]
