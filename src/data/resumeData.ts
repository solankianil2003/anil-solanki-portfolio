export interface SkillCategory {
  id: string;
  domain: string;
  tagline: string;
  accent: string;
  items: string[];
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  badge: string;
  summary: string;
  highlights: string[];
  architectureSteps: {
    stage: string;
    detail: string;
    tech: string[];
  }[];
  stack: string[];
  accentColor: 'cyan' | 'emerald';
}

export interface CompetencyItem {
  id: string;
  index: string;
  title: string;
  description: string;
  tags: string[];
}

export interface TimelineEntry {
  period: string;
  title: string;
  subtitle: string;
  type: 'Work' | 'Project' | 'Education';
  points: string[];
}

export const PROFILE = {
  fullName: 'Anil Solanki',
  displayName: 'Anil Solanki',
  role: 'Full Stack Developer',
  headlineStack: ['TypeScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Redis', 'RabbitMQ'],
  location: 'Surat, Gujarat, India',
  phone: '+91 9106730023',
  email: 'solankianil2003@gmail.com',
  resumePath: '/Anil_Solanki_Resume.pdf',
  summary:
    'Full Stack Developer with hands-on experience designing and maintaining production web applications, SaaS portals, and distributed automation pipelines using TypeScript, React.js, Node.js, Express.js, MongoDB, Redis, and RabbitMQ. Skilled in building role-based dashboards, asynchronous background worker queues, headless Chrome media rendering (Puppeteer), cloud object storage (Cloudflare R2), Stripe subscription & webhook workflows, social media publishing integrations, and timezone-aware scheduling systems.',
};

export const MARQUEE_TECH = [
  'TypeScript',
  'React 18',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Redis (ioredis)',
  'RabbitMQ',
  'Puppeteer',
  'Cloudflare R2',
  'Stripe Webhooks',
  'Material UI v6',
  'Redux Toolkit',
  'Fabric.js',
  'Sharp',
  'Google Gemini AI',
  'PM2',
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    domain: 'Languages',
    tagline: 'End-to-end strict typing & modern web standards',
    accent: 'from-cyan-400/20 to-sky-500/5',
    items: ['TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'SCSS'],
  },
  {
    id: 'frontend',
    domain: 'Frontend',
    tagline: 'Multi-role dashboards, canvas previews & timezone UIs',
    accent: 'from-emerald-400/20 to-teal-500/5',
    items: [
      'React.js (v18)',
      'Redux Toolkit',
      'React Router',
      'Material UI (MUI v6)',
      'MUI X Date Pickers',
      'Formik & Yup',
      'Fabric.js',
      'Axios',
      'Day.js',
      'Moment Timezone',
    ],
  },
  {
    id: 'backend',
    domain: 'Backend',
    tagline: 'Scalable REST services, encrypted auth & cron scheduling',
    accent: 'from-indigo-400/20 to-violet-500/5',
    items: [
      'Node.js',
      'Express.js',
      'RESTful APIs',
      'MongoDB',
      'Mongoose',
      'Redis (ioredis)',
      'JWT & bcryptjs',
      'Node Crypto',
      'Joi Validation',
      'node-cron',
      'Nodemailer & Handlebars',
      'Multer & Winston',
    ],
  },
  {
    id: 'queues-media',
    domain: 'Queues & Media',
    tagline: 'Distributed workers, font conversion & headless rendering',
    accent: 'from-amber-400/20 to-orange-500/5',
    items: ['RabbitMQ (amqplib)', 'Puppeteer', 'Sharp', 'opentype.js', 'fonteditor-core'],
  },
  {
    id: 'cloud-payments',
    domain: 'Cloud & Payments',
    tagline: 'S3-compatible object storage & automated billing lifecycles',
    accent: 'from-cyan-400/20 to-emerald-400/5',
    items: ['Cloudflare R2 (@aws-sdk/client-s3)', 'Stripe (Subscriptions & Webhooks)', 'Firebase'],
  },
  {
    id: 'apis-ai',
    domain: 'APIs & AI',
    tagline: 'Social publishing pipelines & AI-assisted caption workflows',
    accent: 'from-fuchsia-400/20 to-pink-500/5',
    items: [
      'Facebook Graph API',
      'Instagram Graph API',
      'LinkedIn API',
      'Google Business Profile API',
      'Twitter/X API',
      'Google Gemini AI (@google/generative-ai)',
    ],
  },
  {
    id: 'devops',
    domain: 'DevOps & Tooling',
    tagline: 'Multi-service production & staging orchestration',
    accent: 'from-slate-300/15 to-slate-500/5',
    items: ['Git', 'GitHub', 'PM2', 'npm', 'TypeScript Compiler (tsc)'],
  },
];

