export const profile = {
  name: 'Ebenezer Noble',
  role: 'Frontend Engineer',
  location: 'Lagos, Nigeria',
  email: 'ebenezernoblest@gmail.com',
  github: 'https://github.com/ebenezer-code',
  githubLabel: 'github.com/ebenezer-code',
  linkedin: 'https://www.linkedin.com/in/ebenezer-noble',
  linkedinLabel: 'linkedin.com/in/ebenezer-noble',
  resume: '/resume.pdf',
}

export const stats = [
  { value: 2000, suffix: '+', label: 'users onboarded on Land Reserve Protocol' },
  { value: 90, suffix: '+', label: 'Lighthouse score shipped at Scaritel' },
  { value: 5, suffix: '', label: 'years building frontend products' },
  { value: 4, suffix: 'x', label: 'engineering team scaled at Land Reserve Protocol' },
]

export const facts = [
  { k: 'Based in', v: 'Lagos, Nigeria' },
  { k: 'Focus', v: 'React / Next.js, performance, real-time UI' },
  { k: 'Currently', v: 'Co-founder & Frontend Engineer, Land Reserve Protocol' },
  { k: 'Education', v: 'B.Sc. Computer Science, McPherson University' },
]

export const experience = [
  {
    date: 'JAN 2025 — NOW',
    title: 'Co-founder & Frontend Engineer',
    company: 'Land Reserve Protocol',
    link: 'https://lrprotocol.com/',
    linkLabel: 'lrprotocol.com',
    bullets: [
      'Built the frontend from the ground up on React/Next.js, establishing reusable component patterns for the team.',
      'Engineered a real-time analytics dashboard handling high-frequency blockchain data, using memoization and virtualization to hold 60fps.',
      'Integrated multi-network wallet authentication, securing onboarding and transaction signing for 2,000+ early users.',
      'Scaled the engineering team from 1 to 4 through documentation standards and cross-functional API contracts.',
    ],
  },
  {
    date: 'SEP 2025 — JAN 2026',
    title: 'Frontend Engineer (Contract)',
    company: 'Y!elds — Singapore, Remote',
    bullets: [
      'Developed core application interfaces using Next.js, TypeScript, and Redux Toolkit.',
      'Refactored existing components for maintainability and styling consistency.',
      'Implemented performance optimizations including code splitting and lazy loading.',
      'Built UI solutions for complex asynchronous user interactions.',
    ],
  },
  {
    date: 'MAR 2024 — SEP 2025',
    title: 'Frontend Engineer',
    company: 'Scaritel — Remote',
    bullets: [
      'Built and launched a marketing website using Next.js and Tailwind CSS.',
      'Reached 90+ Lighthouse scores across Performance, Accessibility, and SEO through systematic image, font, and core web vital work.',
      'Lifted Google search rankings from #32 to #14 in three months via automated sitemaps, Open Graph metadata, and structured data.',
    ],
  },
  {
    date: 'MAY 2023 - DEC 2023',
    title: 'Frontend Engineer',
    company: 'Automagic — Remote',
    bullets: [
      'Optimized admin dashboard performance with API pagination and frontend improvements.',
      'Built a custom calendar booking component integrated with Calendly, driving a 30% increase in quarterly demo requests.',
      'Led the JS → TypeScript migration, introducing ESLint and Prettier hooks to cut post-merge bugs.',
    ],
  },
  {
    date: 'FEB 2020 — NOV 2023',
    title: 'Frontend Engineer',
    company: 'Dira Labs — Remote',
    bullets: [
      'Contributed to frontend development for an event platform using modern JavaScript tooling.',
      'Optimized assets and implemented dynamic imports to improve load performance.',
      'Fixed UI, routing, and form-related bugs to improve the user experience.',
    ],
  },
]

export const projects = [
  {
    num: 'P.01',
    title: 'Land Reserve Protocol',
    desc: 'A real-time analytics dashboard for high-frequency blockchain data, holding 60fps for 2,000+ users through virtualization and careful memoization.',
    tags: ['Next.js', 'Wallet Auth', 'Realtime'],
    link: 'https://lrprotocol.com/',
    linkLabel: 'Visit site',
    color: 'cyan',
  },
  {
    num: 'P.02',
    title: 'Secure File Storage',
    desc: 'A full-stack app with encrypted metadata search and secure file workflows, built on Next.js, Convex, and Clerk.',
    tags: ['Next.js', 'Convex', 'Clerk', 'Encryption'],
    link: 'https://github.com/ebenezer-code/DandLY',
    linkLabel: 'View code',
    color: 'yellow',
  },
  {
    num: 'P.03',
    title: 'ATMGC Platform',
    desc: 'A responsive React/Next.js frontend built around reusable components, optimized for page performance and deployed on Vercel.',
    tags: ['React', 'Next.js', 'Vercel'],
    link: 'https://www.atmgc.xyz/',
    linkLabel: 'Visit site',
    color: 'pink',
  },
  {
    num: 'P.04',
    title: 'TechDay Delta',
    desc: 'An event website with responsive layouts, clean routing, and SEO fundamentals, built in collaboration with the organizing team.',
    tags: ['Frontend', 'SEO', 'Events'],
    link: 'https://techday-delta.vercel.app/',
    linkLabel: 'Visit site',
    color: 'cyan',
  },
]

export const skillGroups = [
  { label: 'Languages', items: ['JavaScript', 'TypeScript', 'Rust'] },
  { label: 'Frontend & Design', items: ['React', 'Next.js', 'HTML/CSS', 'Photoshop', 'Illustrator'] },
  { label: 'Backend, Data & Auth', items: ['Firebase', 'Node.js', 'Convex', 'Clerk', 'Auth0', 'Prisma ORM'] },
  { label: 'Tools & Process', items: ['Git & GitHub', 'Redux Toolkit', 'React Query', 'Agile'] },
]

export const leadership = {
  title: 'Chapter Lead',
  org: 'Google Developer Student Clubs (GDSC)',
  date: 'AUG 2021 — AUG 2022',
  bullets: [
    'Led a community of 50+ student developers, organizing technical events and workshops.',
    'Mentored members in web development fundamentals and collaborative project work.',
    'Coordinated hackathons and learning initiatives that increased student engagement.',
  ],
}
