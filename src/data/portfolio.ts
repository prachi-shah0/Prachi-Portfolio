export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  blobTone: 'lavender' | 'periwinkle' | 'cobalt' | 'indigo';
  icon: 'rag' | 'agent' | 'pipeline' | 'rbac';
  tags: string[];
  deliverables: string[];
  relatedProjects: { name: string; href: string }[];
  href: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  company: string;
  featured: boolean;
  image?: string;
  summary: string;
  highlights: string[];
  tech: string[];
  accent: 'violet' | 'cobalt' | 'periwinkle' | 'lavender';
}

export interface ExperienceItem {
  role: string;
  company: string;
  monogram: string;
  monogramColor: string;
  milestone: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface SkillBarItem {
  label: string;
  percentage: number;
  tone: 'violet' | 'cobalt' | 'periwinkle' | 'lavender';
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
  focus: string;
}

export const SITE_META = {
  name: 'Prachi Shah',
  brandMark: 'Prachi Shah',
  role: 'AI Engineer | LLM Applications, RAG & Agentic AI',
  location: 'Ahmedabad, India',
  phone: '+91 9427073340',
  email: 'prachipranav90@gmail.com',
  linkedin: 'https://linkedin.com/in/prachishah2002',
  linkedinDisplay: 'linkedin.com/in/prachishah2002',
  siteUrl: 'https://prachishah.dev',
  heroEyebrow: "HEY, I'M PRACHI",
  heroHeadlineTop: 'I Build Production',
  heroHeadlineMid: 'AI Systems',
  heroHeadlineHighlight: 'That Scale Safely.',
  heroSubtitle:
    'AI Engineer with ~2 years of experience crafting on-premise RAG with Ollama, safeguarded Agentic AI workflows (tool calling & MCP), FastAPI/React products, and Kafka + ClickHouse data pipelines.',
  aboutHeadline: 'An AI Engineer, Builder & Lifelong Learner.',
  aboutBio:
    "I'm Prachi Shah, an MSc Big Data Analytics graduate and AI Engineer based in Ahmedabad, India. I specialize in turning local LLMs, agent orchestration, and high-throughput data pipelines into reliable client platforms with strict RBAC and audit trails—keeping sensitive enterprise data safely inside client infrastructure.",
};

export const COLOR_PALETTE = [
  { name: 'Violet Night', hex: '#2D1C42', role: 'Primary Dark Anchor & Signature Band' },
  { name: 'Royal Cobalt', hex: '#004AAD', role: 'Interactive Accents & Links' },
  { name: 'Periwinkle Sky', hex: '#5C6FC6', role: 'Secondary Highlights & Visual Depth' },
  { name: 'Deep Indigo', hex: '#2F236B', role: 'Hover States & Strong Contrast' },
  { name: 'Soft Lavender', hex: '#7A5498', role: 'Caveat Script Notes & Editorial Washes' },
];

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Capabilities', href: '/capabilities' },
  { label: 'About', href: '/about' },
  { label: 'Experience', href: '/experience' },
  { label: 'Contact', href: '/contact' },
];

