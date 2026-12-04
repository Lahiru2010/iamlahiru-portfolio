// Your projects (newest / best first). Each one becomes a frame on the canvas
// and gets its own case-study page at /work/<slug>.
// cover  = small image on the frame (in public/images/portfolio)
// image  = big preview shown with "View full preview" (still on iamlahiru.com for most —
//          copy them into public/images/portfolio/ and change the paths if that domain is gone)

export const portfolioSet = [
  {
    name: 'Sampath Bank Ultra Rewards Points System',
    title: 'Sampath Bank Ultra Rewards',
    // Optional case-study text — any part you leave out is simply not shown
    caseStudy: {
      problem:
        'Cardholders collected loyalty points but had no simple place to spend them on flights, hotels, vouchers and shopping.',
      role: 'UI/UX design and the front-end build — flows, wireframes, visual design, then HTML, Sass and jQuery.',
      // outcome: 'What changed for users or the bank — add it here.',
    },
    // Optional before/after slider (both images must have the same width/height ratio)
    compare: {
      before: '/images/portfolio/sampath-home-wireframe.svg',
      beforeLabel: 'Wireframe',
      after: '/images/portfolio/sampath-home.jpg',
      afterLabel: 'Final UI',
    },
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
  },
  {
    name: 'findmyfare.com website',
    title: 'findmyfare.com',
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
    title: 'Realtime switch borad',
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
    subTitle: 'Real time synamic energy meter developed using javaScript',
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

// URL-friendly name for each project, e.g. 'Sampath Bank Ultra Rewards' -> 'sampath-bank-ultra-rewards'
export const slugOf = (p) =>
  p.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
