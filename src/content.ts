// All portfolio copy lives here. Every claim comes from the CV (EN), the university
// transcript, or facts supplied by the owner. Nothing invented.
export type Lang = 'en' | 'th'
export type L = Record<Lang, string>
export type T = L | string
const l = (en: string, th: string): L => ({ en, th })

export const profile = {
  name: 'Natthapan Jankaitong',
  nameTh: 'ณัฐพันธ์ จันทร์ไกรทอง',
  email: 'njankaitong@gmail.com',
  phone: '+66 62-146-2462',
  phoneHref: 'tel:+66621462462',
  github: 'https://github.com/Natthapan22',
  githubLabel: 'github.com/Natthapan22',
  line: 'jankaitong',
  lineHref: 'https://line.me/ti/p/~jankaitong',
}

export const ui = {
  nav: {
    about: l('About', 'เกี่ยวกับ'),
    skills: l('Skills', 'ทักษะ'),
    experience: l('Experience', 'ประสบการณ์'),
    projects: l('Projects', 'ผลงาน'),
    infra: l('Infrastructure', 'อินฟราฯ'),
    contact: l('Contact', 'ติดต่อ'),
  },
  hero: {
    status: l('Open to full-time roles', 'เปิดรับงานประจำ'),
    hi: l("Hi, I'm", 'สวัสดีครับ ผมคือ'),
    role: l('Full Stack Developer', 'Full Stack Developer'),
    tagline: l(
      'I build end-to-end web apps with React, TypeScript and Bun, ship them with Docker and GitHub Actions to AWS, and use AI tools every day to move faster. Quietly growing into infrastructure and IT support.',
      'ผมสร้างเว็บแอปครบวงจรด้วย React, TypeScript และ Bun ส่งขึ้นระบบด้วย Docker และ GitHub Actions บน AWS และใช้เครื่องมือ AI ทุกวันเพื่อทำงานได้เร็วขึ้น และกำลังเติบโตไปทางงานอินฟราสตรัคเจอร์และ IT Support'
    ),
    ctaWork: l('View projects', 'ดูผลงาน'),
    ctaContact: l('Get in touch', 'ติดต่อผม'),
    location: l('Chonburi, Thailand', 'ชลบุรี ประเทศไทย'),
  },
  stats: [
    { v: '4', k: l('apps in one TypeScript monorepo', 'แอปใน TypeScript monorepo เดียว') },
    { v: '2', k: l('environments shipped: staging + production', 'สภาพแวดล้อมที่ deploy: staging และ production') },
    { v: '10', k: l('AI tools I use for coding and automation', 'เครื่องมือ AI ที่ใช้เขียนโค้ดและทำระบบอัตโนมัติ') },
    { v: '2025', k: l('B.Sc. ICT graduate, Sripatum University', 'จบ วท.บ. ICT มหาวิทยาลัยศรีปทุม') },
  ],
  sections: {
    about: { eyebrow: l('About', 'เกี่ยวกับ'), title: l('Engineer who ships, and keeps it running', 'วิศวกรที่ส่งงานได้ และดูแลให้ระบบรันต่อไป') },
    skills: { eyebrow: l('Skills', 'ทักษะ'), title: l('The stack I work with', 'เทคโนโลยีที่ผมใช้') },
    experience: { eyebrow: l('Experience', 'ประสบการณ์'), title: l('Where I have worked', 'ที่ที่ผมเคยทำงาน') },
    projects: { eyebrow: l('Projects', 'ผลงาน'), title: l('Things I have built', 'สิ่งที่ผมสร้าง') },
    infra: { eyebrow: l('Infrastructure & IT support', 'อินฟราสตรัคเจอร์และ IT Support'), title: l('From code to production, and the people using it', 'จากโค้ดสู่ production และคนที่ใช้งานมัน') },
    education: { eyebrow: l('Education', 'การศึกษา'), title: l('Foundations', 'พื้นฐานความรู้') },
    contact: { eyebrow: l('Contact', 'ติดต่อ'), title: l("Let's work together", 'มาทำงานด้วยกันครับ') },
  },
  contact: {
    text: l(
      'I am looking for a full-time role where I can build, deploy and support real systems. Send me a message and I will reply as soon as I can.',
      'ผมกำลังมองหางานประจำที่ได้สร้าง deploy และดูแลระบบจริง ส่งข้อความมาได้เลย ผมจะตอบกลับโดยเร็วครับ'
    ),
    email: l('Email', 'อีเมล'),
    phone: l('Phone', 'โทรศัพท์'),
    line: l('Line', 'ไลน์'),
    github: l('GitHub', 'GitHub'),
  },
  footer: l('Designed and built by Natthapan Jankaitong.', 'ออกแบบและพัฒนาโดย ณัฐพันธ์ จันทร์ไกรทอง'),
  toTop: l('Back to top', 'กลับขึ้นด้านบน'),
}

