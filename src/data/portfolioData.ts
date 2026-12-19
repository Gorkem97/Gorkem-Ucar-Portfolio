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
    { value: 'CookLab', label: 'Unity 6 client project, in development', href: '#works' },
    { value: 'Erasmus+', label: 'EU-funded VR app, 2-developer team', href: '#works' },
    { value: 'Google Play', label: 'Published educational game', href: '#works' },
    { value: '30/30', label: 'Algorithms & Data Structures, PoliTo', href: '#experience' },
  ],

  projects: [
    {
      id: 'cooklab',
      title: 'CookLab',
      categoryLabel: '3D industrial kitchen planner · client project',
      subtitle: 'A cross-platform (WebGL & desktop) planner for designing professional kitchens in 2D and 3D',
      longDescription:
        'CookLab lets a user draw a kitchen room, furnish it from an equipment catalog and export the result for production. Walls are procedurally generated meshes with mitered corners, doors, windows and columns; the camera switches between a 2D plan and a 3D orbit view on a dynamic grid. Equipment follows mount-type placement rules (floor, wall, countertop, ceiling) with collision validation and Figma-style smart snapping. The code is split into layered assemblies (a pure C# domain, application, infrastructure and presentation) with command-pattern undo/redo, JSON save/load and unit tests. I use AI coding agents (Claude Code, Antigravity) to speed up development; the architecture, code review and integration are mine.',
      coverImage: '/images/cooklab.webp',
      role: 'Unity developer · client project',
      techStack: ['Unity 6', 'C#', 'URP', 'WebGL', 'NUnit', 'DXF / GLB export'],
      year: '2026 – Present',
      metrics: { label: 'Platforms', value: 'WebGL & desktop' },
      links: {},
      features: [
        'Room editor with procedurally generated wall meshes (mitered corners, doors/windows, columns) and a dynamic grid.',
        '2D plan ↔ 3D orbit camera switching.',
        'Equipment catalog with mount-type placement rules (floor, wall, countertop, ceiling), collision validation and Figma-style smart snapping.',
        'Exporters for CSV, DXF (2D CAD) and GLB (3D), written in pure C#.',
      ],
      technicalHighlights: [
        'Layered assemblies (pure C# domain, application, infrastructure, presentation) with command-pattern undo/redo, JSON save/load and NUnit tests.',
        'PC / WebGL / mobile quality tiers and a runtime performance monitor.',
        'AI coding agents (Claude Code, Antigravity) used for speed; architecture, code review and integration owned by me.',
      ],
    },
    {
      id: 'vr-spatial-experience',
      title: 'Digital Bridges Over the Gender Gap',
      categoryLabel: 'Erasmus+ VR application',
      subtitle: 'An educational VR application about women in science, built for an EU-funded Erasmus+ project',
      longDescription:
        'Built for the Erasmus+ project "Digital Bridges Over the Gender Gap", this VR application lets users explore the stories and achievements of pioneering women scientists and the obstacles they faced. We were a team of two developers; my responsibility was environment design: building the immersive, interactive 3D spaces the experience takes place in.',
      role: 'Environment design · 2-developer team',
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
        'Designed and built the environments in a 2-developer team.',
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
      year: 'Published',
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
      title: 'Game Jams & Prototypes',
      categoryLabel: 'Boğaziçi Game Jam and others',
      subtitle: '3 game jams in 3-person teams, 2 playable prototypes, plus solo prototypes',
      longDescription:
        'Game jams are where I learned to scope ruthlessly and ship. I took part in 3 jams, including Boğaziçi Game Jam, each time in a 3-person team, and we delivered 2 playable prototypes: Saving the Password and a co-op platformer concept. Outside jams I build small prototypes to practise specific systems, such as InnerBleed, a 2D action prototype focused on combat feel.',
      role: '3-person jam teams; InnerBleed solo',
      videos: ['/videos/jam/trapped.mp4', '/videos/jam/smoke.mp4', '/videos/jam/jam_gameplay.mp4'],
      techStack: ['Unity', 'C#', 'ShaderLab', 'Aseprite'],
      year: '2022 – Present',
      metrics: { label: 'Jams', value: '3 jams · 2 prototypes' },
      links: {},
      features: [
        'Saving the Password: playable game-jam prototype built in a 3-person team.',
        'Concept co-op platformer: playable game-jam prototype built in a 3-person team.',
        'InnerBleed: 2D action prototype with a 3-hit combo system, timed parry/block, i-frame dodge and gamepad support.',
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
      period: '2026 – Present',
      title: 'Unity Developer',
      organization: 'CookLab (client project)',
      type: 'work',
      description:
        'Building a cross-platform (WebGL & desktop) 3D industrial kitchen planner in Unity 6 for a real client: room editor, equipment catalog with placement rules, and CSV/DXF/GLB export.',
    },
    {
      id: 'erasmus-vr',
      period: 'Oct 2025 – Mar 2026',
      title: 'VR Developer',
      organization: 'Erasmus+ project “Digital Bridges Over the Gender Gap”',
      type: 'work',
      description:
        'Co-developed an educational VR application in a 2-developer team; owned environment design, building the immersive, interactive 3D spaces users explore.',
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
      period: 'Apr 2021 – Apr 2022',
      title: 'Hypercasual Game Development Program',
      organization: 'Game Academy, İzmir',
      type: 'education',
      description: 'Where I started with Unity: rapid prototyping of hypercasual games, C# scripting and short team sprints.',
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
    { id: 'icyss', name: 'ICYSS', role: 'Presentation Award', year: '2021' },
    { id: 'esp', name: 'JA Europe / GençBizz', role: 'Entrepreneurial Skills Pass (ESP)', year: '2022' },
    { id: 'orchestra', name: 'Buca Municipality', role: 'Orchestra Concert Award', year: '' },
  ],

  skills: [
    { id: 'engine', name: 'Game / Engine', items: 'Unity (URP, UI Toolkit, Input System, XR), procedural meshes, GPU instancing, physics-based gameplay' },
    { id: 'programming', name: 'Programming', items: 'C# (primary), Java, C, Python (basic)' },
    { id: 'engineering', name: 'Engineering', items: 'OOP, layered architecture, design patterns (Command, Strategy), unit testing (NUnit)' },
    { id: 'tools', name: 'Tools', items: 'Git, GitHub, GitLab, Docker (basic), Visual Studio, Rider, Claude Code, Antigravity' },
    { id: 'art', name: '3D / Art', items: 'Blender, Aseprite, Krita, Affinity Designer' },
    { id: 'languages', name: 'Languages', items: 'Turkish (native), English (C1), Italian (A2)' },
  ],
};
