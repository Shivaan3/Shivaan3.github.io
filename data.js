/*
  ============================================================
  SHIVAAN.LAB — CONTENT FILE
  ------------------------------------------------------------
  Everything on the site comes from this file. Edit text here,
  save, refresh. You never need to touch the HTML.

  Project status options:
    "in-progress"  → blinking amber IN PROGRESS tag + progress bar
  progress: 0-100 for a percentage, "ongoing" for continuous work, or null.
    "shipped"      → green SHIPPED tag
    "prototype"    → cyan R&D tag (designs / research / coursework)
  ============================================================
*/

window.PORTFOLIO = {
  name: "Shivaan Sharma",
  handle: "SHIVAAN.LAB",
  role: "Software Engineer · CS @ Northeastern",
  location: "Boston, MA",
  tagline:
    "I build backend systems, developer tools, and the occasional AI that's better at cards than my friends.",
  // Resume view uses this instead of the tagline + intro.
  summary:
    "Software engineer and Computer Science student at Northeastern University (concentration in AI, graduating 2027). " +
    "Part-time software engineer at Wolters Kluwer on UpToDate, and technical team lead for a client-sponsored healthcare web application. " +
    "Experienced across backend, full-stack, and systems work in Java, TypeScript, SQL, Python, and C.",
  intro:
    "Computer Science student at Northeastern (Class of 2027) and part-time software engineer at Wolters Kluwer. " +
    "I like owning hard problems end to end, from Linux internals to production Java to leading a team for a real client.",

  // What the robot is "working on" right now. Shown in the NOW BUILDING board.
  nowBuilding: [
    { label: "Hokm multiplayer web app", detail: "Lobbies, join codes, reconnection", progress: 72 },
    { label: "Healthcare web platform", detail: "Leading a 4-engineer practicum team", progress: 95 },
    { label: "UpToDate features", detail: "Part-time at Wolters Kluwer", progress: "ongoing" },
    { label: "Roblox battlegrounds game", detail: "Next up: combat, duels, dungeons", progress: 43 },
  ],

  stats: [
    { value: "400+", label: "students supported as a TA" },
    { value: "4", label: "engineers on the team I lead" },
    { value: "235,114", label: "tennis matches modeled" },
    { value: "1st", label: "place, WPI Robotics Competition 2022" },
  ],

  links: {
    email: "Shivaan003@gmail.com",
    github: "https://github.com/Shivaan3",
    linkedin: "https://linkedin.com/in/Shivaan-Sharma",
    // Drop your PDF at this path to enable the download button.
    resume: "assets/Sharma_Shivaan_Resume.pdf",
  },

  projects: [
    {
      id: "roblox",
      name: "JJK Roll Battlegrounds",
      status: "in-progress",
      progress: 43, // set 0-100 to show a percentage, or null for a "working on it" bar
      updated: "Nov 2026",
      area: ["Games"],
      stack: ["Luau", "Roblox Studio", "Rojo", "ProfileStore", "Claude Code"],
      summary:
        "A Roblox fighting game where you roll your character's stats one slot at a time, then level it up through duels and dungeons.",
      details: [
        "I designed the game and wrote its full architecture spec, then built it with Claude Code as an AI pair programmer, working in phases with playtests and review between each one.",
        "Server-authoritative from the start: every roll, stat, and reward is decided on the server, client payloads are validated into typed actions, and remotes are protected by a per-player token-bucket rate limiter.",
        "Data-driven roll tables with weighted rarities and a capped luck system. The odds are shared with the client so they can always be displayed, but only the server rolls.",
        "Persistent saves through ProfileStore with session locking and a versioned schema. Character creation saves after every spin, so quitting can't be used to re-roll.",
        "Typed, strict-mode Luau with a central modifier system, configurable stat-scaling curves, and 12 characters defined purely as data, all covered by a small custom test harness.",
      ],
      next: "Phase 3: the hub map and combat basics (M1 combos, block, dash with i-frames) on a shared combatant interface, followed by duels and PvE dungeons.",
      link: null,
    },
    {
      id: "hokm",
      name: "Hokm AI & Web Game",
      status: "in-progress",
      progress: 72, // set 0-100 to show a percentage, or null for a "working on it" bar
      updated: "Dec 2026",
      area: ["AI/ML", "Full-Stack", "Games"],
      stack: ["Java", "React", "MVC", "Monte Carlo"],
      summary:
        "A digital version of Hokm, a four-player trick-taking card game, with AI opponents that reason under incomplete information.",
      details: [
        "Java game engine with clean separation between rules, state, player decisions, and controllers (MVC).",
        "Turn flow, trump logic, legal-move validation, team/seat mapping, and pluggable human or AI strategies.",
        "Monte Carlo agent samples hidden-hand distributions consistent with what's been played, simulates outcomes on copied game states, and picks the strongest move.",
        "Tracks evidence that opponents are void in a suit to tighten its guesses.",
      ],
      next: "Building the multiplayer web layer: lobbies, join codes, host controls, and reconnection.",
      link: null,
    },
    {
      id: "tennis",
      name: "Tennis Win Probability Modeling",
      status: "shipped",
      area: ["AI/ML"],
      stack: ["Python", "PyTorch", "pandas", "Bayesian"],
      summary:
        "Can machine learning sharpen the win probabilities implied by bookmaker opening odds? Group research project for Advanced Machine Learning.",
      details: [
        "Cleaned and prepared 235,114 professional matches (2021–2026) with odds and match history.",
        "Converted decimal odds to implied probabilities and normalized out the ~6% bookmaker margin as a baseline.",
        "Built and compared MLP, CNN, and Bayesian approaches against that baseline.",
        "Bayesian analysis suggested bookmaker probabilities run slightly underconfident (log-odds coefficient ≈ 1.05).",
      ],
      link: null,
    },
    {
      id: "ckpt",
      name: "Transparent Checkpointing",
      status: "shipped",
      area: ["Systems"],
      stack: ["C", "Linux", "mmap", "Signals"],
      summary:
        "Freeze a running Linux process, save it to disk, and bring it back to life exactly where it left off.",
      details: [
        "Preloadable shared library (libckpt.so) that hooks in via constructor functions and a SIGUSR2 handler.",
        "Snapshots memory regions and CPU registers from the live process.",
        "Statically linked restart tool rebuilds mappings with mmap(MAP_FIXED) and resumes with getcontext/setcontext.",
        "Extracurricular project done in collaboration with my instructor.",
      ],
      link: null,
    },
    {
      id: "pawns",
      name: "PawnsBoard",
      status: "shipped",
      area: ["Full-Stack", "AI/ML", "Games"],
      stack: ["Java", "GUI", "Minimax"],
      summary:
        "A board-game engine and GUI built over two months, with a minimax AI opponent.",
      details: [
        "Applied MVC with Strategy, Decorator, and Observer patterns.",
        "Asynchronous controllers keep the interface responsive and event-driven.",
        "Minimax-based AI that anticipates opponent moves.",
      ],
      link: null,
    },
    {
      id: "fairshare",
      name: "FairShare",
      status: "shipped",
      area: ["Mobile"],
      stack: ["Swift", "UIKit", "AI parsing"],
      summary:
        "An iOS app that scans a receipt, pulls out the line items, and splits the bill fairly.",
      details: [
        "AI-powered image parsing extracts receipt items automatically.",
        "Manual entry and corrections as a fallback for edge cases.",
        "Item-level assignment with real-time totals and table-view updates.",
      ],
      link: null,
    },
    {
      id: "coursesearch",
      name: "Northeastern Course Search",
      status: "prototype",
      area: ["AI/ML"],
      stack: ["Information Retrieval", "Evaluation"],
      summary:
        "Designing a natural-language search for Northeastern courses, so you can find a class without knowing its number.",
      details: [
        "Defined the retrieval task, sample queries, and narratives describing user intent.",
        "Wrote relevance judgments, including how to handle ambiguous queries.",
        "Set evaluation criteria for ranking courses by description.",
      ],
      link: null,
    },
  ],

  experience: [
    {
      org: "Wolters Kluwer (UpToDate)",
      role: "Software Engineer · Co-op → Part-Time",
      dates: "Jan 2026 – Present",
      location: "Waltham, MA",
      current: true,
      points: [
        "Develop and review production features for UpToDate, a clinical decision-support platform, in a mature Java and SQL codebase.",
        "Independently led a site-wide Section 508 accessibility initiative: screen-reader semantics, keyboard focus, contrast, and testing with axe DevTools and BrowserStack. Work estimated at six months landed in about two.",
        "Built reusable AI-assisted developer tooling that pulls Jira issue context through MCP integrations, so developers could investigate accessibility defects across multiple repositories faster.",
        "Shipped backend changes to email verification and account workflows, including per-session verification limits.",
        "Invited to stay on part-time after the co-op.",
      ],
      brief: [
        "Build and review production features for UpToDate, a clinical decision-support platform (Java, SQL).",
        "Led a site-wide Section 508 accessibility initiative, finished in about two months against a six-month estimate.",
        "Built AI-assisted developer tooling that brings Jira issue context into multiple repositories through MCP.",
        "Shipped email-verification and account workflow changes; asked to stay on part-time after the co-op.",
      ],
      stack: ["Java", "SQL", "JavaScript", "MCP", "Jira"],
    },
    {
      org: "Northeastern University — Software Engineering Consulting Practicum",
      role: "Technical Team Lead",
      dates: "Sep 2026 – Present",
      location: "Boston, MA",
      current: true,
      points: [
        "Lead a four-engineer team building a web platform that replaces a spreadsheet-based clinical growth-chart workflow for a healthcare client.",
        "Implemented authentication, institution-scoped records, and admin-configurable data retention and deletion.",
        "Run weekly client meetings and sprint planning, and helped re-plan deployment from AWS to self-hosted Docker containers so the client can run it after handoff.",
      ],
      brief: [
        "Lead a team of four engineers building a healthcare web platform that replaces a spreadsheet-based workflow.",
        "Built authentication, institution-scoped records, and configurable data retention.",
        "Run weekly client meetings and sprint planning; re-planned deployment around self-hosted Docker containers.",
      ],
      stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
    },
    {
      org: "Northeastern University, Khoury College",
      role: "Teaching Assistant",
      dates: "Jan 2025 – Dec 2025",
      location: "Boston, MA",
      points: [
        "Fall 2025: TA for CS3100 Program Design and Implementation 2 (formerly CS3500 Object-Oriented Design). Led weekly office hours for 40+ students and mentored 400+ on MVC architecture and 10+ design patterns.",
        "Designed Java programming exercises grounded in real-world applications and gave actionable assignment feedback.",
        "Spring 2025: TA for CS2510 Fundamentals of Computer Science II. Led labs and office hours on recursion, OOP, and Java, and graded with a focus on consistency.",
      ],
      brief: [
        "TA for Object-Oriented Design (CS3100/CS3500) and Fundamentals of CS II (CS2510), supporting 400+ students.",
        "Led labs and weekly office hours; designed Java exercises and gave assignment feedback on OOP, MVC, and design patterns.",
      ],
      stack: ["Java", "OOP", "Design Patterns"],
    },
    {
      org: "Worcester Academy — WAGON",
      role: "Volunteer Web Developer",
      dates: "Apr 2023 – Jun 2023",
      location: "Worcester, MA",
      points: [
        "Built a website for WAGON, Worcester Academy's program working to end food insecurity around the school through donations and partnerships across Worcester.",
        "Centralized food-relief info, FAQs, and inventory tracking to help donors coordinate and cut waste.",
      ],
      brief: [
        "Built a food-relief information and inventory website for Worcester Academy's WAGON program.",
      ],
      stack: ["HTML/CSS", "JavaScript", "Bootstrap"],
    },
  ],

  education: {
    school: "Northeastern University",
    degree: "B.S. Computer Science, concentration in AI",
    dates: "2023 – 2027",
    gpa: "3.78 / 4.0 · Dean's List",
    coursework: [
      "Object-Oriented Design",
      "Algorithms & Data Structures",
      "Computer Systems",
      "Machine Learning & Data Mining",
      "Advanced Machine Learning",
      "Information Retrieval",
      "Mobile App Development",
      "Foundations of Data Science",
    ],
  },

  leadership: [
    {
      title: "FIRST Robotics Team 4987 — Head Captain & Lead Programmer",
      dates: "2020 – 2023",
      note: "Joined in 2020; captain and lead programmer 2021–2023. Built autonomous routines and vision processing, mentored newer members, and helped lead the team to 1st place at WPI Savage Soccer 2022.",
    },
    { title: "Math Lab — Head Tutor", dates: "2021 – 2023", note: "Taught math concepts to less experienced peers at Worcester Academy." },
    { title: "Robotics Summer Camp Counselor", dates: "Summers 2022 & 2023", note: "Helped elementary-school campers build, code, and design robots at Worcester Academy's Intro to Robotics camp." },
  ],

  // "Parts bin": grouped, no fake proficiency bars.
  skills: {
    Languages: ["Java", "Python", "TypeScript", "JavaScript", "SQL", "C", "Swift", "HTML/CSS"],
    "Frameworks & Backend": ["React", "Node.js", "PostgreSQL", "REST APIs", "UIKit", "Bootstrap"],
    "Cloud & Infra": ["Docker", "AWS (ECS Fargate, S3)", "Linux", "Make", "Maven"],
    "AI / ML": ["PyTorch", "scikit-learn", "pandas", "NumPy", "MCP", "Monte Carlo"],
    "Workflow": ["Git", "Jira", "Agile/Scrum", "Code review", "axe DevTools", "BrowserStack"],
  },

  // Lab ID badge at the top of the About section.
  badge: {
    photo: "assets/shivaan.jpg",
    title: "Lab Lead",
    lines: [
      ["Name", "Shivaan Sharma"],
      ["Base", "Boston, MA"],
      ["Focus", "Backend · Systems · AI tooling"],
      ["Status", "Open to SWE roles"],
      ["Mission", "Learn as a leader, give back as a mentor"],
    ],
  },

  // "Mentor mode" panel in the About section.
  mentor: {
    title: "Mentorship",
    fact: "Fun fact: my college admissions essay was about how I'm like Yoda. Teaching and mentoring are my favorite parts of any team.",
    log: [
      ["400+", "students as a Northeastern TA"],
      ["2", "summers teaching kids to build robots"],
      ["Head", "tutor of my high school Math Lab"],
      ["Lead", "programmer mentoring new robotics members"],
    ],
  },

  // Break room. `icon` picks a pixel sprite from pixel.js.
  interests: [
    { icon: "robot", title: "Robotics", text: "Joined FIRST Team 4987 in 2020, then captain and lead programmer 2021–2023 (autonomous + vision). We took 1st at WPI Savage Soccer in 2022." },
    {
      icon: "pc",
      title: "PC Building",
      text: "Built my own rig in 2020 and have been upgrading since!",
      specs: [
        ["CPU", "Ryzen 7 5700X"],
        ["GPU", "RTX 3060 Ti"],
        ["RAM", "32 GB DDR4"],
        ["SSD", "2 TB"],
        ["PSU", "750 W"],
      ],
    },
    {
      icon: "sword",
      title: "League of Legends",
      text: "Im a Yone main. Ranked is the best teacher of patience I've ever had.",
      stat: { icon: "emerald", value: "Emerald 3 · 23 LP" },
    },
    { icon: "block", title: "Minecraft", text: "My first real video game. Sparked my love for games and creative outlets. LOVE Minecraft!" },
    { icon: "climb", title: "Rock Climbing", text: "Bouldering is just physical leetcode problems." },
    { icon: "chart", title: "Stock Market", text: "I keep up with the markets and follow how companies are doing." },
    { icon: "band", title: "WHOOP", text: "I wear a WHOOP and keep an eye on sleep, strain, and recovery." },
    { icon: "ball", title: "Basketball", text: "Pickup games with my brother! Im not very good but alot of fun!" },
  ],

  watchlist: {
    title: "Watchlist",
    anime: ["Vinland Saga", "Naruto", "One Piece"],
    // Set to a string (e.g. "Slot 4 — still deciding") to show an empty slot after the list.
    openSlotText: null,
    rewatch: { name: "Game of Thrones", count: "3×", note: "full watch-throughs" },
  },
};
