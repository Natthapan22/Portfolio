/**
 * Skills grouped by category. No self-rated percentages: each item can carry an
 * evidence tag showing where it was actually used (from the CV / transcript).
 * Items without a tag are listed on the CV without a specific context.
 */
export type Evidence = 'SuperSix' | 'Internship' | 'Coursework' | 'Hands-on'
export type Skill = { name: string; evidence?: Evidence[] }
export type SkillCategory = { id: string; title: string; icon: 'frontend' | 'backend' | 'database' | 'devops' | 'cloud' | 'ai'; blurb: string; skills: Skill[] }

const S: Evidence = 'SuperSix'
const I: Evidence = 'Internship'
const C: Evidence = 'Coursework'
const H: Evidence = 'Hands-on'

export const evidenceInfo: Record<Evidence, string> = {
  SuperSix: 'Used in production work at SuperSix',
  Internship: 'Used during the National Telecom internship',
  Coursework: 'Studied in the B.Sc. ICT programme',
  'Hands-on': 'Used hands-on',
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend', title: 'Frontend Development', icon: 'frontend',
    blurb: 'Typed, component-driven interfaces with modern React.',
    skills: [
      { name: 'TypeScript', evidence: [S] }, { name: 'React 19', evidence: [S] }, { name: 'Next.js 15 (App Router)', evidence: [S] },
      { name: 'Tailwind CSS 4', evidence: [S] }, { name: 'Material UI', evidence: [S] }, { name: 'Radix UI', evidence: [S] },
      { name: 'TanStack Query / Form', evidence: [S] }, { name: 'Zustand', evidence: [S] },
      { name: 'JavaScript', evidence: [I] }, { name: 'HTML', evidence: [I] }, { name: 'CSS', evidence: [I] },
      { name: 'Vite' }, { name: 'React Router v7' }, { name: 'React Hook Form + Zod' },
    ],
  },
  {
    id: 'backend', title: 'Backend Development', icon: 'backend',
    blurb: 'Type-safe APIs with authentication and security built in.',
    skills: [
      { name: 'Bun', evidence: [S] }, { name: 'ElysiaJS', evidence: [S] }, { name: 'Eden Treaty', evidence: [S] },
      { name: 'REST API + Swagger', evidence: [S] }, { name: 'JWT (access / refresh, httpOnly)', evidence: [S] },
      { name: 'RBAC', evidence: [S] }, { name: 'TOTP 2FA', evidence: [S] }, { name: 'Rate limiting', evidence: [S] },
      { name: 'Node.js' }, { name: 'TypeBox' }, { name: 'Nodemailer' }, { name: 'Python' },
    ],
  },
  {
    id: 'database', title: 'Database', icon: 'database',
    blurb: 'Relational data modelled with an ORM, plus content in a headless CMS.',
    skills: [
      { name: 'PostgreSQL', evidence: [S] }, { name: 'Prisma ORM', evidence: [S] }, { name: 'SQL' },
      { name: 'Sanity CMS' }, { name: 'Database administration', evidence: [C] },
    ],
  },
  {
    id: 'devops', title: 'DevOps & Infrastructure', icon: 'devops',
    blurb: 'From commit to production, and the systems people rely on.',
    skills: [
      { name: 'Linux', evidence: [H] },
      { name: 'Docker / Compose (multi-stage)', evidence: [S, I] },
      { name: 'GitHub Actions CI/CD (staging + production)', evidence: [S] },
      { name: 'Self-hosted runners', evidence: [S] }, { name: 'Git' }, { name: 'Gitleaks' },
      { name: 'Help Desk', evidence: [S] }, { name: 'Microsoft 365', evidence: [S] },
      { name: 'Networking & network design', evidence: [C] }, { name: 'System administration', evidence: [C] },
    ],
  },
  {
    id: 'cloud', title: 'Cloud & Tools', icon: 'cloud',
    blurb: 'AWS delivery and the quality tooling around it.',
    skills: [
      { name: 'AWS', evidence: [S, I] }, { name: 'IAM + OIDC' }, { name: 'ECR' }, { name: 'S3 (presigned URLs)' },
      { name: 'CloudFront' }, { name: 'Lightsail' }, { name: 'Secrets Manager' }, { name: 'EC2' },
      { name: 'GA4 / GTM' }, { name: 'Bun test' }, { name: 'Vitest' }, { name: 'Testing Library' }, { name: 'ESLint' },
    ],
  },
  {
    id: 'ai', title: 'AI & Automation', icon: 'ai',
    blurb: 'AI-assisted coding and automated workflows, every day.',
    skills: [
      { name: 'Cursor', evidence: [S] }, { name: 'Codex', evidence: [S] }, { name: 'Claude', evidence: [S] },
      { name: 'ChatGPT' }, { name: 'Gemini' }, { name: 'Grok' }, { name: 'DeepSeek' },
      { name: 'n8n', evidence: [I] }, { name: 'Microsoft Power Apps' }, { name: 'Power Platform / Power Automate', evidence: [C] },
      { name: 'Agent workflows' }, { name: 'AI code review & debugging' },
    ],
  },
]
