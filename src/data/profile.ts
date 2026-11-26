export interface ExperienceFocusItem {
  id: string;
  phase: string;
  role: string;
  focus: string;
  description: string;
}

export interface VerifiedMetric {
  value: string;
  label: string;
  detail: string;
}

export const PROFILE_DATA = {
  brandName: 'RAFI',
  fullName: 'Imam Hasan Al Rafi',
  identity: 'Creative Digital Professional',
  credibilityStatement: 'Creative Thinking. Digital Execution. Real Impact.',
  heroHeadline: 'Turning Creative Ideas Into Digital Experiences.',
  heroSupport:
    "I'm Imam Hasan Al Rafi — a creative digital professional passionate about AI, video editing, digital marketing, virtual assistance, and web development.",
  roles: [
    'AI Enthusiast',
    'Video Editor',
    'Digital Marketer',
    'Virtual Assistant',
    'Web Developer',
  ],
  // Real portrait photos uploaded by Imam Hasan Al Rafi
  heroPortrait:
    '/assets/aistudio/463978993_1945621472516532_3984083153651146003_n_7a8a4056.jpg',
  aboutPortrait:
    '/assets/aistudio/911908339_17988408570107725_1181340068641030857_n_383576ba.jpg',
  // Set to true only after Imam Hasan Al Rafi confirms live availability status
  availabilityConfirmed: false,
  availabilityLabel: 'Available for Select International Projects',
  // Set verifiedYearsExperience (e.g., "4+ Years") only after personal verification
  verifiedYearsExperience: null as string | null,
  aboutTitle: 'More Than Just Digital Skills.',
  aboutParagraphs: [
    "I'm Imam Hasan Al Rafi, a passionate digital professional who enjoys combining creativity, technology, and strategy to create meaningful digital experiences.",
    'From editing engaging videos and developing websites to exploring AI-powered solutions and executing digital marketing strategies, I love turning ideas into practical results.',
    'My goal is to help individuals, creators, and businesses grow through creativity and technology.',
  ],
  verifiedMetrics: [
    {
      value: '05',
      label: 'Core Digital Services',
      detail: 'AI, Video, Marketing, VA & Web',
    },
    {
      value: '04',
      label: 'Structured Phases',
      detail: 'Discover, Strategize, Create, Deliver',
    },
    {
      value: '20+',
      label: 'Modern Platforms & Tools',
      detail: 'Integrated across creative & web stacks',
    },
  ] as VerifiedMetric[],
  highlights: [
    'Multidisciplinary execution bridging creative storytelling and modern web engineering',
    'Practical AI workflow adoption designed to accelerate real content and business tasks',
    'Structured, detail-oriented communication tailored for international individuals and brands',
    'Continuous exploration of emerging creative, marketing, and automation technologies',
  ],
  // Configurable career & practice focus milestones (no unverified years invented)
  practiceTimeline: [
    {
      id: 'phase-ai',
      phase: 'Current Focus',
      role: 'AI Solutions & Workflow Integration',
      focus: 'Automation & Productivity',
      description:
        'Designing AI-assisted content pipelines, prompt systems, and workflow automations using ChatGPT, Gemini, and modern productivity platforms.',
    },
    {
      id: 'phase-web',
      phase: 'Core Discipline',
      role: 'Modern Web Development',
      focus: 'Responsive Interfaces',
      description:
        'Building clean, responsive landing pages, personal portfolios, and business web applications with React, Next.js, and Tailwind CSS.',
    },
    {
      id: 'phase-media',
      phase: 'Creative Craft',
      role: 'Video Editing & Motion Storytelling',
      focus: 'Visual Engagement',
      description:
        'Crafting cinematic edits, promotional cuts, social media reels, and clean motion graphics in Premiere Pro, After Effects, and CapCut.',
    },
    {
      id: 'phase-growth',
      phase: 'Growth & Operations',
      role: 'Digital Marketing & Virtual Assistance',
      focus: 'Audience & Operations',
      description:
        'Supporting brands with Meta Ads management, audience research, content strategy, online research, and organized administrative execution.',
    },
  ] as ExperienceFocusItem[],
  // Optional static CV file path — replace with '/Imam-Hasan-Al-Rafi-CV.pdf' once uploaded to /public
  customCvPdfUrl: null as string | null,
};
