export interface MetricItem {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  sublabel: string;
}

export interface ExperienceHighlight {
  lead: string;
  detail: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  highlights: ExperienceHighlight[];
}

export type ProjectCategory = 'enterprise' | 'ai' | 'architecture';

export interface ProjectItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  tech: string[];
  categories: ProjectCategory[];
  featured?: boolean;
  benchmark?: {
    beforeLabel: string;
    beforeValue: string;
    afterLabel: string;
    afterValue: string;
  };
}

export interface SkillCategory {
  title: string;
  badge: string;
  wide?: boolean;
  items: string[];
}

export interface CubeNode {
  label: string;
  title: string;
  variant?: 'hot' | 'ai';
  style: string;
}

export const PROFILE = {
  name: 'Amit Balaji',
  email: 'ambalaji199@gmail.com',
  phone: '+91-7979037241',
  location: 'Ramgarh, Jharkhand, India',
  linkedin: 'https://www.linkedin.com/in/amit-balaji-23655ba1/',
  github: 'https://github.com/amitbalaji',
  roles: [
    'Lead Frontend Engineer',
    'Frontend Architect (Angular & React)',
    'AI-Enabled Web Applications (RAG & Ollama)',
    'Core Web Vitals & Design Systems',
  ],
};

export const ARCHITECTURE_CUBES: CubeNode[] = [
  {
    label: 'Micro-FE',
    title: 'Shell',
    style: '--x:-96px;--y:-48px;--z:10px;--fx:-240px;--fy:-220px;--fz:-360px;--dur:5.5s;--delay:0s',
  },
  {
    label: 'Angular v21',
    title: 'TABO Core',
    variant: 'hot',
    style: '--x:92px;--y:-46px;--z:48px;--fx:280px;--fy:-120px;--fz:280px;--dur:6.2s;--delay:0.4s',
  },
  {
    label: 'Local LLM',
    title: 'RAG · Ollama',
    variant: 'ai',
    style: '--x:4px;--y:98px;--z:36px;--fx:0px;--fy:340px;--fz:-220px;--dur:5.8s;--delay:0.8s',
  },
  {
    label: 'UI Library',
    title: 'Design System',
    style: '--x:-16px;--y:-148px;--z:74px;--fx:-260px;--fy:-320px;--fz:180px;--dur:6.6s;--delay:0.2s',
  },
  {
    label: 'Cloud',
    title: 'AWS ECS',
    style: '--x:126px;--y:74px;--z:-54px;--fx:300px;--fy:260px;--fz:-260px;--dur:5.2s;--delay:0.6s',
  },
];

export const CLIENT_MARQUEE: string[] = [
  'Verizon',
  'Meta',
  'The AA',
  'Morgan Stanley',
  'Publicis Sapient',
  'FIS Global',
  'Tavant',
  'Genpact',
];