export const CORE_COMPETENCIES: CompetencyItem[] = [
  {
    id: 'e2e-ts',
    index: '01',
    title: 'End-to-End TypeScript Architecture',
    description:
      'Unified TypeScript engineering across React.js single-page applications, Express.js REST services, Joi-validated MongoDB schemas, and distributed RabbitMQ background workers.',
    tags: ['React 18', 'Express.js', 'MongoDB', 'RabbitMQ', 'tsc'],
  },
  {
    id: 'media-pipelines',
    index: '02',
    title: 'Distributed Media & Font Rendering Pipelines',
    description:
      'Automated asynchronous pipelines transforming brand logos via Sharp, converting custom fonts to WOFF2 using opentype.js and fonteditor-core, rendering PNG/Story creatives in headless Chrome (Puppeteer), and persisting assets to Cloudflare R2.',
    tags: ['Puppeteer', 'Sharp', 'fonteditor-core', 'opentype.js', 'Cloudflare R2'],
  },
  {
    id: 'timezone-oauth',
    index: '03',
    title: 'Timezone-Aware Scheduling & OAuth Resilience',
    description:
      'Solving cross-timezone scheduling discrepancies with Moment Timezone & Day.js, securing third-party OAuth tokens with Node Crypto, and handling social platform rate limits with retry queues.',
    tags: ['Moment Timezone', 'Node Crypto', 'Redis', 'node-cron', 'Retry Queues'],
  },
  {
    id: 'pm2-ops',
    index: '04',
    title: 'Multi-Service Production Operations',
    description:
      'Managing multi-service production and staging deployments with PM2 ecosystem configurations, structured Winston logging, and verified Stripe subscription webhook workflows.',
    tags: ['PM2 Ecosystem', 'Winston', 'Stripe Webhooks', 'Staging & Prod'],
  },
];

