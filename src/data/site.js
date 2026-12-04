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

export const featuredWork = [
  {
    key: 'hadamithuru',
    title: 'Hadamithuru',
    text: 'Matrimony platform — product design and a Next.js + Supabase build.',
    tags: ['Product design', 'Next.js', 'Supabase'],
    href: null,
  },
  {
    key: 'profileflow',
    title: 'ProfileFlow',
    text: 'Mobile UX redesign — from research to a working Figma prototype.',
    tags: ['UX research', 'Figma', 'Prototype'],
    href: null,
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

// The Experience story, oldest first.
// lane: 'w' start · 'v' design lane · 'c' dev lane · 'm' both lanes (centre)
// side: which side of the line the text sits on, for centre stops
export const story = [
  { year: '2013', date: '2013', tag: 'the start', role: 'BSc (Hons) in IT', org: 'SLIIT · Computer Software Engineering', line: 'The logic came first.', lane: 'w', side: 'left' },
  { year: '2013', date: '2013 – 2014', tag: '+ UI/UX', role: 'UI/UX Engineer', org: 'BPO Connect', line: 'First job, first interfaces. Design was the way in.', lane: 'v' },
  { year: '2014', date: '2014 – 2017', tag: '+ engineering', role: 'Software Engineer', org: 'MillenniumIT', line: 'Three years deep in engineering — learning how real products get built.', lane: 'c' },
  { year: '2017', date: '2017 – 2018', tag: '+ design × code', role: 'Senior UI/UX Engineer', org: 'findmyfare', line: 'Back to design, and now I could build what I drew.', lane: 'v' },
  { year: '2018', date: '2018 – 2021', tag: '+ both lanes', role: 'Senior UI/UX Engineer', org: 'Creative Software', line: 'Somewhere here, the two lanes became one way of working.', lane: 'm', side: 'right' },
  { year: '2021', date: 'Dec 2021 – Present', tag: '+ leadership', role: 'Associate Lead UI/UX Engineer', org: 'Creative Software', line: 'Now I help whole teams design it — and ship it.', lane: 'm', side: 'left' },
]
