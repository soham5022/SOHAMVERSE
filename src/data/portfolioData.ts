export interface OriginObject {
  id: 'laptop' | 'books' | 'camera' | 'backpack' | 'robot' | 'notebook';
  label: string;
  speaker: string;
  badge: string;
  headline: string;
  story: string;
  highlights: string[];
  accent: string;
  hotspot: { x: number; y: number };
}

export interface SuperpowerForm {
  id: 'frontend' | 'backend' | 'database' | 'aiml' | 'programming' | 'tools';
  category: string;
  heroTitle: string;
  guardianName: string;
  primaryColor: string;
  secondaryColor: string;
  tagline: string;
  transformationLine: string;
  skills: string[];
}

export interface ProjectEpisode {
  id: string;
  episodeNumber: string;
  title: string;
  subtitle: string;
  environmentImage: string;
  mapPosition: { x: number; y: number };
  islandColor: string;
  transportMode: 'portal' | 'airship' | 'ocean';
  status: 'Live' | 'Prototype' | 'In Development';
  shortIntro: string;
  problemStatement: string;
  solution: string;
  technicalImplementation: string;
  features: string[];
  stack: string[];
  liveUrl?: string;
  githubNote: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  roleOrContext: string;
  objectType:
    | 'scoreboard'
    | 'blueprint'
    | 'beacon'
    | 'lantern'
    | 'megaphone'
    | 'gear'
    | 'clapper'
    | 'datacrystal'
    | 'shield'
    | 'sparkmedal';
  accent: string;
  summary: string;
  memoryDialogue: string;
  tags: string[];
}

export const PROFILE_DATA = {
  brand: 'SOHAMVERSE',
  tagline: 'Every great adventure begins with an idea.',
  fullName: 'Soham Suryakant Magar',
  displayName: 'SOHAM MAGAR',
  roles: [
    'Full-Stack Developer',
    'AI & ML Engineer in the Making',
    'Creative Technologist',
  ],
  heroLine: "I build the things my childhood self would've imagined.",
  location: 'Navi Mumbai, Maharashtra, India',
  hometown: 'Satara, Maharashtra',
  education: {
    degree: 'B.Tech Computer Science and Engineering',
    specialization: 'Artificial Intelligence and Machine Learning',
    college: 'Lokmanya Tilak College of Engineering',
    batch: '2024–2028',
    stage: 'Third-year engineering student',
  },
  interests: [
    'Full-stack development',
    'Artificial intelligence',
    'Machine learning',
    'Product development',
    'Entrepreneurship',
    'Photography',
    'Graphic design',
    'Travelling',
    'Creative coding',
    'Automation',
  ],
  contact: {
    email: 'sohammagar2308@gmail.com',
    github: 'https://github.com/soham5022',
    linkedin: 'https://www.linkedin.com/in/sohammagar2308/',
    headline: 'Every adventure starts somewhere.\nMaybe our next one starts here.',
  },
};

