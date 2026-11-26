import type { SERVICE_OPTIONS } from '../lib/validation';

export type ServiceOptionName = (typeof SERVICE_OPTIONS)[number];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  contactOption: ServiceOptionName;
  shortTag: string;
  description: string;
  extendedOverview: string;
  visual: string;
  visualAlt: string;
  iconName: 'cpu' | 'film' | 'trending' | 'briefcase' | 'code';
  deliverables: string[];
  tools: string[];
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'ai-solutions',
    number: '01',
    title: 'AI Solutions',
    contactOption: 'AI Solutions',
    shortTag: 'Workflows & Automation',
    description:
      'AI-powered workflows, intelligent automation, AI content solutions, productivity systems, and modern AI tools integration.',
    extendedOverview:
      'Streamline repetitive digital operations by pairing modern generative AI models with structured prompt engineering and practical workflow automations tailored to your daily work.',
    visual: '/src/assets/images/portfolio_ai_workflow_1795662399447.jpg',
    visualAlt: 'Dark architectural glass display illustrating a structured AI workflow pipeline',
    iconName: 'cpu',
    deliverables: [
      'Custom AI workflow design and tool integration',
      'AI-assisted content and research pipelines',
      'Prompt systems for consistent brand output',
      'Productivity automation setup for solo creators and teams',
    ],
    tools: ['ChatGPT', 'Gemini', 'AI Workflow Tools', 'Automation Platforms'],
  },
  {
    id: 'video-editing',
    number: '02',
    title: 'Video Editing',
    contactOption: 'Video Editing',
    shortTag: 'Cinematic & Social Cuts',
    description:
      'Professional video editing, cinematic storytelling, social media videos, promotional videos, motion graphics, and engaging visual content.',
    extendedOverview:
      'Transform raw footage into cohesive, high-retention visual stories with intentional pacing, clean sound design, refined color grading, and tailored motion graphics.',
    visual: '/src/assets/images/portfolio_video_editing_1795662401296.jpg',
    visualAlt: 'Dark color grading and video editing workstation displaying a moody film frame',
    iconName: 'film',
    deliverables: [
      'Short-form reels, TikToks, and YouTube Shorts',
      'Long-form YouTube and brand documentary edits',
      'Promotional and product showcase videos',
      'Custom titles, transitions, and motion graphics',
    ],
    tools: ['Adobe Premiere Pro', 'After Effects', 'CapCut', 'Motion Graphics'],
  },
  {
    id: 'digital-marketing',
    number: '03',
    title: 'Digital Marketing',
    contactOption: 'Digital Marketing',
    shortTag: 'Campaigns & Brand Growth',
    description:
      'Social media marketing, Meta Ads campaign management, content strategy, audience targeting, and digital brand growth.',
    extendedOverview:
      'Build measurable brand visibility through clear audience research, structured content calendars, and disciplined Meta Ads campaign execution focused on real engagement.',
    visual: '/src/assets/images/portfolio_digital_marketing_1795662402788.jpg',
    visualAlt: 'Minimalist dark digital brand strategy tablet and campaign boards on basalt slate',
    iconName: 'trending',
    deliverables: [
      'Meta Ads campaign structure, setup, and optimization',
      'Audience research and targeting segmentation',
      'Social media content strategy and publishing rhythm',
      'Creative direction aligned with campaign objectives',
    ],
    tools: ['Meta Ads', 'Social Media Marketing', 'Content Strategy', 'Audience Research'],
  },
  {
    id: 'virtual-assistance',
    number: '04',
    title: 'Virtual Assistance',
    contactOption: 'Virtual Assistance',
    shortTag: 'Operations & Coordination',
    description:
      'Administrative support, online research, data management, content coordination, and digital business assistance.',
    extendedOverview:
      'Reclaim focus for strategic decisions with dependable, organized remote support across research, structured spreadsheets, content scheduling, and day-to-day digital administration.',
    visual: '/src/assets/images/portfolio_creative_direction_1795662403489.jpg',
    visualAlt: 'Dark minimalist studio flat-lay of precision creative and organizational tools',
    iconName: 'briefcase',
    deliverables: [
      'Structured online research and competitor briefs',
      'Clean data organization, reporting, and sheet management',
      'Content calendar coordination and asset organization',
      'Reliable ongoing administrative and inbox support',
    ],
    tools: ['Online Research', 'Data Management', 'Productivity Tools', 'Administrative Support'],
  },
  {
    id: 'web-development',
    number: '05',
    title: 'Web Development',
    contactOption: 'Web Development',
    shortTag: 'Modern Web Experiences',
    description:
      'Modern responsive websites, landing pages, portfolio websites, business websites, and web application development.',
    extendedOverview:
      'Deliver fast, responsive, SEO-ready websites engineered with clean component architecture, sharp visual hierarchy, and smooth interactive polish across desktop and mobile.',
    visual: '/src/assets/images/portfolio_web_development_1795662401869.jpg',
    visualAlt: 'Matte black laptop on dark stone showcasing a minimalist dark-mode portfolio interface',
    iconName: 'code',
    deliverables: [
      'Conversion-focused landing pages and brand websites',
      'Personal portfolios and creator showcases',
      'Responsive React, Next.js, and Tailwind CSS interfaces',
      'Performance, accessibility, and SEO foundation setup',
    ],
    tools: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS'],
  },
];
