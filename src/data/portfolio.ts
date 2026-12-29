export const portfolioData = {
  personal: {
    name: "Elayaraja G",
    alias: "Elayaraja",
    role: "Full-Stack Developer · B.Tech CSE (Applied AI)",
    location: "Tamil Nadu, India",
    email: "iamelayarajag@gmail.com",
    secondaryEmail: "elayarajag643@gmail.com",
    phone: "+91 93441 80446",
    github: "https://github.com/darkvex-x",
    linkedin: "https://www.linkedin.com/in/elayaraja-g",
    resume: "/resume.pdf",
    tagline:
      "I build practical web applications from database schema to polished UI — shipping fast, testing thoroughly, and learning by doing.",
    about:
      "Computer Science student specializing in Applied AI (Kalvium program at Takshashila University) focused on building full-stack web applications that solve real problems. I work across React, Next.js, Node.js, Express, Firebase, and SQLite — handling everything from data modeling and security rules to responsive UI and export workflows. I use modern AI tooling as a force multiplier while reviewing, testing, and owning every line of code.",
  },
  coreFocus: [
    "Full-Stack Web Apps (React, Next.js, Express)",
    "Databases, APIs & Auth (Firebase, SQLite)",
    "Practical UI/UX, Print & Export Workflows",
    "Testing, Code Quality & CS Fundamentals",
  ],
  stats: [
    { label: "Live Deployed Apps", value: 4, suffix: "" },
    { label: "Game Levels Built", value: 30, suffix: "" },
    { label: "Hackathon (SIH)", value: 1, suffix: "" },
  ],
  skills: {
    programming: ["C++", "Java", "JavaScript", "TypeScript"],
    frontend: ["HTML", "CSS", "React", "Next.js", "Vite", "Tailwind CSS"],
    backend: ["Node.js", "Express.js", "Firebase", "SQLite"],
    coreCs: ["Data Structures", "Problem Solving", "OOP", "DOM & State"],
    aiAndTools: ["Git", "GitHub", "Vercel", "AI Coding Workflows"],
    currentlyLearning: [
      "REST API Design",
      "System Design",
      "Automated Testing",
      "GenAI Integrations",
      "Security Rules",
    ],
  },
  marqueeStack: [
    "React",
    "Next.js",
    "Tailwind CSS",
    "JavaScript",
    "TypeScript",
    "Vite",
    "Node.js",
    "Express.js",
    "Firebase",
    "SQLite",
    "C++",
    "Java",
    "Git",
    "GitHub",
    "Vercel",
  ],
  projects: [
    {
      title: "Digi Moi",
      description:
        "Full-featured digital event contribution (Moi) manager built with React, Vite, Tailwind CSS, and Firebase Firestore. Includes authentication, role-based permissions, live totals, instant search, event history, thermal receipt printing, and PDF/Excel exports.",
      technologies: [
        "React",
        "Vite",
        "Tailwind CSS",
        "Firebase",
        "jsPDF",
        "SheetJS (xlsx)",
      ],
      github: "https://github.com/darkvex-x/Digi-Moi",
      demo: "https://digi-moi.vercel.app/#/",
      image: "/projects/digi-moi.jpg",
      architecture: [
        "React + Vite UI",
        "Permission & Event Context",
        "Firestore + Security Rules",
        "Thermal Print / jsPDF / xlsx",
      ],
      caseStudy: {
        problem:
          "Tracking wedding Moi contributions in paper ledgers leads to calculation errors, slow lookups, and missing receipts during busy events.",
        idea: "Replace paper notebooks with a real-time web app supporting multi-user access, instant totals, and on-the-spot receipt printing.",
        built:
          "React + Firebase Firestore app with custom security rules, role-based permission context, thermal receipt print previews, jsPDF reports, and Excel (.xlsx) exports.",
        contribution:
          "End-to-end architecture, UI components, Firestore data modeling, permission system, and print/export services.",
        result:
          "Deployed live on Vercel with complete event lifecycle support — from creation and live entry tracking to printable receipts and backups.",
      },
    },
    {
      title: "Logix",
      description:
        "Full-stack logic and reasoning learning platform powered by React, React Router, Express.js, and SQLite (better-sqlite3). Features authentication, Dashboard, Quiz flows, Thinking Lab, Interviews, and Crux modules backed by schema migrations and automated tests.",
      technologies: [
        "React",
        "Vite",
        "React Router",
        "Express.js",
        "SQLite",
      ],
      github: "https://github.com/darkvex-x/Logix",
      demo: "https://logix-x.vercel.app/",
      image: "/projects/logix.png",
      architecture: [
        "React Router Client",
        "Quiz & Learning Context",
        "Express REST API",
        "SQLite + Migrations & Tests",
      ],
      caseStudy: {
        problem:
          "Students preparing for logic and interview rounds often face passive question lists with no structured feedback or learning progression.",
        idea: "Build an interactive platform combining quizzes, thinking labs, and interview prep backed by a real relational database.",
        built:
          "Decoupled React frontend with an Express + SQLite backend, database migrations, authentication, and automated test suites covering APIs, content, and learning logic.",
        contribution:
          "Full-stack development across frontend routes, quiz state context, backend API design, SQLite schema/migrations, and tests.",
        result:
          "Live on Vercel with modular learning flows (Quiz, Thinking Lab, Interviews, Crux) and testable backend architecture.",
      },
    },
    {
      title: "Memory Card Match",
      description:
        "Browser-based memory game featuring 30 progressive levels (4×4 Easy, 6×6 Medium, 8×8 Hard), 4 game modes (Level Mode, Quick Play, Time Attack, Themed Cards), 3D flip animations, star ratings, saved progress, and live time/move tracking.",
      technologies: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/darkvex-x/Elayaraja_Memory-Card-Match",
      demo: "https://memory-card-match-orcin.vercel.app/",
      image: "/projects/memory-card-match.png",
      architecture: [
        "HTML / CSS 3D Cards",
        "Event & Timer Engine",
        "30-Level State Machine",
        "Local Progress Storage",
      ],
      caseStudy: {
        problem:
          "Building a responsive, multi-level puzzle game from scratch without frameworks requires clean state management and DOM discipline.",
        idea: "Design a progressive memory matching game with multiple modes, themes, and persistent unlock progression that runs offline in any browser.",
        built:
          "Vanilla HTML/CSS/JS game with 30 levels across 4×4, 6×6, and 8×8 grids, star ratings, move/timer counters, and 4 selectable themes.",
        contribution:
          "Team project — owned core game logic, matching engine, level progression, and scoring functions.",
        result:
          "Zero-dependency deployed web game showcasing strong JavaScript fundamentals and collaborative delivery.",
      },
    },
    {
      title: "FoodFacts App",
      description:
        "Real-time food and nutrition lookup app built with React, Vite, and the Open Food Facts REST API. Features asynchronous search, empty/loading state handling, valid-product filtering, and modular SearchBar, FoodList, and FoodCard components.",
      technologies: ["React", "Vite", "JavaScript", "REST API"],
      github: "https://github.com/darkvex-x/foodfacts-app",
      demo: "https://foodfacts-app-eosin.vercel.app/",
      architecture: [
        "SearchBar Component",
        "Async Fetch Handler",
        "Open Food Facts REST API",
        "Filter + FoodList / Card UI",
      ],
      caseStudy: {
        problem:
          "Checking product details across large open nutrition datasets requires fast search and resilient handling of incomplete API entries.",
        idea: "Create a lightweight search interface wired directly to the public Open Food Facts API.",
        built:
          "React + Vite SPA with async fetch handling, URL-encoded search queries, product filtering for missing names, and clean loading/empty UX.",
        contribution:
          "Frontend architecture, REST API integration, state management, and component design.",
        result:
          "Live on Vercel with fast client-side search across real Open Food Facts product data.",
      },
    },
  ],
  workflow: [
    {
      phase: "Understand",
      description:
        "Break down the real problem, constraints, and data model before writing code.",
    },
    {
      phase: "Plan",
      description:
        "Design clear routes, state boundaries, database schema, and edge cases.",
    },
    {
      phase: "Build",
      description:
        "Implement clean, modular features — using AI tools as a speed multiplier while owning the architecture.",
    },
    {
      phase: "Test & Review",
      description:
        "Verify critical flows, API responses, responsiveness, and accessibility.",
    },
    {
      phase: "Iterate",
      description:
        "Refine UX details, fix rough edges, and simplify code based on real usage.",
    },
    {
      phase: "Deploy",
      description:
        "Ship live on Vercel with clean builds, SEO metadata, and working demos.",
    },
  ],
  journey: [
    {
      year: "Current",
      title: "2nd Year B.Tech CSE (Applied AI)",
      description:
        "Kalvium program at Takshashila University. Building full-stack applications and strengthening CS fundamentals.",
    },
    {
      year: "2026",
      title: "Smart India Hackathon 2026 — Internal Hackathon",
      description:
        "Participated in the internal SIH 2026 hackathon, collaborating on solution design and rapid prototyping.",
    },
    {
      year: "2023",
      title: "KLAPS Co-chair",
      description:
        "Leadership role at Kalvium, coordinating peer collaboration and community initiatives.",
    },
    {
      year: "Ongoing",
      title: "Independent Project Builder",
      description:
        "Continuously designing, shipping, and iterating on live web apps on GitHub and Vercel.",
    },
  ],
};