export const about = {
  paragraphs: [
    l(
      'I am a TypeScript-focused Full Stack Developer who puts AI at the core of the development workflow. I build end-to-end web applications, from React and Next.js front ends to Bun, ElysiaJS and PostgreSQL back ends, and ship them with Docker and GitHub Actions to AWS.',
      'ผมเป็น Full Stack Developer สาย TypeScript ที่ใช้ AI เป็นแกนของการทำงาน สร้างเว็บแอปครบวงจร ตั้งแต่ front end ด้วย React และ Next.js ไปจนถึง back end ด้วย Bun, ElysiaJS และ PostgreSQL แล้วส่งขึ้นระบบด้วย Docker และ GitHub Actions บน AWS'
    ),
    l(
      'Right now I am building a game top-up e-commerce platform at SuperSix alongside a Senior Developer. Beyond the code, I also handle Help Desk and Microsoft 365 support, so I care about how a system behaves in production and for the people who depend on it.',
      'ตอนนี้ผมกำลังพัฒนาแพลตฟอร์มร้านเติมเกมที่ SuperSix ร่วมกับ Senior Developer นอกจากเขียนโค้ดแล้ว ผมยังดูแลงาน Help Desk และ Microsoft 365 ด้วย จึงใส่ใจว่าระบบทำงานอย่างไรบน production และกับคนที่ต้องใช้งานมัน'
    ),
    l(
      'I also do graphic design and video production, which helps me think about the interface and the story around a product, not only its code.',
      'ผมยังทำกราฟิกและตัดต่อวิดีโอได้ ทำให้มองเห็นทั้งหน้าตาและเรื่องราวของผลิตภัณฑ์ ไม่ใช่แค่โค้ด'
    ),
  ],
  facts: [
    { k: l('Based in', 'อยู่ที่'), v: l('Chonburi, Thailand', 'ชลบุรี ประเทศไทย') },
    { k: l('Now', 'ปัจจุบัน'), v: l('Full Stack Developer, SuperSix', 'Full Stack Developer ที่ SuperSix') },
    { k: l('Degree', 'วุฒิ'), v: l('B.Sc. Information and Communication Technology', 'วท.บ. เทคโนโลยีสารสนเทศและการสื่อสาร') },
    { k: l('Languages', 'ภาษา'), v: l('Thai (native), English', 'ไทย (ภาษาแม่), อังกฤษ') },
  ],
}

export const skillGroups: { title: L; items: string[] }[] = [
  { title: l('Languages', 'ภาษา'), items: ['TypeScript', 'JavaScript', 'Python', 'HTML', 'CSS', 'SQL'] },
  { title: l('Frontend', 'Frontend'), items: ['React 19', 'Next.js 15 (App Router)', 'Vite', 'Tailwind CSS 4', 'Material UI', 'Radix UI', 'React Router v7', 'TanStack Query / Form', 'Zustand', 'React Hook Form + Zod'] },
  { title: l('Backend & data', 'Backend และข้อมูล'), items: ['Bun', 'ElysiaJS', 'Node.js', 'Prisma ORM', 'PostgreSQL', 'REST + Swagger', 'Eden Treaty', 'TypeBox', 'Sanity CMS'] },
  { title: l('Auth & security', 'Auth และความปลอดภัย'), items: ['JWT (access / refresh)', 'httpOnly cookies', 'RBAC', 'TOTP 2FA', 'Rate limiting', 'Gitleaks'] },
  { title: l('Quality', 'คุณภาพโค้ด'), items: ['Bun test', 'Vitest', 'Testing Library', 'ESLint', 'TypeScript strict', 'Smoke tests'] },
  { title: l('AI workflow', 'AI workflow'), items: ['Cursor', 'Claude', 'Codex', 'ChatGPT', 'Gemini', 'Grok', 'DeepSeek', 'Agent workflows', 'AI code review & debugging'] },
  { title: l('Automation & analytics', 'ระบบอัตโนมัติและ Analytics'), items: ['n8n', 'Microsoft Power Apps', 'GA4 / GTM'] },
  { title: l('Creative', 'งานสร้างสรรค์'), items: ['Graphic design', 'Video production'] },
]

