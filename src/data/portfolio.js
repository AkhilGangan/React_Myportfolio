/**
 * All portfolio content lives here so the components stay presentational.
 * Sources: Akhil's resumes, public GitHub repositories, the
 * certificates in public/certificates and details provided by Akhil.
 */
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import {
  LuBot,
  LuBrain,
  LuChartLine,
  LuDatabase,
  LuLayers,
  LuListTodo,
  LuMail,
  LuMonitor,
  LuScanFace,
  LuServer,
  LuShare2,
  LuShoppingCart,
  LuVideo,
  LuWorkflow,
  LuWrench,
} from "react-icons/lu";
import {
  SiAngular,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithubcopilot,
  SiGitlab,
  SiJavascript,
  SiJira,
  SiLinux,
  SiMinio,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPandas,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiReact,
  SiRedux,
  SiScikitlearn,
  SiSonarqubeserver,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
} from "react-icons/si";

export const profile = {
  name: "Akhil Gangan",
  initials: "AG",
  role: "Full Stack AI Developer",
  location: "Mumbai, India",
  email: "akhilg7162@gmail.com",
  github: "https://github.com/AkhilGangan",
  linkedin: "https://www.linkedin.com/in/akhil-gangan/",
  company: "GoPrime Networks",
  intro:
    "I'm a Full Stack AI Developer with about three years of experience at GoPrime Networks — building Angular, React and Next.js frontends, NestJS and FastAPI services, and GPU-backed video processing APIs. My academic background is in deep learning, computer vision and NLP.",
};

export const socialLinks = [
  { label: "GitHub", href: profile.github, icon: FaGithub, external: true },
  { label: "LinkedIn", href: profile.linkedin, icon: FaLinkedinIn, external: true },
  { label: "Email", href: `mailto:${profile.email}`, icon: LuMail },
];