export const ORIGIN_OBJECTS: OriginObject[] = [
  {
    id: 'laptop',
    label: 'Coding Laptop',
    speaker: 'Soham',
    badge: 'ORIGIN // DEVELOPMENT',
    headline: 'Where Ideas Turn Into Working Worlds',
    story:
      'What started with tinkering out of pure curiosity grew into building real full-stack web applications used by organizers, entrepreneurs, and event teams. I love pairing clean software engineering with expressive user interfaces.',
    highlights: ['Full-Stack Web Apps', 'Creative Coding', 'Automation'],
    accent: '#27B9F2',
    hotspot: { x: 43, y: 52 },
  },
  {
    id: 'books',
    label: 'Engineering Books',
    speaker: 'Bolt',
    badge: 'ORIGIN // EDUCATION',
    headline: 'B.Tech CSE (AI & ML) • 2024–2028',
    story:
      'I am currently a third-year engineering student pursuing my B.Tech in Computer Science and Engineering with a specialization in Artificial Intelligence and Machine Learning at Lokmanya Tilak College of Engineering.',
    highlights: [
      'Lokmanya Tilak College of Engineering',
      'CSE — AI & ML Specialization',
      'Batch 2024–2028',
    ],
    accent: '#FFD52E',
    hotspot: { x: 24, y: 42 },
  },
  {
    id: 'camera',
    label: 'Vintage Camera',
    speaker: 'Pixel',
    badge: 'ORIGIN // VISUAL CRAFT',
    headline: 'Framing Stories Through Photography & Design',
    story:
      'Outside the terminal, photography and graphic design train my eye for lighting, composition, color contrast, and visual storytelling — the exact instincts that drive my creative interfaces.',
    highlights: ['Photography', 'Graphic Design', 'Visual Composition'],
    accent: '#FF762E',
    hotspot: { x: 56, y: 63 },
  },
  {
    id: 'backpack',
    label: 'Adventure Backpack',
    speaker: 'Soham',
    badge: 'ORIGIN // ROOTS & TRAVEL',
    headline: 'From Satara Hills to Navi Mumbai Skylines',
    story:
      'My hometown is Satara, Maharashtra, and today I live and study in Navi Mumbai, Maharashtra. Travelling between landscapes and cities keeps my curiosity alive and fuels the atmosphere of everything I design.',
    highlights: ['Hometown: Satara', 'Based in Navi Mumbai', 'Exploring & Travelling'],
    accent: '#49DCAB',
    hotspot: { x: 18, y: 74 },
  },
  {
    id: 'robot',
    label: 'Mini AI Bot',
    speaker: 'Bolt',
    badge: 'ORIGIN // AI & ML',
    headline: 'Teaching Machines to Spot Patterns & Assist Humans',
    story:
      'Artificial intelligence and machine learning fascinate me because they transform raw data into helpful, explainable insight — from Python data workflows to intelligent study tools and graph analytics prototypes.',
    highlights: ['Artificial Intelligence', 'Machine Learning', 'Python & Data'],
    accent: '#8458FF',
    hotspot: { x: 67, y: 47 },
  },
  {
    id: 'notebook',
    label: 'Idea Sketchbook',
    speaker: 'Soham',
    badge: 'ORIGIN // AMBITIONS',
    headline: 'Product Builder & Aspiring Tech Entrepreneur',
    story:
      'My favorite notebooks are filled with product wireframes, startup ideas, and automation sketches. My goal is to keep building useful, memorable products with the wonder of a kid sketching Saturday morning heroes.',
    highlights: ['Product Development', 'Entrepreneurship', 'Creative Technology'],
    accent: '#F34242',
    hotspot: { x: 35, y: 66 },
  },
];

export const SUPERPOWER_FORMS: SuperpowerForm[] = [
  {
    id: 'frontend',
    category: 'FRONTEND',
    heroTitle: 'THE ILLUSIONIST',
    guardianName: 'Prism Guardian',
    primaryColor: '#27B9F2',
    secondaryColor: '#FFD52E',
    tagline: 'Bends pixels, responsive layouts, and interactive motion into living interfaces.',
    transformationLine: 'ILLUSIONIST FORM — ENGAGED!',
    skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    category: 'BACKEND',
    heroTitle: 'THE ARCHITECT',
    guardianName: 'Forge Guardian',
    primaryColor: '#FF762E',
    secondaryColor: '#FFFDF4',
    tagline: 'Constructs resilient APIs, server routes, and real-time application pipelines.',
    transformationLine: 'ARCHITECT FORM — ONLINE!',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'Supabase'],
  },
  {
    id: 'database',
    category: 'DATABASE',
    heroTitle: 'THE KEEPER',
    guardianName: 'Vault Guardian',
    primaryColor: '#F34242',
    secondaryColor: '#FFD52E',
    tagline: 'Guards structured schemas, relational integrity, and fast queries under pressure.',
    transformationLine: 'KEEPER FORM — LOCKED IN!',
    skills: ['PostgreSQL', 'SQL', 'DBMS'],
  },
  {
    id: 'aiml',
    category: 'AI & MACHINE LEARNING',
    heroTitle: 'THE MIND',
    guardianName: 'Neural Guardian',
    primaryColor: '#49DCAB',
    secondaryColor: '#8458FF',
    tagline: 'Decodes datasets, extracts signals, and trains foundational learning models.',
    transformationLine: 'MIND FORM — AWAKENED!',
    skills: ['Python', 'NumPy', 'Pandas', 'Scikit-learn', 'Machine learning fundamentals'],
  },
  {
    id: 'programming',
    category: 'PROGRAMMING',
    heroTitle: 'THE ENGINEER',
    guardianName: 'Core Guardian',
    primaryColor: '#FFD52E',
    secondaryColor: '#27B9F2',
    tagline: 'Masters core problem-solving mechanics, algorithmic logic, and clean structures.',
    transformationLine: 'ENGINEER FORM — CHARGED!',
    skills: [
      'C',
      'Java',
      'Python',
      'Data structures',
      'Algorithms',
      'Object-oriented programming',
    ],
  },
  {
    id: 'tools',
    category: 'TOOLS',
    heroTitle: 'THE INVENTOR',
    guardianName: 'Quantum Guardian',
    primaryColor: '#8458FF',
    secondaryColor: '#49DCAB',
    tagline: 'Ships faster with version control, cloud deployments, automation, and AI workflows.',
    transformationLine: 'INVENTOR FORM — DEPLOYED!',
    skills: ['Git', 'GitHub', 'Vercel', 'Google Apps Script', 'AI-assisted development'],
  },
];

