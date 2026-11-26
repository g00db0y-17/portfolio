export type ProjectCategory =
  | 'All Projects'
  | 'AI Projects'
  | 'Video Editing'
  | 'Digital Marketing'
  | 'Web Development'
  | 'Creative Projects';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All Projects'>;
  isDemo: boolean;
  featured: boolean;
  shortDescription: string;
  overview: string;
  scope: string[];
  tools: string[];
  thumbnail: string;
  thumbnailAlt: string;
  aspect: 'wide' | 'standard';
  serviceContactName:
    | 'AI Solutions'
    | 'Video Editing'
    | 'Digital Marketing'
    | 'Virtual Assistance'
    | 'Web Development';
}

export const PORTFOLIO_CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'AI Projects',
  'Video Editing',
  'Digital Marketing',
  'Web Development',
  'Creative Projects',
];

/**
 * Demo Showcase Projects.
 * Replace entries in this array with your completed real client & personal projects,
 * setting `isDemo: false` and supplying actual project thumbnails and descriptions.
 */
export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'demo-ai-content-pipeline',
    title: 'Modular AI Content & Research Pipeline',
    category: 'AI Projects',
    isDemo: true,
    featured: true,
    shortDescription:
      'Concept showcase demonstrating a multi-stage AI research, drafting, and task routing workflow for solo creators and small teams.',
    overview:
      'This demo showcase illustrates how modern LLM tools and automation platforms can be chained together to organize research notes, draft structured outlines, and coordinate weekly publishing tasks without losing human editorial control.',
    scope: [
      'Structured prompt templates for consistent tone and formatting',
      'Automated intake-to-brief organization across workspace tools',
      'Human-in-the-loop review checkpoints prior to publishing',
    ],
    tools: ['ChatGPT', 'Gemini', 'AI Workflow Tools', 'Automation Platforms'],
    thumbnail: '/src/assets/images/portfolio_ai_workflow_1795662399447.jpg',
    thumbnailAlt: 'Demo showcase visual of an AI workflow node architecture on obsidian glass',
    aspect: 'wide',
    serviceContactName: 'AI Solutions',
  },
  {
    id: 'demo-cinematic-brand-reel',
    title: 'Nocturne — Cinematic Brand Reel Concept',
    category: 'Video Editing',
    isDemo: true,
    featured: false,
    shortDescription:
      'Demo video editing concept highlighting rhythmic pacing, atmospheric color grading, and minimalist kinetic typography.',
    overview:
      'A demonstration of editorial storytelling structure designed for promotional brand reels and short-form social campaigns — balancing deliberate visual rhythm, clean audio layering, and crisp motion titles.',
    scope: [
      'Narrative cut assembly and beat-synced pacing',
      'Atmospheric color grading and contrast balancing',
      'Clean title cards and social aspect-ratio delivery',
    ],
    tools: ['Adobe Premiere Pro', 'After Effects', 'CapCut', 'Motion Graphics'],
    thumbnail: '/src/assets/images/portfolio_video_editing_1795662401296.jpg',
    thumbnailAlt: 'Demo showcase visual of a dark video editing and color grading suite',
    aspect: 'standard',
    serviceContactName: 'Video Editing',
  },
  {
    id: 'demo-meta-growth-blueprint',
    title: 'Full-Funnel Social & Meta Ads Framework',
    category: 'Digital Marketing',
    isDemo: true,
    featured: false,
    shortDescription:
      'Demo campaign framework covering audience segmentation, creative testing angles, and structured social content planning.',
    overview:
      'An example campaign architecture illustrating how audience research, ad creative variations, and cohesive organic content pillars align inside a disciplined Meta Ads launch workflow.',
    scope: [
      'Audience persona mapping and interest-layer research',
      'Multi-angle ad creative brief and hook testing matrix',
      'Weekly content calendar structure and engagement tracking',
    ],
    tools: ['Meta Ads', 'Social Media Marketing', 'Content Strategy', 'Audience Research'],
    thumbnail: '/src/assets/images/portfolio_digital_marketing_1795662402788.jpg',
    thumbnailAlt: 'Demo showcase visual of a minimalist dark digital marketing campaign table',
    aspect: 'standard',
    serviceContactName: 'Digital Marketing',
  },
  {
    id: 'demo-editorial-web-architecture',
    title: 'Architectural Dark-Mode Studio Web Concept',
    category: 'Web Development',
    isDemo: true,
    featured: true,
    shortDescription:
      'Responsive portfolio and landing page showcase engineered with React, Next.js patterns, Tailwind CSS, and smooth editorial motion.',
    overview:
      'A frontend showcase demonstrating modern responsive layouts, disciplined typographic hierarchy, accessible keyboard navigation, and smooth compositor-optimized motion tailored for digital creators and studios.',
    scope: [
      'Component-driven responsive layout for desktop, tablet, and mobile',
      'High-contrast typography and intentional dark surface hierarchy',
      'SEO metadata, structured data, and validated interactive inquiry flows',
    ],
    tools: ['React', 'Next.js', 'Tailwind CSS', 'JavaScript', 'HTML', 'CSS'],
    thumbnail: '/src/assets/images/portfolio_web_development_1795662401869.jpg',
    thumbnailAlt: 'Demo showcase visual of a sleek dark-mode portfolio website on a matte black laptop',
    aspect: 'wide',
    serviceContactName: 'Web Development',
  },
  {
    id: 'demo-creative-production-system',
    title: 'Integrated Creator Production & Ops Kit',
    category: 'Creative Projects',
    isDemo: true,
    featured: false,
    shortDescription:
      'Multidisciplinary demo uniting visual creative direction, asset organization, and virtual assistance workflows for digital creators.',
    overview:
      'A showcase combining creative visual direction with practical back-office organization — designed to help creators move smoothly from concept planning and research to polished media publishing.',
    scope: [
      'Unified creative brief and visual direction guidelines',
      'Structured media library naming and delivery coordination',
      'Ongoing research and content publishing checklist system',
    ],
    tools: ['Productivity Tools', 'Online Research', 'Data Management', 'Motion Graphics'],
    thumbnail: '/src/assets/images/portfolio_creative_direction_1795662403489.jpg',
    thumbnailAlt: 'Demo showcase visual of cinema lens, dark stylus, and obsidian blocks in studio light',
    aspect: 'standard',
    serviceContactName: 'Virtual Assistance',
  },
];