/** Order follows what reviewers look for first: shipped work, then context. */
export const navLinks = [
  { id: "projects", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

/**
 * The interactive terminal in the hero. Each tab "runs" a command and prints
 * a JSON-style answer built only from facts elsewhere in this file.
 */
export const consoleTabs = [
  {
    id: "whoami",
    command: "whoami",
    output: {
      name: "Akhil Gangan",
      role: "Full Stack AI Developer",
      now: "Full Stack Developer @ GoPrime Networks",
      experience: "~3 yrs",
      location: "Mumbai, India",
    },
  },
  {
    id: "stack",
    command: "stack --top",
    output: {
      frontend: ["Angular", "React", "Next.js"],
      backend: ["NestJS", "FastAPI", "Node.js"],
      ai_ml: ["PyTorch", "TensorFlow", "CV", "NLP"],
      data: ["MongoDB", "PostgreSQL", "MySQL"],
    },
  },
  {
    id: "shipped",
    command: "ls ./shipped",
    output: {
      gpu_video_apis: 3,
      pharma_activities: "100+",
      deploy: "Linux · Uvicorn · systemd",
      security: "Auth · RBAC · cron jobs",
    },
  },
  {
    id: "education",
    command: "cat education.json",
    output: {
      msc_cs_cgpa: 9.33,
      bsc_cs_cgpa: 9.38,
      university: "University of Mumbai",
      focus: ["Deep learning", "CV", "NLP"],
    },
  },
];

export const stats = [
  { value: "~3 yrs", label: "Professional experience" },
  { value: "100+", label: "Pharma marketing activities delivered" },
  { value: "9.33", label: "M.Sc. Computer Science CGPA" },
];

export const about = {
  paragraphs: [
    "I work across the whole stack at GoPrime Networks and Systems in Mumbai. Day to day that means Angular, React and Next.js interfaces, NestJS and Node.js APIs with authentication and role-based access, and data in MongoDB, PostgreSQL and MySQL.",
    "On the Python side I build FastAPI services — including GPU-backed video processing APIs for green-screen replacement, split-screen generation and video concatenation, deployed on Linux with Uvicorn and systemd.",
    "My M.Sc. and B.Sc. in Computer Science gave me a grounding in AI/ML. I explored deep learning, computer vision and NLP, and built academic projects such as an experimental face-swapping model and a customer churn predictor.",
  ],
  focus: [
    {
      title: "Full-stack engineering",
      icon: LuLayers,
      text: "Responsive Angular, React and Next.js apps wired to well-structured APIs.",
    },
    {
      title: "Backend & APIs",
      icon: LuServer,
      text: "NestJS, Node.js and FastAPI services with auth, RBAC and scheduled jobs.",
    },
    {
      title: "AI & machine learning",
      icon: LuBrain,
      text: "Deep learning, computer vision and NLP with Python, TensorFlow and PyTorch.",
    },
  ],
};

export const skillGroups = [
  {
    id: "ai",
    title: "AI & Machine Learning",
    icon: LuBrain,
    featured: true,
    skills: [
      { name: "Python", icon: SiPython },
      { name: "TensorFlow", icon: SiTensorflow },
      { name: "PyTorch", icon: SiPytorch },
      { name: "Deep Learning" },
      { name: "Computer Vision" },
      { name: "NLP" },
      { name: "scikit-learn", icon: SiScikitlearn },
      { name: "Pandas", icon: SiPandas },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    icon: LuServer,
    skills: [
      { name: "FastAPI", icon: SiFastapi },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "NestJS", icon: SiNestjs },
      { name: "Express", icon: SiExpress },
      { name: "REST APIs" },
      { name: "Auth & RBAC" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    icon: LuMonitor,
    skills: [
      { name: "Angular", icon: SiAngular },
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Redux", icon: SiRedux },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    id: "data",
    title: "Databases & Storage",
    icon: LuDatabase,
    skills: [
      { name: "MongoDB", icon: SiMongodb },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MySQL", icon: SiMysql },
      { name: "MinIO", icon: SiMinio },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Tooling",
    icon: LuWrench,
    skills: [
      { name: "Docker", icon: SiDocker },
      { name: "GitLab", icon: SiGitlab },
      { name: "CI/CD" },
      { name: "Git", icon: SiGit },
      { name: "Linux · systemd", icon: SiLinux },
      { name: "SonarQube", icon: SiSonarqubeserver },
      { name: "JIRA", icon: SiJira },
      { name: "GitHub Copilot", icon: SiGithubcopilot },
    ],
  },
];

/** Timeline entries — professional work first, then the academic AI/ML track. */
export const timeline = [
  {
    kind: "Work",
    period: "Feb 2024 — Present",
    title: "Full Stack Developer",
    org: "GoPrime Networks and Systems Pvt. Ltd.",
    location: "Mumbai, India",
    summary:
      "Building web applications and backend services for pharma marketing — frontend, APIs, databases and deployment.",
    groups: [
      {
        heading: "Full-stack delivery",
        points: [
          "Delivered functionality across 100+ pharma marketing activities using Angular, NestJS and MongoDB.",
          "Built responsive interfaces in Angular, React and Next.js — API integration, reusable components, dynamic branding, forms and admin panels.",
        ],
      },
      {
        heading: "Backend & security",
        points: [
          "Built REST APIs with Node.js and NestJS, implementing authentication, authorization, role-based access and cron jobs.",
          "Migrated Node.js boilerplate to NestJS, improving structure and addressing security and vulnerability concerns.",
          "Integrated MongoDB, PostgreSQL and MySQL for data persistence and backend integrations.",
        ],
      },
      {
        heading: "Python & AI services",
        points: [
          "Developed 3 GPU-backed video processing APIs with Python and FastAPI for green-screen background replacement, split-screen generation and video concatenation.",
          "Deployed the FastAPI services on Linux with Uvicorn and systemd — automatic restarts and log monitoring.",
        ],
      },
    ],
    stack: ["Angular", "React", "Next.js", "NestJS", "FastAPI", "MongoDB", "PostgreSQL", "Docker", "GitLab CI/CD"],
  },
  {
    kind: "Academic",
    period: "2022 — 2024",
    title: "M.Sc. Computer Science — AI/ML focus",
    org: "University of Mumbai",
    summary:
      "Explored deep learning, AI/ML and computer vision through coursework and self-directed projects.",
    groups: [
      {
        points: [
          "Built an experimental face-swapping model using InsightFace and the inswapper model.",
          "Developed a customer churn prediction model — preprocessing, feature analysis, training and evaluation.",
          "Completed NPTEL Data Science for Engineers (Elite) and an ExcelR programme on Deep Learning for NLP & Computer Vision.",
        ],
      },
    ],
    stack: ["Python", "Deep Learning", "Computer Vision", "NLP", "InsightFace"],
  },
];

/**
 * Projects. `type`: Professional | Personal | Academic.
 * `tags` drive the filter tabs. `repo` is the GitHub link, when public.
 */
export const featuredProjects = [
  {
    title: "Video Processing Microservice",
    type: "Professional",
    icon: LuVideo,
    description:
      "Three GPU-backed FastAPI endpoints for green-screen background replacement, split-screen video generation and video concatenation. Runs on Linux under Uvicorn and systemd with automatic restarts and log monitoring.",
    stack: ["Python", "FastAPI", "GPU", "Uvicorn", "systemd", "Linux"],
    flow: ["Video in", "FastAPI", "GPU pipeline", "Video out"],
    highlights: [
      { value: "3", label: "GPU-backed endpoints" },
      { value: "Linux", label: "Uvicorn + systemd, auto-restarts" },
    ],
  },
  {
    title: "Pharma Marketing Activities Platform",
    type: "Professional",
    icon: LuWorkflow,
    description:
      "Frontend workflows, backend services and data integration across 100+ pharma marketing activities — with authentication, role-based access, scheduled jobs, dynamic branding and admin interfaces.",
    stack: ["Angular", "NestJS", "MongoDB", "REST APIs"],
    flow: ["Angular UI", "NestJS API", "Auth · RBAC", "MongoDB"],
    highlights: [
      { value: "100+", label: "marketing activities delivered" },
      { value: "RBAC", label: "auth, roles & scheduled jobs" },
    ],
  },
];

export const projects = [
  {
    title: "Face Swapping Model",
    type: "Academic",
    tags: ["ai"],
    icon: LuScanFace,
    description:
      "An experimental computer-vision project exploring face detection, analysis and identity swapping with InsightFace and the inswapper model. Built while studying deep learning — a learning exercise, not a production system.",
    stack: ["Python", "InsightFace", "inswapper", "Computer Vision"],
  },
  {
    title: "PDF Analysis Chatbot",
    type: "Personal",
    tags: ["ai"],
    icon: LuBot,
    description:
      "AI-powered chatbot that answers natural-language questions about uploaded PDF documents with contextual responses drawn from their content.",
    stack: ["Python", "AI", "NLP"],
  },
  {
    title: "Customer Churn Prediction",
    type: "Academic",
    tags: ["ai"],
    icon: LuChartLine,
    description:
      "Predicts telecom customer churn from demographics, service usage and account features — EDA, preprocessing, Random Forest training and evaluation, served through a Flask web form.",
    stack: ["Python", "Pandas", "scikit-learn", "Flask"],
    repo: "https://github.com/AkhilGangan/ML_PROJECT_CHURN_PREDICTION",
  },
  {
    title: "E-Commerce Platform",
    type: "Personal",
    tags: ["fullstack"],
    icon: LuShoppingCart,
    description:
      "Flipkart-style MERN store with product listing and detail pages, sign-up and login, Redux Thunk state management and a Paytm payment-gateway integration.",
    stack: ["React", "Redux", "Material UI", "Express", "MongoDB"],
    repo: "https://github.com/AkhilGangan/MERN_Stack_Projects/tree/main/ECommerce-Website",
  },
  {
    title: "File Sharing App",
    type: "Personal",
    tags: ["fullstack"],
    icon: LuShare2,
    description:
      "Upload a file and get a shareable download link. Multer handles uploads on an Express REST API, with file metadata stored in MongoDB.",
    stack: ["React", "Node.js", "Express", "Multer", "MongoDB"],
    repo: "https://github.com/AkhilGangan/MERN_Stack_Projects/tree/main/FILE%20SHARING%20APP",
  },
  {
    title: "Todo Management Dashboard",
    type: "Personal",
    tags: ["fullstack"],
    icon: LuListTodo,
    description:
      "React + Vite app with full CRUD against a REST API, summary cards, debounced search, client-side pagination, and loading and error states with retry.",
    stack: ["React", "Vite", "Axios", "REST API"],
    repo: "https://github.com/AkhilGangan/evolution-todo-assessment",
  },
];

export const projectFilters = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & ML" },
  { id: "fullstack", label: "Full Stack" },
];

export const education = [
  {
    degree: "M.Sc. Computer Science",
    institution: "University of Mumbai",
    period: "2022 — 2024",
    cgpa: "9.33",
  },
  {
    degree: "B.Sc. Computer Science",
    institution: "PVG's College of Science & Technology, Ghatkopar",
    university: "University of Mumbai",
    period: "2019 — 2022",
    cgpa: "9.38",
  },
];

/** `file` points to a PDF in public/certificates (opened in a new tab). */
export const certifications = [
  {
    title: "Data Science for Engineers",
    issuer: "NPTEL · IIT Madras",
    date: "Jul–Sep 2023",
    note: "Elite",
    file: "/certificates/nptel-data-science-for-engineers.pdf",
  },
  {
    title: "Deep Learning for NLP & Computer Vision",
    issuer: "ExcelR × CBIT · 30-hour FDP",
    date: "Jul 2023",
    file: "/certificates/excelr-deep-learning-nlp-computer-vision.pdf",
  },
  {
    title: "ChatGPT & Artificial Intelligence",
    issuer: "ExcelR · 30-hour programme",
    date: "May 2023",
    file: "/certificates/excelr-chatgpt-artificial-intelligence.pdf",
  },
  {
    title: "Python Programming & SQL",
    issuer: "ExcelR · 30-hour programme",
    date: "Oct 2022",
    file: "/certificates/excelr-python-programming-sql.pdf",
  },
  {
    title: "Automation Testing & DevOps",
    issuer: "ExcelR · 30-hour programme",
    date: "Aug 2022",
    file: "/certificates/excelr-automation-testing-devops.pdf",
  },
  {
    title: "Namaste React",
    issuer: "Akshay Saini",
    date: "2026",
  },
];

export const achievements = [
  {
    title: "Winner — Treasure Hunt, Inter-College Competition",
    issuer: "Shri Ram College of Commerce, Bhandup",
    date: "Feb 2020",
    file: "/certificates/treasure-hunt-winner-2020.pdf",
  },
  {
    title: "Cultural Volunteer — Annual Function",
    issuer: "PVG's College of Science & Technology",
    date: "2019–20",
    file: "/certificates/cultural-volunteer-2020.pdf",
  },
];