export const PROJECT_EPISODES: ProjectEpisode[] = [
  {
    id: 'credlook',
    episodeNumber: 'EPISODE 01',
    title: 'CREDLOOK',
    subtitle: 'Futuristic Financial City',
    environmentImage: '/assets/scenes/scene-island-credlook.webp',
    mapPosition: { x: 24, y: 27 },
    islandColor: '#FFD52E',
    transportMode: 'airship',
    status: 'Live',
    shortIntro:
      'An AI-assisted loan project report generation platform built for entrepreneurs and loan consultants.',
    problemStatement:
      'Preparing bank-ready project reports, CMA statements, and DSCR sheets manually takes consultants and founders days of repetitive spreadsheet formatting.',
    solution:
      'CredLook automates structured financial projections, ratio computations, and clean downloadable PDF reports inside an intuitive guided workflow.',
    technicalImplementation:
      'Built on Next.js and React with Supabase persistence and server-driven financial calculation formulas that compile CMA tables, DSCR outputs, and formatted PDFs deployed on Vercel.',
    features: [
      'Project reports',
      'Financial projections',
      'CMA statements',
      'DSCR calculations',
      'PDF generation',
    ],
    stack: ['Next.js', 'React', 'Supabase', 'Vercel'],
    liveUrl: 'https://credlook.in',
    githubNote: 'Live production domain active; private product repository.',
  },
  {
    id: 'sportxtreme',
    episodeNumber: 'EPISODE 02',
    title: 'SPORTXTREME',
    subtitle: 'Championship Grand Stadium',
    environmentImage: '/assets/scenes/scene-island-sportxtreme.webp',
    mapPosition: { x: 49, y: 47 },
    islandColor: '#F34242',
    transportMode: 'portal',
    status: 'Live',
    shortIntro:
      'A real-time sports scoring and management system built for the Navi Mumbai Sports Championship.',
    problemStatement:
      'Multi-sport tournaments across dozens of courts and categories suffer from delayed paper scorekeeping, manual tiebreak errors, and zero live visibility for spectators.',
    solution:
      'Delivered a unified umpire console and live spectator scoreboard supporting instant score entry, automated ranking logic, and live broadcasts across every category.',
    technicalImplementation:
      'Engineered with React, TypeScript, Supabase Realtime, and PostgreSQL relational tables modeling 14 distinct sports and approximately 120 event categories with automatic calculation rules.',
    features: [
      '14 sports',
      'Approximately 120 event categories',
      'Automatic score calculation',
      'Umpire dashboard',
      'Real-time spectator updates',
    ],
    stack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL'],
    liveUrl: 'https://navi-mumbai-sports-championship-202.vercel.app/',
    githubNote: 'Live event deployment active; source managed via GitHub (@soham5022).',
  },
  {
    id: 'tracenet',
    episodeNumber: 'EPISODE 03',
    title: 'TRACENET',
    subtitle: 'Nocturnal Detective City',
    environmentImage: '/assets/scenes/scene-island-tracenet.webp',
    mapPosition: { x: 23, y: 78 },
    islandColor: '#27B9F2',
    transportMode: 'portal',
    status: 'Prototype',
    shortIntro:
      'A graph-based criminal network analysis prototype developed by Team TraceX for Smart India Hackathon.',
    problemStatement:
      'Investigators reviewing fragmented financial logs and communication trails struggle to spot hidden rings, bridge accounts, and chronological patterns across tabular records.',
    solution:
      'Team TraceX prototyped a graph intelligence workspace that transforms entities and transactions into visual networks with community clustering and explainable risk review signals.',
    technicalImplementation:
      'Built as a hackathon prototype using Python, NetworkX graph algorithms, and Neo4j property-graph queries to surface connected communities, chronological timelines, and transparent score factors.',
    features: [
      'Entity relationship analysis',
      'Network visualization',
      'Community detection',
      'Transaction analysis',
      'Case timelines',
      'Explainable review scores',
    ],
    stack: ['Python', 'NetworkX', 'Neo4j', 'Graph Analytics'],
    githubNote: 'Smart India Hackathon Team TraceX prototype.',
  },
  {
    id: 'padayatra',
    episodeNumber: 'EPISODE 04',
    title: 'SHRI SIDDHIVINAYAK NAVSACHI PADAYATRA',
    subtitle: 'Lantern-Lit Maharashtra Town',
    environmentImage: '/assets/scenes/scene-island-padayatra.webp',
    mapPosition: { x: 75, y: 75 },
    islandColor: '#FF762E',
    transportMode: 'ocean',
    status: 'Live',
    shortIntro:
      'A respectful bilingual event registration platform with administrative management and PDF receipts.',
    problemStatement:
      'Community pilgrimage registrations often rely on scattered paper slips and manual spreadsheets, making bilingual communication and instant receipt distribution difficult.',
    solution:
      'Created a fast, welcoming Marathi and English registration portal paired with automated Google Sheets synchronization, instant PDF receipts, and an easy organizer admin view.',
    technicalImplementation:
      'Implemented responsive bilingual UI flows in Marathi and English connected to Google Sheets sync pipelines, automated PDF pass generation, and an administrative management dashboard.',
    features: [
      'Marathi and English',
      'Registration management',
      'Google Sheets synchronization',
      'PDF generation',
      'Admin dashboard',
    ],
    stack: ['React', 'Bilingual UI', 'Google Apps Script / Sheets Sync', 'PDF Generation', 'Vercel'],
    liveUrl: 'https://shri-siddhivinayak-navsachi-padayat.vercel.app/',
    githubNote: 'Live community deployment active on Vercel.',
  },
  {
    id: 'sankalp',
    episodeNumber: 'EPISODE 05',
    title: 'SANKALP',
    subtitle: 'Floating Sky Academy',
    environmentImage: 'bespoke:sankalp',
    mapPosition: { x: 74, y: 27 },
    islandColor: '#8458FF',
    transportMode: 'airship',
    status: 'In Development',
    shortIntro:
      'A personal learning management and intelligent study planning platform.',
    problemStatement:
      'Students juggling engineering coursework, coding practice, and project milestones often lose track of revision cadence and realistic daily study plans.',
    solution:
      'Sankalp is being designed as a focused study companion that organizes syllabi, adaptive schedules, and progress milestones inside a calm, motivating personal learning workspace.',
    technicalImplementation:
      'Currently in active development — combining structured curriculum tracking, smart study schedule generation, and progress telemetry to support consistent daily focus.',
    features: [
      'Personal learning management',
      'Intelligent study scheduling',
      'Topic & milestone tracking',
      'Active development roadmap',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Intelligent Planning Architecture'],
    githubNote: 'Currently in active development.',
  },
];

export const ACHIEVEMENTS_LIST: AchievementItem[] = [
  {
    id: 'sportxtreme-dev',
    title: 'SportXtreme Live Scoring Development',
    roleOrContext: 'Navi Mumbai Sports Championship System',
    objectType: 'scoreboard',
    accent: '#F34242',
    summary:
      'Built the live scoring and event management web system supporting 14 sports, roughly 120 categories, umpire consoles, and real-time spectator scoreboards.',
    memoryDialogue:
      'Pixel: "Remember watching the umpire dashboards update live across 14 different sports without breaking a sweat?!"',
    tags: ['Real-Time Web App', 'PostgreSQL', 'Supabase'],
  },
  {
    id: 'sih-tracex',
    title: 'Smart India Hackathon Participation',
    roleOrContext: 'Team TraceX • TraceNet Prototype',
    objectType: 'blueprint',
    accent: '#27B9F2',
    summary:
      'Collaborated as part of Team TraceX for Smart India Hackathon, designing and prototyping TraceNet — a graph-based criminal network analysis system.',
    memoryDialogue:
      'Bolt: "Late-night whiteboard diagrams, Neo4j queries, and community detection graphs humming till dawn!"',
    tags: ['Hackathon', 'Graph Analytics', 'Team TraceX'],
  },
  {
    id: 'road-safety-presidency',
    title: 'Road Safety Club Presidency',
    roleOrContext: 'Student Leadership & Awareness',
    objectType: 'beacon',
    accent: '#FFD52E',
    summary:
      'Served as President of the Road Safety Club, coordinating campus awareness initiatives, team operations, and student engagement programs.',
    memoryDialogue:
      'Soham: "Leading a crew dedicated to keeping everyday journeys safer taught me real ownership."',
    tags: ['Leadership', 'Community Impact', 'Organization'],
  },
  {
    id: 'nss-volunteering',
    title: 'NSS Volunteering',
    roleOrContext: 'National Service Scheme',
    objectType: 'lantern',
    accent: '#49DCAB',
    summary:
      'Contributed as an active NSS volunteer supporting community drives, campus outreach, and collaborative civic initiatives.',
    memoryDialogue:
      'Fin: "Showing up for the community builds character no textbook can teach!"',
    tags: ['Volunteering', 'Civic Service', 'Teamwork'],
  },
  {
    id: 'college-event-mgmt',
    title: 'College Event Management',
    roleOrContext: 'Campus Festivals & Operations',
    objectType: 'megaphone',
    accent: '#FF762E',
    summary:
      'Planned, coordinated, and executed college events alongside student teams — managing schedules, logistics, and participant experiences.',
    memoryDialogue:
      'Dash: "Walkie-talkies, cue sheets, and zero dull moments backstage!"',
    tags: ['Event Operations', 'Coordination', 'Execution'],
  },
  {
    id: 'technical-team',
    title: 'Technical Team Experience',
    roleOrContext: 'Student Technical Team',
    objectType: 'gear',
    accent: '#8458FF',
    summary:
      'Worked within college technical teams supporting software setups, event tech infrastructure, and peer developer collaboration.',
    memoryDialogue:
      'Bolt: "Whenever a demo screen needed rescuing or a system needed wiring, our tech squad answered the call!"',
    tags: ['Technical Ops', 'Collaboration', 'Engineering'],
  },
  {
    id: 'bitzy-social',
    title: 'Bitzy Social Media Management',
    roleOrContext: 'Digital Storytelling & Content',
    objectType: 'clapper',
    accent: '#F34242',
    summary:
      'Managed social media communication and creative visual outreach for Bitzy, blending graphic design instincts with audience storytelling.',
    memoryDialogue:
      'Mischief: "Ooh, snappy captions, bright graphics, and high-energy feeds!"',
    tags: ['Content Strategy', 'Graphic Design', 'Social Media'],
  },
  {
    id: 'tata-genai',
    title: 'Tata GenAI Data Analytics Job Simulation',
    roleOrContext: 'Industry Virtual Experience',
    objectType: 'datacrystal',
    accent: '#27B9F2',
    summary:
      'Completed the Tata GenAI Data Analytics Job Simulation, practicing exploratory analysis, AI-assisted insight synthesis, and structured storytelling.',
    memoryDialogue:
      'Neural Guardian: "Turning raw financial metrics into clear human narratives!"',
    tags: ['GenAI', 'Data Analytics', 'Simulation'],
  },
  {
    id: 'deloitte-tech',
    title: 'Deloitte Technology Job Simulation',
    roleOrContext: 'Industry Virtual Experience',
    objectType: 'shield',
    accent: '#49DCAB',
    summary:
      'Completed the Deloitte Technology Job Simulation covering software engineering workflows, technical problem framing, and practical solution design.',
    memoryDialogue:
      'Forge Guardian: "Structured engineering meets real-world client problem solving!"',
    tags: ['Software Engineering', 'Systems Thinking', 'Simulation'],
  },
  {
    id: 'hacknova',
    title: 'HackNova Participation',
    roleOrContext: 'Hackathon Builder',
    objectType: 'sparkmedal',
    accent: '#FFD52E',
    summary:
      'Participated in HackNova, rapidly prototyping creative ideas under time pressure with fellow student builders.',
    memoryDialogue:
      'Soham: "Nothing beats the clock ticking down while a fresh prototype springs to life!"',
    tags: ['Hackathon', 'Rapid Prototyping', 'Innovation'],
  },
];

export const CONCEPT_ART_GALLERY = [
  {
    id: 'soham-sheet',
    title: 'Soham Magar — Lead Hero Turnaround',
    caption: 'Oversized sunshine yellow </> hoodie, teal headphones, cargo gear & wrist gadget.',
    src: '/assets/concept/concept-soham-sheet.webp',
  },
  {
    id: 'companions-sheet',
    title: 'Supporting Cast — Pixel, Bolt, Mischief, Fin & Crunch/Dash',
    caption: 'Original cartoon companions designed with distinct silhouettes and cel shading.',
    src: '/assets/concept/concept-companions-sheet.webp',
  },
  {
    id: 'titan-guardians',
    title: 'Titan & The 6 Engineering Guardians',
    caption: 'Superpower transformation concepts representing Frontend, Backend, DB, AI/ML, Engineering & Tools.',
    src: '/assets/concept/concept-titan-guardians.webp',
  },
];