export const CASE_STUDIES: ProjectCaseStudy[] = [
  {
    id: 'saas-automation',
    title: 'SaaS Dashboard & Distributed Media Automation Platform',
    subtitle: 'Production Full Stack Engineering',
    period: 'April 2025 – Present',
    badge: 'Production System',
    accentColor: 'cyan',
    summary:
      'Designed and maintained multi-role Client & Admin SaaS portals paired with distributed RabbitMQ workers, automated headless Chrome media rendering, AI captioning, Stripe billing, and multi-channel social publishing.',
    highlights: [
      'Built multi-role Client & Admin dashboards in React.js, TypeScript, Redux Toolkit, and MUI v6 with multi-step onboarding, Formik/Yup validation, and interactive Fabric.js template previews.',
      'Architected scalable REST APIs with Node.js, Express.js, MongoDB/Mongoose, Joi validation, JWT role-based auth, encrypted OAuth token storage, and timezone-aware date-range filtering.',
      'Engineered RabbitMQ (amqplib) background workers & node-cron/Redis schedulers for Sharp image/logo optimization, WOFF2 font conversion (fonteditor-core/opentype.js), automated Puppeteer PNG/Story rendering, and Cloudflare R2 storage.',
      'Integrated Stripe Subscriptions & Webhooks, Google Gemini AI caption generation, Nodemailer/Handlebars transactional emails, and retry queues for Facebook, Instagram, LinkedIn, and Google Business Profile APIs.',
    ],
    architectureSteps: [
      {
        stage: '01 · Multi-Role Client & Admin UI',
        detail: 'Multi-step onboarding, Formik/Yup validation, MUI X Date Pickers, and interactive Fabric.js canvas previews.',
        tech: ['React 18', 'TypeScript', 'Redux Toolkit', 'MUI v6', 'Fabric.js'],
      },
      {
        stage: '02 · API Gateway & Auth Layer',
        detail: 'JWT role-based access, Joi schema validation, Node Crypto encrypted OAuth tokens, and timezone-aware filters.',
        tech: ['Node.js', 'Express.js', 'MongoDB', 'Joi', 'Node Crypto'],
      },
      {
        stage: '03 · Queues, Schedulers & Media Workers',
        detail: 'RabbitMQ queues + Redis/node-cron orchestrating Sharp optimization, WOFF2 font conversion, and Puppeteer rendering.',
        tech: ['RabbitMQ', 'Redis', 'Puppeteer', 'Sharp', 'fonteditor-core'],
      },
      {
        stage: '04 · Cloud Storage, AI & Social Dispatch',
        detail: 'Assets saved to Cloudflare R2; Gemini AI captions; Stripe webhooks; retry queues to FB, IG, LinkedIn & GBP.',
        tech: ['Cloudflare R2', 'Stripe', 'Gemini AI', 'Social Graph APIs'],
      },
    ],
    stack: [
      'TypeScript',
      'React.js',
      'Redux Toolkit',
      'Material UI v6',
      'Fabric.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Redis',
      'RabbitMQ',
      'Puppeteer',
      'Sharp',
      'Cloudflare R2',
      'Stripe',
      'Gemini AI',
    ],
  },
  {
    id: 'polyforge',
    title: 'POLYFORGE — 3D & 2D Digital Asset Marketplace',
    subtitle: 'Full-Stack E-Commerce & Asset Platform',
    period: 'Full-Stack Project',
    badge: 'End-to-End Marketplace',
    accentColor: 'emerald',
    summary:
      'Built and deployed a full-stack digital asset marketplace enabling creators and buyers to browse, store, and purchase 3D & 2D digital assets with cloud object storage and Stripe payment workflows.',
    highlights: [
      'Developed responsive marketplace frontend using React and TypeScript for seamless discovery of 3D and 2D digital assets.',
      'Implemented Express.js + MongoDB backend services handling asset metadata, user flows, and secure delivery.',
      'Integrated Cloudflare R2 (@aws-sdk/client-s3) for scalable digital asset storage and Stripe checkout workflows for verified purchases.',
    ],
    architectureSteps: [
      {
        stage: '01 · Storefront & Catalog',
        detail: 'TypeScript-driven React UI for browsing and filtering 3D and 2D digital asset collections.',
        tech: ['React', 'TypeScript'],
      },
      {
        stage: '02 · Marketplace API & Persistence',
        detail: 'Node.js & Express REST endpoints backed by MongoDB for catalog, orders, and user state.',
        tech: ['Node.js', 'Express.js', 'MongoDB'],
      },
      {
        stage: '03 · R2 Storage & Stripe Checkout',
        detail: 'Cloudflare R2 bucket storage for digital downloads paired with Stripe payment checkout workflows.',
        tech: ['Cloudflare R2', 'Stripe Checkout'],
      },
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Cloudflare R2', 'Stripe'],
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    period: 'April 2025 – Present',
    title: 'Full Stack Developer',
    subtitle: 'Production SaaS Portals & Distributed Automation Pipelines',
    type: 'Work',
    points: [
      'Multi-role React/TypeScript/MUI dashboards with Redux Toolkit & Fabric.js template previews.',
      'Node.js, Express.js, MongoDB, Redis & RabbitMQ microservices with Puppeteer, Sharp, and WOFF2 font pipelines.',
      'Stripe Subscriptions & Webhooks, Google Gemini AI, Cloudflare R2, and social publishing retry queues.',
    ],
  },
  {
    period: 'Full-Stack Project',
    title: 'POLYFORGE — 3D & 2D Digital Asset Marketplace',
    subtitle: 'React · TypeScript · Node.js · Express · MongoDB · Cloudflare R2 · Stripe',
    type: 'Project',
    points: [
      'Built and deployed an end-to-end marketplace for 3D and 2D digital assets.',
      'Integrated Cloudflare R2 object storage and Stripe payment checkout workflows.',
    ],
  },
  {
    period: '2021 – Feb 2024',
    title: 'BCA (Bachelor of Computer Applications) — Completed',
    subtitle: 'UCCC & SPBCBA & SDHG College of BCA & IT, Surat (Affiliated with Veer Narmad South Gujarat University)',
    type: 'Education',
    points: [
      'Completed BCA (2021 – Feb 2024) in Surat, Gujarat.',
    ],
  },
];
