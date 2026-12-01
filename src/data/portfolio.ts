export type FeatureIcon = 'user' | 'cpu' | 'layers' | 'route' | 'send'
export type LabIcon = 'database' | 'mic' | 'scan'
export type SocialIcon = 'github' | 'linkedin'

export interface NavItem {
  label: string
  target: string
}

export interface FeatureCard {
  title: string
  description: string
  icon: FeatureIcon
  target: string
}

export interface Project {
  title: string
  description: string
  tags: string[]
  status: string
  overview: string
  role: string
  architecture: string[]
  url?: string
}

export interface LabWorkflow {
  id: string
  icon: LabIcon
  title: string
  description: string
  input: string
  steps: string[]
  output: string
}

export interface ExperienceItem {
  role: string
  company: string
  period: string
  description: string
}

export interface FocusArea {
  title: string
  description: string
}

export interface SocialLink {
  label: string
  url: string
  icon: SocialIcon
}

export const portfolio = {
  profile: {
    name: 'Adhavan T S B',
    role: 'AI Engineer / Full Stack Developer',
    headline: 'Building AI-driven products, scalable web applications and data solutions.',
    location: 'Chennai, India',
    email: 'adhavan@example.com',
    availability: 'Open to opportunities',
    resumeUrl: `${import.meta.env.BASE_URL}files/adhavan-resume-placeholder.pdf`,
    socials: [
      { label: 'GitHub', url: 'https://github.com/', icon: 'github' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/', icon: 'linkedin' },
    ] satisfies SocialLink[],
  },

  navigation: [
    { label: 'Home', target: '#home' },
    { label: 'About', target: '#about' },
    { label: 'AI Lab', target: '#ai-lab' },
    { label: 'Projects', target: '#projects' },
    { label: 'Experience', target: '#experience' },
    { label: 'Contact', target: '#contact' },
  ] satisfies NavItem[],

  featureCards: [
    {
      title: 'About',
      description: 'My background and focus areas.',
      icon: 'user',
      target: '#about',
    },
    {
      title: 'AI Lab',
      description: 'Explore AI workflows and use cases.',
      icon: 'cpu',
      target: '#ai-lab',
    },
    {
      title: 'Projects',
      description: 'Real-world applications I’ve built.',
      icon: 'layers',
      target: '#projects',
    },
    {
      title: 'Experience',
      description: 'My professional journey.',
      icon: 'route',
      target: '#experience',
    },
    {
      title: 'Contact',
      description: 'Let’s build something together.',
      icon: 'send',
      target: '#contact',
    },
  ] satisfies FeatureCard[],

  about: {
    eyebrow: '01 — About',
    title: 'Between the model and the product.',
    paragraphs: [
      'I’m an AI engineer and full-stack developer who likes the unglamorous middle of the work: the retrieval, evaluation and interface decisions that turn a promising model into something people can trust.',
      'My focus is applied AI and the systems around it — data pipelines, APIs, agent workflows and the front end that makes them usable. I care about clear interfaces, observable behaviour and shipping things that hold up outside a demo.',
      'This site is a working template. The profile, projects and timeline use sample content and should be replaced with verified details before publishing.',
    ],
    focusAreas: [
      {
        title: 'Applied AI',
        description: 'Retrieval, agents and evaluation',
      },
      {
        title: 'Product engineering',
        description: 'Python, TypeScript and .NET',
      },
      {
        title: 'Data foundations',
        description: 'Pipelines, SQL and document workflows',
      },
      {
        title: 'Interface craft',
        description: 'Accessible, considered front-end work',
      },
    ] satisfies FocusArea[],
  },

  lab: {
    eyebrow: '02 — AI Lab',
    title: 'A small lab for applied AI.',
    lede: 'Three simulated workflows that show how I think about retrieval, voice and document automation. Nothing here calls a live model.',
    disclaimer: 'Simulated demo — no model or external service is called.',
    workflows: [
      {
        id: 'rag',
        icon: 'database',
        title: 'Retrieval-augmented answers',
        description: 'Ground an answer in a small document set and return citations.',
        input: '“Summarise the onboarding policy for a new supplier.”',
        steps: [
          'Chunk and embed the source documents',
          'Retrieve the most relevant passages',
          'Draft an answer grounded in citations',
        ],
        output:
          'A grounded draft with three cited passages and one open question flagged for review.',
      },
      {
        id: 'voice',
        icon: 'mic',
        title: 'Voice assistant loop',
        description: 'Move from speech to intent, a tool call and a spoken reply.',
        input: '“Move my Thursday check-in to Friday afternoon.”',
        steps: [
          'Transcribe the incoming audio',
          'Resolve intent and required slots',
          'Call the calendar tool and confirm',
        ],
        output:
          'Intent resolved, one slot change proposed, and a confirmation read back to the caller.',
      },
      {
        id: 'docs',
        icon: 'scan',
        title: 'Document extraction',
        description: 'Turn an uploaded document into structured fields with review flags.',
        input: 'A scanned supplier invoice with mixed layouts.',
        steps: [
          'Normalise and OCR the upload',
          'Extract fields against a schema',
          'Route low-confidence values to review',
        ],
        output:
          'Nine fields extracted; two values flagged for human review before posting.',
      },
    ] satisfies LabWorkflow[],
  },

  projectsSection: {
    eyebrow: '03 — Projects',
    title: 'Selected work and case studies.',
    lede: 'Sample projects from the starter kit. Open any card for the overview, role, stack and architecture.',
  },

  projects: [
    {
      title: 'Voice AI Assistant',
      description:
        'A conversational assistant with speech input, tool calling and multilingual responses.',
      tags: ['Python', 'FastAPI', 'LLM'],
      status: 'Demo available',
      overview:
        'A sample conversational assistant that accepts speech, transcribes it, routes intent through tool calls and replies in the user’s language. The project explores streaming audio, tool orchestration and graceful failure handling.',
      role: 'AI integration, backend services, interface',
      architecture: [
        'Streaming speech-to-text client',
        'FastAPI orchestration service',
        'Tool-calling agent layer',
        'React conversation interface',
      ],
      url: '',
    },
    {
      title: 'Document Intelligence',
      description:
        'Document ingestion, OCR extraction, structured output and review workflow.',
      tags: ['Python', 'OCR', 'Azure'],
      status: 'Case study',
      overview:
        'An ingestion and review workflow for messy documents. Files are normalised, OCR’d, parsed into structured fields and queued for human review when confidence is low.',
      role: 'Pipeline design, extraction, review interface',
      architecture: [
        'Upload and normalisation queue',
        'OCR and layout extraction',
        'Schema validation and confidence scoring',
        'Reviewer workspace',
      ],
      url: '',
    },
    {
      title: 'Healthcare Booking Platform',
      description: 'A secure appointment and patient workflow application.',
      tags: ['C#', '.NET', 'Angular', 'SQL'],
      status: 'Case study',
      overview:
        'A secure appointment workflow covering availability, booking, patient details and administrative review. Built as a sample case study for a regulated, multi-role environment.',
      role: 'Full-stack development, data modelling',
      architecture: [
        'Angular role-based front end',
        '.NET application services',
        'SQL Server scheduling model',
        'Audit and access boundaries',
      ],
      url: '',
    },
    {
      title: 'Data Platform Modernisation',
      description: 'A sample migration and analytics engineering case study.',
      tags: ['Azure', 'SQL', 'Data Engineering'],
      status: 'Case study',
      overview:
        'A sample migration story: consolidating operational data into a governed analytics layer with repeatable transformations and documented lineage.',
      role: 'Data engineering, migration planning',
      architecture: [
        'Source assessment and profiling',
        'Staged ingestion into Azure',
        'Modelled analytics tables',
        'Lineage and quality checks',
      ],
      url: '',
    },
  ] satisfies Project[],

  skills: [
    'Python',
    'FastAPI',
    'LLMs',
    'RAG',
    'AI Agents',
    'C#',
    '.NET',
    'Angular',
    'TypeScript',
    'Azure',
    'SQL Server',
    'Docker',
  ],

  experienceSection: {
    eyebrow: '04 — Experience',
    title: 'A timeline of the work so far.',
    lede: 'Placeholder roles for layout. Replace with verified experience before publishing.',
  },

  experience: [
    {
      role: 'AI Engineer / Full Stack Developer',
      company: 'Example Technology Company',
      period: '2024 — Present',
      description:
        'Sample role. Replace with verified responsibilities, systems and outcomes.',
    },
    {
      role: 'Software Developer',
      company: 'Example Studio',
      period: '2022 — 2024',
      description:
        'Sample role. Replace with verified responsibilities, systems and outcomes.',
    },
  ] satisfies ExperienceItem[],

  contact: {
    eyebrow: '05 — Contact',
    title: 'Let’s build something together.',
    blurb:
      'Have an AI product, a data problem or a role in mind? Send a note — I’ll reply when I can.',
    note: 'Prefer email? The address is a placeholder until you add the real one.',
  },

  disclaimer:
    'Sample portfolio content. Replace all placeholder details with verified information before publishing.',
}