export const experience = [
  {
    role: l('Full Stack Developer', 'Full Stack Developer'),
    org: 'SuperSix',
    meta: l('Game top-up e-commerce startup · Jul 2026 – Present', 'สตาร์ทอัพร้านเติมเกม · ก.ค. 2569 – ปัจจุบัน'),
    points: [
      l('Built a TypeScript monorepo (Bun workspaces) with 4 apps: API, storefront, admin and partner portal.', 'สร้าง TypeScript monorepo (Bun workspaces) ที่มี 4 แอป คือ API, storefront, admin และ partner portal'),
      l('Built type-safe REST APIs with Bun, ElysiaJS, Prisma / PostgreSQL and Eden Treaty, documented in Swagger.', 'สร้าง REST API แบบ type-safe ด้วย Bun, ElysiaJS, Prisma / PostgreSQL และ Eden Treaty พร้อมเอกสาร Swagger'),
      l('Implemented auth and security: JWT with httpOnly cookies, RBAC, TOTP 2FA and rate limiting.', 'พัฒนาระบบ auth และความปลอดภัย: JWT พร้อม httpOnly cookies, RBAC, TOTP 2FA และ rate limiting'),
      l('Built front ends with React 19 / Next.js 15, Tailwind CSS, Material UI, Radix UI, TanStack Query and Zustand.', 'สร้าง front end ด้วย React 19 / Next.js 15, Tailwind CSS, Material UI, Radix UI, TanStack Query และ Zustand'),
      l('Set up CI/CD with GitHub Actions and multi-stage Docker builds, deploying to AWS for staging and production.', 'ตั้งค่า CI/CD ด้วย GitHub Actions และ Docker multi-stage build ส่งขึ้น AWS ทั้ง staging และ production'),
      l('Shipped faster with AI tools (Cursor, Codex, Claude), partnering with a Senior Developer on design and QA.', 'ทำงานเร็วขึ้นด้วยเครื่องมือ AI (Cursor, Codex, Claude) โดยทำงานคู่กับ Senior Developer ด้านการออกแบบและ QA'),
      l('Supports users through Help Desk and Microsoft 365.', 'ดูแลผู้ใช้ผ่านงาน Help Desk และ Microsoft 365'),
    ],
  },
  {
    role: l('Programmer (Intern)', 'Programmer (ฝึกงาน/สหกิจ)'),
    org: l('National Telecom Public Company Limited', 'บริษัท โทรคมนาคมแห่งชาติ จำกัด (มหาชน)'),
    meta: l('Co-operative education placement', 'สหกิจศึกษา'),
    points: [
      l('Developed a front-end web application for storing customer data using HTML, CSS and JavaScript.', 'พัฒนาเว็บแอปส่วน front end สำหรับจัดเก็บข้อมูลลูกค้าด้วย HTML, CSS และ JavaScript'),
      l('Deployed services with Docker on AWS and integrated n8n to build an automated customer-support chatbot.', 'deploy บริการด้วย Docker บน AWS และเชื่อม n8n เพื่อสร้างแชทบอทตอบลูกค้าอัตโนมัติ'),
      l('Developed and tested software, fixed bugs and collaborated closely with the development team.', 'พัฒนาและทดสอบซอฟต์แวร์ แก้บั๊ก และทำงานใกล้ชิดกับทีมพัฒนา'),
    ],
  },
]

