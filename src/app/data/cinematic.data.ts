export interface WhyCounter {
  value: number;
  suffix: string;
  caption: string;
  posClass: 'tl' | 'tr' | 'bl' | 'br';
}

export interface WorkScreen {
  index: string;
  kind: string;
  title: string;
  summary: string;
  accent: string;
  lines: string[];
  metric: string;
}

export interface CoreProjectBeat {
  label: string;
  text: string;
  mockTitle: string;
  mockBadge: string;
  mockProgress: number;
  mockRows: { k: string; v: string }[];
}

export interface CoreProject {
  id: string;
  num: string;
  kind: string;
  name: string;
  hook: string;
  stack: string;
  githubUrl: string;
  beats: CoreProjectBeat[];
}

export interface SkillBallSpec {
  name: string;
  tone: 'black' | 'blue' | 'white';
}

export interface JourneyMilestone {
  year: string;
  period: string;
  title: string;
  place: string;
  summary: string;
  angle: number;
}

export interface AchievementItem {
  num: string;
  target: number;
  suffix: string;
  caption: string;
  sub: string;
}

export interface RegisterItem {
  num: string;
  name: string;
  issuer: string;
}

export const CINEMATIC_PROFILE = {
  firstName: 'amit',
  fullName: 'Amit Balaji',
  roleLine1: 'Lead Frontend &',
  roleLine2: 'AI Architect',
  email: 'ambalaji199@gmail.com',
  github: 'https://github.com/amitbalaji',
  linkedin: 'https://www.linkedin.com/in/amit-balaji-23655ba1/',
  resumeUrl: 'https://www.linkedin.com/in/amit-balaji-23655ba1/',
  quoteBefore: 'Architecture is clarity under scale — ',
  quoteHighlight1: 'modular boundaries',
  quoteMid: ' paired with ',
  quoteHighlight2: 'measurable speed.',
};

export const WHY_COUNTERS: WhyCounter[] = [
  { value: 9, suffix: '+', caption: 'YEARS EXPERIENCE', posClass: 'tl' },
  { value: 30, suffix: '%', caption: 'CORE WEB VITALS GAIN', posClass: 'tr' },
  { value: 12.2, suffix: '%', caption: 'FASTER LOAD TIME', posClass: 'bl' },
  { value: 20, suffix: '%', caption: 'SPRINT VELOCITY BOOST', posClass: 'br' },
];

export const ABOUT_FACTS: { label: string; value: string }[] = [
  { label: 'BASED IN', value: 'Ramgarh, India' },
  { label: 'EDUCATION', value: 'B.Tech CSE (2016)' },
  { label: 'EXPERIENCE', value: '9+ Years' },
  { label: 'CURRENTLY', value: 'Publicis Sapient' },
  { label: 'CLIENTS', value: 'Verizon · Meta · The AA' },
  { label: 'FOCUS', value: 'Angular · React · RAG' },
];

export const WORK_SCREENS: WorkScreen[] = [
  {
    index: '01',
    kind: 'ENTERPRISE · CLOUD',
    title: 'TABO Roadside Platform',
    summary: 'Full migration from Angular v7 to v21 and Azure to AWS ECS with 12.2% faster load.',
    accent: '#84afe5',
    lines: ['Angular v7 -> v21', 'AWS ECS + CodePipeline', '2.70s -> 2.37s Load'],
    metric: '-12.2% LATENCY',
  },
  {
    index: '02',
    kind: 'AI · RAG PIPELINE',
    title: 'Enterprise AI FAQ Chatbot',
    summary: 'Document-grounded internal knowledge search with Angular, Node.js, and local Ollama.',
    accent: '#8fbaf0',
    lines: ['Chunking + Semantic Search', 'Local Ollama Inference', 'Grounded Citations'],
    metric: 'LOCAL LLM',
  },
  {
    index: '03',
    kind: 'GENAI · MULTIMODAL POC',
    title: 'GPT Multimodal React Assistant',
    summary: 'Text, image-based VRN recognition, and audio membership analysis via Ollama.',
    accent: '#a3c4f1',
    lines: ['Image VRN Recognition', 'Audio Membership Eval', 'Multi-Tenant Inference'],
    metric: '3 MODALITIES',
  },
  {
    index: '04',
    kind: 'ARCHITECTURE · NEXT.JS',
    title: 'Dynamic API/UI Schema POC',
    summary: 'Generates UI components, routing, and interactive maps directly from JSON schemas.',
    accent: '#4f88d8',
    lines: ['Backend JSON Schemas', 'Dynamic App Routing', 'Interactive Map Views'],
    metric: 'SCHEMA-DRIVEN',
  },
  {
    index: '05',
    kind: 'CAPSTONE · MICRO-FRONTENDS',
    title: 'Full-Stack CRM Platform',
    summary: 'React Module Federation UI with NestJS microservices, Docker, and Terraform.',
    accent: '#84afe5',
    lines: ['Module Federation Shell', 'NestJS Microservices', 'Docker + Terraform'],
    metric: 'FULL CYCLE',
  },
  {
    index: '06',
    kind: 'PERFORMANCE · VITALS',
    title: 'Enterprise Workflow Speedup',
    summary: '~30% load and runtime improvement via lazy loading, bundle splitting, and OnPush.',
    accent: '#8fbaf0',
    lines: ['Route-Level Lazy Load', 'OnPush Change Detection', 'Bundle Optimization'],
    metric: '~30% FASTER',
  },
  {
    index: '07',
    kind: 'GOVERNANCE · UI KIT',
    title: 'Versioned Design System',
    summary: 'Multi-squad reusable Angular component library with SonarQube CI quality gates.',
    accent: '#a3c4f1',
    lines: ['Versioned UI Library', 'WCAG Accessibility', 'SonarQube Quality Gates'],
    metric: 'MULTI-SQUAD',
  },
  {
    index: '08',
    kind: 'AI TOOLING · MCP',
    title: 'MCP-Connected Delivery',
    summary: 'Integrated Codex with Figma, Jira, and GitHub MCP servers to accelerate shipping.',
    accent: '#4f88d8',
    lines: ['Figma + Jira MCP', 'GitHub Workflow Sync', 'Automated PR Reviews'],
    metric: 'MCP WORKFLOW',
  },
];

