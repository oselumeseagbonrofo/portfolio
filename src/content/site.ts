/**
 * Single source of truth for the site's content.
 * Keep this in sync with public/cv.pdf whenever the CV changes.
 */

export const profile = {
  name: 'Oselumese Agbonrofo',
  fullName: 'Oselumese Dominic Agbonrofo',
  tagline: 'Efficient AI · Audio Signal Processing · Low-resource NLP',
  location: 'Lagos, Nigeria',
  email: 'oselumeseagbonrofo@gmail.com',
  siteUrl: 'https://oselumeseagbonrofo.vercel.app',
  cv: '/cv.pdf',
  // Drop a square photo at public/images/profile.jpg and it appears automatically.
  photo: '/images/profile.jpg',
  bio: [
    'I am a recent first-class graduate in Information Science and Media Studies from Pan-Atlantic University, Lagos.',
    'I work on efficient and on-device AI, including sound recognition for Deaf and Hard of Hearing users and small language models for African SMEs, and I study how LLM agents use tools under tight resource limits.',
    "I'm applying for Master's and PhD programmes starting in Fall 2027, focusing on efficient AI, audio signal processing and low-resource NLP.",
  ],
  interests: [
    'Edge AI',
    'Efficient AI',
    'Audio Signal Processing',
    'Low-resource NLP',
    'Information Systems Adoption and Usage',
  ],
};

export type ProfileLink = { label: string; href: string };

export const links: ProfileLink[] = [
  { label: 'CV (PDF)', href: '/cv.pdf' },
  { label: 'Email', href: 'mailto:oselumeseagbonrofo@gmail.com' },
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=RhqbUVUAAAAJ' },
  { label: 'GitHub', href: 'https://github.com/oselumeseagbonrofo' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/oselumese-agbonrofo/' },
  { label: 'ORCID', href: 'https://orcid.org/0009-0005-3115-8382' },
];

export type NewsItem = { date: string; text: string; href?: string; linkLabel?: string };

// Newest first. Only add items you will keep current.
export const news: NewsItem[] = [
  {
    date: 'Aug 2026',
    text: 'Graduated with a First Class BSc in Information Science and Media Studies (CGPA 4.84/5.00) from Pan-Atlantic University.',
  },
  {
    date: 'Aug 2026',
    text: 'Our paper comparing native MCP function calling with Code Mode for LLM agents was published in the International Journal of Computer Applications.',
    href: 'https://doi.org/10.5120/ijcae10508249e55',
    linkLabel: 'Paper',
  },
  {
    date: 'Aug 2026',
    text: 'BizInsight, our offline customer-support LLM for African SMEs, won a semifinalist stipend at the Africa Deep Tech Challenge 2026 (Laptop LLM track).',
    href: 'https://devpost.com/software/bizinsight-nfmgvw',
    linkLabel: 'Devpost',
  },
  {
    date: 'Jan 2026',
    text: 'Presented our benchmark of Code Mode vs standard MCP in agentic workflows at the Africa Deep Tech Conference 2026.',
  },
  {
    date: 'Mar 2025',
    text: 'Presented research on project-based learning and innovation in African universities at the Ashesi Undergraduate Research Conference 2025.',
  },
];

export type ProjectLink = { label: string; href: string };

export type Project = {
  id: 'mcp' | 'bizinsight' | 'soundpulse';
  title: string;
  meta: string;
  problem: string;
  method: string;
  result: string;
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    id: 'mcp',
    title: 'LLM tool orchestration under resource constraints: native MCP vs Code Mode',
    meta: '2026 · Published in IJCA · Python, TypeScript',
    problem:
      'LLM agents usually call tools in an iterative function-calling loop (e.g. the Model Context Protocol), which fills the context window, raises cost and weakens reasoning.',
    method:
      'With co-authors, I built six agentic scenarios and compared native MCP function calling against a TypeScript "Code Mode" sandbox, where the model writes one script that calls the tools, across eight models including Claude Opus 4.6, GPT-5.4 and Kimi-K2.5.',
    result:
      'Code Mode cut mean token use by 37.6% and mean cost by 40.7%, and raised the pass rate from 59.4% to 63.6%. Gains depend on model capability: Gemini-family models regressed sharply, so the choice of orchestration should be decided at runtime.',
    links: [
      { label: 'Paper', href: 'https://doi.org/10.5120/ijcae10508249e55' },
    ],
  },
  {
    id: 'bizinsight',
    title: 'BizInsight: an offline customer-support assistant on an 8 GB laptop',
    meta: '2026 · Africa Deep Tech Challenge, semifinalist stipend · Python, PyTorch, llama.cpp',
    problem:
      'African SMEs handle many support requests a day but face high cloud API costs, unreliable internet and data-privacy concerns.',
    method:
      'I fine-tuned Qwen 3.5 2B with LoRA on 26,872 customer-service instruction–response pairs, then quantised it to Q4_K_M with an importance matrix (imatrix) and served it with llama.cpp on CPU, with an offline retrieval (RAG) layer over shop documents.',
    result:
      'The model shrank 37% (2.08 GB → 1.31 GB) while matching Q8_0 quality, and ran at 8.94 tokens/s with about 2.0 GB peak RAM on an HP EliteBook with integrated graphics, leaving about 5.9 GB free for other business software.',
    links: [
      { label: 'Code', href: 'https://github.com/oselumeseagbonrofo/bizinsights-laptop-llm' },
      { label: 'Devpost', href: 'https://devpost.com/software/bizinsight-nfmgvw' },
    ],
  },
  {
    id: 'soundpulse',
    title: 'SoundPulse: offline sound recognition for Deaf and Hard of Hearing users',
    meta: '2026 · Final-year project · Flutter, Kotlin, Python, TensorFlow Lite (LiteRT)',
    problem:
      'Deaf and Hard of Hearing people in Nigerian homes can miss safety-critical sounds such as fire alarms, door knocks and crying babies, and most sound-alert apps need an internet connection.',
    method:
      'I built an offline Android app that classifies 10 household sound classes on the device with YAMNet embeddings in LiteRT, personalises classes from a few user recordings with prototypical networks, rejects unknown sounds with distance-based gating, and sends context-aware visual and haptic alerts.',
    result:
      'On a Samsung Galaxy A14, the YAMNet backbone doubled macro-F1 over a TinyCNN baseline (0.52 vs 0.26) and cut median inference latency from 484 ms to 81 ms with a 14 MB model.',
    links: [{ label: 'Code', href: 'https://github.com/oselumeseagbonrofo/SoundPulse' }],
  },
];

