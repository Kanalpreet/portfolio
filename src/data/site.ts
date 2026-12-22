export const template = {
  name: 'LatentFolio',
  edition: 'Free',
  creator: 'Dharani Eswaramurthi',
  creatorUrl: 'https://github.com/Dharani-Eswaramurthi',
};

export const profile = {
  name: 'Kanalpreet Kaur',
  shortName: 'Kanalpreet',
  initials: 'KK',
  role: 'AI Engineer | LLM Systems, Agentic AI & Voice AI',
  location: '',
  availability: 'Open to AI engineering internships and entry-level roles',
  email: 'kanalpreetk@gmail.com',
  resume: 'https://drive.google.com/file/d/1c2IjSyABVNcWRI7PpWOub-purDinGaj9/view?usp=drivesdk',
  bio: 'I’m an AI Engineer who enjoys turning ideas into working products. My interests lie in language models, intelligent agents and conversational AI. I’m particularly drawn to problems that require both AI experimentation and thoughtful software engineering.',
};

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/Kanalpreet', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kanalpreet-kaur-479079327', icon: 'linkedin' },
];

export const contact = {
  availability: 'Available for opportunities',
  heading: 'Let’s build',
  emphasis: 'together.',
  description: 'Whether you’re building an AI product, looking for an engineer or simply want to exchange ideas, I’d love to hear from you.',
  primaryAction: 'Email Me',
  secondaryAction: 'View Resume',
  copyLabel: 'Copy email address',
  copySuccess: 'Copied!',
  manualCopy: 'Copy the selected email manually.',
};

export const hero = {
  role: 'AI Engineer',
  specialization: 'LLM Systems · Agentic AI · Voice AI',
  heading: 'Building AI that goes',
  emphasis: 'beyond the prompt.',
  introStart: 'I’m',
  name: profile.shortName,
  description: 'an AI Engineer building retrieval systems, multi-agent applications and real-time voice agents. I enjoy taking AI products from early experimentation to deployment, with a focus on reliability and evaluation.',
  degree: 'B.Tech CSE (AI & ML)',
  university: 'IKGPTU',
  graduation: 'Class of 2027',
  availability: 'Available for internships and entry-level roles',
  primaryAction: 'View Projects',
  secondaryAction: 'View Resume',
};

export const pageCopy = {
  seoTitle: 'Kanalpreet Kaur | AI Engineer · LLMs, Agentic AI & Voice AI',
  seoDescription: 'AI Engineer specializing in Generative AI, RAG, LLM applications, AI agents and real-time voice AI. Explore my projects, technical skills and engineering experience.',
  projectsIntro: 'A selection of AI applications exploring hybrid retrieval, multi-agent systems and real-time conversational intelligence.',
  experienceIntro: 'Hands-on experience building real-time voice agents, backend services and automated workflows for AI-powered products.',
};

export const professionalExperience = [
  {
    company: 'Triniva Pvt. Ltd.',
    marker: 'T',
    title: 'Voice AI Developer',
    dates: 'Oct – Dec 2026',
    note: 'Real-time conversational AI and voice agent development.',
    details: [
      'Built voice agents using LiveKit with streaming transcription and turn handling.',
      'Integrated and tested end-to-end voice workflows with backend services.',
    ],
  },
  {
    company: 'FlyRank AI',
    marker: 'F',
    title: 'AI Backend Engineering Intern',
    dates: 'Jul – Sep 2026',
    note: 'Backend engineering for AI-powered products and workflow automation.',
    details: [
      'Developed RESTful APIs using FastAPI, PostgreSQL and SQLAlchemy.',
      'Implemented background workers, failure recovery and secure API integrations.',
    ],
  },
];
export const experience = [
  ...professionalExperience,
  {
    company: 'CBA Infotech',
    marker: 'C',
    title: 'Python & Data Science Trainee',
    dates: 'Jun – Jul 2025',
    note: 'Gained hands-on experience in working with raw data, transforming it into meaningful insights using Python.',
    details: [
      'Explored data cleaning, preprocessing and manipulation using NumPy and Pandas.',
      'Applied statistical analysis and visualization techniques to identify patterns and trends in data.',
    ],
  },
];

