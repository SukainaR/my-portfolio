export interface Project {
  id: string
  num: string
  partner: string
  title: string
  shortTitle: string
  oneliner: string
  description: string
  role: string[]
  stack: string[]
  type: string
  liveLink?: string
  figmaLink?: string
  videoUrl?: string
  hasVideo: boolean
  imageCount: number
}

export const projects: Project[] = [
  {
    id: 'mercedes',
    num: '01',
    partner: 'Mercedes-Benz XPlain 5.0',
    title: 'MB Smart Charging Coach',
    shortTitle: 'Smart Charging Coach',
    oneliner: 'A proactive AI assistant designed for the Mercedes-Benz smart charging ecosystem, designed in Figma and built in React, TypeScript, and Tailwind by the same hands, grounded in user research, and demonstrated live to Mercedes-Benz representatives at MediaNight 2025.',
    description: 'The MB Smart Charging Coach addresses a clearly identified gap: EV smart charging technology is capable but its user experience is fragmented and cognitively demanding for everyday drivers. Through ten qualitative user interviews, a quantitative survey, and competitor analysis of five charging platforms, key pain points were mapped and translated into two full design iterations, first integrating seamlessly into the existing Mercedes Me app, then extending it with proactive notification panels and a charging schedule view. Designs were implemented directly as React components in TypeScript and Tailwind CSS, closing the design-to-development gap within a single contributor.',
    role: ['UX/UI Lead', 'Frontend Developer', 'Cross-team Coordinator'],
    stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'OpenAI GPT', 'Chatbase', 'Figma', 'Weather API'],
    type: 'UX · Frontend · AI',
    liveLink: 'https://mb-smart-coach.vercel.app',
    hasVideo: false,
    imageCount: 2,
  },
  {
    id: 'naturebox',
    num: '02',
    partner: 'Vogue Portugal',
    title: 'NatureBox — AR Brand Experience',
    shortTitle: 'NatureBox',
    oneliner: 'An AR-powered Android experience built in partnership with Vogue Portugal, bringing the brand\'s packaging to life through nature-themed magazine covers generated in real time.',
    description: 'NatureBox transforms the physical Vogue Portugal packaging into a living AR portal. Built with Unity and Vuforia\'s image-recognition SDK, users point their Android device at the brand\'s box and the camera renders a dynamic, nature-themed magazine cover, layering botanical elements, organic textures, and environmental imagery directly onto the product in real time. The project sits at the intersection of fashion, sustainability, and interactive technology, challenging the conventional relationship between luxury packaging and digital experience.',
    role: ['AR Developer', 'Experience Designer'],
    stack: ['Unity', 'Vuforia', 'C#', 'Android', '3D Asset Integration'],
    type: 'AR · Mobile',
    hasVideo: true,
    imageCount: 6,
  },
  {
    id: 'radiohead',
    num: '03',
    partner: 'Ponder Entertainments',
    title: 'Radiohead — Immersive Political Installation',
    shortTitle: 'Radiohead',
    oneliner: 'A two-part political installation tracing life under Salazar\'s regime through surrealist radio-headed figures projected onto a custom book-shaped stage, with a gestural frequency-tuning interactive prelude.',
    description: 'Radiohead is a two-part immersive installation combining gesture-based interactive technology and multi-projector spatial mapping. The experience opens with audiences using hand movements, tracked by a motion sensor and processed through a custom Python script in Unity, to search for and match radio frequencies. The main installation maps surrealist figures with radio heads onto a book-shaped backdrop and hexagonal foreground cube simultaneously, the book carrying the narrative of one woman\'s life under Salazar\'s Estado Novo, the cube displaying each character\'s frequency compliance in real time. The piece builds to the Carnation Revolution of April 25, 1974.',
    role: ['Blender Artist', 'After Effects Compositor', 'UI Designer', 'Motion Sensor Setup'],
    stack: ['Blender', 'After Effects', 'Python', 'Unity', 'Motion Sensor', 'Multi-Projector Array'],
    type: 'Installation · Art',
    hasVideo: true,
    videoUrl: 'https://drive.google.com/file/d/1seo2uoY_6SQkT47zHNiAoc0RlvoESCCj/view?usp=drive_link',
    imageCount: 9,
  },
  {
    id: 'universe',
    num: '04',
    partner: 'Cosmog Studio · IADE',
    title: 'UniVerse — VR Puzzle Game',
    shortTitle: 'UniVerse',
    oneliner: 'A VR-compatible first-person puzzle game set in a surreal reimagining of IADE university, players collect badges hidden across six themed rooms to escape.',
    description: 'UniVerse transforms familiar university spaces into six surreal themed environments; a hotel lobby, restaurant, supermarket, Tuna music room, IADE room, and final maze. Players navigate the space guided by a mascot NPC, solving cryptic clues to find hidden badges drawn from Portuguese academic tradition. Built with 15+ custom C# scripts covering trigger systems, animation timelines, inventory management, and VR controller interactions. The full lighting and post-processing pipeline uses distinct vignette, bloom, temperature, and color profiles per environment to guide player attention and set emotional tone.',
    role: ['3D Artist', 'Environment Designer', 'Unity Developer', 'VR Developer', 'Post-Processing & Lighting'],
    stack: ['Unity', 'C#', 'Blender', 'VR', 'Post Processing', 'Spatial Audio'],
    type: 'VR · Game Dev',
    hasVideo: false,
    imageCount: 10,
  },
  {
    id: 'archilands',
    num: '05',
    partner: 'Team Supera · IADE',
    title: 'ArchiLands — Interactive Web Experience',
    shortTitle: 'ArchiLands',
    oneliner: 'An interactive web experience transforming Lisbon\'s architectural landmarks into a gamified digital island; users explore, learn, and collect illustrated postcards as rewards.',
    description: 'ArchiLands places Lisbon\'s landmarks on a gamified digital island where a pigeon character guides users through each location. Historical content sourced from Arquivo.pt is served through a custom ASP.NET REST API connected to a MySQL relational database across four tables; Landmarks, Postcards, Map, and Album. Every fact, postcard reward, and map element the user encounters passes through the API and database architecture built entirely for this project. The public-facing landing page was also designed and coded as a complete frontend.',
    role: ['Backend Developer', 'Frontend Developer', 'Asset Artist'],
    stack: ['ASP.NET', 'C#', 'MySQL', 'Entity Framework', 'Unity', 'Unity WebRequest'],
    type: 'Full Stack · Game',
    hasVideo: false,
    imageCount: 9,
  },
  {
    id: 'studygarden',
    num: '06',
    partner: 'HDM Stuttgart',
    title: 'Study Garden — Productivity Web App',
    shortTitle: 'Study Garden',
    oneliner: 'A gamified Pomodoro study app where a virtual garden grows in real time as users complete focus sessions, live in production.',
    description: 'Study Garden uses a virtual garden as a real-time data visualization of productivity. The garden at 0% is sparse and minimal. At 50% flowers appear. At 100% it is lush and full. This visual feedback loop; open app, see garden state, feel motivated to grow it further, is a behavioral design mechanism that works because it is emotionally legible rather than numerical. Built with Vue.js on the frontend, Express.js and MongoDB on the backend, and deployed via Docker Compose as a fully live production application.',
    role: ['Frontend Developer', 'Backend Developer', 'Deployment'],
    stack: ['Vue.js', 'Express.js', 'MongoDB', 'Docker Compose', 'OAuth2'],
    type: 'Full Stack · Live',
    hasVideo: false,
    imageCount: 3,
  },
  {
    id: 'truthtracer',
    num: '07',
    partner: 'Diário de Notícias',
    title: 'Truth Tracer — Fact-Checking Platform',
    shortTitle: 'Truth Tracer',
    oneliner: 'A civic fact-checking platform built in partnership with Portugal\'s oldest national newspaper, 20+ screens across web and mobile within a TRUE / FALSE / IMPRECISE verdict color system.',
    description: 'Truth Tracer gives users the ability to search, browse by category, and read fact-checked articles returned with a clear verdict; TRUE in green, FALSE in red, IMPRECISE in black. The social layer adds friends, named folder collections, and browsing history, transforming the platform from a simple lookup tool into a media literacy community. Designed across 20+ screens for both desktop and mobile within an established design system built on the Onest typeface and a blue-primary palette representing honesty and journalistic reliability.',
    role: ['UI Screen Designer'],
    stack: ['Figma', 'UI Design', 'Mobile', 'Desktop', 'Design Systems'],
    type: 'UX Design',
    figmaLink: 'https://www.figma.com/proto/sATL8hmRmrtHK7s50Mb6dv/Truth-Tracer?node-id=325-1170&starting-point-node-id=285%3A78&scaling=scale-down-width&content-scaling=fixed&t=sd7CWoJ23lal0xZA-1',
    hasVideo: false,
    imageCount: 4,
  },
]