export type OtherProject = { title: string; description: string; href: string; code?: string };

export const otherProjects: OtherProject[] = [
  {
    title: 'Garden Gems',
    description:
      'Booking platform for landscaping services, built with a 5-person team I led during my Tenece internship (Next.js, React, Tailwind CSS).',
    href: 'https://garden-gems.vercel.app',
    code: 'https://github.com/123johnpaul/garden-gems',
  },
  {
    title: 'Book Donation Web App',
    description: 'Full-stack platform for a non-profit to manage book donations (Django, PostgreSQL).',
    href: 'https://bookme-rho.vercel.app',
    code: 'https://github.com/oselumeseagbonrofo/BookMe',
  },
  {
    title: 'Naija Gov Election Scraper',
    description: 'Scrapes Nigerian election results and presents them for search and comparison (JavaScript).',
    href: 'https://oselumeseagbonrofo.github.io/Naija-Gov-Election-Scraper/',
  },
  {
    title: 'Musk / Altman Trial Visual',
    description: 'Interactive timeline of the people and events in a complex technology trial.',
    href: 'https://oselumeseagbonrofo.github.io/musk_altman_trial_visual/',
  },
];

export type Author = { name: string; me?: boolean };

export type Publication = {
  authors: Author[];
  title: string;
  venue: string;
  details: string;
  year: string;
  href: string;
  doi: string;
};

// Same list as the CV.
export const publications: Publication[] = [
  {
    authors: [
      { name: 'Abasiono Mbat' },
      { name: 'Oselumese Agbonrofo', me: true },
      { name: 'Oladimeji Abaniwonnda' },
      { name: 'Samuel Oyefusi' },
    ],
    title:
      'Benchmarking LLM Tool Orchestration in Resource-Constrained Agentic Workflows: Native MCP Function Calling vs Code Mode',
    venue: 'International Journal of Computer Applications',
    details: 'Vol. 187, No. 136, pp. 1–9',
    year: '2026',
    href: 'https://doi.org/10.5120/ijcae10508249e55',
    doi: '10.5120/ijcae10508249e55',
  },
];

export type Talk = { date: string; title: string; venue: string };

export const talks: Talk[] = [
  {
    date: 'Jan 2026',
    title: 'Evaluative Benchmarking of Code Mode vs Standard MCP in Agentic Workflows',
    venue: 'Africa Deep Tech Conference 2026',
  },
  {
    date: 'Mar 2025',
    title: 'Effectiveness of Project-Based Learning in Accelerating Innovation in African Universities',
    venue: 'Ashesi Undergraduate Research Conference 2025',
  },
];

export const education = [
  {
    degree: 'BSc Information Science and Media Studies, First Class (CGPA 4.84/5.00)',
    institution: 'Pan-Atlantic University, Lagos',
    dates: 'Oct 2022 – Aug 2026',
    note: 'Coursework: Machine Learning, Natural Language Processing, Image Processing and Applications, Databases, Web and Mobile Programming.',
  },
];

export const awards = [
  'Semifinalist Stipend, Africa Deep Tech Challenge 2026 (Laptop LLM track)',
  'Scholar of the Year (Male), School of Media and Communication, Pan-Atlantic University',
  'Club Leader Award (Male), Pan-Atlantic University',
  'Exceptional Committee Head, Pan-Atlantic University Student Council',
  'Top 30 Submission, PAU Press Essay Contest',
];
