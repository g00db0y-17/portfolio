export interface SkillTool {
  name: string;
  role: string;
  monogram: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  tools: SkillTool[];
}

export const SKILLS_DATA: SkillCategory[] = [
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    summary: 'Applied generative AI tools and structured workflow automation for creative and business speed.',
    tools: [
      { name: 'ChatGPT', role: 'Prompt systems & ideation', monogram: 'GPT' },
      { name: 'Gemini', role: 'Multimodal research & workflows', monogram: 'GEM' },
      { name: 'AI Workflow Tools', role: 'Content & operational pipelines', monogram: 'AIW' },
      { name: 'Automation Platforms', role: 'Connected task automation', monogram: 'AUT' },
    ],
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    summary: 'Post-production storytelling, precision cuts, motion titles, and social-first visual pacing.',
    tools: [
      { name: 'Adobe Premiere Pro', role: 'Editorial & timeline assembly', monogram: 'Pr' },
      { name: 'After Effects', role: 'Compositing & motion design', monogram: 'Ae' },
      { name: 'CapCut', role: 'Agile short-form & reels editing', monogram: 'CC' },
      { name: 'Motion Graphics', role: 'Kinetic titles & visual accents', monogram: 'MG' },
    ],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    summary: 'Audience-first campaign planning, paid social execution, and structured content growth.',
    tools: [
      { name: 'Meta Ads', role: 'Paid social campaign management', monogram: 'MA' },
      { name: 'Social Media Marketing', role: 'Channel growth & engagement', monogram: 'SMM' },
      { name: 'Content Strategy', role: 'Editorial & campaign planning', monogram: 'CS' },
      { name: 'Audience Research', role: 'Targeting & insight discovery', monogram: 'AR' },
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    summary: 'Modern, responsive frontend engineering with clean component architecture and visual polish.',
    tools: [
      { name: 'HTML', role: 'Semantic document architecture', monogram: 'H5' },
      { name: 'CSS', role: 'Responsive layouts & styling', monogram: 'C3' },
      { name: 'JavaScript', role: 'Interactive client logic', monogram: 'JS' },
      { name: 'React', role: 'Component-based interfaces', monogram: 'Re' },
      { name: 'Next.js', role: 'Production web architecture', monogram: 'Nx' },
      { name: 'Tailwind CSS', role: 'Design-system utility styling', monogram: 'TW' },
    ],
  },
  {
    id: 'virtual-assistance',
    title: 'Virtual Assistance',
    summary: 'Dependable digital administration, structured research, and organized content operations.',
    tools: [
      { name: 'Online Research', role: 'Topic & market information gathering', monogram: 'OR' },
      { name: 'Data Management', role: 'Clean spreadsheets & records', monogram: 'DM' },
      { name: 'Productivity Tools', role: 'Workspace & task coordination', monogram: 'PT' },
      { name: 'Administrative Support', role: 'Daily operational reliability', monogram: 'AS' },
    ],
  },
];

export interface WorkProcessStep {
  number: string;
  title: string;
  description: string;
}

export const WORK_PROCESS_STEPS: WorkProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand goals, audience, and requirements.',
  },
  {
    number: '02',
    title: 'Strategize',
    description: 'Develop a clear creative and technical direction.',
  },
  {
    number: '03',
    title: 'Create',
    description: 'Execute the project with creativity and precision.',
  },
  {
    number: '04',
    title: 'Deliver',
    description: 'Provide a polished, professional final result.',
  },
];

export interface WhyWorkItem {
  number: string;
  title: string;
  description: string;
}

export const WHY_WORK_WITH_ME: WhyWorkItem[] = [
  {
    number: '01',
    title: 'Creative Problem Solving',
    description:
      'Approaching every brief with both imagination and practicality so visual ideas translate into working solutions.',
  },
  {
    number: '02',
    title: 'Multiple Digital Skill Sets',
    description:
      'Combining AI workflows, video editing, digital marketing, virtual assistance, and web development under one roof.',
  },
  {
    number: '03',
    title: 'Modern Technology',
    description:
      'Working with current creative suites, AI tools, and responsive web frameworks to keep every deliverable sharp.',
  },
  {
    number: '04',
    title: 'Attention to Detail',
    description:
      'Caring about clean cuts, readable typography, consistent pacing, and well-organized data down to the final handoff.',
  },
  {
    number: '05',
    title: 'Client-Focused Approach',
    description:
      'Listening closely to your objectives, keeping communication clear, and tailoring every milestone to real needs.',
  },
  {
    number: '06',
    title: 'Continuous Learning',
    description:
      'Actively studying emerging tools, design practices, and digital trends to bring fresh value to every collaboration.',
  },
];