export const projects = [
  {
    title: 'SuperSix Shop',
    tag: l('E-commerce platform', 'แพลตฟอร์มอีคอมเมิร์ซ'),
    desc: l(
      'A game top-up e-commerce platform built as a TypeScript monorepo with four apps: API, storefront, admin and partner portal, plus a CMS and GA4 / GTM analytics.',
      'แพลตฟอร์มร้านเติมเกมที่สร้างเป็น TypeScript monorepo 4 แอป ได้แก่ API, storefront, admin และ partner portal พร้อม CMS และ GA4 / GTM'
    ),
    stack: ['TypeScript', 'React 19', 'Next.js 15', 'Bun', 'ElysiaJS', 'Prisma', 'PostgreSQL', 'Docker', 'GitHub Actions', 'AWS'],
    link: { href: 'https://supersix-shop.com', label: 'supersix-shop.com' },
  },
  {
    title: l('AI Customer-Support Chatbot', 'แชทบอท AI ตอบลูกค้า'),
    tag: l('Automation · internship', 'ระบบอัตโนมัติ · ช่วงฝึกงาน'),
    desc: l(
      'Connected n8n to the web system so customer questions are answered automatically. Services were deployed with Docker on AWS.',
      'เชื่อม n8n เข้ากับระบบเว็บให้ตอบคำถามลูกค้าอัตโนมัติ โดย deploy บริการด้วย Docker บน AWS'
    ),
    stack: ['n8n', 'Docker', 'AWS'],
  },
  {
    title: l('Customer Data Web App', 'เว็บแอปจัดเก็บข้อมูลลูกค้า'),
    tag: l('Front end · internship', 'Front end · ช่วงฝึกงาน'),
    desc: l(
      'A front-end web application for storing customer data, built with HTML, CSS and JavaScript at National Telecom.',
      'เว็บแอปส่วน front end สำหรับจัดเก็บข้อมูลลูกค้า สร้างด้วย HTML, CSS และ JavaScript ที่ บริษัท โทรคมนาคมแห่งชาติ'
    ),
    stack: ['HTML', 'CSS', 'JavaScript'],
  },
]

export type Level = 'hands-on' | 'support' | 'learning'
export const levelLabel: Record<Level, L> = {
  'hands-on': l('Hands-on', 'ใช้งานจริง'),
  support: l('Day to day', 'งานประจำ'),
  learning: l('Learning', 'กำลังเรียนรู้'),
}
export const infraCards: { title: L; level: Level; desc: L; tags: string[] }[] = [
  {
    title: l('CI/CD with GitHub Actions', 'CI/CD ด้วย GitHub Actions'),
    level: 'hands-on',
    desc: l('Pipelines for staging and production, including self-hosted runners and secret scanning with Gitleaks.', 'pipeline สำหรับ staging และ production รวมถึง self-hosted runners และตรวจ secret ด้วย Gitleaks'),
    tags: ['GitHub Actions', 'Self-hosted runners', 'Gitleaks'],
  },
  {
    title: l('Containers with Docker', 'Container ด้วย Docker'),
    level: 'hands-on',
    desc: l('Multi-stage Docker builds and Docker Compose for the SuperSix apps; Docker on AWS during my internship.', 'Docker multi-stage build และ Docker Compose ให้แอป SuperSix และใช้ Docker บน AWS ช่วงฝึกงาน'),
    tags: ['Docker', 'Compose', 'Multi-stage builds'],
  },
  {
    title: l('AWS deployment', 'การ deploy บน AWS'),
    level: 'hands-on',
    desc: l('Deploying to AWS for staging and production, working with IAM + OIDC, ECR, S3 (presigned URLs), CloudFront, Lightsail, Secrets Manager and EC2, alongside a Senior Developer.', 'deploy ขึ้น AWS ทั้ง staging และ production ใช้ IAM + OIDC, ECR, S3 (presigned URLs), CloudFront, Lightsail, Secrets Manager และ EC2 โดยทำงานร่วมกับ Senior Developer'),
    tags: ['IAM + OIDC', 'ECR', 'S3', 'CloudFront', 'Lightsail', 'Secrets Manager', 'EC2'],
  },
  {
    title: l('Help Desk & Microsoft 365', 'Help Desk และ Microsoft 365'),
    level: 'support',
    desc: l('Helping users solve problems with systems and Microsoft 365 as part of my role at SuperSix.', 'ช่วยผู้ใช้แก้ปัญหาการใช้งานระบบและ Microsoft 365 เป็นส่วนหนึ่งของงานที่ SuperSix'),
    tags: ['Help Desk', 'Microsoft 365'],
  },
  {
    title: l('Networking & cloud services', 'เครือข่ายและบริการคลาวด์'),
    level: 'learning',
    desc: l('Studied in university (computer networks, network system design, cloud services for business) and now building practical depth alongside my AWS deployment work.', 'เรียนในมหาวิทยาลัย (เครือข่ายคอมพิวเตอร์ การออกแบบระบบเครือข่าย บริการคลาวด์เพื่องานธุรกิจ) และกำลังสร้างประสบการณ์ลงมือทำควบคู่กับงาน deploy บน AWS'),
    tags: ['Networking', 'Cloud'],
  },
  {
    title: l('System administration & security', 'การดูแลระบบและความมั่นคง'),
    level: 'learning',
    desc: l('Coursework in system administration and maintenance, operating systems, information assurance and security, and IT governance. Building hands-on depth on top of it.', 'เรียนวิชาการบริหารและบำรุงรักษาระบบ ระบบปฏิบัติการ การประกันข้อมูลและความมั่นคง และธรรมาภิบาลด้าน IT กำลังเสริมประสบการณ์ลงมือทำต่อยอด'),
    tags: ['System admin', 'Operating systems', 'Information security'],
  },
]