export const HERO_STATS: StatItem[] = [
  { value: '2+', label: 'Years in AI & Data' },
  { value: '3+', label: 'Production Platforms' },
  { value: '100%', label: 'On-Premise Privacy' },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'local-llms-rag',
    title: 'Local LLMs & RAG',
    description:
      'On-premise inference with Ollama, Llama 3, and nomic-embed-text embeddings engineered for accuracy while keeping client data off external APIs.',
    blobTone: 'lavender',
    icon: 'rag',
    tags: ['Ollama', 'Llama 3', 'RAG', 'nomic-embed-text', 'Unsloth'],
    deliverables: [
      'Private on-premise LLM deployment with Ollama to eliminate external API data leakage and cut latency.',
      'End-to-end RAG document chat using Llama 3, nomic-embed-text embeddings, and prompt optimization.',
      'Domain-specific model fine-tuning with Unsloth (e.g., natural-language-to-SQL & intent detection).',
    ],
    relatedProjects: [
      { name: 'INotes Document Chat', href: '/projects#inotes' },
      { name: 'NL-to-SQL Chatbot', href: '/projects#nl-to-sql-chatbot' },
    ],
    href: '/capabilities#local-llms-rag',
  },
  {
    id: 'agentic-ai-mcp',
    title: 'Agentic AI & MCP',
    description:
      'Multi-step autonomous agents with tool/function calling, Model Context Protocol (MCP) servers, strict guardrails, and human-in-the-loop approvals.',
    blobTone: 'periwinkle',
    icon: 'agent',
    tags: ['Tool Calling', 'MCP Servers', 'Guardrails', 'HITL Approvals'],
    deliverables: [
      'Multi-step agent planners that decompose requests across database query, document search, and reporting tools.',
      'Production safeguards: role-based tool access, input validation, human approval for write actions, and tool audit logs.',
      'MCP server integration (Lovable–Antigravity) & AI-assisted engineering workflows with strict code review.',
    ],
    relatedProjects: [
      { name: 'Lakshya & Agentic AI', href: '/projects#lakshya' },
    ],
    href: '/capabilities#agentic-ai-mcp',
  },
  {
    id: 'data-pipelines-apis',
    title: 'Data Pipelines & APIs',
    description:
      'High-volume Kafka streaming pipelines, module-partitioned ClickHouse storage layers, FastAPI backends, and Odoo 18 ERP API integrations.',
    blobTone: 'cobalt',
    icon: 'pipeline',
    tags: ['FastAPI', 'Kafka', 'ClickHouse', 'Odoo 18 API', 'Python & SQL'],
    deliverables: [
      'Real-time Kafka message-queue pipelines for reliable, ordered parsing of high-volume unstructured documents.',
      'Module-partitioned ClickHouse storage architectures optimized for analytical query speed and scalability.',
      'FastAPI / RESTful backends, SMTP notifications, and live Odoo 18 ERP module API integrations.',
    ],
    relatedProjects: [
      { name: 'Lakshya Data Pipeline', href: '/projects#lakshya' },
      { name: 'KonvertHR ERP', href: '/projects#konverthr' },
    ],
    href: '/capabilities#data-pipelines-apis',
  },
  {
    id: 'security-fullstack',
    title: 'RBAC, Web & BI',
    description:
      'Multi-tier role-based access control, directory-level permissions, full audit trails, React & Astro front-ends, and executive Power BI dashboards.',
    blobTone: 'indigo',
    icon: 'rbac',
    tags: ['Multi-Tier RBAC', 'React JS', 'Astro & TailwindCSS', 'Audit Logs', 'Power BI'],
    deliverables: [
      'Multi-tier RBAC (Super Admin, Admin, User), directory-level permissions, and complete administrative audit trails.',
      'Responsive front-end apps and fast product websites built with React JS, Astro Framework, TailwindCSS, and JavaScript.',
      'Stakeholder-ready Power BI & Tableau KPI dashboards backed by clean Python/SQL ETL pipelines.',
    ],
    relatedProjects: [
      { name: 'KonvertHR Platform', href: '/projects#konverthr' },
      { name: 'Konvert ERP Website', href: '/projects#konvert-erp-website' },
    ],
    href: '/capabilities#security-fullstack',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'inotes',
    title: 'INotes',
    subtitle: 'On-Premise RAG Document Chat Platform',
    category: 'RAG · Local LLMs · RBAC',
    company: 'Kavach Global Konnects Pvt Ltd',
    featured: true,
    image: '/images/project-inotes.jpg',
    summary:
      'Privacy-first document intelligence platform enabling teams to chat with internal repositories using local Ollama inference, Llama 3, and nomic-embed-text embeddings.',
    highlights: [
      'Deployed local LLMs with Ollama for on-premise inference, eliminating external API data leakage and reducing latency.',
      'Built RAG document-chat with Llama 3, nomic-embed-text embeddings, and engineered prompts that improved answer accuracy.',
      'Implemented multi-tier RBAC (Super Admin, Admin, User), directory-level permissions, and a complete audit trail.',
      'Delivered FastAPI/RESTful backend integrated with a responsive React JS front-end.',
    ],
    tech: ['Ollama', 'Llama 3', 'RAG', 'nomic-embed-text', 'FastAPI', 'React JS', 'RBAC'],
    accent: 'violet',
  },
  {
    slug: 'konverthr',
    title: 'KonvertHR',
    subtitle: 'Enterprise HR CRM / ERP & Odoo 18 Integration',
    category: 'HR ERP · FastAPI · Odoo 18',
    company: 'Kavach Global Konnects Pvt Ltd',
    featured: true,
    image: '/images/project-konverthr.jpg',
    summary:
      'End-to-end HR CRM/ERP platform spanning the complete employee lifecycle from onboarding to exit, actively integrated with Odoo 18 ERP modules via REST APIs.',
    highlights: [
      'Built onboarding-to-exit modules: leave management, geo-tracked attendance, expenses, automated payslips, and contracts.',
      'Implemented multi-level approval workflows with automated leave accrual/carry-forward and statutory deduction payslips.',
      'Engineered bulk Excel/CSV employee ingestion with validation, error reporting, duplicate detection, and Admin/HR dashboards.',
      'Integrating KonvertHR with Odoo 18 APIs to synchronize HR records seamlessly across ERP modules.',
    ],
    tech: ['Python', 'FastAPI', 'React JS', 'Odoo 18 API', 'SQL', 'SMTP', 'RBAC'],
    accent: 'cobalt',
  },
  {
    slug: 'lakshya',
    title: 'Lakshya & Agentic AI',
    subtitle: 'Real-Time Kafka Pipeline & Safeguarded AI Assistant',
    category: 'Kafka · ClickHouse · Agentic AI',
    company: 'Kavach Global Konnects Pvt Ltd',
    featured: true,
    image: '/images/project-lakshya.jpg',
    summary:
      'High-volume unstructured document extraction pipeline powered by Kafka and module-partitioned ClickHouse, paired with a safeguarded multi-step Agentic AI assistant.',
    highlights: [
      'Designed a real-time Kafka message-queue pipeline for Lakshya to extract and parse unstructured client documents reliably at volume.',
      'Architected a ClickHouse storage layer partitioned by module for fast analytical queries, scalability, and manageability.',
      'Built an Agentic AI Assistant that decomposes requests into steps, selects database/document/report tools, and cites sources.',
      'Enforced role-based tool access, input validation, human-in-the-loop approval for write actions, and full tool-call audit logs.',
    ],
    tech: ['Kafka', 'ClickHouse', 'Agentic AI', 'MCP Server', 'Tool Calling', 'FastAPI', 'Audit Logs'],
    accent: 'periwinkle',
  },
  {
    slug: 'konvert-erp-website',
    title: 'Konvert ERP Website',
    subtitle: 'Modern High-Performance Product Website for Konvert ERP',
    category: 'Astro · TailwindCSS · JavaScript',
    company: 'Kavach Global Konnects Pvt Ltd',
    featured: true,
    image: '/images/project-konvert-erp.jpg',
    summary:
      'Fast, responsive product website crafted for Konvert ERP using Astro Framework, TailwindCSS, and JavaScript—showcasing modular ERP capabilities with clean reusable architecture and SEO-ready performance.',
    highlights: [
      'Built with Astro Framework for ultra-fast static delivery, modular reusable UI components, and strong Core Web Vitals.',
      'Styled with TailwindCSS for consistent responsive layouts, clean product storytelling, and polished cross-device presentation.',
      'Enhanced interactivity with lightweight vanilla JavaScript for smooth navigation, interactive sections, and lead flows.',
    ],
    tech: ['Astro Framework', 'TailwindCSS', 'JavaScript'],
    accent: 'lavender',
  },
  {
    slug: 'nl-to-sql-chatbot',
    title: 'NL-to-SQL Intent Chatbot',
    subtitle: 'Unsloth Fine-Tuned Conversational Analytics Assistant',
    category: 'Fine-Tuning · Unsloth · SQL',
    company: 'Technowire Data Science Limited',
    featured: false,
    summary:
      'Conversational chatbot fine-tuned with Unsloth that detects user intent and translates natural-language business questions into executable SQL queries.',
    highlights: [
      'Fine-tuned LLM workflows using the Unsloth framework for accurate intent detection and SQL generation.',
      'Connected directly with Python and SQL ingestion, cleaning, and transformation pipelines.',
      'Complemented executive Power BI dashboards to accelerate stakeholder insight discovery.',
    ],
    tech: ['Unsloth', 'Python', 'SQL', 'NLP', 'Machine Learning', 'Power BI'],
    accent: 'lavender',
  },
  {
    slug: 'image-captioning-vit-gpt2',
    title: 'ViT + GPT-2 Image Captioning',
    subtitle: 'Multimodal Visual Feature Extraction & Caption Generation',
    category: 'Computer Vision · NLP · Academic',
    company: "St. Xavier's College (MSc)",
    featured: false,
    summary:
      'Multimodal deep learning pipeline pairing Vision Transformers (ViT) for visual encoding with GPT-2 for natural-language caption decoding and alignment evaluation.',
    highlights: [
      'Extracted rich spatial visual features using Vision Transformers (ViT).',
      'Generated contextual captions with GPT-2 and evaluated caption-to-image semantic fidelity.',
    ],
    tech: ['Vision Transformers', 'GPT-2', 'Python', 'Deep Learning', 'NLP'],
    accent: 'cobalt',
  },
  {
    slug: 'text-summarization-tts',
    title: 'Real-Time Summarizer-to-Speech',
    subtitle: 'Interactive Streamlit NLP & Audio Chatbot',
    category: 'NLP · Streamlit · Audio',
    company: "St. Xavier's College (MSc)",
    featured: false,
    summary:
      'Real-time Streamlit conversational app that condenses dense text into concise summaries and immediately converts them into spoken audio output.',
    highlights: [
      'Built an interactive Streamlit interface for real-time text summarization.',
      'Integrated text-to-speech synthesis so users can listen to condensed summaries hands-free.',
    ],
    tech: ['Streamlit', 'Python', 'NLP', 'Text-to-Speech'],
    accent: 'periwinkle',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Python AI Developer',
    company: 'Kavach Global Konnects Pvt Ltd',
    monogram: 'KG',
    monogramColor: '#004AAD',
    milestone: 'Current Chapter · Leading AI Products',
    period: 'Nov 2025 – Present',
    location: 'Ahmedabad, India',
    summary:
      'Leading architecture-to-delivery across three production client products—INotes, Lakshya, and KonvertHR—spanning local Ollama RAG, safeguarded Agentic AI workflows, Lovable–Antigravity MCP integration, Kafka + ClickHouse pipelines, Odoo 18 APIs, and multi-tier RBAC.',
    highlights: [
      'Lead architecture-to-delivery on three client products: INotes (document chat), Lakshya (secure data extraction and reporting), and KonvertHR (HR CRM/ERP), plus the Konvert ERP Website (Astro, TailwindCSS, JavaScript).',
      'Integrating KonvertHR with Odoo 18 through its APIs, connecting the HR CRM/ERP platform to Odoo ERP modules and live data.',
      'Deployed local LLMs with Ollama for on-premise inference, keeping client data off external APIs and reducing response latency.',
      'Built a RAG document-chat feature in INotes using Llama 3 and nomic-embed-text, with engineered prompts that improved answer accuracy.',
      'Built agentic AI workflows where an LLM plans multi-step tasks and calls tools/APIs with guardrails and human-in-the-loop approval on sensitive actions.',
      'Integrated an MCP server (Lovable–Antigravity) to connect AI development tools to project context, and used AI coding agents (OpenAI Codex, Claude, Gemini) to scaffold FastAPI services, write tests, and refactor code with pre-merge reviews.',
      'Designed a real-time Kafka message-queue pipeline for Lakshya to extract and parse unstructured client documents at high volume.',
      'Architected a ClickHouse storage layer partitioned by module, optimizing query performance, scalability, and manageability.',
      'Implemented multi-tier RBAC (Super Admin, Admin, User), directory-level permissions, and full administrative audit trails across INotes and Lakshya.',
      'Built FastAPI/RESTful backends and React front-ends with GitHub code reviews and team workflows.',
    ],
    tags: ['Ollama & RAG', 'Agentic AI & MCP', 'Kafka & ClickHouse', 'FastAPI & React'],
  },
  {
    role: 'Data Science',
    company: 'Technowire Data Science Limited',
    monogram: 'TD',
    monogramColor: '#5C6FC6',
    milestone: 'Fine-Tuning, ML & BI Dashboards',
    period: 'Jan 2025 – Nov 2025',
    location: 'Ahmedabad, India',
    summary:
      'Built an Unsloth fine-tuned natural-language-to-SQL intent chatbot, deployed production ML models on large-scale datasets, engineered Python/SQL ETL pipelines, and designed executive Power BI KPI dashboards.',
    highlights: [
      'Built an Unsloth fine-tuned chatbot converting natural-language questions into SQL queries with intent detection.',
      'Designed and deployed machine learning models extracting actionable business insights from large datasets.',
      'Built efficient Python and SQL data ingestion, cleaning, and transformation pipelines.',
      'Created Power BI dashboards visualizing core stakeholder KPIs.',
    ],
    tags: ['Unsloth Fine-Tuning', 'NL-to-SQL', 'Python & SQL', 'Power BI'],
  },
  {
    role: 'Data Analyst',
    company: 'YHonk Organization',
    monogram: 'YH',
    monogramColor: '#7A5498',
    milestone: 'Analytics & Workflow Foundations',
    period: 'Mar 2024 – Aug 2024',
    location: 'Ahmedabad, India',
    summary:
      'Collected, cleaned, and transformed raw operational data into analysis-ready datasets, delivering strategic reports and streamlined analytical workflows that improved team efficiency.',
    highlights: [
      'Collected, cleaned, and transformed raw data into structured, analysis-ready datasets.',
      'Produced analytical reports supporting strategic leadership decision-making.',
      'Streamlined recurring data workflows using modern tools to improve process efficiency.',
    ],
    tags: ['Data Cleaning', 'Analytics', 'Reporting', 'Workflow Optimization'],
  },
];