export const expertise = [
  [
    'Artificial Intelligence & Machine Learning',
    'RegMind AI · EcoHealth · Student Performance Prediction',
    'Machine Learning, Natural Language Processing (NLP), Generative AI, Large Language Models (LLMs), Feature Engineering, Data Preprocessing, Classification, Regression, Hyperparameter Tuning, Model Evaluation',
  ],
  [
    'LLM Engineering & Agentic AI',
    'RegMind AI · EcoHealth',
    'AI Agents, LangChain, LangGraph, Prompt Engineering, Context Engineering, Tool Calling, Function Calling, Structured Outputs, AI Workflow Orchestration, Conversational Memory, AI Guardrails, LLM Evaluation, Groq API, Gemini API',
  ],
  [
    'RAG & Vector Search',
    'RegMind AI · EcoHealth',
    'Retrieval-Augmented Generation (RAG), Hybrid RAG, Document Processing, Chunking, Vector Embeddings, Sentence Transformers, Semantic Search, BM25, Hybrid Search, Reciprocal Rank Fusion (RRF), Query Rewriting, Vector Databases, Citation Validation',
  ],
  [
    'Voice & Conversational AI',
    'BimaCheck AI · Triniva',
    'Conversational AI, Voice Agents, LiveKit, Gemini Live API, Speech-to-Text (STT), Text-to-Speech (TTS), Real-Time Audio Streaming, Turn Detection, Multilingual Voice AI, Session Management',
  ],
  [
    'Frameworks & Libraries',
    'AI Engineering · Machine Learning · Data Science',
    'Hugging Face, Scikit-learn, XGBoost, CatBoost, NumPy, Pandas, Matplotlib, Seaborn, Pydantic, Pytest, Hypothesis',
  ],
  [
    'Backend & API Development',
    'RegMind AI · EcoHealth · FlyRank AI',
    'Python, FastAPI, REST APIs, Asynchronous Programming, API Integration, Authentication, Authorization, Background Workers, Webhooks, Data Validation, Automated Testing, Error Handling',
  ],
  [
    'Databases & Vector Stores',
    'RegMind AI · EcoHealth · FlyRank AI',
    'SQL, PostgreSQL, Supabase, Pinecone, SQLAlchemy, Alembic, Database Design, Vector Indexing, Cosine Similarity',
  ],
  [
    'Deployment & Developer Tools',
    'Development · Automation · Deployment',
    'Git, GitHub, Docker, Render, VS Code, Claude Code, OpenAI Codex, Web Scraping, Data Pipelines, API Testing',
  ],
].map(([title, description, skills], i) => ({
  title,
  description,
  tools: skills.split(', '),
  number: String(i + 1).padStart(2, '0'),
}));
type Credential = { title: string; issuer: string; url?: string };

export const aboutDetails = {
  education: {
    degree: 'B.Tech in Computer Science & Engineering',
    specialization: 'Artificial Intelligence & Machine Learning',
    university: 'I.K. Gujral Punjab Technical University',
    location: 'Kapurthala, Punjab',
    duration: '2023 – 2027',
    cgpa: '8.74 / 10',
  },
  recognition: [
    { title: 'Gnani.ai Shortlist', description: 'Shortlisted for BimaCheck AI, a multilingual insurance verification voice agent.' },
    { title: 'National-Level Hackathon', description: 'Presented FarmCulture at NIT Hamirpur.' },
    { title: 'Co-Founder · Upstarts Club' },
  ],
  certifications: [
    { title: 'LangChain', issuer: 'LangChain Academy', url: 'https://academy.langchain.com/certificates/f2c9oy3fbw' },
    { title: 'LangGraph', issuer: 'LangChain Academy', url: 'https://academy.langchain.com/certificates/ifwscy8h2z' },
    { title: 'AI Fluency', issuer: 'Anthropic', url: 'http://verify.skilljar.com/c/t6e5oxtxkh67' },
    { title: 'Prompt Engineering', issuer: 'AWS', url: 'https://drive.google.com/file/d/1I5Sfb8Rhf6ON4gbtczVaBkNXXHWbCQO3/view?usp=sharing' },
  ] as Credential[],
};