export const CORE_PROJECTS: CoreProject[] = [
  {
    id: 'tabo',
    num: '01 / 03',
    kind: 'ENTERPRISE · CLOUD & MIGRATION',
    name: 'TABO Platform',
    hook: 'Modernizing real-time roadside assistance from Angular 7 to 21 and AWS.',
    stack: 'Angular v21 · TypeScript · AWS ECS · CodePipeline · MCP',
    githubUrl: 'https://github.com/amitbalaji',
    beats: [
      {
        label: 'THE PROBLEM',
        text: 'Legacy Angular v7 codebase on Azure suffered from redundant third-party bundles, a 2.70s pen-test load time, and an unresolved CSS root-cause defect.',
        mockTitle: 'tabo.theaa.com / audit',
        mockBadge: 'BASELINE 2.70s',
        mockProgress: 38,
        mockRows: [
          { k: 'Framework', v: 'Angular v7 (Legacy)' },
          { k: 'Hosting', v: 'Azure Cloud' },
          { k: 'Pen-Test Load', v: '2.70s' },
        ],
      },
      {
        label: 'WHAT I BUILT',
        text: 'Spearheaded the full Angular v7 → v21 upgrade, migrated CI/CD to AWS ECS & CodePipeline, removed redundant packages, and wired Codex to Figma, Jira, and GitHub MCP servers.',
        mockTitle: 'aws-ecs / codepipeline',
        mockBadge: 'MIGRATING v21',
        mockProgress: 74,
        mockRows: [
          { k: 'Upgrade Path', v: 'Angular v7 -> v21' },
          { k: 'Cloud Target', v: 'AWS ECS + CodeBuild' },
          { k: 'AI Tooling', v: 'Figma · Jira · GitHub MCP' },
        ],
      },
      {
        label: 'THE RESULT',
        text: 'Cut penetration-test page load from 2.70s to 2.37s (~12.2% faster), eliminated the legacy CSS defect across core views, and accelerated squad delivery.',
        mockTitle: 'tabo.theaa.com / prod',
        mockBadge: '2.37s (-12.2%)',
        mockProgress: 100,
        mockRows: [
          { k: 'Prod Load', v: '2.37s (-12.2%)' },
          { k: 'CSS Defect', v: 'Root-Cause Fixed' },
          { k: 'Release Pipeline', v: 'AWS CloudWatch Live' },
        ],
      },
    ],
  },
  {
    id: 'rag-faq',
    num: '02 / 03',
    kind: 'AI · RAG & LOCAL LLM',
    name: 'AI Knowledge Engine',
    hook: 'Document-grounded enterprise FAQ search running privately via local Ollama.',
    stack: 'Angular · Node.js · RAG · Ollama · Semantic Retrieval',
    githubUrl: 'https://github.com/amitbalaji',
    beats: [
      {
        label: 'THE PROBLEM',
        text: 'Internal teams spent excessive time searching fragmented enterprise documentation, while external cloud LLMs posed data-privacy constraints.',
        mockTitle: 'rag.internal / ingest',
        mockBadge: 'INDEXING DOCS',
        mockProgress: 35,
        mockRows: [
          { k: 'Source Docs', v: 'Enterprise Knowledge Base' },
          { k: 'Constraint', v: 'Zero External Data Leak' },
          { k: 'Latency Goal', v: 'Low-Latency Search' },
        ],
      },
      {
        label: 'WHAT I BUILT',
        text: 'Engineered a full-stack RAG pipeline combining an Angular conversational UI, Node.js orchestration APIs, document chunking, semantic retrieval, and local Ollama inference.',
        mockTitle: 'ollama / semantic-rag',
        mockBadge: 'RETRIEVING',
        mockProgress: 72,
        mockRows: [
          { k: 'Frontend', v: 'Angular Conversational UI' },
          { k: 'Orchestration', v: 'Node.js Chunking API' },
          { k: 'Inference', v: 'Local Ollama LLM' },
        ],
      },
      {
        label: 'THE RESULT',
        text: 'Delivered accurate, document-grounded answers in production-ready flows and demonstrated a ChatGPT POC that won executive stakeholder rollout approval.',
        mockTitle: 'rag.internal / answer',
        mockBadge: 'GROUNDED 98%',
        mockProgress: 100,
        mockRows: [
          { k: 'Responses', v: 'Document-Grounded' },
          { k: 'Privacy', v: '100% Local Inference' },
          { k: 'Stakeholders', v: 'Approved for Rollout' },
        ],
      },
    ],
  },
  {
    id: 'crm-mfe',
    num: '03 / 03',
    kind: 'ARCHITECTURE · MICRO-FRONTENDS',
    name: 'Full-Stack CRM',
    hook: 'Modular React Module Federation shell backed by containerized NestJS services.',
    stack: 'React · Module Federation · NestJS · Docker · Terraform',
    githubUrl: 'https://github.com/amitbalaji',
    beats: [
      {
        label: 'THE PROBLEM',
        text: 'Monolithic CRM frontends create tight coupling between domain squads and slow down independent feature releases.',
        mockTitle: 'crm.shell / monolith',
        mockBadge: 'COUPLED',
        mockProgress: 32,
        mockRows: [
          { k: 'Architecture', v: 'Single Monolith' },
          { k: 'Deployments', v: 'Blocked Across Squads' },
          { k: 'Infra', v: 'Manual Provisioning' },
        ],
      },
      {
        label: 'WHAT I BUILT',
        text: 'Designed a full-stack CRM capstone for Publicis Sapient Full Cycle certification using React Module Federation micro-frontends, NestJS microservices, Docker, and Terraform.',
        mockTitle: 'crm.shell / federated',
        mockBadge: 'FEDERATING',
        mockProgress: 75,
        mockRows: [
          { k: 'UI Shell', v: 'React Module Federation' },
          { k: 'Services', v: 'NestJS Microservices' },
          { k: 'DevOps', v: 'Docker + Terraform' },
        ],
      },
      {
        label: 'THE RESULT',
        text: 'Achieved independent micro-frontend composition, reproducible infrastructure-as-code provisioning, and Full Cycle Engineering certification.',
        mockTitle: 'crm.shell / certified',
        mockBadge: 'CERTIFIED',
        mockProgress: 100,
        mockRows: [
          { k: 'Boundaries', v: 'Independent MFE Remotes' },
          { k: 'Containers', v: 'Docker Multi-Service' },
          { k: 'Credential', v: 'Full Cycle Engineer' },
        ],
      },
    ],
  },
];

