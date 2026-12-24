export const PortfolioContent = {
  about: {
    tag: "About Me",
    title: "Engineering scalable software &",
    titleHighlight: "reliable automation",
    paragraphs: [
      "I'm Harshad Lohakare (HarshadL2004), a Python Developer, Full-Stack Engineer, and QA Automation Enthusiast based in Pune, Maharashtra, India.",
      "Across my projects, I build end-to-end web platforms with React, Django REST Framework, FastAPI, and Node.js, AI-powered tools with RAG and custom PyTorch models, and maintainable test automation suites with Pytest, Selenium, and Allure.",
    ],
    stats: [
      { number: "10+", label: "GitHub Projects" },
      { number: "24+", label: "Technologies" },
      { number: "4", label: "Core Domains" },
    ],
    skills: [
      { name: "Python (Django / FastAPI)", level: 92 },
      { name: "React & JavaScript", level: 90 },
      { name: "Pytest & Selenium QA", level: 88 },
      { name: "Node.js & Express.js", level: 85 },
      { name: "PostgreSQL / MongoDB / MySQL", level: 84 },
      { name: "AI / RAG & PyTorch", level: 80 },
    ],
  },

  hero: {
    badge: "Open to opportunities · Pune, India",
    greeting: "Hi, I'm",
    name: "Harshad Lohakare",
    title: "Python, Full-Stack & QA Automation Developer",
    description:
      "I build scalable full-stack applications, AI-driven document and career tools, and reliable test automation frameworks.",
    buttons: {
      primary: "Download CV",
      secondary: "Explore Projects",
    },
    stats: [
      { number: "11", label: "Public Repos" },
      { number: "10", label: "Featured Builds" },
      { number: "24+", label: "Skills & Tools" },
      { number: "100%", label: "Open Source" },
    ],
    technologies: [
      "Python",
      "React",
      "JavaScript",
      "Django REST",
      "FastAPI",
      "Node.js",
      "Pytest",
      "Selenium",
      "PostgreSQL",
      "MongoDB",
      "Docker",
      "GitHub",
    ],
  },

  skills: {
    tag: "Tech Arsenal",
    title: "Skills &",
    titleHighlight: "Expertise",
    description:
      "Technologies and frameworks gathered directly from my GitHub repositories and engineering workflow.",
    categories: [
      { id: "all", label: "All Skills" },
      { id: "frontend", label: "Frontend" },
      { id: "backend", label: "Backend" },
      { id: "testing", label: "Testing & QA" },
      { id: "database", label: "Databases" },
      { id: "tools", label: "Languages & Tools" },
    ],
    skills: {
      frontend: [
        {
          name: "React",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
          level: 92,
          description: "React 18/19, Hooks, Router, SPA Architecture",
        },
        {
          name: "JavaScript",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
          level: 90,
          description: "ES6+, Async/Await, REST Integrations",
        },
        {
          name: "HTML5",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
          level: 92,
          description: "Semantic Markup & Responsive Structure",
        },
        {
          name: "CSS3",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
          level: 88,
          description: "Modern Layouts, Grid, Flexbox, Animations",
        },
        {
          name: "Tailwind CSS",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
          level: 86,
          description: "Utility-First UI & Design Systems",
        },
      ],
      backend: [
        {
          name: "Python",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
          level: 94,
          description: "Core Python, APIs, ML & Automation",
        },
        {
          name: "Django",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
          level: 88,
          description: "Django REST Framework, JWT Auth, ORM",
          monochrome: true,
        },
        {
          name: "FastAPI",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
          level: 88,
          description: "High-Performance REST & AI Microservices",
        },
        {
          name: "Node.js",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
          level: 85,
          description: "Server-Side JS, File Uploads, REST APIs",
        },
        {
          name: "Express.js",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
          level: 85,
          description: "Routing, Middleware, Authentication",
          monochrome: true,
        },
        {
          name: "PHP",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
          level: 78,
          description: "MySQLi, Session Auth & Web Dashboards",
        },
      ],
      testing: [
        {
          name: "Pytest",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytest/pytest-original.svg",
          level: 90,
          description: "Fixtures, Parametrized Suites & API Tests",
        },
        {
          name: "Selenium",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/selenium/selenium-original.svg",
          level: 86,
          description: "End-to-End Browser & UI Test Automation",
        },
        {
          name: "REST API & Schema QA",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
          level: 88,
          description: "Requests, JSON Schema Contracts & Allure",
        },
      ],
      database: [
        {
          name: "PostgreSQL",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
          level: 84,
          description: "Relational Modeling & Production Queries",
        },
        {
          name: "MongoDB",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
          level: 85,
          description: "Mongoose Schemas & Document Storage",
        },
        {
          name: "MySQL",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
          level: 84,
          description: "Relational Databases & SQL Integration",
        },
        {
          name: "SQLite",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg",
          level: 82,
          description: "Lightweight Embedded Persistence",
        },
      ],
      tools: [
        {
          name: "PyTorch & AI/RAG",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
          level: 82,
          description: "Transformers, LangChain, spaCy, scikit-learn",
        },
        {
          name: "Java",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
          level: 80,
          description: "Object-Oriented Programming & Core Java",
        },
        {
          name: "C++",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
          level: 78,
          description: "Data Structures & Algorithms",
        },
        {
          name: "C",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
          level: 78,
          description: "Systems & Procedural Foundations",
        },
        {
          name: "Git",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
          level: 88,
          description: "Branching, Workflows & Version Control",
        },
        {
          name: "GitHub",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
          level: 90,
          description: "Repositories, Collaboration & CI",
          monochrome: true,
        },
        {
          name: "Docker",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
          level: 78,
          description: "Containerized Full-Stack Environments",
        },
        {
          name: "Postman",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
          level: 86,
          description: "API Debugging, Collections & Validation",
        },
        {
          name: "VS Code",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
          level: 92,
          description: "Primary Development Environment",
        },
      ],
    },
    summary: [
      { number: "24+", label: "Technologies" },
      { number: "10", label: "GitHub Projects" },
      { number: "5", label: "Core Stacks" },
      { number: "100%", label: "Clean Architecture" },
    ],
  },

  projects: {
    tag: "GitHub Portfolio",
    title: "GitHub",
    titleHighlight: "Repositories",
    description:
      "All public engineering repositories from github.com/HarshadL2004 — spanning Full-Stack Web, AI/RAG Systems, and QA Test Automation.",
    categories: [
      { id: "all", label: "All Projects" },
      { id: "fullstack", label: "Full Stack" },
      { id: "ai", label: "AI & ML" },
      { id: "testing", label: "QA & Automation" },
    ],
    items: [
      {
        id: 1,
        title: "InternBridge",
        language: "JavaScript · Python",
        description:
          "Full-stack internship ecosystem connecting students, companies, and colleges with role-based dashboards, external internship aggregation, and an ML-powered ATS Resume Analyzer.",
        category: "fullstack",
        tags: ["React", "Node.js", "FastAPI", "Python", "ML"],
        githubUrl: "https://github.com/HarshadL2004/InternBridge",
      },
      {
        id: 2,
        title: "Velora HMS",
        language: "Python · JavaScript",
        description:
          "Full-stack hospital management system for patients and doctors built with Django REST Framework and React, streamlining doctor discovery and appointment scheduling.",
        category: "fullstack",
        tags: ["Django REST", "React", "Python", "Vite", "SQLite"],
        githubUrl: "https://github.com/HarshadL2004/Velora-HMS",
      },
      {
        id: 3,
        title: "VeloVault Bank",
        language: "JavaScript · Python",
        description:
          "Full-stack digital banking platform for managing accounts, payment cards, transactions, loans, beneficiaries, and investments with JWT-based authentication.",
        category: "fullstack",
        tags: ["Django REST", "React", "Python", "JWT", "Docker"],
        githubUrl: "https://github.com/HarshadL2004/VeloVault-Bank",
      },
      {
        id: 4,
        title: "ATSPro",
        language: "JavaScript · Python",
        description:
          "AI-powered Applicant Tracking System allowing PDF resume uploads for automated ATS compatibility scoring, skill extraction, keyword analysis, and improvement feedback.",
        category: "ai",
        tags: ["React", "Node.js", "MongoDB", "FastAPI", "spaCy"],
        githubUrl: "https://github.com/HarshadL2004/ATSPro",
      },
      {
        id: 5,
        title: "NexaDocs",
        language: "Python · JavaScript",
        description:
          "Document Q&A application powered by Retrieval-Augmented Generation (RAG). Upload PDF, DOCX, or TXT files and ask questions with grounded source citations.",
        category: "ai",
        tags: ["Python", "FastAPI", "LangChain", "React", "RAG"],
        githubUrl: "https://github.com/HarshadL2004/NexaDocs",
      },
      {
        id: 6,
        title: "Codewise (base_repo)",
        language: "Python",
        description:
          "100% local multi-language AI codebase assistant that parses repositories, trains a custom PyTorch Transformer embedding model from scratch, and answers queries via Ollama.",
        category: "ai",
        tags: ["Python", "PyTorch", "Tokenizers", "Ollama", "AI/ML"],
        githubUrl: "https://github.com/HarshadL2004/base_repo",
      },
      {
        id: 8,
        title: "API QA Pulse",
        language: "Python",
        description:
          "Self-contained local-first REST API testing project bundling a FastAPI service under test with a pytest suite, JSON Schema contract validation, and Allure reports.",
        category: "testing",
        tags: ["Python", "Pytest", "FastAPI", "JSON Schema", "Allure"],
        githubUrl: "https://github.com/HarshadL2004/API-QA-Pulse",
      },
      {
        id: 9,
        title: "ShopTest QA Automation",
        language: "Python",
        description:
          "Maintainable Python QA automation framework validating REST APIs and Selenium browser-based customer journeys with structured Allure test reporting.",
        category: "testing",
        tags: ["Python", "Pytest", "Selenium", "Requests", "Allure"],
        githubUrl: "https://github.com/HarshadL2004/ShopTest-QA-Automation-Framework",
      },
      {
        id: 10,
        title: "ShowTime",
        language: "JavaScript",
        description:
          "Modern React and Express movie search and discovery web application allowing users to explore titles and inspect movie details via real-time OMDb API data.",
        category: "fullstack",
        tags: ["React", "Express.js", "JavaScript", "OMDb API", "CSS3"],
        githubUrl: "https://github.com/HarshadL2004/ShowTime",
      },
      {
        id: 11,
        title: "Student ID Card Generator",
        language: "PHP · MySQL",
        description:
          "PHP and MySQL dashboard for managing students, teachers, and staff records with photo uploads, department filtering, and downloadable PNG ID card export.",
        category: "fullstack",
        tags: ["PHP", "MySQL", "Bootstrap", "HTML2Canvas", "CSS3"],
        githubUrl: "https://github.com/HarshadL2004/student_IDcard_generator",
      },
    ],
  },

  contact: {
    tag: "Contact",
    title: "Let's build",
    titleHighlight: "something great",
    description:
      "Have a project, collaboration, or engineering role in mind? Reach out via the form or connect directly on GitHub.",
    info: [
      {
        icon: "github",
        title: "GitHub",
        value: "github.com/HarshadL2004",
        url: "https://github.com/HarshadL2004",
      },
      {
        icon: "location",
        title: "Location",
        value: "Pune, Maharashtra, India",
      },
      {
        icon: "availability",
        title: "Availability",
        value: "Open to opportunities",
      },
    ],
    social: [
      {
        name: "GitHub",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
        url: "https://github.com/HarshadL2004",
        monochrome: true,
      },
    ],
    form: {
      namePlaceholder: "Your name",
      emailPlaceholder: "your@email.com",
      messagePlaceholder: "Tell me about your project or opportunity...",
      submitText: "Send Message",
    },
  },

  footer: {
    brand: "Harshad Lohakare",
    text: "Python Developer · Full-Stack Engineer · QA Automation Enthusiast",
    links: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Skills", href: "#skills" },
      { label: "Projects", href: "#projects" },
      { label: "Contact", href: "#contact" },
    ],
    copyright: "All rights reserved.",
    heart: "HarshadL2004 · Pune, India",
  },

  navbar: {
    links: [
      { label: "About", href: "#about" },
      { label: "Skills", href: "#skills" },
      { label: "Projects", href: "#projects" },
      { label: "Contact", href: "#contact" },
    ],
    cta: "Get in Touch",
  },
};

export default PortfolioContent;
