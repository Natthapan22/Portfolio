import { placeholder, real } from './placeholder'

/** Personal information. Source: English CV + university transcript + owner-supplied facts. */
export const profile = {
  name: 'Natthapan Jankaitong',
  firstName: 'Natthapan',
  lastName: 'Jankaitong',
  nameTh: 'ณัฐพันธ์ จันทร์ไกรทอง',
  title: 'Full Stack Developer',
  subtitle: 'TypeScript · Cloud delivery · Infrastructure-minded',
  location: 'Chonburi, Thailand',
  availability: 'Available for full-time roles',
  intro:
    'I build end-to-end web applications in TypeScript, from React front ends to Bun and PostgreSQL back ends, and ship them with Docker and GitHub Actions to AWS. AI tools are part of how I work every day.',
  summary: [
    'TypeScript-focused Full Stack Developer who puts AI at the core of the development workflow.',
    'Currently building a game top-up e-commerce platform at SuperSix alongside a Senior Developer, covering the API, storefront, admin and partner portal, plus the CI/CD that ships them.',
    'Beyond code I handle Help Desk and Microsoft 365 support and work on Linux, so I care about how systems behave in production and for the people who use them.',
  ],
  background:
    'B.Sc. in Information and Communication Technology from Sripatum University, Chonburi Campus, with a minor in Business Communication English. Co-operative education at National Telecom Public Company Limited, then Full Stack Developer at SuperSix since July 2026.',
  careerInterests: [
    { title: 'Product engineering', text: 'Owning features end to end, from API design to the interface people touch.' },
    { title: 'Infrastructure & DevOps', text: 'Containers, CI/CD and cloud delivery that keep releases boring and safe.' },
    { title: 'IT support', text: 'Helping teams stay productive with reliable tools, accounts and systems.' },
  ],
  technicalInterests: ['End-to-end type safety', 'CI/CD pipelines', 'Containers & Linux', 'AWS', 'Auth & security', 'AI-assisted development', 'Workflow automation'],
  creative: ['Graphic design', 'Video production'],
  languages: ['Thai (native)', 'English'],
  stats: [
    { value: 4, suffix: '', label: 'apps in one TypeScript monorepo' },
    { value: 2, suffix: '', label: 'environments shipped: staging + production' },
    { value: 7, suffix: '', label: 'AWS services in my toolbox' },
    { value: 10, suffix: '', label: 'AI tools in my workflow' },
  ],
}

/** Contact information. */
export const contact = {
  email: real('njankaitong@gmail.com'),
  phone: real({ label: '+66 62-146-2462', href: 'tel:+66621462462' }),
  github: real({ label: 'github.com/Natthapan22', href: 'https://github.com/Natthapan22' }),
  line: real({ label: 'jankaitong', href: 'https://line.me/ti/p/~jankaitong' }),
  linkedin: placeholder({ label: 'LinkedIn', href: '' }, 'Add your LinkedIn profile URL in src/data/profile.ts'),
}