// Existing short-form copy for the printable resume.
export const education = 'B.Tech in Computer Science and Engineering (AI & ML) · IK Gujral Punjab Technical University, Kapurthala · 2023–2027 · CGPA 8.74/10';
export const achievements = 'Gnani.ai shortlisted BimaCheck AI. I also received national-level hackathon recognition at NIT Hamirpur and co-founded Upstarts Club.';

export const caseStudies = [
{
  slug: 'ecohealth',
  title: 'EcoHealth',
  label: 'Multi-Agent AI & Climate Health Intelligence',
  accent: 'teal',
  repo: 'https://github.com/Kanalpreet/ecohealth',
  demo: 'https://ecohealth-brown.vercel.app/',

  summary: 'A multi-agent AI platform that transforms live weather and air quality data into personalized climate-health risk forecasts. Combines LangGraph orchestration, hybrid RAG and deterministic scoring to provide explainable recommendations for daily routines and travel.',

  contribution: 'Designed and developed the backend and AI architecture, including environmental data pipelines, personalized risk scoring, multi-agent orchestration, hybrid retrieval and response verification.',

  stack: [
    'Python',
    'LangGraph',
    'FastAPI',
    'Groq',
    'ChromaDB',
    'BM25',
    'PostgreSQL',
    'Supabase',
  ],

  flow: [
    'Environmental Data Ingestion',
    'Personalized Risk Scoring',
    'Multi-Agent Orchestration',
    'Hybrid RAG',
    'Guidance Generation',
    'Safety & Output Verification',
  ],

  decision: 'Kept risk computation deterministic and independently testable, while using LLMs for contextual reasoning and personalized explanations.',

  architecture: 'A LangGraph supervisor coordinates four specialist agents for environmental analysis, activity planning, research and travel. ChromaDB and BM25 power hybrid retrieval, while FastAPI and PostgreSQL manage environmental data, caching and user profiles.',

  challenge: 'Handling incomplete environmental data and unreliable LLM responses through missing-data detection, rule-based guardrails, iterative verification and deterministic fallbacks.',

  tests: 'Recorded 987 passing unit and integration tests, including property-based testing with Hypothesis. Developed a 38-question retrieval evaluation dataset for Hit@1, Hit@3 and MRR benchmarking.',

  status: 'Functional prototype supporting personalized risk forecasting and AI-assisted daily and travel planning.',

  next: 'Benchmark retrieval quality and integrate live agent execution events.',
},
{
  slug: 'bimacheck-ai',
  title: 'BimaCheck AI',
  label: 'Real-Time Voice AI & Conversational Intelligence',
  accent: 'orange',
  repo: 'https://github.com/vanshbhutani1405/BimaCheck-AI',
  demo: 'https://drive.google.com/file/d/1TAusRqTyDXUOVc6B8ZZrA96CHAvCHkU9/view?usp=drivesdk',
  demoLabel: 'Watch demo',

  summary: 'A real-time multilingual voice AI agent built to assess customer understanding of insurance policies through natural Hindi and Hinglish conversations. Combines speech recognition, LLM-powered intent detection and rule-based verification to identify discrepancies and potential mis-selling risks.',

  contribution: 'Co-developed the conversational voice pipeline, policy verification logic and automated risk classification framework.',

  stack: [
    'Python',
    'LiveKit',
    'Gnani AI',
    'Gemini',
    'React',
    'TypeScript',
  ],

  flow: [
    'Real-Time Audio Streaming',
    'Speech-to-Text',
    'LLM Intent Recognition',
    'Tool Calling',
    'Policy Verification',
    'Risk Classification',
  ],

  decision: 'Separated LLM-based conversation handling from deterministic policy verification to ensure consistent, transcript-backed verdicts.',

  architecture: 'LiveKit orchestrates real-time audio sessions, Gnani Prisma and Timbre handle speech recognition and synthesis, while Gemini interprets user intent and proposes tool calls. Python validates responses and streams session events to a React dashboard.',

  challenge: 'Handling multilingual speech, fragmented responses and numerical variations through turn management, number normalization and context-aware verification across seven policy parameters.',

  tests: 'Passed 153 automated tests covering numerical parsing, verification rules, risk classification and mocked session events.',

  status: 'Collaborative prototype supporting Hindi and Hinglish conversations with Green, Amber and Red risk classification.',

  next: 'Benchmark conversational latency, evaluate speech recognition accuracy and expand real-world conversation testing.',
},
{
    slug: 'regmind-ai',
    title: 'RegMind AI',
    label: 'Hybrid RAG & Regulatory Intelligence',
    accent: 'violet',
    repo: 'https://github.com/Kanalpreet/regmind-ai',
    demo: 'https://regmind-ai.vercel.app/',

    summary: 'An AI-powered regulatory compliance copilot built with Hybrid RAG and LLM-based document analysis. Enables conversational regulatory search, clause-level policy conflict detection and explainable compliance verdicts backed by regulatory citations.',

    contribution: 'Built an end-to-end RAG pipeline with document ingestion, clause-aware chunking, hybrid retrieval, structured generation and citation validation.',

    stack: [
      'Python',
      'FastAPI',
      'Pinecone',
      'BM25',
      'FastEmbed',
      'Groq',
      'React',
    ],

    flow: [
      'Document Ingestion',
      'Clause-Aware Chunking',
      'Vector Embeddings',
      'Hybrid Retrieval',
      'Reciprocal Rank Fusion',
      'Citation-Backed Generation',
    ],

    decision: 'Combined keyword and semantic search to capture both precise regulatory terminology and contextual meaning.',

    architecture: 'Hybrid RAG architecture combining BM25 and Pinecone vector search through Reciprocal Rank Fusion (RRF), with GPT-OSS-120B generating structured, citation-backed responses.',

    challenge: 'Distinguishing policy conflicts from stricter requirements through a dedicated semantic retrieval pipeline and four-way classification: Conflict, Stricter, Aligned and Unclear.',

    tests: 'Indexed 446 document chunks and passed 134 mocked validation checks covering prompt construction, response parsing and citation handling.',

    status: 'Functional prototype supporting regulatory Q&A and policy conflict detection.',

    next: 'Expand retrieval benchmarks, automate regression testing and evaluate classification accuracy.',
  },
].map((project, i) => ({
  ...project,
  index: String(i + 1).padStart(2, '0'),
  href: '/projects/' + project.slug,
}));
export const additionalProjects = [
  {
    title: 'FarmCulture',
    category: 'Agriculture',
    summary: 'Recommends crops using soil nutrient levels and local weather conditions, with AI-generated guidance to help farmers compare options.',
    tags: ['Crop recommendation', 'Generative AI'],
    repo: 'https://github.com/vanshbhutani1405/FarmCulture',
  },
  {
    title: 'BookSphere',
    category: 'Recommender systems',
    summary: 'Helps readers discover books through collaborative filtering and compare titles by reader ratings and vote counts.',
    tags: ['Collaborative filtering', 'Reader ratings'],
    repo: 'https://github.com/Kanalpreet/book-recommendation-system',
    demo: 'https://recommendationsystem-35n4.onrender.com/',
  },
  {
    title: 'Student Performance Prediction',
    category: 'Machine learning',
    summary: 'Preprocesses student data, tunes a CatBoost regression model with GridSearchCV and serves predictions through Flask.',
    tags: ['CatBoost', 'GridSearchCV', 'Flask'],
    repo: 'https://github.com/Kanalpreet/end-to-end-ml-project',
    demo: 'https://mlproject-xnd3.onrender.com/',
  },
];