export const SKILL_BALLS: SkillBallSpec[] = [
  // Black balls (Frontend & Core)
  { name: 'Angular v2-21', tone: 'black' },
  { name: 'React', tone: 'black' },
  { name: 'Next.js', tone: 'black' },
  { name: 'TypeScript', tone: 'black' },
  { name: 'JavaScript', tone: 'black' },
  { name: 'RxJS', tone: 'black' },
  { name: 'HTML5', tone: 'black' },
  { name: 'CSS3 / SCSS', tone: 'black' },
  { name: 'Micro-FE', tone: 'black' },
  { name: 'WCAG A11y', tone: 'black' },
  // Blazer-blue balls (AI, Backend & Cloud)
  { name: 'RAG', tone: 'blue' },
  { name: 'Ollama', tone: 'blue' },
  { name: 'MCP', tone: 'blue' },
  { name: 'LLM Integration', tone: 'blue' },
  { name: 'Node.js', tone: 'blue' },
  { name: 'NestJS', tone: 'blue' },
  { name: 'Express', tone: 'blue' },
  { name: 'AWS ECS', tone: 'blue' },
  { name: 'Docker', tone: 'blue' },
  { name: 'Terraform', tone: 'blue' },
  // White balls (Performance, Quality & DevOps)
  { name: 'Core Web Vitals', tone: 'white' },
  { name: 'Lighthouse', tone: 'white' },
  { name: 'OnPush', tone: 'white' },
  { name: 'Jest', tone: 'white' },
  { name: 'Jasmine', tone: 'white' },
  { name: 'TestCafe', tone: 'white' },
  { name: 'Optimizely', tone: 'white' },
  { name: 'SonarQube', tone: 'white' },
  { name: 'GitHub Actions', tone: 'white' },
  { name: 'Jenkins', tone: 'white' },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    year: '2012',
    period: '2012 – 2016',
    title: 'B.Tech in Computer Science & Engineering',
    place: 'Galgotias University',
    summary: 'Built foundational software engineering, algorithms, and web development skills.',
    angle: 0,
  },
  {
    year: '2017',
    period: 'JAN 2017 – JUN 2019',
    title: 'Consultant · Institutional Finance',
    place: 'Genpact (Client: Morgan Stanley)',
    summary: 'Executed phased AngularJS to Angular 2+ migrations and UI accessibility standardization.',
    angle: 72,
  },
  {
    year: '2019',
    period: 'JUL 2019 – APR 2020',
    title: 'Senior Software Engineer',
    place: 'Tavant',
    summary: 'Owned frontend architecture and boosted sprint delivery velocity by 20%.',
    angle: 144,
  },
  {
    year: '2020',
    period: 'APR 2020 – JUL 2021',
    title: 'Senior Associate Technology',
    place: 'FIS',
    summary: 'Led AngularJS to Angular 9 banking migrations, WCAG compliance, and Jenkins test gates.',
    angle: 216,
  },
  {
    year: '2021',
    period: 'JUL 2021 – PRESENT',
    title: 'Lead Frontend Engineer / Senior Experience Engineer',
    place: 'Publicis Sapient (Verizon · Meta · The AA)',
    summary: 'Leading enterprise UI architecture, ~30% Core Web Vitals gains, and local RAG/Ollama AI delivery.',
    angle: 288,
  },
  {
    year: '2026',
    period: "WHAT'S NEXT",
    title: 'Principal / Lead Frontend & AI Architect',
    place: 'Global Enterprise Platforms',
    summary: 'Scaling micro-frontends, design systems, and privacy-first GenAI interfaces.',
    angle: 345,
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    num: '01 / 06 · EXPERIENCE',
    target: 9,
    suffix: '+',
    caption: 'Years scaling enterprise web apps',
    sub: 'TELECOM · BANKING · INSURANCE · DIGITAL',
  },
  {
    num: '02 / 06 · PERFORMANCE',
    target: 30,
    suffix: '%',
    caption: 'Load & runtime performance gain',
    sub: 'LAZY LOADING · BUNDLE SPLITTING · ONPUSH',
  },
  {
    num: '03 / 06 · MIGRATION',
    target: 21,
    suffix: '',
    caption: 'Angular v7 to v21 upgrade',
    sub: 'TABO PLATFORM · AZURE TO AWS ECS',
  },
  {
    num: '04 / 06 · PEN-TEST LOAD',
    target: 12.2,
    suffix: '%',
    caption: 'Faster load (2.70s -> 2.37s)',
    sub: 'DEPENDENCY AUDIT & CSS ROOT-CAUSE FIX',
  },
  {
    num: '05 / 06 · VELOCITY',
    target: 20,
    suffix: '%',
    caption: 'Sprint delivery velocity boost',
    sub: 'REUSABLE UI PATTERNS · CI TEST COVERAGE',
  },
  {
    num: '06 / 06 · ENTERPRISE CLIENTS',
    target: 4,
    suffix: '+',
    caption: 'Global flagship brands delivered',
    sub: 'VERIZON · META · THE AA · MORGAN STANLEY',
  },
];

export const CERT_REGISTER: RegisterItem[] = [
  { num: '01', name: 'Certified Full Cycle Engineer', issuer: 'Publicis Sapient' },
  { num: '02', name: 'Certified NFR Web Specialist', issuer: 'Publicis Sapient' },
  { num: '03', name: 'B.Tech — Computer Science & Engineering', issuer: 'Galgotias University' },
  { num: '04', name: 'TABO Angular v7 -> v21 & AWS ECS Migration', issuer: 'The AA · Publicis Sapient' },
  { num: '05', name: 'Enterprise AI FAQ & Local Ollama RAG', issuer: 'GenAI Delivery · Publicis Sapient' },
  { num: '06', name: 'Institutional Finance Angular 2+ Migration', issuer: 'Morgan Stanley · Genpact' },
];
