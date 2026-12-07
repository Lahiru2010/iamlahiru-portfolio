// Portfolio items — the "Selected work" section and the /work/<slug> case-study pages read from here.
//
// Each item:
//   slug        → page address: /work/<slug>
//   featured    → true = big card at the top of "Selected work"
//   cover       → card image (public/images/...)
//   image       → big image on the case-study page (falls back to `cover` if it fails to load)
//   live        → "Visit live site" button (or referenceLink for older items)
//   prototype   → interactive prototype shown in a phone frame on the case-study page
//   caseStudy   → optional story blocks; anything you leave out is simply not shown
//
// To add a real screenshot: put the file in public/images/work/<slug>/ and point cover/image at it.

export const slugOf = (p) => p.slug

export const portfolioSet = [
  {
    slug: 'hadamithuru',
    featured: true,
    name: 'Hadamithuru — Sri Lankan matrimony platform',
    title: 'Hadamithuru',
    category: 'Product · Web & mobile',
    year: '2026',
    subTitle: 'A safer way for Sri Lankan families to find a life partner',
    summary:
      'A trilingual matrimony platform I designed and built end to end — brand, UX and a Next.js + Supabase product, now live at hadamithuru.lk.',
    description:
      'Hadamithuru is an online matrimony service for Sri Lankans. I own the whole product: the brand and heart logo, the dark-and-red design system, every user flow, and the full-stack build — Next.js, Supabase and Vercel — in English, Sinhala and Tamil.',
    tags: ['Product design', 'Next.js', 'Supabase'],
    role: 'Solo — product design, UI/UX, front-end and back-end',
    cover: '/images/work/hadamithuru/cover-sm.jpg',
    image: '/images/work/hadamithuru/cover.jpg',
    accent: '#D52047',
    primaryColors: ['#D52047', '#190A0D', '#FFFFFF'],
    designTech: [{ label: 'Brand & UI design' }, { label: 'Design system' }],
    devTech: [
      { label: 'Next.js' },
      { label: 'React', icon: 'react' },
      { label: 'Tailwind CSS' },
      { label: 'Supabase' },
      { label: 'Vercel' },
    ],
    live: 'https://www.hadamithuru.lk',
    referenceLink: 'https://www.hadamithuru.lk',
    caseStudy: {
      role:
        'Everything, end to end: research, brand and logo, UX flows, the design system, the front-end, the database and auth, deployment and SEO. I pair-programmed with AI coding agents to move faster and reviewed every change myself.',
      problem:
        'Looking for a partner online in Sri Lanka comes with real fears: fake profiles, unwanted messages, and photos or phone numbers ending up with strangers. Most sites also ignore how it actually works here — parents search together with their children, and horoscope matching (porondam) is part of the decision.',
      goals: [
        'Make safety visible on every screen, not hidden in a policy page',
        'Let families search together, comfortably, on a phone',
        'Bring horoscope and porondam into the same flow',
        'Work in English, Sinhala and Tamil',
      ],
      process: [
        { title: 'Discover', text: 'Mapped who really searches (the person and their parents) and what stops them from trusting a matrimony site.' },
        { title: 'Design', text: 'Created the Hadamithuru brand and heart logo, a dark-and-red design system and every key flow — mobile first.' },
        { title: 'Build', text: 'Next.js App Router, Tailwind + shadcn/ui and Supabase (Postgres, Auth, Storage), deployed on Vercel with a staging → live pipeline.' },
        { title: 'Launch & grow', text: 'Google sign-in, SEO and analytics, then a Flutter app for Android and iOS on the same backend.' },
      ],
      features: [
        {
          title: 'Real stories up front',
          text: 'The home page opens with couples who met on Hadamithuru, their town and the year they married — trust before the sign-up button.',
          image: '/images/work/hadamithuru/home.jpg',
        },
        {
          title: 'Horoscope & porondam in one place',
          text: 'Members add birth details once and get their horoscope instantly. Porondam is checked with each match — and only the compatibility score is ever shown.',
          image: '/images/work/hadamithuru/horoscope.jpg',
        },
        {
          title: 'Verified members, checked by hand',
          text: 'Members upload an ID, a real person on the team checks it, and the profile earns a blue Verified badge. Phone numbers stay hidden, and photos are only shared once an interest is accepted.',
          image: '/images/work/hadamithuru/verified.jpg',
        },
        {
          title: 'Mobile first, in three languages',
          text: 'Most families browse on a phone, so every screen is designed for one hand first — in English, Sinhala and Tamil.',
          image: '/images/work/hadamithuru/mobile.jpg',
          phone: true,
        },
      ],
      outcome:
        'Live at hadamithuru.lk with phone-verified accounts, hand-checked ID badges, horoscope matching and three languages. Android and iOS apps are being built in Flutter on the same Supabase backend.',
    },
  },
  {
    slug: 'profileflow',
    featured: true,
    name: 'ProfileFlow mobile onboarding redesign',
    title: 'ProfileFlow',
    category: 'UX case study · Mobile',
    year: '2026',
    subTitle: '8-step profile wizard, redesigned mobile-first',
    summary:
      'A long desktop profile wizard redesigned as a calm, mobile-first flow — with a design system in Figma and a coded prototype where every input works.',
    description:
      'A redesign of my desktop ProfileFlow profile wizard as a mobile-first experience. I audited the original flow, fixed duplicated sections, unclear grouping and small touch targets, then built a token-based design system in Figma (colour, type and spacing variables plus components). The coded prototype works end to end: NIC-based date-of-birth autofill, inline validation, date picker, searchable dropdowns, range sliders, OTP and document upload.',
    tags: ['UX design', 'Figma', 'Prototype'],
    role: 'UI/UX designer (concept project)',
    cover: '/images/portfolio/profileflow_cover.png',
    image: '/images/portfolio/profileflow_cover.png',
    prototype: '/prototypes/profileflow/index.html',
    accent: '#5732F9',
    primaryColors: ['#5732F9', '#1D1A3A'],
    designTech: [{ label: 'Figma' }],
    devTech: [
      { label: 'HTML', icon: 'html' },
      { label: 'CSS', icon: 'css' },
      { label: 'JavaScript', icon: 'js' },
    ],
    referenceLink: null,
    caseStudy: {
      role:
        'Audit, information architecture, UI design and a token-based Figma design system — then a working prototype coded with AI assistance.',
      problem:
        'The original wizard was built for desktop. On a phone it showed duplicated sections, questions grouped in ways that did not make sense, and touch targets too small to tap with confidence — so a long form felt even longer.',
      goals: [
        'Make an 8-step form feel short and safe to leave and come back to',
        'Group questions the way people think about their lives',
        'Comfortable touch targets and clear, inline feedback',
        'A design system developers can build exactly as drawn',
      ],
      process: [
        { title: 'Audit', text: 'Walked through every step of the desktop flow and listed duplicated fields, confusing groups and tap-target problems.' },
        { title: 'Restructure', text: 'Re-grouped everything into 8 clear steps — identity, residence, work, finances & lifestyle, preferences, skills, travel and security.' },
        { title: 'Design system', text: 'Built colour, type and spacing variables plus components in Figma, so every screen stays consistent.' },
        { title: 'Prototype', text: 'Coded a working mobile prototype with AI assistance, so the flow can be tried, not just looked at.' },
      ],
      outcome:
        'A clear mobile flow with auto-save and progress at every step, a reusable Figma design system, and a prototype anyone can try end to end. Concept project — sample data only.',
    },
  },
  {
    name: 'Sampath Bank Ultra Rewards Points System',
    title: 'Sampath Bank Ultra Rewards',
    slug: 'sampath-ultra-rewards',
    category: 'Banking · Web',
    tags: ['UI/UX design','Front-end'],
    subTitle: 'Online rewards system in Sri Lanka',
    description:
      'This website is developed for Sampath Bank Ultra Rewards program which support users to spend their loyalty points in different ways such as for flight booking, hotel booking, buying vouchers for different merchants, Online shopping etc.',
    image: '/images/portfolio/rewards.png',
    cover: '/images/portfolio/sampath_ur_cover.png',
    primaryColors: ['#f75704', '#3d5064'],
    designTech: [
      { label: 'Adobe Photoshop', icon: 'ps' },
      { label: 'Adobe Illustrator', icon: 'ai' },
    ],
    devTech: [
      { label: 'HTML', icon: 'html' },
      { label: 'CSS', icon: 'css' },
      { label: 'Sass', icon: 'sass' },
      { label: 'JavaScript', icon: 'js' },
      { label: 'jQuery', icon: 'jq' },
    ],
    referenceLink: 'https://loyalty.sampathbank.lk/Ultrarewards',
    caseStudy: {
      problem:
        'Cardholders collected loyalty points but had no simple place to spend them on flights, hotels, vouchers and shopping.',
      role: 'UI/UX design and the front-end build — flows, wireframes, visual design, then HTML, Sass and jQuery.',
    },
    compare: {
      before: '/images/portfolio/sampath-home-wireframe.svg',
      beforeLabel: 'Wireframe',
      after: '/images/portfolio/sampath-home.jpg',
      afterLabel: 'Final UI',
    },
  },
  {
    name: 'findmyfare.com website',
    title: 'findmyfare.com',
    slug: 'findmyfare',
    category: 'Travel · Web',
    tags: ['UI/UX design','Angular'],
    subTitle: "Sri Lanka's largest flight booking system",
    description:
      'Findmyfare.com is a unique and first of its kind online travel portal in Sri Lanka to provide affordable air tickets, hotel accommodations and exciting holiday packages.',
    image: 'https://iamlahiru.com/portfolio-bg/fmf.png',
    cover: '/images/portfolio/findmyfare_cover.png',
    primaryColors: ['#045894', '#fb4f0f'],
    designTech: [
      { label: 'Adobe Photoshop', icon: 'ps' },
      { label: 'Adobe Illustrator', icon: 'ai' },
    ],
    devTech: [
      { label: 'HTML', icon: 'html' },
      { label: 'CSS', icon: 'css' },
      { label: 'Sass', icon: 'sass' },
      { label: 'JavaScript', icon: 'js' },
      { label: 'jQuery', icon: 'jq' },
      { label: 'Angular', icon: 'ng' },
    ],
    referenceLink: 'https://www.findmyfare.com/',
  },
  // {
  //   name: 'Eden Waste Solution',
  //   title: 'Eden Waste Solution',
  //   subTitle: 'Waste management website',
  //   description: 'Eden Waste Solution is a waste management company based in Australia.',
  //   image: 'https://iamlahiru.com/portfolio-bg/eden.png',
  //   cover: '/images/portfolio/ew_cover.png',
  //   primaryColors: ['#036001', '#f0f0f0'],
  //   designTech: [
  //     { label: 'Adobe Photoshop', icon: 'ps' },
  //     { label: 'Adobe Illustrator', icon: 'ai' },
  //   ],
  //   devTech: [
  //     { label: 'HTML', icon: 'html' },
  //     { label: 'CSS', icon: 'css' },
  //     { label: 'JavaScript', icon: 'js' },
  //     { label: 'Sass', icon: 'sass' },
  //   ],
  //   referenceLink: 'https://www.edenwaste.com.au/',
  // },
  {
    name: 'EB Creasy website',
    title: 'EB Creasy',
    slug: 'eb-creasy',
    category: 'Corporate · Web',
    tags: ['Web design','Front-end'],
    subTitle: 'Website that provide automotive, industrial and home solutions etc',
    description:
      'This website is developed for EB Creasy & Company PLC which provides different range of products such as automotive, industrial and home solutions,renewable energy solution. I mainly focus on this website to highlight the products and brands to the users to get the overall idea of the services from the first sight when they visit.',
    image: 'https://iamlahiru.com/portfolio-bg/eb.png',
    cover: '/images/portfolio/eb_cover.png',
    primaryColors: ['#ffe01c', '#3b3b3b'],
    designTech: [
      { label: 'Adobe Photoshop', icon: 'ps' },
      { label: 'Adobe Illustrator', icon: 'ai' },
    ],
    devTech: [
      { label: 'HTML', icon: 'html' },
      { label: 'CSS', icon: 'css' },
      { label: 'Sass', icon: 'sass' },
      { label: 'JavaScript', icon: 'js' },
      { label: 'jQuery', icon: 'jq' },
    ],
    referenceLink: null,
  },
  {
    name: 'Singapore Exchange PostTrade Product (Trading System)',
    title: 'Singapore Exchange PostTrade Product',
    slug: 'sgx-posttrade',
    category: 'Fintech · Enterprise',
    tags: ['Product UI','Java / Vaadin'],
    subTitle: 'Trading system for Singapore Exchange',
    description:
      'When I was working in MillenniumIT I got an opportunity to redesign the Singapore Exchange PostTrade product which support different types of services in trading platform. The main challenge was there to organize the components and elements in a single viewport to give the best user experience to the customers. After going through several iteration in design stage I was come up with this design and developed the user interfaces with using JAVA language on top of Vaadin framework.',
    image: 'https://iamlahiru.com/portfolio-bg/sgx.png',
    cover: '/images/portfolio/sgx_cover.png',
    primaryColors: ['#324561', '#49c665', '#ebebeb'],
    designTech: [
      { label: 'Adobe Photoshop', icon: 'ps' },
      { label: 'Adobe Illustrator', icon: 'ai' },
      { label: 'Inkscape', icon: 'is' },
    ],
    devTech: [
      { label: 'Java', icon: 'java' },
      { label: 'Vaadin', icon: 'vaadin' },
      { label: 'HTML', icon: 'html' },
      { label: 'CSS', icon: 'css' },
      { label: 'Sass', icon: 'sass' },
      { label: 'JavaScript', icon: 'js' },
    ],
    referenceLink: null,
  },
  {
    name: 'MillenniumIT Dev Day mobile application',
    title: 'MillenniumIT Dev Day mobile app',
    slug: 'mit-dev-day',
    category: 'Event · Mobile app',
    tags: ['Mobile UI','PhoneGap'],
    subTitle: 'Mobile app created for developer day of MillenniumIT 2014',
    description:
      'Developer Day of MillenniumIT is the annual gathering of all the developers within the company. Several industry leads also participate with this event to share thier knowledge and experience with the employees. So I developed a mobile app for the event to show the event location, agenda, speakers and other information. This app was developed using jQuery Mobile Bootstrap3 and phoneGap.',
    image: 'https://iamlahiru.com/portfolio-bg/devday.png',
    cover: '/images/portfolio/mit_cover.png',
    primaryColors: ['#214756', '#f6a522'],
    designTech: [
      { label: 'Adobe Photoshop', icon: 'ps' },
      { label: 'Adobe Illustrator', icon: 'ai' },
    ],
    devTech: [
      { label: 'Cordova', icon: 'cordova' },
      { label: 'PhoneGap', icon: 'pg' },
      { label: 'HTML', icon: 'html' },
      { label: 'CSS', icon: 'css' },
      { label: 'Sass', icon: 'sass' },
      { label: 'JavaScript', icon: 'js' },
      { label: 'jQuery', icon: 'jq' },
    ],
    referenceLink: null,
  },
  {
    name: 'NavigateX logo design',
    title: 'NavigateX logo design',
    slug: 'navigatex-logo',
    category: 'Branding',
    tags: ['Logo design'],
    subTitle: 'Indoor navigation system app logo',
    description:
      'This logo is also designed for a indoor navigation system  mobile application.',
    image: 'https://iamlahiru.com/portfolio-bg/navigatex.png',
    cover: '/images/portfolio/navigatex_cover.png',
    primaryColors: ['#2b9ffb', '#21dfac', '#174669'],

    designTech: [{ label: 'Inkscape', icon: 'is' }],
    devTech: [],
    referenceLink: null,
  },
  {
    name: 'Smartnav mobile app logo design',
    title: 'Smartnav logo design',
    slug: 'smartnav-logo',
    category: 'Branding',
    tags: ['Logo design'],
    subTitle: 'Logo used for Smartnav mobile app',
    description:
      'Smartnav is a mobile app which navigate the users in indoor environment. This application is developed for a research project in University. So I designed this logo for the application to emphasise the feeling of navigation and location.',
    image: 'https://iamlahiru.com/portfolio-bg/smartnav.png',
    cover: '/images/portfolio/smartnav_cover.png',
    primaryColors: ['#ffc642', '#fe0033'],
    designTech: [{ label: 'Adobe Illustrator', icon: 'is' }],
    devTech: [],
    referenceLink: null,
  },
  {
    name: 'Delaiah brand logo design',
    title: 'Delaiah branding',
    slug: 'delaiah-branding',
    category: 'Branding',
    tags: ['Logo design'],
    subTitle: 'Logo design created for Delaiah brand',
    description:
      'Delaiah is a name of a ladies shoe brand which is going to be published very soon in Sri Lanka. So I was asked to design the logo for this brand. The main requirement of this logo was to create a typographic logo which should be with neat and clean design.',
    image: 'https://iamlahiru.com/portfolio-bg/delaiah.png',
    cover: '/images/portfolio/delaiah_cover.png',
    primaryColors: ['#cba858', '#ddbe5e', '#f2e7b0'],
    designTech: [
      { label: 'Adobe Photoshop', icon: 'ps' },
      { label: 'Adobe Illustrator', icon: 'ai' },
    ],
    devTech: [],
    referenceLink: null,
  },
  {
    name: 'Realtime switch borad',
    title: 'Realtime switch board',
    slug: 'realtime-switch-board',
    category: 'IoT · Dashboard',
    tags: ['UI','JavaScript'],
    subTitle: 'Dynamic HTML switch board developed using javaScript',
    description:
      'This interface is designed and developed to display the status of a real world switch board system. When the actual switches are changed, this application will display the same in the screen realtime. Also it will display the humidity battery level and the signal strength. This is a completely dynamic UI which can change switch state(on/off), wiring system and the temperature values.',
    image: 'https://iamlahiru.com/portfolio-bg/switch.png',
    cover: '/images/portfolio/switch_cover.png',
    primaryColors: ['#626262', '#fe3a3a', '#2ab700', '#31a0ff'],
    designTech: [{ label: 'Inkscape', icon: 'is' }],
    devTech: [
      { label: 'HTML', icon: 'html' },
      { label: 'CSS', icon: 'css' },
      { label: 'Sass', icon: 'sass' },
      { label: 'JavaScript', icon: 'js' },
      { label: 'jQuery', icon: 'jq' },
    ],
    referenceLink: null,
  },
  {
    name: 'Dynamic Energy Meter',
    title: 'Dynamic Energy Meter',
    slug: 'dynamic-energy-meter',
    category: 'IoT · Dashboard',
    tags: ['UI','JavaScript'],
    subTitle: 'Real-time dynamic energy meter developed using javaScript',
    description:
      'This meter was designed and developed to showcase the RPM(Revolutions Per Minute) and PSI(Pounds per Square Inch) values in real time.',
    image: 'https://iamlahiru.com/portfolio-bg/energy.png',
    cover: '/images/portfolio/energy_cover.png',
    primaryColors: ['#f75704', '#3d5064'],
    designTech: [
      { label: 'Adobe Photoshop', icon: 'ps' },
      { label: 'Adobe Illustrator', icon: 'ai' },
    ],
    devTech: [
      { label: 'HTML', icon: 'html' },
      { label: 'CSS', icon: 'css' },
      { label: 'Sass', icon: 'sass' },
      { label: 'JavaScript', icon: 'js' },
      { label: 'jQuery', icon: 'jq' },
    ],
    referenceLink: null,
  },
  {
    name: 'SES2011 - Supplier Evaluation System',
    title: 'SES2011 - Supplier Evaluation System',
    slug: 'ses2011',
    category: 'Enterprise · Desktop',
    tags: ['UI','Java'],
    subTitle: 'Supplier Evaluation System designed for DSI group Sri Lanka',
    description:
      'SES2011 is developed for DSI - D Samson Industries (Pvt) Ltd. which handles all the supplier process and generates several reports consists with the results of the evaluation. The system is developed using JAVA SE Edition.',
    image: 'https://iamlahiru.com/portfolio-bg/ses.png',
    cover: '/images/portfolio/ses_cover.png',
    primaryColors: ['#f30000', '#690000', '#6bcbee'],
    designTech: [{ label: 'Adobe Photoshop', icon: 'ps' }],
    devTech: [{ label: 'Java', icon: 'java' }],
    referenceLink: null,
  },
  {
    name: 'DMPO - Supplier Management System',
    title: 'DMPO - Supplier Management System',
    slug: 'dmpo',
    category: 'Enterprise · Desktop',
    tags: ['UI','Java'],
    subTitle: 'Supplier Management System developed for Distric Milk Producers Organization',
    description:
      'DMPO Anuradhapura is a JAVA based desktop application which manage the milk suppliers in Anuradhapura district in Sri Lanka. The client for this project was the District Milk Producers Organization in Anuradhapura.',
    image: 'https://iamlahiru.com/portfolio-bg/dmpo.png',
    cover: '/images/portfolio/dmpo_cover.png',
    primaryColors: ['#01c6fd', '#214952'],
    designTech: [{ label: 'Adobe Photoshop', icon: 'ps' }],
    devTech: [{ label: 'Java', icon: 'java' }],
    referenceLink: null,
  },
  // {
  //   name: 'xxxx',
  //   description: 'aaaaa',
  //   image: 'xxxxxxxxxxx',
  //   primaryColors: ['#333', '#333'],
  //   designTech: ['ps', 'ai'],
  //   devTech: ['js', 'vue'],
  //   referenceLink: 'aaaaaa',
  // },
  // {
  //   name: 'xxxx',
  //   description: 'aaaaa',
  //   image: 'xxxxxxxxxxx',
  //   primaryColors: ['#333', '#333'],
  //   designTech: ['ps', 'ai'],
  //   devTech: ['js', 'vue'],
  //   referenceLink: 'aaaaaa',
  // },
]