export const pipeline = [
  { n: 'Git', s: l('commit & push', 'commit และ push') },
  { n: 'GitHub Actions', s: l('CI/CD, runners', 'CI/CD, runners') },
  { n: 'Docker', s: l('multi-stage build', 'multi-stage build') },
  { n: 'AWS', s: l('ECR, EC2, S3, CloudFront', 'ECR, EC2, S3, CloudFront') },
  { n: 'Staging / Prod', s: l('two environments', 'สองสภาพแวดล้อม') },
]

export const education = {
  school: l('Sripatum University, Chonburi Campus', 'มหาวิทยาลัยศรีปทุม วิทยาเขตชลบุรี'),
  degree: l('B.Sc. Information and Communication Technology', 'วิทยาศาสตรบัณฑิต เทคโนโลยีสารสนเทศและการสื่อสาร'),
  meta: l('Faculty of Information Technology · Minor in Business Communication English · Graduated Dec 2025', 'คณะเทคโนโลยีสารสนเทศ · วิชาโท ภาษาอังกฤษสื่อสารธุรกิจ · สำเร็จการศึกษา ธ.ค. 2568'),
  coursework: [
    l('Computer Networks & Cloud Technology', 'เทคโนโลยีเครือข่ายคอมพิวเตอร์และระบบประมวลผลกลุ่มเมฆ'),
    l('Network System Design', 'การออกแบบระบบเครือข่าย'),
    l('Cloud Services for Business', 'การให้บริการระบบคลาวด์เพื่องานธุรกิจ'),
    l('System Administration & Maintenance', 'การบริหารและการบำรุงรักษาระบบ'),
    l('Operating Systems', 'ระบบปฏิบัติการเชิงพาณิชย์ระดับพื้นฐาน'),
    l('Information Assurance & Security', 'เทคโนโลยีในการประกันข้อมูลสารสนเทศและความมั่นคง'),
    l('Database Administration', 'การบริหารฐานข้อมูล'),
    l('Web Systems & Technology', 'ระบบและเทคโนโลยีเว็บ'),
    l('Systems Analysis & Design', 'การวิเคราะห์และออกแบบระบบ'),
    l('IT Governance & Audit', 'การกำกับดูแลและการตรวจสอบทางเทคโนโลยีสารสนเทศ'),
    l('Power BI, Power Platform & Power Automate', 'Power BI, Power Platform และ Power Automate'),
    l('Artificial Intelligence & Big Data', 'เทคโนโลยีปัญญาประดิษฐ์และบิ๊กดาต้า'),
  ],
  cwTitle: l('Relevant coursework', 'วิชาที่เกี่ยวข้อง'),
}
