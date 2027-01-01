/**
 * All portfolio content lives here so the components stay presentational.
 * Sources: Akhil's resumes, public GitHub repositories, the
 * certificates in public/certificates and details provided by Akhil.
 */
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import {
  LuBrain,
  LuDatabase,
  LuFileStack,
  LuImage,
  LuLayers,
  LuMail,
  LuMonitor,
  LuPalette,
  LuPresentation,
  LuServer,
  LuVideo,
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
  SiPm2,
  SiPostgresql,
  SiPuppeteer,
  SiPython,
  SiPytorch,
  SiReact,
  SiRedis,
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
    "Full Stack Developer with about three years at GoPrime Networks, building Angular, React and Next.js frontends and NestJS, Node.js and FastAPI backends for pharma marketing platforms and client products. I pair that with an M.Sc. grounding in deep learning, computer vision and NLP.",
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
      backend: ["NestJS", "Node.js", "FastAPI"],
      data: ["MongoDB", "PostgreSQL", "Redis"],
      ai_ml: ["Python", "Deep learning", "CV", "NLP"],
    },
  },
  {
    id: "shipped",
    command: "ls ./shipped",
    output: {
      featured_projects: 5,
      gpu_video_apis: 3,
      campaign_activities: "100+",
      pdf_pipeline: "Puppeteer · Bull · Redis",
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
    "I'm a Full Stack Developer at GoPrime Networks and Systems in Mumbai, where I've spent about three years taking web applications from interface to deployment — for pharma marketing campaigns and for clients such as Yokohama ATG.",
    "My strongest ground is the backend: REST APIs with JWT authentication, role-based access and scheduled jobs, background processing with Redis and Bull Queue, and services run with Docker, PM2, systemd and GitLab CI/CD. On the frontend I build responsive Angular, React and Next.js interfaces, including configurable branding and admin panels.",
    "My M.Sc. in Computer Science focused on AI/ML — deep learning, computer vision and NLP — backed by NPTEL and ExcelR certifications. Day to day I use AI-assisted tools such as GitHub Copilot and Cline, and I'm keen to bring more machine learning into the products I build.",
  ],
  focus: [
    {
      title: "Full-stack engineering",
      icon: LuLayers,
      text: "Angular, React and Next.js frontends wired to well-structured REST APIs.",
    },
    {
      title: "Backend & APIs",
      icon: LuServer,
      text: "NestJS, Node.js and FastAPI services with auth, RBAC, queues and scheduled jobs.",
    },
    {
      title: "AI & machine learning",
      icon: LuBrain,
      text: "Deep learning, computer vision and NLP from my M.Sc. and certifications.",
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
      { name: "Node.js", icon: SiNodedotjs },
      { name: "NestJS", icon: SiNestjs },
      { name: "FastAPI", icon: SiFastapi },
      { name: "Express", icon: SiExpress },
      { name: "REST APIs" },
      { name: "JWT · RBAC" },
      { name: "Bull Queue" },
      { name: "Puppeteer", icon: SiPuppeteer },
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
      { name: "Redis", icon: SiRedis },
      { name: "MinIO", icon: SiMinio },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Tooling",
    icon: LuWrench,
    skills: [
      { name: "Docker", icon: SiDocker },
      { name: "GitLab CI/CD", icon: SiGitlab },
      { name: "PM2", icon: SiPm2 },
      { name: "Linux · systemd", icon: SiLinux },
      { name: "Git", icon: SiGit },
      { name: "SonarQube", icon: SiSonarqubeserver },
      { name: "JIRA", icon: SiJira },
      { name: "GitHub Copilot", icon: SiGithubcopilot },
      { name: "Cline" },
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
      "Full-stack development of pharma marketing platforms and client products — frontend, REST APIs, databases, background jobs and deployment.",
    groups: [
      {
        heading: "Frontend & full stack",
        points: [
          "Delivered functionality across 100+ pharma marketing activities using Angular, NestJS and MongoDB.",
          "Developed responsive Angular, React and Next.js interfaces — API integration, reusable components, dynamic branding, forms and admin panels.",
          "Contributed to Prime Pixels, a reusable multi-tenant campaign platform, and worked on Cadthaon, an Angular webinar platform with live polls, comments and watch-duration tracking.",
        ],
      },
      {
        heading: "Backend & architecture",
        points: [
          "Built REST APIs with Node.js and NestJS, implementing authentication, authorization, role-based access and scheduled jobs.",
          "Migrated Node.js boilerplate to NestJS, organising the architecture and addressing security and vulnerability concerns.",
          "Contributed backend functionality to the Yokohama ATG catalogue platform, including PDF generation with Puppeteer in Bull Queue jobs and leader election to prevent duplicate cron runs across PM2 instances.",
        ],
      },
      {
        heading: "Services & delivery",
        points: [
          "Developed 3 GPU-backed video processing APIs with Python and FastAPI, and a NestJS image generation microservice for branded campaign posters.",
          "Deployed FastAPI services on Linux with Uvicorn and systemd — automatic restarts and log monitoring.",
          "Worked with GitLab CI/CD, Docker, JIRA and SonarQube, using GitHub Copilot and Cline for AI-assisted development.",
        ],
      },
    ],
    stack: ["Angular", "React", "Next.js", "NestJS", "Node.js", "FastAPI", "MongoDB", "PostgreSQL", "Redis", "Docker", "GitLab CI/CD"],
  },
  {
    kind: "Academic",
    period: "2022 — 2024",
    title: "M.Sc. Computer Science — AI/ML focus",
    org: "University of Mumbai",
    summary: "Studied deep learning, computer vision and NLP, graduating with a CGPA of 9.33.",
    groups: [
      {
        points: [
          "NPTEL Data Science for Engineers (IIT Madras) — Elite certification.",
          "ExcelR programmes in Deep Learning for NLP & Computer Vision and in ChatGPT & Artificial Intelligence.",
        ],
      },
    ],
    stack: ["Python", "Deep Learning", "Computer Vision", "NLP"],
  },
];

/**
 * "Things I've shipped": substantial professional work only.
 * `org` names the employer; `flow` drives the architecture strip.
 */
export const featuredProjects = [
  {
    title: "Yokohama ATG — Tyre Catalogue Automation Platform",
    type: "Professional",
    org: "GoPrime Networks",
    icon: LuFileStack,
    description:
      "Contributed to catalogue automation for Yokohama ATG's Alliance, Galaxy and Primex tyre brands, particularly backend functionality and PDF processing. Admins manage tyre data and generate PDF catalogues, flyers and brochures, rendered with Puppeteer and Chromium in Redis-backed Bull Queue jobs. Secured with JWT and role-based access; leader election keeps cron jobs from running twice across PM2 instances.",
    stack: ["Angular 20", "NestJS 11", "PostgreSQL", "MongoDB", "Redis", "Bull Queue", "Puppeteer", "Docker", "PM2", "GitLab CI/CD"],
    flow: ["Angular admin", "NestJS API", "Bull · Redis", "Puppeteer PDF"],
    highlights: [
      { value: "PDF", label: "catalogues, flyers & brochures" },
      { value: "PM2", label: "leader election, no duplicate crons" },
    ],
  },
  {
    title: "Prime Pixels — Multi-tenant Campaign Platform",
    type: "Professional",
    org: "GoPrime Networks",
    icon: LuPalette,
    description:
      "Contributed to developing a reusable platform for building and managing pharmaceutical marketing campaigns, so each campaign no longer starts from scratch. Supports multiple clients, with branding, themes and campaign settings configured per client through an admin panel.",
    stack: ["Angular", "NestJS", "MongoDB"],
    flow: ["Angular admin", "NestJS API", "MongoDB", "Branded campaign"],
    highlights: [
      { value: "Multi-tenant", label: "per-client branding & themes" },
      { value: "Reusable", label: "configured, not rebuilt, per campaign" },
    ],
  },
  {
    title: "Image Generation Microservice",
    type: "Professional",
    org: "GoPrime Networks",
    icon: LuImage,
    description:
      "Developed a NestJS microservice that generates branded promotional posters for pharmaceutical marketing campaigns, used across 100+ campaign activities.",
    stack: ["NestJS", "Node.js", "Image processing"],
    flow: ["NestJS service", "Image processing", "Branded poster"],
    highlights: [
      { value: "100+", label: "campaign activities" },
      { value: "NestJS", label: "standalone microservice" },
    ],
  },
  {
    title: "Video Processing Microservice",
    type: "Professional",
    org: "GoPrime Networks",
    icon: LuVideo,
    description:
      "Developed three GPU-backed FastAPI video processing APIs for green-screen background replacement, split-screen video generation and video concatenation. The service runs on Linux under Uvicorn and systemd with automatic restarts and log monitoring.",
    stack: ["Python", "FastAPI", "GPU", "Uvicorn", "systemd", "Linux"],
    flow: ["Video in", "FastAPI", "GPU pipeline", "Video out"],
    highlights: [
      { value: "3", label: "GPU-backed endpoints" },
      { value: "Linux", label: "Uvicorn + systemd, auto-restarts" },
    ],
  },
  {
    title: "Cadthaon — Webinar Platform",
    type: "Professional",
    org: "GoPrime Networks",
    icon: LuPresentation,
    description:
      "Worked on developing an Angular-based webinar platform and its features, including live polls, live comments and watch-duration tracking, backed by Node.js REST APIs.",
    stack: ["Angular", "Node.js", "REST APIs"],
    flow: ["Angular UI", "REST APIs", "Node.js", "Polls · comments"],
    highlights: [
      { value: "Live", label: "polls & comments" },
      { value: "Watch time", label: "watch-duration tracking" },
    ],
  },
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