export const IMPACT_METRICS: MetricItem[] = [
  {
    value: 9,
    suffix: '+',
    label: 'Years of Experience',
    sublabel: 'Telecom, Banking, Insurance & Digital',
  },
  {
    value: 30,
    prefix: '~',
    suffix: '%',
    label: 'Performance Gain',
    sublabel: 'Lazy loading, OnPush & bundle splitting',
  },
  {
    value: 12.2,
    decimals: 1,
    suffix: '%',
    label: 'Faster Load Time',
    sublabel: 'Pen-test load cut from 2.7s to 2.37s',
  },
  {
    value: 20,
    suffix: '%',
    label: 'Sprint Velocity Boost',
    sublabel: 'Reusable UI patterns & CI quality gates',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Lead Frontend Engineer / Senior Experience Engineer',
    company: 'Publicis Sapient',
    period: 'Jul 2021 – Present',
    highlights: [
      {
        lead: 'Enterprise Frontend Architecture:',
        detail:
          'Led end-to-end UI architecture and scalable web delivery for flagship global clients including Verizon, Meta, and The AA, aligning technical roadmaps with product and business goals.',
      },
      {
        lead: 'Core Web Vitals & Performance:',
        detail:
          'Improved application load and runtime performance by ~30% across enterprise workflows using route-level lazy loading, bundle splitting, OnPush change detection, and optimized rendering pipelines.',
      },
      {
        lead: 'Enterprise AI & RAG Delivery:',
        detail:
          'Architected and deployed an internal AI-powered FAQ chatbot using Angular, Node.js, RAG architecture, and local LLM inference via Ollama, enabling accurate, document-grounded responses.',
      },
      {
        lead: 'GenAI Prototyping to Production:',
        detail:
          'Built and demonstrated a ChatGPT-powered conversational POC that secured executive stakeholder approval for production rollout.',
      },
      {
        lead: 'Modernization & Design Systems:',
        detail:
          'Spearheaded multi-version Angular upgrades and architected a versioned, reusable UI component library adopted across multiple squads—reducing technical debt and accelerating feature velocity.',
      },
      {
        lead: 'Engineering Governance & Mentorship:',
        detail:
          'Led architecture/code reviews, enforced CI/CD quality gates via SonarQube and automated testing, and mentored engineers on Angular architecture and performance optimization.',
      },
    ],
  },
  {
    role: 'Senior Associate Technology',
    company: 'FIS',
    period: 'Apr 2020 – Jul 2021',
    highlights: [
      {
        lead: 'Legacy Banking Modernization:',
        detail:
          'Led end-to-end migration of mission-critical banking and financial web platforms from AngularJS to Angular 9, establishing a modular TypeScript architecture that improved scalability and release stability.',
      },
      {
        lead: 'Accessibility & Release Quality:',
        detail:
          'Refactored tightly coupled legacy modules into reusable components to achieve WCAG accessibility compliance, and partnered with DevOps to automate unit test gates in Jenkins CI/CD pipelines.',
      },
    ],
  },
  {
    role: 'Senior Software Engineer',
    company: 'Tavant',
    period: 'Jul 2019 – Apr 2020',
    highlights: [
      {
        lead: 'End-to-End Product Delivery:',
        detail:
          'Owned frontend architecture, component design, and production deployment for enterprise wastewater management web applications.',
      },
      {
        lead: 'Workflow & Delivery Efficiency:',
        detail:
          'Boosted sprint delivery velocity by 20% by introducing reusable UI patterns, standardized PR checklists, and streamlined Agile workflows alongside comprehensive unit test coverage.',
      },
    ],
  },
  {
    role: 'Consultant',
    company: 'Genpact (Client: Morgan Stanley)',
    period: 'Jan 2017 – Jun 2019',
    highlights: [
      {
        lead: 'Institutional Finance Migration:',
        detail:
          'Executed phased modernization of high-volume financial applications from AngularJS to Angular 2+, reducing legacy technical debt and improving runtime reliability.',
      },
      {
        lead: 'UI Standardization:',
        detail:
          'Standardized cross-browser compatibility, keyboard/screen-reader accessibility, and modular code structure across core client-facing workflows.',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tabo',
    tag: 'Publicis Sapient · Flagship Platform',
    title: 'TABO — Real-Time Roadside Assistance',
    description:
      'Spearheaded full-application migration from Angular v7 to Angular v21 and transitioned cloud hosting and CI/CD pipelines from Azure to AWS (ECS, CodePipeline, CodeBuild, CloudWatch). Audited and removed redundant third-party dependencies, resolved a long-standing legacy CSS root-cause defect, and accelerated delivery by integrating Codex with Figma, Jira, and GitHub MCP servers.',
    tech: ['Angular v7 → v21', 'TypeScript', 'AWS ECS', 'CodePipeline', 'MCP Servers'],
    categories: ['enterprise', 'architecture'],
    featured: true,
    benchmark: {
      beforeLabel: 'Before Optimization',
      beforeValue: '2.70s',
      afterLabel: 'After Dependency Audit',
      afterValue: '2.37s (-12.2%)',
    },
  },
  {
    id: 'enterprise-rag',
    tag: 'AI & RAG Pipeline',
    title: 'Enterprise AI FAQ & Document Intelligence Chatbot',
    description:
      'Engineered a full-stack RAG pipeline combining an Angular conversational UI, Node.js orchestration APIs, and local Ollama LLM execution with document chunking and semantic retrieval for low-latency enterprise knowledge search.',
    tech: ['Angular', 'Node.js', 'RAG', 'Ollama', 'Semantic Retrieval'],
    categories: ['ai'],
  },
  {
    id: 'multimodal-chatbot',
    tag: 'Multimodal GenAI POC',
    title: 'GPT-Powered Multimodal React Chatbot POC',
    description:
      'Built a React and Express conversational AI assistant supporting text queries, image-based Vehicle Registration Number (VRN) recognition, and audio-based membership analysis, evaluating multi-tenant local LLM inference via Ollama.',
    tech: ['React', 'Express', 'Ollama', 'Multimodal AI'],
    categories: ['ai'],
  },
  {
    id: 'nextjs-dynamic',
    tag: 'Schema-Driven UI',
    title: 'Next.js Dynamic API/UI POC',
    description:
      'Architected a Next.js proof-of-concept that dynamically generates UI components, routing, and interactive map views directly from backend JSON schemas, demonstrating schema-driven UI flexibility to stakeholders.',
    tech: ['Next.js', 'JSON Schema', 'Dynamic Routing', 'Interactive Maps'],
    categories: ['architecture'],
  },
  {
    id: 'fullstack-crm',
    tag: 'Publicis Sapient · Capstone',
    title: 'Full-Stack CRM Platform',
    description:
      "Designed a full-stack CRM platform for Publicis Sapient's Full Cycle Engineering certification, combining a React Module Federation micro-frontend UI with NestJS microservices containerized via Docker and provisioned with Terraform.",
    tech: ['React', 'Module Federation', 'NestJS', 'Docker', 'Terraform'],
    categories: ['enterprise', 'architecture'],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Frontend & Architecture',
    badge: '9+ Years',
    wide: true,
    items: [
      'Angular (v2–v21)',
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'RxJS',
      'HTML5',
      'CSS3 / SCSS',
      'Bootstrap',
      'Micro-Frontends',
      'Module Federation',
      'Component Design Systems',
      'State Management',
      'WCAG Accessibility',
    ],
  },
  {
    title: 'AI & GenAI Engineering',
    badge: 'Applied AI',
    items: [
      'Retrieval-Augmented Generation (RAG)',
      'LLM Integration',
      'Ollama',
      'Prompt Engineering',
      'Enterprise AI Chatbots',
      'Model Context Protocol (MCP)',
    ],
  },
  {
    title: 'Performance & Quality',
    badge: 'Core Web Vitals',
    items: [
      'Core Web Vitals',
      'Lazy Loading',
      'Bundle Optimization',
      'OnPush Change Detection',
      'Lighthouse',
      'Jest',
      'Jasmine & Karma',
      'TestCafe',
      'Optimizely (A/B Testing)',
    ],
  },
  {
    title: 'Backend & APIs',
    badge: 'Full-Cycle',
    items: [
      'Node.js',
      'NestJS',
      'Express',
      'RESTful APIs',
      'JSON',
      'API Gateway & 3rd-Party Integration',
    ],
  },
  {
    title: 'Cloud & DevOps',
    badge: 'CI/CD',
    items: [
      'AWS (ECS, CodePipeline, CodeBuild, CloudWatch)',
      'Docker',
      'Terraform',
      'Git',
      'GitHub Actions',
      'Jenkins',
      'SonarQube',
      'Agile / Scrum',
    ],
  },
];

export const CERTIFICATIONS: string[] = [
  'Certified Full Cycle Engineer — Publicis Sapient',
  'Certified NFR Web Specialist — Publicis Sapient',
];