export const SKILL_BARS: SkillBarItem[] = [
  { label: 'LLM Engineering, Ollama & RAG', percentage: 95, tone: 'violet' },
  { label: 'Agentic AI, Tool Calling & MCP', percentage: 90, tone: 'cobalt' },
  { label: 'FastAPI, Kafka, ClickHouse & SQL', percentage: 92, tone: 'periwinkle' },
  { label: 'RBAC Security, React & Power BI', percentage: 86, tone: 'lavender' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'LLM & AI',
    items: [
      'Ollama (Local LLMs)',
      'Llama 3',
      'RAG',
      'nomic-embed-text',
      'Prompt Engineering',
      'Unsloth Fine-Tuning',
      'GPT-2',
      'Vision Transformers',
      'NLP',
      'Machine Learning',
    ],
  },
  {
    category: 'Agentic AI',
    items: [
      'Agent Design',
      'Tool / Function Calling',
      'Multi-Step Workflows',
      'MCP Servers',
      'Agent Orchestration',
      'Guardrails',
      'Human-in-the-Loop Approvals',
    ],
  },
  {
    category: 'Backend & Data',
    items: [
      'Python',
      'SQL',
      'FastAPI',
      'RESTful APIs',
      'Kafka',
      'ClickHouse',
      'SMTP Integration',
      'Odoo 18 API Integration',
    ],
  },
  {
    category: 'Frontend, Security & BI',
    items: [
      'React JS',
      'Astro Framework',
      'TailwindCSS',
      'JavaScript',
      'Streamlit',
      'Multi-Tier RBAC',
      'Audit Logging',
      'Power BI',
      'Tableau',
      'GitHub',
      'AI-Assisted Dev (Codex, Claude, Gemini, Antigravity)',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'MSc, Big Data Analytics',
    institution: "St. Xavier's College, Ahmedabad",
    period: 'Jul 2023 – Jul 2025',
    location: 'Ahmedabad, India',
    focus:
      'Advanced Machine Learning, Deep Learning (ViT & GPT-2), NLP, Distributed Big Data Systems, and Statistical Analytics.',
  },
  {
    degree: 'Bachelor of Computer Application (BCA)',
    institution: 'GLS University, Ahmedabad',
    period: 'Aug 2020 – Apr 2023',
    location: 'Ahmedabad, India',
    focus:
      'Software Engineering Foundations, Databases, Web Development, Data Structures, and Core Programming.',
  },
];