export const personalInfo = {
  name: "Daniil Komov",
  title: "Junior Software Engineer",
  tagline: "Backend systems, cloud-native architecture & API design. MSc Information Technology.",
  email: "daniil_komov@icloud.com",
  github: "https://github.com/IkomovONE",
  linkedin: "https://linkedin.com/in/daniilkomov",
  twitter: "",
  location: "Vantaa, Finland",
  avatar: "/images/avatar.jpg",
};

export const about = {
  description: `Junior software engineer (MSc in Information Technology, graduated July 2026) focused on backend systems, cloud-native architecture and API design. Built and deployed full-stack applications with Go, TypeScript and AWS. Looking for a junior developer or cloud engineer role.

Most of my work sits on AWS and I care about the parts of a system that nobody sees until they break. I am happiest close to the metal: shaping an API contract, watching a service handle real traffic, or trimming a deployment from twenty minutes down to two.`,
  focus: [
    {
      title: "Backend engineering",
      detail: "REST APIs and services in Go, Python, Java and Node",
    },
    {
      title: "Cloud infrastructure",
      detail: "AWS, Docker, Nginx and CI/CD pipelines that survive a deploy",
    },
    {
      title: "API design",
      detail: "Versioned, documented interfaces other teams can build against",
    },
  ],
  highlights: [
    "MSc in Software & Systems Engineering from LUT University (2024)",
    "Full-stack development with Go, TypeScript, Python, Java",
    "Cloud-native architecture on AWS (EC2, S3, DynamoDB, Cognito, API Gateway)",
    "Experience with Docker, Nginx, CI/CD, and microservices",
    "AI-assisted development (GitHub Copilot, Claude Code) and LLM API integration",
  ],
  education: [
    {
      degree: "MSc Software and Systems Engineering",
      school: "LUT University, Lahti campus",
      year: "2021 to 2024",
    },
    {
      degree: "International Baccalaureate (IB)",
      school: "Imatran Yhteislukio",
      year: "2018 to 2021",
    },
  ],
};

export const skills = {
  frontend: ["TypeScript", "React", "Vue.js", "SvelteKit", "JavaScript", "HTML", "CSS"],
  backend: ["Go", "Python", "Java", "Node.js", "REST APIs", "FastAPI", "Gin"],
  devops: [
    "AWS (EC2, S3, DynamoDB, Cognito, API Gateway)",
    "Docker",
    "Nginx",
    "Git",
    "SQL",
    "MongoDB",
    "CI/CD",
    "Linux",
  ],
  tools: ["VS Code", "GitHub Copilot", "Claude Code", "Postman", "Jira", "Scrum", "Firebase"],
};

export const exploring = ["Kubernetes", "GraphQL", "Rust", "AI/ML integration", "System design"];

export const projects = [
  {
    id: 1,
    title: "CloudBridge",
    description:
      "Full-stack cloud application for discovering and comparing electronics deals across major Finnish retailers. Deployed with production-grade cloud architecture on AWS with secure authentication and modern UI.",
    tags: ["Go", "TypeScript", "AWS", "Docker", "React"],
    github: "https://github.com/IkomovONE/CloudBridge",
    demo: "",
  },
  {
    id: 2,
    title: "IoTQuarium",
    description:
      "IoT system which collects and sends aquarium data to OpenAI for suggestions based on the evaluation. Inspired by passion for aquariums and wanting to improve the experience of aquarium keeping.",
    tags: ["Python", "OpenAI API", "IoT", "FastAPI"],
    github: "https://github.com/IkomovONE/IoTQuarium",
    demo: "",
  },
];

export const experience = [
  {
    id: 1,
    role: "Backend Developer & Integration Engineer",
    company: "Triplan Oy (Capstone Project)",
    period: "Jan 2024 to May 2024",
    location: "LUT University / Remote",
    description: [
      "Built a launchpad for Triplan's solutions in a Scrum team owning backend development and system integrations",
      "Designed and implemented REST APIs and backend services",
      "Worked with cloud infrastructure and deployment pipelines",
      "Collaborated in a Scrum team with sprint planning and retrospectives",
    ],
  },
  {
    id: 2,
    role: "Software Engineering Student",
    company: "LUT University",
    period: "2021 to 2024",
    location: "Lahti, Finland",
    description: [
      "MSc in Software and Systems Engineering (graduated July 2026)",
      "Coursework: Operating Systems, System Programming, Foundations of Computer Science, Information Processing",
      "Capstone project with industry partner Triplan Oy",
      "Developed multiple full-stack projects using Go, Python, TypeScript, and cloud technologies",
    ],
  },
];

export const recommendations = [
  {
    name: "Joni Turunen",
    role: "CTO | Architect | Executive Team Member | Process Owner at Triplan",
    text: "I highly recommend Daniil, who impressed us at Triplan during his Capstone project with LUT University last year. His humility, honesty, and excellent work ethic made him a standout team member. Daniil consistently tackled challenges independently and took full ownership of his responsibilities, driving the project's success. His resourcefulness and dedication would make him a valuable asset to any team.",
  },
  {
    name: "Igor Zimarev",
    role: "Junior Software Engineer | Student at University of Helsinki",
    text: "I had the chance to work with Daniil on several courses at LUT University, like Operating Systems and System Programming, Foundations of Computer Science, and Information Processing. Daniil is a great programmer who always brings creative solutions to the table. He's super easy to collaborate with, and his problem-solving skills made working on projects with him really smooth. I'm confident he'll do amazing things in any role he takes on.",
  },
];

export const languages = [
  { name: "Russian", level: "Native" },
  { name: "English", level: "Advanced (C1 to C2)" },
  { name: "Finnish", level: "Intermediate (B1)" },
  { name: "Chinese", level: "Basic (A1)" },
];

export const siteSections = [
  { href: "/about", label: "About", note: "Who I am, what I build, where I studied" },
  { href: "/projects", label: "Projects", note: "Two shipped projects with the source public" },
  { href: "/references", label: "References", note: "What the people I worked with say" },
  { href: "/blog", label: "Blog", note: "Notes on building and running software" },
];

export const nowItems = [
  { label: "Working on", text: "This website, and writing up what I learn while building and running it." },
  { label: "Learning", text: exploring.join(", ") },
  { label: "Looking for", text: "Junior developer or cloud engineer roles" },
];
