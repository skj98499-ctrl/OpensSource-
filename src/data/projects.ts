export type Project = {
  id: number;
  name: string;
  description: string;
  domain: string;
  technologies: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  stars: number;
  beginnerFriendly: boolean;
  goodFirstIssue: boolean;
  dateAdded: string;
  githubUrl: string;
};

export const projects: Project[] = [
  {
    id: 1,
    name: "Nellavio Dashboard",
    description:
      "An open-source dashboard starter built with Next.js, TypeScript, and Tailwind CSS.",
    domain: "Web Development",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    difficulty: "Intermediate",
    stars: 496,
    beginnerFriendly: true,
    goodFirstIssue: true,
    dateAdded: "2026-08-18",
    githubUrl: "https://github.com/nellavio/nellavio",
  },

  {
    id: 2,
    name: "Vercel AI Chatbot",
    description:
      "An open-source AI chatbot application built with Next.js and modern AI tooling.",
    domain: "AI/ML",
    technologies: ["Next.js", "React", "TypeScript", "AI SDK"],
    difficulty: "Intermediate",
    stars: 20400,
    beginnerFriendly: false,
    goodFirstIssue: true,
    dateAdded: "2026-08-17",
    githubUrl: "https://github.com/vercel/chatbot",
  },

  {
    id: 3,
    name: "Express MongoDB TypeScript API",
    description:
      "A REST API starter using Node.js, Express, TypeScript, and MongoDB.",
    domain: "Backend",
    technologies: ["Node.js", "Express", "TypeScript", "MongoDB"],
    difficulty: "Intermediate",
    stars: 8,
    beginnerFriendly: true,
    goodFirstIssue: true,
    dateAdded: "2026-08-16",
    githubUrl:
      "https://github.com/GonzaloHirsch/express-mongo-typescript-api",
  },

  {
    id: 4,
    name: "FastAPI Full Stack Template",
    description:
      "A full-stack application template using FastAPI, React, PostgreSQL, Docker, and GitHub Actions.",
    domain: "DevOps",
    technologies: [
      "FastAPI",
      "React",
      "PostgreSQL",
      "Docker",
      "GitHub Actions",
    ],
    difficulty: "Advanced",
    stars: 43400,
    beginnerFriendly: false,
    goodFirstIssue: false,
    dateAdded: "2026-08-15",
    githubUrl:
      "https://github.com/fastapi/full-stack-fastapi-template",
  },

  {
    id: 5,
    name: "Scikit-learn",
    description:
      "An open-source Python machine-learning library for classification, regression, clustering, preprocessing, and model selection.",
    domain: "AI/ML",
    technologies: ["Python", "Scikit-learn", "NumPy"],
    difficulty: "Advanced",
    stars: 66200,
    beginnerFriendly: true,
    goodFirstIssue: true,
    dateAdded: "2026-08-14",
    githubUrl: "https://github.com/scikit-learn/scikit-learn",
  },

  {
    id: 6,
    name: "React Component Library",
    description:
      "An open-source React component library using TypeScript and Storybook.",
    domain: "Web Development",
    technologies: ["React", "TypeScript", "Storybook"],
    difficulty: "Advanced",
    stars: 782,
    beginnerFriendly: false,
    goodFirstIssue: false,
    dateAdded: "2026-08-13",
    githubUrl:
      "https://github.com/HarveyD/react-component-library",
  },

  {
    id: 7,
    name: "Scrapy",
    description:
      "A fast, high-level Python web crawling and scraping framework for extracting structured data.",
    domain: "Automation",
    technologies: ["Python", "Scrapy", "Web Scraping"],
    difficulty: "Intermediate",
    stars: 61900,
    beginnerFriendly: true,
    goodFirstIssue: true,
    dateAdded: "2026-08-12",
    githubUrl: "https://github.com/scrapy/scrapy",
  },

  {
    id: 8,
    name: "Kubernetes",
    description:
      "The official Kubernetes project for container orchestration and cloud-native application management.",
    domain: "DevOps",
    technologies: ["Kubernetes", "Go", "Docker", "YAML"],
    difficulty: "Advanced",
    stars: 124000,
    beginnerFriendly: false,
    goodFirstIssue: true,
    dateAdded: "2026-08-11",
    githubUrl: "https://github.com/kubernetes/kubernetes",
  },

  {
    id: 9,
    name: "Pandas",
    description:
      "An open-source Python library providing high-performance data structures and data analysis tools.",
    domain: "Data Science",
    technologies: ["Python", "Pandas", "NumPy"],
    difficulty: "Intermediate",
    stars: 48900,
    beginnerFriendly: true,
    goodFirstIssue: true,
    dateAdded: "2026-08-10",
    githubUrl: "https://github.com/pandas-dev/pandas",
  },

  {
    id: 10,
    name: "FastAPI",
    description:
      "A modern, high-performance Python web framework for building APIs.",
    domain: "Backend",
    technologies: ["Python", "FastAPI", "Pydantic"],
    difficulty: "Intermediate",
    stars: 98600,
    beginnerFriendly: true,
    goodFirstIssue: true,
    dateAdded: "2026-08-09",
    githubUrl: "https://github.com/fastapi/fastapi",
  },

  {
    id: 11,
    name: "Vercel AI SDK",
    description:
      "An open-source TypeScript toolkit for building AI-powered applications and agents.",
    domain: "AI/ML",
    technologies: ["TypeScript", "AI SDK", "Next.js"],
    difficulty: "Intermediate",
    stars: 24900,
    beginnerFriendly: true,
    goodFirstIssue: true,
    dateAdded: "2026-08-08",
    githubUrl: "https://github.com/vercel/ai",
  },

  {
    id: 12,
    name: "React",
    description:
      "An open-source JavaScript library for building component-based user interfaces.",
    domain: "Web Development",
    technologies: ["React", "JavaScript", "JSX"],
    difficulty: "Intermediate",
    stars: 245000,
    beginnerFriendly: true,
    goodFirstIssue: true,
    dateAdded: "2026-08-07",
    githubUrl: "https://github.com/facebook/react",
  },

  {
    id: 13,
    name: "TypeScript",
    description:
      "An open-source programming language that adds static typing to JavaScript.",
    domain: "Programming",
    technologies: ["TypeScript", "JavaScript", "Compiler"],
    difficulty: "Advanced",
    stars: 109000,
    beginnerFriendly: false,
    goodFirstIssue: false,
    dateAdded: "2026-08-06",
    githubUrl: "https://github.com/microsoft/TypeScript",
  },

  {
    id: 14,
    name: "NumPy",
    description:
      "A fundamental Python package for scientific computing and numerical operations.",
    domain: "Data Science",
    technologies: ["Python", "NumPy", "Scientific Computing"],
    difficulty: "Intermediate",
    stars: 32100,
    beginnerFriendly: true,
    goodFirstIssue: true,
    dateAdded: "2026-08-05",
    githubUrl: "https://github.com/numpy/numpy",
  },

  {
    id: 15,
    name: "Ansible",
    description:
      "An open-source automation platform for application deployment, configuration management, and orchestration.",
    domain: "DevOps",
    technologies: ["Python", "Ansible", "Automation", "YAML"],
    difficulty: "Advanced",
    stars: 68700,
    beginnerFriendly: false,
    goodFirstIssue: true,
    dateAdded: "2026-08-04",
    githubUrl: "https://github.com/ansible/ansible",
  },

  {
    id: 16,
    name: "Docker Compose",
    description:
      "An open-source tool for defining and running multi-container applications using Docker.",
    domain: "DevOps",
    technologies: ["Docker", "Docker Compose", "YAML"],
    difficulty: "Intermediate",
    stars: 37400,
    beginnerFriendly: true,
    goodFirstIssue: true,
    dateAdded: "2026-08-03",
    githubUrl: "https://github.com/docker/compose",
  },

  {
    id: 17,
    name: "FastAPI React Template",
    description:
      "A full-stack template combining FastAPI, React, PostgreSQL, SQLAlchemy, and Docker.",
    domain: "Full Stack",
    technologies: [
      "FastAPI",
      "React",
      "PostgreSQL",
      "Docker",
    ],
    difficulty: "Advanced",
    stars: 2600,
    beginnerFriendly: false,
    goodFirstIssue: true,
    dateAdded: "2026-08-02",
    githubUrl: "https://github.com/Buuntu/fastapi-react",
  },

  {
    id: 18,
    name: "FastAPI React PostgreSQL Boilerplate",
    description:
      "A full-stack boilerplate using React, FastAPI, PostgreSQL, Docker, and authentication.",
    domain: "Full Stack",
    technologies: [
      "FastAPI",
      "React",
      "PostgreSQL",
      "Docker",
    ],
    difficulty: "Advanced",
    stars: 55,
    beginnerFriendly: false,
    goodFirstIssue: false,
    dateAdded: "2026-08-01",
    githubUrl:
      "https://github.com/isakbosman/full-stack-fastapi-react-postgres-boilerplate",
  },

  {
    id: 19,
    name: "FastAPI React Boilerplate",
    description:
      "A minimal FastAPI backend and React frontend boilerplate organized with Docker Compose.",
    domain: "Full Stack",
    technologies: [
      "FastAPI",
      "React",
      "SQLAlchemy",
      "Docker Compose",
    ],
    difficulty: "Intermediate",
    stars: 28,
    beginnerFriendly: true,
    goodFirstIssue: true,
    dateAdded: "2026-07-31",
    githubUrl:
      "https://github.com/Nowado/fastapi-react-boilerplate",
  },

  {
    id: 20,
    name: "FastAPI React TypeScript Template",
    description:
      "A production-oriented template combining FastAPI, React TypeScript, MongoDB, Redis, and Docker.",
    domain: "Full Stack",
    technologies: [
      "FastAPI",
      "React",
      "TypeScript",
      "MongoDB",
      "Redis",
      "Docker",
    ],
    difficulty: "Advanced",
    stars: 4,
    beginnerFriendly: false,
    goodFirstIssue: false,
    dateAdded: "2026-07-30",
    githubUrl:
      "https://github.com/yagnesh97/fastapi-react-template",
  },
];