import { SiteContent } from '../types';

/** The CV PDF in public/. Every "Resume" / "Download CV" button links here. */
export const CV_URL = '/Gorkem_Ucar_CV.pdf';

// English is the source of truth and mirrors Gorkem_Ucar_CV.pdf: keep dates, levels and claims in sync with it.
// Italian text lives in portfolioData.it.ts and overrides these fields by id.

export const contentEn: SiteContent = {
  personalInfo: {
    name: 'Görkem Uçar',
    email: 'gorkem.ucar74@gmail.com',
    phone: '+39 334 150 6249',
    location: 'Turin, Italy',
    socialLinks: {
      github: 'https://github.com/Gorkem97',
      itchio: 'https://gorkemucar.itch.io',
      linkedin: 'https://www.linkedin.com/in/gorkemucar1/',
    },
  },

  highlights: [
    { value: 'CookLab', label: 'Unity 6 client project for Turnike, in development', href: '#works' },
    { value: 'Erasmus+', label: 'EU-funded VR app, 2-developer team', href: '#works' },
    { value: 'Google Play', label: 'Published educational game', href: '#works' },
    { value: '30/30', label: 'Algorithms & Data Structures, PoliTo', href: '#experience' },
  ],

  projects: [
    {
      id: 'cooklab',
      title: 'CookLab',
      categoryLabel: '3D kitchen planner · client project for Turnike',
      subtitle: 'A cross-platform (WebGL & desktop) planner for designing industrial kitchens in 2D and 3D, built for Turnike Industrial Kitchen Equipment',
      longDescription:
        'CookLab lets a user draw a kitchen room and furnish it from an equipment and countertop catalog. Walls are generated as meshes from the room outline, with doors, windows and columns, on a dynamic grid; the camera switches between a 2D plan and a 3D view. Each piece of equipment follows placement rules (floor, wall, countertop, ceiling); placement checks for collisions and smart-snaps to nearby walls and equipment, Figma-style. The code is organised in layers, with undo/redo and JSON save/load. Quality tiers for PC, WebGL and mobile and a runtime performance monitor keep it running smoothly in the browser. I use AI coding tools (Claude Code, Antigravity) to speed up development; the architecture, review and integration are mine.',
      coverImage: '/images/cooklab.webp',
      videos: ['/videos/cooklab/kitchen.mp4'],
      role: 'Unity developer · client project',
      techStack: ['Unity 6', 'C#', 'URP', 'WebGL'],
      year: 'Nov 2026 – Present',
      metrics: { label: 'Platforms', value: 'WebGL & desktop' },
      links: { demoUrl: '/cooklab-app/' },
      features: [
        'Room editor: procedural wall meshes with doors, windows and columns, and a dynamic grid.',
        '2D plan ↔ 3D camera switching.',
        'Equipment & countertop catalog with placement rules, collision checks and Figma-style smart snapping.',
        'Undo/redo and JSON save/load.',
      ],
      technicalHighlights: [
        'Layered C# architecture: core logic kept separate from Unity scene and UI code.',
        'PC / WebGL / mobile quality tiers and a runtime performance monitor.',
        'AI coding tools (Claude Code, Antigravity) used for speed; architecture, review and integration owned by me.',
      ],
    },
    {
      id: 'vr-spatial-experience',
      title: 'Digital Bridges Over the Gender Gap',
      categoryLabel: 'Erasmus+ VR application',
      subtitle: 'An educational VR application about women in science, built for an EU-funded Erasmus+ project',
      longDescription:
        'Built for the Erasmus+ project "Digital Bridges Over the Gender Gap", this VR application lets users explore the stories and achievements of pioneering women scientists and the obstacles they faced. We were a team of two developers; I owned environment and interaction design: building the immersive 3D spaces the experience takes place in and how users interact with them. I presented the project in Quarteira, Portugal.',
      role: 'Environment & interaction design · 2-developer team',
      videos: ['/videos/vr.mp4'],
      techStack: ['Unity', 'C#', 'XR', 'Blender'],
      year: 'Oct 2025 – Mar 2026',
      metrics: { label: 'Funding', value: 'EU Erasmus+' },
      links: {
        articleUrl: 'https://epale.ec.europa.eu/en/blog/digital-bridges-over-gender-gap-coming-end',
        articleLabel: 'Project article on EPALE (European Commission)',
      },
      features: [
        'Interactive 3D environments presenting the stories of pioneering women scientists.',
        'Designed and built the environments and interactions in a 2-developer team.',
        'Presented the project in Quarteira, Portugal.',
      ],
      technicalHighlights: [],
    },
    {
      id: 'greenmate-eco-game',
      title: 'myGreenMate',
      categoryLabel: 'Educational mobile game · published',
      subtitle: 'An educational game teaching children environmental awareness',
      longDescription:
        'myGreenMate teaches children environmental awareness and sustainability. I designed, developed and published it on Google Play, then ported it to PC, where it is playable on itch.io. The game was designed to work in tandem with a physical companion board game.',
      role: 'Design & development',
      videos: ['/videos/greenkids/greenkids_1.mp4', '/videos/greenkids/greenkids_2.mp4'],
      techStack: ['Unity', 'C#', 'Android', 'PC'],
      year: '2022',
      metrics: { label: 'Platforms', value: 'Google Play · PC' },
      links: {
        itchio: 'https://gorkemucar.itch.io/greenmate',
        github: 'https://github.com/Gorkem97/GreenKids',
      },
      features: [
        'Teaches children environmental awareness and sustainability through play.',
        'Designed to be played alongside a physical companion board game.',
        'Published on Google Play; PC version playable on itch.io.',
      ],
      technicalHighlights: [],
    },
    {
      id: 'game-jam-series',
      title: 'Game Jams',
      categoryLabel: 'Boğaziçi Game Jam · Mağara Jam',
      subtitle: 'Playable prototypes built under tight deadlines',
      longDescription:
        'Game jams are where I learned to scope ruthlessly and ship. At Boğaziçi Game Jam I built Saving the Password and Smoking Until the End in 3-person teams. At Mağara Jam I built InnerBleed, an FPS prototype with light strategy elements.',
      role: '3-person teams at Boğaziçi Game Jam',
      videos: ['/videos/jam/trapped.mp4', '/videos/jam/smoke.mp4', '/videos/jam/jam_gameplay.mp4'],
      techStack: ['Unity', 'C#'],
      year: '2022 – Present',
      metrics: { label: 'Jams', value: 'Boğaziçi · Mağara' },
      links: {},
      features: [
        'Saving the Password (Boğaziçi Game Jam, 3-person team).',
        'Smoking Until the End (Boğaziçi Game Jam, 3-person team).',
        'InnerBleed (Mağara Jam): an FPS prototype with light strategy elements.',
      ],
      technicalHighlights: [],
    },
    {
      id: 'ww2-military-management',
      title: 'WW2 Management Game',
      categoryLabel: 'Skill demo · unreleased',
      subtitle: 'A solo WW2 military management game focused on character animation and atmosphere',
      longDescription:
        'A personal WW2 military management game I work on alongside my other projects. It is my playground for character animation (inverse kinematics for carrying and handling objects), state-machine-driven unit behaviour and atmospheric lighting and post-processing.',
      role: 'Solo skill demo',
      videos: ['/videos/assign.mp4', '/videos/carry.mp4'],
      techStack: ['Unity', 'C#', 'Inverse Kinematics', 'Post-processing'],
      year: 'In development',
      links: {},
      features: [
        'Inverse kinematics for natural carrying and object-handling animations.',
        'Unit assignment and behaviour driven by state machines.',
        'Atmospheric lighting and post-processing.',
      ],
      technicalHighlights: [],
    },
  ],

  timeline: [
    {
      id: 'cooklab',
      period: 'Nov 2026 – Present',
      title: 'Unity Developer',
      organization: 'CookLab · Turnike Industrial Kitchen Equipment (client project)',
      type: 'work',
      description:
        'Building a cross-platform (WebGL & desktop) 3D kitchen planner in Unity 6: room editor, equipment and countertop catalog with placement rules, undo/redo and JSON save/load.',
    },
    {
      id: 'erasmus-vr',
      period: 'Oct 2025 – Mar 2026',
      title: 'VR Developer',
      organization: 'Erasmus+ project “Digital Bridges Over the Gender Gap”',
      type: 'work',
      description:
        'Co-developed an educational VR application in a 2-developer team; owned environment and interaction design, building the immersive 3D spaces users explore. Presented the project in Quarteira, Portugal.',
    },
    {
      id: 'aiesec',
      period: 'Sep 2024 – Jan 2025',
      title: 'Outgoing Global Volunteer Member',
      organization: 'AIESEC in Torino',
      type: 'work',
      description:
        'Ran one-on-one advising sessions and presentations to recruit students into exchange programs; co-organized on-campus promotional events.',
    },
    {
      id: 'gencbizz',
      period: 'Oct 2021 – Jun 2022',
      title: 'Co-founder, student startup',
      organization: 'GençBizz High School Entrepreneurship Program',
      type: 'work',
      description:
        'Co-founded and ran a student startup end-to-end (product, production, legal setup, team); pitched to investors and sold early equity. Reached the program finals and earned the Entrepreneurial Skills Pass (ESP).',
    },
    {
      id: 'polito',
      period: 'Sep 2024 – Expected 2027',
      title: 'B.Sc. in Computer Engineering',
      organization: 'Politecnico di Torino',
      type: 'education',
      description: 'Relevant coursework: Algorithms & Data Structures (30/30), Object-Oriented Programming (Java), Computer Networks.',
    },
    {
      id: 'game-academy',
      period: '2021',
      title: 'Hypercasual Game Development Program',
      organization: 'Game Academy, İzmir',
      type: 'education',
      description: 'Where I started with Unity: building hypercasual prototypes focused on core loops and game feel.',
    },
    {
      id: 'high-school',
      period: 'Sep 2019 – Jun 2023',
      title: 'Science High School',
      organization: 'Buca İnci Özer Tırnaklı Science High School, İzmir',
      type: 'education',
      description: 'Admitted with a top 0.2% score in the national entrance exam (LGS).',
    },
  ],

  recognitions: [
    { id: 'icyss', name: 'ICYSS (International Conference of Young Social Scientists)', role: 'Awards for presenting myGreenMate', year: '' },
    { id: 'esp', name: 'JA Europe / GençBizz', role: 'Entrepreneurial Skills Pass (ESP)', year: '2022' },
  ],

  skills: [
    { id: 'programming', name: 'Programming', items: 'C#, Java, C, Python (basic)' },
    { id: 'tools', name: 'Tools', items: 'Unity, Git / GitHub / GitLab, Docker (basic), Visual Studio' },
    { id: 'art', name: '3D / Art', items: 'Blender, Aseprite, Krita, Affinity Designer' },
    { id: 'ai', name: 'AI tools', items: 'Claude Code, Antigravity / Gemini' },
    { id: 'languages', name: 'Languages', items: 'Turkish (native), English (C1), Italian (A2)' },
  ],
};
