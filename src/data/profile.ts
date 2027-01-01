export interface ImpactMetric {
  id: string;
  value: string;
  label: string;
  context: string;
  company: string;
  category: 'performance' | 'reliability' | 'architecture' | 'quality';
}

export interface RoleProgression {
  title: string;
  period: string;
  workMode: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  shortName: string;
  role: string;
  period: string;
  location: string;
  domain: string;
  summary: string;
  progression?: RoleProgression[];
  highlights: {
    metric?: string;
    text: string;
  }[];
  stack: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
  kind: 'live' | 'github' | 'profile';
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  category: 'full-stack' | 'devtools' | 'client';
  badge: string;
  featured?: boolean;
  summary: string;
  impactMetric: string;
  impactLabel: string;
  architecture: {
    problem: string;
    solution: string;
    engineeringHighlights: string[];
  };
  stack: string[];
  links: ProjectLink[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  skills: {
    name: string;
    usedAt: string[];
    level: 'core' | 'production' | 'familiar';
  }[];
}

export interface CredentialItem {
  id: string;
  title: string;
  org: string;
  period: string;
  detail: string;
  tag: 'Award' | 'Achievement' | 'Education' | 'Certification' | 'Leadership';
  links?: {
    label: string;
    url: string;
  }[];
}

export const PROFILE = {
  name: 'Saurabh Kandale',
  initials: 'SK',
  role: 'Full-Stack Software Engineer',
  specialty: 'React, Next.js, Node.js, MongoDB & SQL',
  currentCompany: 'Maxxton Software',
  location: 'Pune, India',
  experienceYears: '2+ Years',
  availability: 'Open to full-stack roles',
  email: 'saurabhkandale07@gmail.com',
  headline: 'Building fast, reliable full-stack web apps.',
  bio: 'Full-stack software engineer with 2+ years of experience working with React, Next.js, TypeScript, Node.js, MongoDB, and SQL. Currently at Maxxton Software, previously at Sincro and BHyve.',
  socials: {
    github: 'https://github.com/SaurabhKandale',
    linkedin: 'https://www.linkedin.com/in/saurabh-kandale-93b3071bb/',
    leetcode: 'https://leetcode.com/ksaurabh09',
  },
} as const;

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'backend',
    value: 'Node & APIs',
    label: 'Backend Services',
    context: 'Node.js, Express, MongoDB, SQL, TypeORM & auth validation',
    company: 'Maxxton · Explify',
    category: 'reliability',
  },
  {
    id: 'lcp',
    value: 'SSR & LCP',
    label: 'Web Performance',
    context: 'Server-side rendering, responsive images & Core Web Vitals',
    company: 'Maxxton Software',
    category: 'performance',
  },
  {
    id: 'state',
    value: 'React & Next.js',
    label: 'UI & State',
    context: 'Storybook components, Redux Toolkit & responsive interfaces',
    company: 'BHyve · Sincro',
    category: 'architecture',
  },
  {
    id: 'quality',
    value: 'Jest & GCP',
    label: 'Testing & Cloud',
    context: 'Unit testing, Google Cloud logs, Grafana & Docker workflows',
    company: 'Maxxton Software',
    category: 'quality',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'maxxton',
    company: 'Maxxton Software',
    shortName: 'Maxxton',
    role: 'Technology Engineer',
    period: 'Aug 2025 – Present',
    location: 'Pune · Remote / Hybrid',
    domain: 'Hospitality CMS',
    summary:
      'Working across React, Node.js, and MongoDB on a large hospitality CMS powering high-traffic client websites.',
    progression: [
      { title: 'Technology Engineer', period: 'Sep 2026 – Present', workMode: 'Remote' },
      { title: 'Trainee Technology Engineer', period: 'Aug 2025 – Aug 2026', workMode: 'Hybrid' },
    ],
    highlights: [
      {
        metric: 'Backend & Auth',
        text: 'Worked on Node.js and MongoDB services, adding auth token validation for user-specific API endpoints.',
      },
      {
        metric: 'Performance',
        text: 'Contributed to SSR adoption, device-specific image delivery, and LCP improvements for client storefronts.',
      },
      {
        metric: 'Caching',
        text: 'Helped isolate client-side caches with session-aware, user-specific keys to prevent cross-session data leaks.',
      },
      {
        metric: 'Testing & Ops',
        text: 'Wrote Jest unit tests and monitored production logs in Google Cloud and Grafana; received the Spot Magic Moment Award within 5 months.',
      },
    ],
    stack: ['React.js', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'REST APIs', 'Google Cloud', 'Grafana', 'Jest'],
  },
  {
    id: 'sincro',
    company: 'Sincro, a DealerOn Company',
    shortName: 'Sincro',
    role: 'Full Stack Engineer (Member Technical)',
    period: 'Sep 2024 – Apr 2025',
    location: 'Pune · On-site',
    domain: 'Ad-Tech Platform',
    summary:
      'Worked in an Agile Scrum team on a digital advertising platform covering DSPs, SSPs, and ad exchanges.',
    highlights: [
      {
        metric: 'React Tuning',
        text: 'Helped cut unnecessary React re-renders using memoization and cleaner state structure.',
      },
      {
        metric: 'APIs & UI',
        text: 'Built and integrated frontend screens with backend REST APIs for ad campaign workflows.',
      },
      {
        metric: 'Team Delivery',
        text: 'Shipped features across regular Agile sprints, code reviews, and release cycles.',
      },
    ],
    stack: ['React.js', 'JavaScript', 'TypeScript', 'REST APIs', 'SQL', 'Jira'],
  },
  {
    id: 'bhyve',
    company: 'BHyve',
    shortName: 'BHyve',
    role: 'Frontend Engineer Intern',
    period: 'Mar 2023 – May 2024',
    location: 'India · Hybrid',
    domain: 'B2B SaaS',
    summary:
      'Worked closely with product and design over 14 months building core UI modules for the BHyve SaaS app.',
    highlights: [
      {
        metric: 'State & APIs',
        text: 'Refactored client state flows with Redux Toolkit to keep data fetching and UI updates predictable.',
      },
      {
        metric: 'Components',
        text: 'Built reusable Next.js components in Storybook to speed up UI development and QA checks.',
      },
      {
        metric: 'Product UI',
        text: 'Helped ship Dark Theme, article authoring, course management, Q&A, and role dashboards for HR, Managers, and Users.',
      },
    ],
    stack: ['Next.js', 'React.js', 'Redux Toolkit', 'Storybook', 'Chakra UI', 'TypeScript'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'explify',
    title: 'Explify',
    subtitle: 'Full-stack personal expense tracker',
    period: 'Dec 2024 – Jan 2025',
    category: 'full-stack',
    badge: 'Live on Netlify',
    featured: true,
    summary:
      'Tracks daily and monthly expenses, multiple accounts, transfers, and recurring bills — built with a React + Chakra UI frontend and a Node.js, Express, TypeORM, and SQL backend.',
    impactMetric: 'Full-Stack App',
    impactLabel: 'React + Node.js + TypeORM + SQL',
    architecture: {
      problem:
        'Simple budget apps often skip proper relational modeling for multi-account transfers and recurring bills.',
      solution:
        'Built a React + TypeScript UI backed by a RESTful Node/Express API using TypeORM entities and JWT authentication.',
      engineeringHighlights: [
        'JWT-protected Node.js / Express REST APIs for accounts, income, expenses, transfers, and recurring items.',
        'Relational SQL schema modeled with TypeORM for clean monthly rollups and balance updates.',
        'Custom Chakra UI theme, reusable hooks, and responsive mobile-first layouts.',
      ],
    },
    stack: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'TypeORM', 'SQL', 'JWT', 'Chakra UI'],
    links: [
      { label: 'Live Demo', url: 'https://daily-xpense-tracker.netlify.app/', kind: 'live' },
      { label: 'Frontend', url: 'https://github.com/SaurabhKandale/ExpenseTrackerFrontend', kind: 'github' },
      { label: 'Node API', url: 'https://github.com/SaurabhKandale/ExpenseTrackerBackendJS', kind: 'github' },
    ],
  },
  {
    id: 'bridgekit',
    title: 'BridgeKit',
    subtitle: 'Directory & config converter for AI coding agents',
    period: 'Dec 2026',
    category: 'devtools',
    badge: 'Open Source',
    featured: true,
    summary:
      'Open-source TypeScript directory and config converter indexing 100+ plugins, skills, and MCP servers across Antigravity, Cursor, Claude Code, and OpenAI Codex.',
    impactMetric: 'Open Source',
    impactLabel: '4-agent config converter',
    architecture: {
      problem:
        'Switching between AI coding agents usually means rewriting plugins, rules, and MCP configs by hand.',
      solution:
        'Created a typed compatibility catalog and deterministic converter backed by automated Vitest checks.',
      engineeringHighlights: [
        '4-agent config converter (mcp_config.json, .cursor/mcp.json, claude mcp add, and Codex config.toml) with SSE bridge wrapping.',
        'Static compatibility checks for Claude hooks, tool matchers, and official native equivalents.',
        'Zero-auth catalog.json & llms.txt feeds, starter stacks, and Ctrl+K search.',
      ],
    },
    stack: ['TypeScript', 'React.js', 'Node.js', 'Tailwind CSS', 'Vite', 'Vitest'],
    links: [
      { label: 'GitHub', url: 'https://github.com/SaurabhKandale/bridgekit', kind: 'github' },
    ],
  },
  {
    id: 'pcvandcompany',
    title: 'PCV & Company',
    subtitle: 'Client website for a Pune CA firm',
    period: 'Feb – May 2025',
    category: 'client',
    badge: 'Client Project',
    featured: true,
    summary:
      'Multi-page website built for PCV & Company, a Chartered Accountants firm in Pune offering audit, tax, and advisory services.',
    impactMetric: 'Live Client Site',
    impactLabel: 'Multi-page web + technical SEO',
    architecture: {
      problem:
        'The firm needed a clear, mobile-friendly site to explain its audit, tax, and compliance services to clients.',
      solution:
        'Built a fast multi-page static site with clean navigation, dark mode support, and complete technical SEO setup.',
      engineeringHighlights: [
        'Home, About, Services, Careers, Contact, and custom 404 pages.',
        'XML sitemap, robots.txt, and structured meta tags for search indexing.',
        'Fast load times across desktop and mobile devices.',
      ],
    },
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Technical SEO'],
    links: [
      { label: 'Live Site', url: 'https://www.pcvandcompany.com/', kind: 'live' },
      { label: 'GitHub', url: 'https://github.com/SaurabhKandale/pcvandcompany', kind: 'github' },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'UI architecture, SSR & performance',
    skills: [
      { name: 'React.js', usedAt: ['Maxxton', 'Sincro', 'BHyve', 'Explify'], level: 'core' },
      { name: 'Next.js', usedAt: ['Maxxton', 'BHyve'], level: 'core' },
      { name: 'TypeScript', usedAt: ['Maxxton', 'BHyve', 'BridgeKit', 'Explify'], level: 'core' },
      { name: 'JavaScript (ES6+)', usedAt: ['Maxxton', 'Sincro', 'BHyve', 'PCV & Co.'], level: 'core' },
      { name: 'Redux Toolkit', usedAt: ['BHyve'], level: 'production' },
      { name: 'Tailwind CSS', usedAt: ['BridgeKit', 'Portfolio'], level: 'core' },
      { name: 'Chakra UI', usedAt: ['BHyve', 'Explify'], level: 'production' },
      { name: 'Storybook', usedAt: ['BHyve'], level: 'production' },
      { name: 'HTML5 & CSS3', usedAt: ['Maxxton', 'Sincro', 'BHyve', 'PCV & Co.'], level: 'core' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    subtitle: 'APIs, data modeling & auth',
    skills: [
      { name: 'Node.js', usedAt: ['Maxxton', 'Explify', 'BridgeKit'], level: 'core' },
      { name: 'Express.js', usedAt: ['Explify'], level: 'core' },
      { name: 'REST APIs', usedAt: ['Maxxton', 'Sincro', 'Explify'], level: 'core' },
      { name: 'MongoDB', usedAt: ['Maxxton'], level: 'core' },
      { name: 'SQL', usedAt: ['Sincro', 'Explify'], level: 'core' },
      { name: 'TypeORM', usedAt: ['Explify'], level: 'production' },
      { name: 'JWT & Auth Validation', usedAt: ['Maxxton', 'Explify'], level: 'core' },
      { name: 'Session Caching', usedAt: ['Maxxton'], level: 'production' },
    ],
  },
  {
    id: 'infra',
    title: 'Cloud, Testing & Tools',
    subtitle: 'Monitoring, containers & workflows',
    skills: [
      { name: 'Google Cloud Logs', usedAt: ['Maxxton'], level: 'production' },
      { name: 'Grafana', usedAt: ['Maxxton'], level: 'production' },
      { name: 'Docker', usedAt: ['Production Workflows'], level: 'production' },
      { name: 'Jest & Vitest', usedAt: ['Maxxton', 'BridgeKit'], level: 'core' },
      { name: 'CI/CD', usedAt: ['Maxxton', 'Sincro'], level: 'production' },
      { name: 'Git & GitHub', usedAt: ['Maxxton', 'Sincro', 'BHyve'], level: 'core' },
      { name: 'Postman', usedAt: ['Maxxton', 'Sincro', 'Explify'], level: 'core' },
      { name: 'Jira & POEditor', usedAt: ['Maxxton', 'Sincro'], level: 'production' },
    ],
  },
  {
    id: 'foundations',
    title: 'Engineering Fundamentals',
    subtitle: 'Systems, performance & problem solving',
    skills: [
      { name: 'Data Structures & Algorithms', usedAt: ['600+ LeetCode/GFG'], level: 'core' },
      { name: 'System Design', usedAt: ['Maxxton', 'Explify'], level: 'production' },
      { name: 'Server-Side Rendering (SSR)', usedAt: ['Maxxton', 'BHyve'], level: 'core' },
      { name: 'Core Web Vitals / LCP', usedAt: ['Maxxton'], level: 'core' },
      { name: 'Agile Scrum', usedAt: ['Maxxton', 'Sincro', 'BHyve'], level: 'production' },
      { name: 'AI Dev Tools (Claude)', usedAt: ['BridgeKit', 'Daily Workflow'], level: 'core' },
    ],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'spot-award',
    title: 'Spot Magic Moment Award',
    org: 'Maxxton Software',
    period: '2025 – 2026',
    detail: 'Awarded within 5 months of joining for consistent delivery and team contributions.',
    tag: 'Award',
  },
  {
    id: 'dsa-milestone',
    title: '600+ DSA Problems Solved',
    org: 'LeetCode & GeeksforGeeks',
    period: 'Ongoing',
    detail: 'Regular algorithmic practice across graphs, trees, DP, and arrays, with TypeScript solutions on GitHub.',
    tag: 'Achievement',
    links: [
      { label: 'LeetCode', url: 'https://leetcode.com/ksaurabh09' },
      { label: 'NeetCode Repo', url: 'https://github.com/SaurabhKandale/neetcode-submissions' },
    ],
  },
  {
    id: 'education',
    title: 'B.Tech in Computer Science',
    org: 'Govt. College of Engineering, Aurangabad',
    period: '2020 – 2024',
    detail: 'CGPA: 8.17 / 10.',
    tag: 'Education',
  },
  {
    id: 'freecodecamp',
    title: 'Responsive Web Design',
    org: 'freeCodeCamp',
    period: 'Sep 2021',
    detail: 'Certification covering semantic HTML, CSS layout systems, and responsive design.',
    tag: 'Certification',
    links: [
      {
        label: 'Certificate',
        url: 'https://freecodecamp.org/certification/saurabhk/responsive-web-design',
      },
    ],
  },
  {
    id: 'leadership',
    title: 'WINGS Head Coordinator & Joint Tech Secretary',
    org: 'Dept. of Computer Science, GECA',
    period: '2022 – 2024',
    detail: 'Co-organized the annual WINGS coding competition for 200+ participants.',
    tag: 'Leadership',
  },
];
