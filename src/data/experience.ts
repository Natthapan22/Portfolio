/** Work experience + education + milestones for the journey timeline. */
export type TimelineKind = 'work' | 'education' | 'milestone'
export type TimelineItem = {
  id: string
  kind: TimelineKind
  period: string
  title: string
  org: string
  summary: string
  points?: string[]
  tags?: string[]
}

export const experience: TimelineItem[] = [
  {
    id: 'supersix', kind: 'work', period: 'Jul 2026 – Present',
    title: 'Full Stack Developer', org: 'SuperSix · Game top-up e-commerce startup',
    summary: 'Building a game top-up e-commerce platform alongside a Senior Developer.',
    points: [
      'Built a TypeScript monorepo (Bun workspaces) spanning 4 apps: API, storefront, admin and partner portal.',
      'Built type-safe REST APIs with Bun, ElysiaJS, Prisma / PostgreSQL and Eden Treaty, documented in Swagger.',
      'Implemented auth and security: JWT (access / refresh, httpOnly cookies), RBAC, TOTP 2FA and rate limiting.',
      'Built front ends with React 19 / Next.js 15, Tailwind CSS, Material UI, Radix UI, TanStack Query and Zustand.',
      'Set up CI/CD with GitHub Actions and multi-stage Docker builds, deploying to AWS for staging and production.',
      'Shipped faster with AI tools (Cursor, Codex, Claude), partnering with a Senior Developer on design and QA.',
      'Support users through Help Desk and Microsoft 365.',
    ],
    tags: ['TypeScript', 'Bun', 'React', 'PostgreSQL', 'Docker', 'AWS'],
  },
  {
    id: 'nt', kind: 'work', period: '2025 · Co-operative education',
    title: 'Programmer (Intern)', org: 'National Telecom Public Company Limited',
    summary: 'Front-end development, Docker on AWS and an n8n support chatbot.',
    points: [
      'Developed a front-end web application for storing customer data using HTML, CSS and JavaScript.',
      'Deployed services with Docker on AWS and integrated n8n to build an automated customer-support chatbot.',
      'Developed and tested software, fixed bugs and collaborated closely with the development team.',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Docker', 'AWS', 'n8n'],
  },
]

export const education: TimelineItem[] = [
  {
    id: 'spu', kind: 'education', period: '2022 – Dec 2025',
    title: 'B.Sc. Information and Communication Technology', org: 'Sripatum University, Chonburi Campus',
    summary: 'Faculty of Information Technology · Minor in Business Communication English.',
    points: [
      'Networks & cloud: Computer Networks & Cloud Technology, Network System Design, Cloud Services for Business.',
      'Systems & security: System Administration & Maintenance, Operating Systems, Information Assurance & Security, IT Governance & Audit.',
      'Software & data: Web Systems & Technology, Database Administration, Systems Analysis & Design, AI, Big Data, Power BI / Power Platform.',
    ],
  },
  {
    id: 'school', kind: 'education', period: '2007 – 2022',
    title: 'School education', org: 'Darasamutr Sriracha School',
    summary: 'Completed upper secondary education.',
  },
]

/** Chronological journey, newest first. */
export const journey: TimelineItem[] = [
  experience[0],
  { id: 'grad', kind: 'milestone', period: 'Dec 2025', title: 'Graduated', org: 'Sripatum University, Chonburi Campus', summary: 'Completed the B.Sc. in Information and Communication Technology.' },
  experience[1],
  education[0],
  education[1],
]
