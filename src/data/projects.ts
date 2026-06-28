export interface Project {
  id: number
  partner: string
  title: string
  description: string
  stack: string[]
  type: string
  role: string[]
  link?: string
}

export const projects: Project[] = [
  {
    id: 1,
    partner: 'Mercedes-Benz XPlain 5.0',
    title: 'MB Smart Charging Coach',
    description:
      'A proactive AI assistant designed for the Mercedes-Benz smart charging ecosystem — designed in Figma and built in React, TypeScript, and Tailwind by the same hands, grounded in user research, and demonstrated live to Mercedes-Benz representatives at MediaNight 2025.',
    stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'OpenAI GPT', 'Figma', 'Chatbase'],
    type: 'UX · Frontend · AI',
    role: ['UX/UI Lead', 'Frontend Developer', 'Cross-team Coordinator'],
    link: 'https://mb-smart-coach.vercel.app',
  },
  {
    id: 2,
    partner: 'Vogue Portugal',
    title: 'NatureBox — AR Brand Experience',
    description:
      'An AR-powered Android experience built in partnership with Vogue Portugal — bringing the brand\'s packaging to life through nature-themed magazine covers generated in real time using Vuforia image-recognition SDK.',
    stack: ['Unity', 'Vuforia', 'C#', 'Android', '3D Asset Integration'],
    type: 'AR · Mobile',
    role: ['AR Developer', 'Experience Designer'],
  },
  {
    id: 3,
    partner: 'Ponder Entertainments',
    title: 'Radiohead — Immersive Political Installation',
    description:
      'A two-part political installation — a gestural frequency-tuning interactive prelude and a dual-surface projection mapping piece mapping surrealist radio-headed figure animations onto a custom book-shaped stage backdrop, tracing life under Salazar\'s regime through the Carnation Revolution of 1974.',
    stack: ['Blender', 'After Effects', 'Python', 'Unity', 'Motion Sensor'],
    type: 'Installation · Art',
    role: ['Blender Artist', 'AE Compositor', 'UI Designer'],
  },
  {
    id: 4,
    partner: 'Cosmog Studio · IADE',
    title: 'UniVerse — VR Puzzle Game',
    description:
      'A VR-compatible first-person puzzle game set in a surreal reimagining of IADE university — responsible for 3D modeling, complete environment texturing, Unity C# scripting for core interaction and narrative systems, the full lighting and post-processing pipeline, and the promotional video.',
    stack: ['Unity', 'C#', 'Blender', 'VR', 'Post Processing'],
    type: 'VR · Game Dev',
    role: ['3D Artist', 'Unity Developer', 'VR Developer'],
  },
  {
    id: 5,
    partner: 'Team Supera · IADE',
    title: 'ArchiLands — Interactive Web Experience',
    description:
      'An interactive web experience transforming Lisbon\'s architectural landmarks into a gamified digital island — responsible for the complete technical backbone: ASP.NET API, MySQL database, public-facing landing page, and visual assets.',
    stack: ['ASP.NET', 'C#', 'MySQL', 'Unity', 'Entity Framework'],
    type: 'Full Stack · Game',
    role: ['Backend Developer', 'Frontend Developer', 'Asset Artist'],
  },
  {
    id: 6,
    partner: 'HDM Stuttgart',
    title: 'Study Garden — Productivity Web App',
    description:
      'A gamified Pomodoro study app where a virtual garden grows in real time as users complete focus sessions — built with Vue.js, Express.js, and MongoDB, with full Docker deployment. Live in production.',
    stack: ['Vue.js', 'Express.js', 'MongoDB', 'Docker', 'OAuth2'],
    type: 'Full Stack · Live',
    role: ['Frontend Developer', 'Backend Developer', 'Deployment'],
  },
  {
    id: 7,
    partner: 'Diário de Notícias',
    title: 'Truth Tracer — Fact-Checking Platform',
    description:
      'A civic fact-checking platform built in partnership with Portugal\'s oldest national newspaper — responsible for designing the complete screen UI across web and mobile in Figma, covering 20+ screens within a TRUE / FALSE / IMPRECISE verdict color system.',
    stack: ['Figma', 'UI Design', 'Mobile', 'Desktop'],
    type: 'UX Design',
    role: ['UI Screen Designer'],
  },
]