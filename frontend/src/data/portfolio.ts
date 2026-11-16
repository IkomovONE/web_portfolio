export const personalInfo = {
  name: "Daniil Komov",
  title: "Junior Software Engineer",
  tagline: "Backend systems, cloud-native architecture & API design. MSc Information Technology.",
  email: "daniil_komov@icloud.com",
  phone: "+358 45 196 5940",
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
    {
      title: "AI integrations",
      detail: "Connecting language models to real systems, from sensor data sent to the OpenAI API to a personal assistant on a Raspberry Pi",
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

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  github: string;
  demo: string;
  images: ProjectImage[];
}

export const projects: Project[] = [
  {
    id: 7,
    title: "Trusted Trade Gateway",
    description:
      "A seller-side gateway that lets an external purchasing agent find products, get fixed-price quotes and place orders with a food-service wholesaler, within limits a human sets. Built for the Valio Aimo Trusted Trade Agents challenge at Junction 2026.",
    tags: ["Python", "FastAPI", "PostgreSQL", "MCP", "LLM agents"],
    github: "https://github.com/IkomovONE/trusted-trade-gateway",
    demo: "https://demo.valioaimo.online",
    images: [
      { src: "/images/hackathon/orders.jpg", alt: "Orders waiting for approval in the gateway dashboard", width: 2000, height: 1124 },
      { src: "/images/hackathon/flow.jpg", alt: "The purchase flow graph, from buyer request to signed order", width: 2000, height: 1128 },
      { src: "/images/hackathon/stage-1.jpg", alt: "Presenting the project on the stage at Junction 2026", width: 1600, height: 900 },
      { src: "/images/hackathon/stage-2.jpg", alt: "The project on the big screen at Junction 2026", width: 1600, height: 900 },
      { src: "/images/hackathon/team.jpg", alt: "The team at Junction 2026", width: 900, height: 1600 },
    ],
  },
  {
    id: 1,
    title: "CloudBridge",
    description:
      "Web application which gathers deals on electronics from Finnish stores and shows the best ones based on the user's selection. The whole app is hosted on AWS, with its own backend, frontend, scraper service, database and authentication service.",
    tags: ["AWS", "Go", "TypeScript", "Docker"],
    github: "https://github.com/IkomovONE/CloudBridge",
    demo: "",
    images: [],
  },
  {
    id: 2,
    title: "IoTQuarium",
    description:
      "IoT system that collects, stores and sends aquarium environment data to the OpenAI API for analysis, and suggests maintenance actions based on the evaluation.",
    tags: ["Python", "OpenAI API", "IoT", "FastAPI"],
    github: "https://github.com/IkomovONE/IoTQuarium_Monitoring",
    demo: "",
    images: [],
  },
  {
    id: 3,
    title: "Raspberry Personal AI",
    description:
      "A personal AI assistant running locally on a Raspberry Pi, with a Telegram bot as the interface.",
    tags: ["Python", "Raspberry Pi", "Telegram"],
    github: "https://github.com/IkomovONE/RaspberryPersonalAI",
    demo: "",
    images: [],
  },
  {
    id: 4,
    title: "Live Flight Tracker",
    description:
      "An experimental web application for live flight tracking, with search for public figures' and other privacy-free aircraft.",
    tags: ["JavaScript", "Web"],
    github: "https://github.com/IkomovONE/LiveFlightTracker",
    demo: "",
    images: [],
  },
  {
    id: 5,
    title: "Hybrid Database Example",
    description:
      "A working example of a hybrid system of two databases. Dummy data lives in MongoDB and SQL, and a frontend reads, inserts, edits and deletes across both.",
    tags: ["Python", "MongoDB", "SQL"],
    github: "https://github.com/IkomovONE/HybridDB_Usage_Example",
    demo: "",
    images: [],
  },
  {
    id: 6,
    title: "Parallel Zip",
    description:
      "Operating Systems course project: pzip compresses and unpacks zip files using parallel processing.",
    tags: ["C", "Parallel processing"],
    github: "https://github.com/IkomovONE/Parallel_Zip",
    demo: "",
    images: [],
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
