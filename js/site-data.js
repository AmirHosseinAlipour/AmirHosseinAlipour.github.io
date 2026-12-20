/**
 * Central content and configuration for AmirHossein Alipour's portfolio.
 *
 * Update links, screenshots, WebGL build paths, and contact form endpoint here
 * without editing HTML or application logic.
 *
 * - Cover images: drop an image in assets/games/<slug>/cover.webp (or .png)
 *   and set `coverImage` to that relative path. When empty, the site renders
 *   custom SVG key art tailored to each game.
 * - WebGL builds: export Unity WebGL into games/<slug>/ and set
 *   `webglUrl: "games/<slug>/index.html"`.
 * - External stores: add your exact `itchUrl`, `myketUrl`, or `videoUrl`.
 *   Buttons appear automatically only when a URL is non-empty.
 */

window.SITE_DATA = {
  // Optional: paste your Formspree (https://formspree.io/f/xxxxxx) or Web3Forms
  // endpoint here. While empty, the contact form validates + runs anti-spam
  // checks and opens a pre-filled email draft cleanly via mailto:.
  contactEndpoint: "",

  profile: {
    email: "amirhosseinalipoor3223@gmail.com",
    phone: "+98 910 548 7937",
    phoneHref: "tel:+989105487937",
    resumePdf: "Resume.pdf",
    photo: "photo.png",
    github: "https://github.com/AmirHosseinAlipour",
    linkedin: "https://www.linkedin.com/in/amir-hossein-alipour-659340369/",
    // Add your exact itch.io profile URL here when ready (e.g. "https://amirhosseinalipour.itch.io")
    itch: ""
  },

  copy: {
    pageTitle: "AmirHossein Alipour — Unity 2D Developer",
    metaDescription:
      "Portfolio of AmirHossein Alipour, Computer Engineering student at Shahid Beheshti University, Teaching Assistant, and Unity 2D gameplay developer.",
    skipLink: "Skip to content",
    brandName: "AmirHossein Alipour",
    nav: {
      games: "Games",
      about: "About",
      experience: "Experience",
      skills: "Skills",
      resume: "Resume",
      contact: "Contact"
    },
    hero: {
      role: "Unity 2D developer and computer engineering student",
      name: "AmirHossein Alipour",
      pitch:
        "I build responsive 2D gameplay systems in Unity and C#, from enemy possession and boss encounters to rapid game-jam and event builds. I also teach core programming and data structures at Shahid Beheshti University.",
      ctaPrimary: "Explore games",
      ctaSecondary: "Download resume PDF",
      location: "Tehran, Iran",
      availability: "Open to Unity developer roles and team collaborations",
      canvasTitle: "Playable feel sketch",
      canvasCaption: "Move with A/D or arrows, jump with Space or W. Tap on touch devices.",
      canvasReset: "Reset",
      canvasPause: "Pause",
      canvasResume: "Resume",
      canvasAria: "Interactive 2D platformer sketch demonstrating coyote time, jump buffering, and variable jump height"
    },
    games: {
      heading: "Selected games and case studies",
      intro:
        "Shipped prototypes, game-jam entries, and university projects. Select any title to inspect my role, core mechanics, technical challenges, and available builds.",
      filterLabel: "Filter projects",
      filters: {
        all: "All",
        unity: "Unity",
        jam: "Game jam",
        academic: "Coursework"
      },
      featuredBadge: "Featured build",
      activeSkillPrefix: "Showing projects using",
      clearSkillFilter: "Clear filter",
      emptyFilter: "No projects match this filter yet.",
      openCaseStudy: "Open case study",
      actions: {
        playWebgl: "Play in browser",
        playItch: "Play on itch.io",
        github: "GitHub",
        itch: "itch.io",
        myket: "Myket",
        video: "Demo video"
      },
      webglOnItchNote: "WebGL build is hosted on itch.io.",
      modal: {
        close: "Close",
        role: "Role and team",
        tools: "Tools and languages",
        mechanic: "Key mechanic and problem solved",
        challenge: "Technical challenge and solution",
        links: "Builds and source",
        playableTitle: "In-browser WebGL build",
        fullscreen: "Fullscreen",
        exitWebgl: "Back to summary",
        webglTip: "If the game does not respond to keyboard input, click once inside the frame to focus it.",
        highlights: "What I built",
        webglOnItchNote: "The playable WebGL build for this game is hosted on itch.io.",
        noBuildNote: "Playable WebGL embed is not uploaded yet; source code is available via GitHub."
      }
    },
    about: {
      heading: "About",
      paragraphs: [
        "I study Computer Engineering at Shahid Beheshti University (transferred from Ferdowsi University of Mashhad, holding a 19.00/20.00 GPA across both institutions). Alongside coursework, I serve as a Teaching Assistant for Introduction to Programming, Advanced Programming, and Data Structures.",
        "My main craft sits where gameplay feel meets clean object-oriented code. I enjoy turning rough concepts into tight, playable 2D builds with small teams — designing state-driven enemies, tactile platforming, and maintainable C# systems that stay readable under tight jam deadlines."
      ],
      facts: [
        { label: "University", value: "Shahid Beheshti University" },
        { label: "GPA", value: "19.00 / 20.00" },
        { label: "Teaching", value: "Since Sep 2025 (3 core courses)" },
        { label: "Languages", value: "Persian (Native), English (Intermediate)" }
      ]
    },
    experience: {
      heading: "Experience and education",
      intro:
        "Academic standing and over a year of hands-on mentoring in foundational CS courses.",
      teachingHeading: "Teaching assistantships",
      educationHeading: "Education"
    },
    skills: {
      heading: "Skills tied to shipped work",
      intro:
        "No arbitrary percentage bars. Select any skill to highlight the projects or teaching roles where I actually used it.",
      usedInPrefix: "Used in:",
      teachingRef: "TA courses"
    },
    resume: {
      heading: "Resume (PDF)",
      description:
        "A single-page, ATS-friendly CV aligned with every role, GPA, course, and project on this site.",
      view: "Open PDF",
      download: "Download Resume.pdf"
    },
    contact: {
      heading: "Get in touch",
      intro:
        "Looking for a Unity 2D gameplay developer, a teammate for a jam, or want to talk about one of these projects? Reach out directly or send a message below.",
      directHeading: "Direct channels",
      copyEmail: "Copy email",
      copiedEmail: "Copied",
      formHeading: "Send a message",
      nameLabel: "Name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "you@example.com",
      messageLabel: "Message",
      messagePlaceholder: "Tell me about the role, project, or question.",
      checkLabelPrefix: "Quick check:",
      checkPlaceholder: "Answer",
      submit: "Send message",
      submitMailtoNote:
        "Messages open your default email client pre-addressed to me (ready to connect to Formspree anytime).",
      errors: {
        required: "Fill in your name, a valid email, and a short message.",
        email: "Enter a valid email address.",
        captcha: "Incorrect check answer. Try again.",
        tooFast: "Wait a second before submitting.",
        spam: "Submission blocked.",
        network: "Could not send right now. Try emailing me directly instead."
      },
      successMailto:
        "Email draft prepared. If your mail app did not open, copy amirhosseinalipoor3223@gmail.com directly.",
      successSent: "Message sent. I will get back to you soon."
    },
    footer: {
      credit: "AmirHossein Alipour",
      note: "Static portfolio built for GitHub Pages.",
      backToTop: "Back to top"
    }
  },

  projects: [
    {
      id: "hollow-host",
      featured: true,
      categories: ["unity", "jam"],
      year: "2026",
      platform: "Windows (Unity 2D)",
      studio: "EMVP Studio",
      title: "HOLLOW HOST",
      subtitle: "2D dark action-platformer built around enemy possession",
      summary:
        "A shapeless spirit wakes in a deterministic world and fights forward by possessing defeated enemies — switching between three distinct combat bodies (The Ran, The Giant, and The Javelin) on the way to the final boss.",
      role: "Gameplay programmer in a 3-person team (with Mobin Koohi and Erfan Jalali)",
      tools: ["Unity (2D)", "C#", "OOP", "Git", "GitHub"],
      mechanic:
        "Host-switching possession system that lets the player inhabit defeated enemies and dynamically swap between fast melee (The Ran), heavy smasher (The Giant), and explosive ranged attacks (The Javelin).",
      challenge:
        "Keeping movement feel, hitboxes, animation states, and ability cooldowns clean across three playable hosts plus enemy AI and the final boss. Solved with decoupled host/character state logic so each host defines its own physics and combat parameters cleanly.",
      highlights: [
        "Built responsive 2D platforming and core combat mechanics in Unity and C#.",
        "Implemented the host-switching loop across The Ran, The Giant, and The Javelin.",
        "Developed enemy combat behaviors and the multi-phase final boss encounter.",
        "Took the project from concept to a playable Windows build for GameCraft 2026."
      ],
      // Optional image path (e.g. "assets/games/hollow-host/cover.webp")
      coverImage: "",
      // Optional Unity WebGL build (e.g. "games/hollow-host/index.html")
      webglUrl: "",
      // True when the playable WebGL build lives on itch.io instead of this repo
      webglOnItch: true,
      // Verified GitHub link from Resume.pdf
      githubUrl: "https://github.com/erfanjll/Hollow-Host",
      // External links
      itchUrl: "https://emvp-studio.itch.io/hollow-host",
      myketUrl: "",
      videoUrl: ""
    },
    {
      id: "welcome-to-sbu",
      featured: false,
      categories: ["unity"],
      year: "",
      platform: "2D Pixel Art (Unity)",
      studio: "SBU Welcome Event",
      title: "Welcome to SBU (404Entries)",
      subtitle: "Top-down pixel-art game delivered in 3 weeks for new students",
      summary:
        "A cohesive 2D top-down pixel-art campus experience crafted on a 3-week schedule for Shahid Beheshti University's new students' welcome ceremony.",
      role: "Unity (C#) developer",
      tools: ["Unity (2D)", "C#", "Git", "GitHub"],
      mechanic:
        "Accessible top-down exploration and event-tailored campus interactions built so incoming students could jump straight in and play on site.",
      challenge:
        "Shipping a polished, bug-free build under a hard 3-week live-event deadline. Prioritized a tight playable loop, modular scene interactions, and rapid iteration with clear scope cuts.",
      highlights: [
        "Shipped a complete 2D top-down pixel-art experience within 3 weeks.",
        "Tailored pacing, readability, and controls for a live university audience.",
        "Managed rapid team integration and stable builds through Git and GitHub."
      ],
      coverImage: "",
      webglUrl: "",
      webglOnItch: true,
      githubUrl: "https://github.com/AmirHosseinAlipour/404Entries",
      itchUrl: "https://mohammadfarhadi.itch.io/wellcome-to-sbu",
      myketUrl: "https://myket.ir/app/com.milad.mygame",
      videoUrl: ""
    },
    {
      id: "land-of-khavaran",
      featured: false,
      categories: ["jam"],
      year: "",
      platform: "Game Jam Prototype",
      studio: "SBU Game Jam",
      title: "Land of Khavaran",
      subtitle: "Narrative-driven game built around dialogue, persuasion, and voice",
      summary:
        "Instead of traditional combat, Land of Khavaran asks players to navigate conflict through dialogue choices, persuasion, and voice-centered interaction.",
      role: "Game designer and programmer (SBU Game Jam team)",
      tools: ["Game Design", "Game Programming", "Git", "GitHub"],
      mechanic:
        "Branching dialogue and persuasion flow anchored by voice-centered mechanics replacing conventional combat encounters.",
      challenge:
        "Keeping narrative pacing expressive inside a short game jam window. Structured dialogue states so new branches, tone cues, and story outcomes could be tested and adjusted rapidly by the team.",
      highlights: [
        "Designed core non-combat persuasion and voice-centered gameplay loop.",
        "Collaborated across narrative and programming tracks inside a jam deadline.",
        "Delivered an interactive story prototype demonstrating the core concept."
      ],
      coverImage: "",
      webglUrl: "",
      githubUrl: "https://github.com/AfshariMehdi/SBUGameJam",
      itchUrl: "",
      myketUrl: "",
      videoUrl: ""
    },
    {
      id: "project-eclipse",
      featured: false,
      categories: ["academic"],
      year: "",
      platform: "2D Co-op Platformer",
      studio: "AP Course Project",
      title: "Project Eclipse (Planet Laminia)",
      subtitle: "Cooperative 2D side-scroller set in toxic underground ruins",
      summary:
        "Built with teammate Mohammad Farhadi for the Advanced Programming course: two mercenaries descend into the ruined planet Laminia to solve environmental puzzles, fight enemies, and recover a lost artifact.",
      role: "Co-developer (with Mohammad Farhadi)",
      tools: ["OOP", "Game Programming", "Git", "GitHub"],
      mechanic:
        "Two-character cooperative traversal and puzzle progression across hazards, locked paths, and hostile encounters on planet Laminia.",
      challenge:
        "Coordinating dual-character state, collision checks, puzzles, and enemy behavior without leaning on a high-level engine's visual editor. Relied on clean OOP class hierarchies and shared update loops.",
      highlights: [
        "Architected cooperative 2D side-scroller mechanics around two mercenaries.",
        "Implemented environmental hazards, puzzles, and enemy encounters.",
        "Applied object-oriented design patterns as the capstone for Advanced Programming."
      ],
      coverImage: "",
      webglUrl: "games/planet-laminia/index.html",
      githubUrl: "https://github.com/MohammadFarhadi/Project-Eclipse",
      itchUrl: "https://mohammadfarhadi.itch.io/planet-laminia",
      myketUrl: "",
      videoUrl: ""
    }
  ],

  teaching: [
    {
      role: "Teaching Assistant — Data Structures",
      period: "Sep 2026 – Present",
      place: "Shahid Beheshti University",
      instructor: "Instructor: Dr. Mahboubeh Samadi"
    },
    {
      role: "Teaching Assistant — Advanced Programming",
      period: "Feb 2026 – Present",
      place: "Shahid Beheshti University",
      instructor: "Instructor: Dr. Mojtaba Vahidi Asl"
    },
    {
      role: "Teaching Assistant — Introduction to Programming",
      period: "Sep 2025 – Present",
      place: "Shahid Beheshti University",
      instructor: "Instructors: Dr. Sadegh Aliakbari, Dr. Mahboubeh Samadi & Dr. Esghaei"
    }
  ],

  education: [
    {
      degree: "B.Sc. in Computer Engineering",
      school: "Shahid Beheshti University (SBU), Tehran",
      period: "2024 – Expected 2028",
      detail: "GPA: 19.00 / 20.00"
    },
    {
      degree: "B.Sc. in Computer Engineering (Transferred to SBU)",
      school: "Ferdowsi University of Mashhad",
      period: "2023 – 2024",
      detail: "GPA: 19.00 / 20.00"
    }
  ],

  skillGroups: [
    {
      id: "gamedev",
      label: "Game development",
      skills: [
        { name: "Unity (2D)", projects: ["hollow-host", "welcome-to-sbu"] },
        { name: "C#", projects: ["hollow-host", "welcome-to-sbu"] },
        { name: "Game Design", projects: ["hollow-host", "land-of-khavaran"] },
        { name: "Game Programming", projects: ["hollow-host", "welcome-to-sbu", "land-of-khavaran", "project-eclipse"] },
        { name: "Allegro", projects: [] },
        { name: "Mobile Game Development", projects: [] }
      ]
    },
    {
      id: "cs",
      label: "Programming and computer science",
      skills: [
        { name: "OOP", projects: ["hollow-host", "welcome-to-sbu", "project-eclipse"], teaching: true },
        { name: "Data Structures", projects: [], teaching: true },
        { name: "C++", projects: [], teaching: true },
        { name: "C", projects: [], teaching: true },
        { name: "Java", projects: [], teaching: true },
        { name: "Python", projects: [] },
        { name: "NumPy", projects: [] },
        { name: "HTML5 & CSS", projects: [] },
        { name: "Prompt Engineering (AI)", projects: [] }
      ]
    },
    {
      id: "tools",
      label: "Tools and collaboration",
      skills: [
        { name: "Git", projects: ["hollow-host", "welcome-to-sbu", "land-of-khavaran", "project-eclipse"] },
        { name: "GitHub", projects: ["hollow-host", "welcome-to-sbu", "land-of-khavaran", "project-eclipse"] },
        { name: "Linux", projects: [] },
        { name: "Mentoring & Teaching", projects: [], teaching: true },
        { name: "Teamwork", projects: ["hollow-host", "welcome-to-sbu", "land-of-khavaran", "project-eclipse"] },
        { name: "Problem-Solving", projects: ["hollow-host", "project-eclipse"], teaching: true }
      ]
    }
  ]
};
