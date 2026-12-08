import { placeholder, real, type Maybe } from './placeholder'

export type ProjectCategory = 'Full Stack' | 'Frontend' | 'DevOps' | 'Automation'
export type Project = {
  slug: string
  name: string
  tagline: string
  description: string
  categories: ProjectCategory[]
  tech: string[]
  context: string
  /** Cover art. Generated pattern until a real screenshot is added. */
  thumbnail: Maybe<string | null>
  github: Maybe<string>
  demo: Maybe<string>
  highlights: string[]
  architecture?: string[]
  accent: string
  /** Short word shown on generated cover art. */
  coverLabel: string
}

export const projectCategories: ProjectCategory[] = ['Full Stack', 'Frontend', 'DevOps', 'Automation']

export const projects: Project[] = [
  {
    slug: 'supersix-shop',
    coverLabel: 'SuperSix',
    name: 'SuperSix Shop',
    tagline: 'Game top-up e-commerce platform',
    description:
      'A game top-up e-commerce platform built as a TypeScript monorepo with four apps (API, storefront, admin and partner portal), plus a CMS and GA4 / GTM analytics.',
    categories: ['Full Stack', 'DevOps'],
    tech: ['TypeScript', 'Bun', 'ElysiaJS', 'Prisma', 'PostgreSQL', 'React 19', 'Next.js 15', 'Tailwind CSS', 'Docker', 'GitHub Actions', 'AWS'],
    context: 'SuperSix · Full Stack Developer · Jul 2026 – Present',
    thumbnail: placeholder(null, 'Add a screenshot of the storefront'),
    github: placeholder('', 'Private company repository: add a link only if allowed'),
    demo: real('https://supersix-shop.com'),
    highlights: [
      'TypeScript monorepo (Bun workspaces) spanning 4 apps: API, storefront, admin and partner portal.',
      'Type-safe REST APIs with Bun, ElysiaJS, Prisma / PostgreSQL and Eden Treaty, documented in Swagger.',
      'Auth and security: JWT (access / refresh, httpOnly cookies), RBAC, TOTP 2FA and rate limiting.',
      'Front ends with React 19 / Next.js 15, Tailwind CSS, Material UI, Radix UI, TanStack Query and Zustand.',
      'CI/CD with GitHub Actions and multi-stage Docker builds, deploying to AWS for staging and production.',
      'Built with AI tools (Cursor, Codex, Claude), partnering with a Senior Developer on design and QA.',
    ],
    architecture: ['Storefront', 'Admin', 'Partner portal', 'API', 'PostgreSQL', 'CMS', 'GA4 / GTM'],
    accent: '#A99BCB',
  },
  {
    slug: 'ai-support-chatbot',
    coverLabel: 'Chatbot',
    name: 'AI Customer-Support Chatbot',
    tagline: 'Automated answers with n8n',
    description:
      'Connected n8n to a web system so customer questions are answered automatically. Services were deployed with Docker on AWS.',
    categories: ['Automation', 'DevOps'],
    tech: ['n8n', 'Docker', 'AWS'],
    context: 'National Telecom Public Company Limited · Programmer (Intern)',
    thumbnail: placeholder(null, 'Add a screenshot or workflow diagram'),
    github: placeholder('', 'Add a repository link if one exists'),
    demo: placeholder('', 'Add a demo link or video if available'),
    highlights: [
      'Integrated n8n with the web system to build an automated customer-support chatbot.',
      'Deployed services with Docker on AWS.',
    ],
    accent: '#8FB7A8',
  },
  {
    slug: 'customer-data-app',
    coverLabel: 'Customer Data',
    name: 'Customer Data Web App',
    tagline: 'Front end for storing customer data',
    description: 'A front-end web application for storing customer data, built with HTML, CSS and JavaScript.',
    categories: ['Frontend'],
    tech: ['HTML', 'CSS', 'JavaScript'],
    context: 'National Telecom Public Company Limited · Programmer (Intern)',
    thumbnail: placeholder(null, 'Add a screenshot of the interface'),
    github: placeholder('', 'Add a repository link if one exists'),
    demo: placeholder('', 'Add a demo link if available'),
    highlights: [
      'Developed the front-end web application for storing customer data.',
      'Developed and tested software, fixed bugs and collaborated with the development team.',
    ],
    accent: '#C9B79C',
  },
  {
    slug: 'portfolio',
    coverLabel: 'Portfolio',
    name: 'This Portfolio',
    tagline: 'Interactive 3D developer portfolio',
    description:
      'The site you are on: React, TypeScript, React Three Fiber and Framer Motion, with a lazy-loaded 3D hero, theme toggle and a GitHub Pages deployment workflow.',
    categories: ['Frontend', 'DevOps'],
    tech: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS 4', 'Three.js', 'React Three Fiber', 'Framer Motion', 'GitHub Actions'],
    context: 'Personal project',
    thumbnail: placeholder(null, 'Add a screenshot after deploying'),
    github: placeholder('', 'Add the repository URL after it is created'),
    demo: placeholder('', 'Add the GitHub Pages URL after deploying'),
    highlights: [
      '3D hero that reacts to the pointer, loaded lazily with a static fallback when WebGL or motion is unavailable.',
      'Six routed pages with animated transitions, filterable project gallery and detail pages.',
      'Built and deployed by a GitHub Actions workflow to GitHub Pages.',
    ],
    accent: '#9AA7C7',
  },
]
