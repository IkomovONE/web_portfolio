export const personalInfo = {
  name: "Alex Morgan",
  title: "Full Stack Developer",
  tagline: "Building scalable web applications with modern technologies",
  email: "alex.morgan@email.com",
  github: "https://github.com/alexmorgan",
  linkedin: "https://linkedin.com/in/alexmorgan",
  twitter: "https://twitter.com/alexmorgan",
  location: "San Francisco, CA",
  avatar: "/images/avatar.jpg",
};

export const about = {
  description: `I'm a passionate Full Stack Developer with 5+ years of experience building web applications that solve real-world problems. My expertise spans the entire development lifecycle—from architecting scalable backend systems to crafting intuitive, responsive user interfaces.

When I'm not coding, you'll find me contributing to open-source projects, writing technical articles, or exploring new technologies. I believe in clean code, thoughtful architecture, and continuous learning.`,
  highlights: [
    "5+ years of professional development experience",
    "Expert in React, Node.js, TypeScript, and cloud platforms",
    "Strong advocate for test-driven development and code quality",
    "Experience leading teams and mentoring junior developers",
    "Active open-source contributor with 2k+ GitHub stars",
  ],
  education: [
    {
      degree: "B.S. Computer Science",
      school: "Stanford University",
      year: "2019",
    },
  ],
};

export const skills = {
  frontend: [
    { name: "React", level: 95 },
    { name: "Next.js", level: 90 },
    { name: "TypeScript", level: 92 },
    { name: "Tailwind CSS", level: 88 },
    { name: "Vue.js", level: 75 },
    { name: "Three.js", level: 70 },
  ],
  backend: [
    { name: "Node.js", level: 90 },
    { name: "PostgreSQL", level: 85 },
    { name: "MongoDB", level: 80 },
    { name: "Redis", level: 82 },
    { name: "GraphQL", level: 78 },
    { name: "Python", level: 75 },
  ],
  devops: [
    { name: "Docker", level: 85 },
    { name: "AWS", level: 80 },
    { name: "Kubernetes", level: 70 },
    { name: "CI/CD", level: 88 },
    { name: "Terraform", level: 65 },
    { name: "Linux", level: 82 },
  ],
  tools: [
    { name: "Git", level: 95 },
    { name: "VS Code", level: 92 },
    { name: "Figma", level: 70 },
    { name: "Postman", level: 85 },
    { name: "Jest/Cypress", level: 80 },
    { name: "Notion", level: 88 },
  ],
};

export const projects = [
  {
    id: 1,
    title: "TaskFlow",
    description: "A collaborative project management tool with real-time updates, team workspaces, and advanced analytics. Built for distributed teams.",
    image: "/images/projects/taskflow.jpg",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Socket.io", "Tailwind"],
    github: "https://github.com/alexmorgan/taskflow",
    demo: "https://taskflow.demo.com",
    featured: true,
  },
  {
    id: 2,
    title: "DevMetrics",
    description: "Developer productivity dashboard integrating with GitHub, Jira, and CI/CD pipelines to provide actionable insights on team velocity and code quality.",
    image: "/images/projects/devmetrics.jpg",
    tags: ["React", "Node.js", "GraphQL", "Redis", "Docker"],
    github: "https://github.com/alexmorgan/devmetrics",
    demo: "https://devmetrics.demo.com",
    featured: true,
  },
  {
    id: 3,
    title: "CloudSync",
    description: "End-to-end encrypted file synchronization service with selective sync, version history, and cross-platform support.",
    image: "/images/projects/cloudsync.jpg",
    tags: ["Rust", "WebAssembly", "IndexedDB", "WebRTC", "AWS S3"],
    github: "https://github.com/alexmorgan/cloudsync",
    demo: "https://cloudsync.demo.com",
    featured: false,
  },
  {
    id: 4,
    title: "API Gateway",
    description: "High-performance API gateway with rate limiting, authentication, request/response transformation, and comprehensive observability.",
    image: "/images/projects/apigateway.jpg",
    tags: ["Go", "Kubernetes", "Prometheus", "OpenTelemetry", "NGINX"],
    github: "https://github.com/alexmorgan/api-gateway",
    demo: null,
    featured: false,
  },
  {
    id: 5,
    title: "CodeReview AI",
    description: "AI-powered code review assistant that analyzes PRs for bugs, security issues, and style violations. Integrates with GitHub and GitLab.",
    image: "/images/projects/codereview.jpg",
    tags: ["Python", "FastAPI", "Transformers", "PostgreSQL", "Celery"],
    github: "https://github.com/alexmorgan/codereview-ai",
    demo: "https://codereview.demo.com",
    featured: true,
  },
  {
    id: 6,
    title: "MicroAuth",
    description: "Lightweight authentication microservice supporting OAuth2, OIDC, SAML, and WebAuthn with multi-factor authentication.",
    image: "/images/projects/microauth.jpg",
    tags: ["Go", "PostgreSQL", "Redis", "Docker", "Kubernetes"],
    github: "https://github.com/alexmorgan/microauth",
    demo: null,
    featured: false,
  },
];

export const experience = [
  {
    id: 1,
    role: "Senior Full Stack Engineer",
    company: "TechCorp Inc.",
    period: "2022 - Present",
    location: "San Francisco, CA",
    description: [
      "Lead development of core platform serving 10M+ users",
      "Architected migration from monolith to microservices",
      "Mentor 5 junior engineers and conduct code reviews",
      "Reduced API latency by 40% through caching optimization",
    ],
  },
  {
    id: 2,
    role: "Full Stack Developer",
    company: "StartupXYZ",
    period: "2020 - 2022",
    location: "Remote",
    description: [
      "Built and maintained 3 customer-facing applications",
      "Implemented CI/CD pipelines reducing deploy time by 60%",
      "Designed RESTful APIs and GraphQL schemas",
      "Collaborated with design team on component library",
    ],
  },
  {
    id: 3,
    role: "Junior Developer",
    company: "Digital Agency",
    period: "2019 - 2020",
    location: "New York, NY",
    description: [
      "Developed responsive websites for diverse clients",
      "Learned modern React patterns and TypeScript",
      "Participated in agile ceremonies and sprint planning",
      "Contributed to internal tooling and automation",
    ],
  },
];