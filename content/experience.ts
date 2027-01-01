export type ExperienceEntry = {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  description: string;
  highlights: string[];
  technologies: string[];
};

export const experience: ExperienceEntry[] = [
  {
    id: "exp-freelance",
    period: "Sep 2026 — Present",
    role: "Freelance Full-Stack & Product Developer",
    company: "Self-Employed",
    location: "Ahmedabad, Gujarat",
    description:
      "Designing, building, and deploying end-to-end production products for real-world clients and teams — owning architecture, database modeling, APIs, UI, containerized releases, and ongoing production support.",
    highlights: [
      "Designed, built, and deployed end-to-end production products — including the Stone Management Platform (multi-tenant SaaS) and SecureEye (live biometric attendance system) — owning architecture, database modeling, APIs, UI, and deployment",
      "Managed client discovery, technical scoping, containerized releases (Docker, Nginx/Caddy, GitHub Actions CI/CD), and ongoing production support across cloud and self-hosted environments",
    ],
    technologies: [
      "Next.js 15",
      "React 18/19",
      "NestJS",
      "Express.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma ORM",
      "WebSockets",
      "Docker",
      "Caddy",
      "Nginx",
      "GitHub Actions",
      "GCP",
    ],
  },
  {
    id: "exp-1",
    period: "Feb 2023 — Aug 2026",
    role: "MERN Stack Developer",
    company: "Agile Infoways",
    location: "Ahmedabad, Gujarat",
    description:
      "Designed and built scalable RESTful APIs, database schemas, and responsive web applications in Agile/Scrum sprints — delivering reusable UI component libraries, auth/RBAC workflows, and automated CI/CD pipelines.",
    highlights: [
      "Designed and built scalable RESTful APIs, database schemas, and auth/RBAC workflows using Node.js, NestJS, Express.js, PostgreSQL (Prisma), and MongoDB across production client applications",
      "Engineered responsive web applications using React.js, Next.js, and TypeScript, reducing page load times by 40% via code-splitting, route lazy loading, and asset optimization",
      "Delivered reusable UI component libraries and integrated complex APIs across 5+ client projects, cutting subsequent development turnaround by 20%",
      "Implemented automated CI/CD workflows with GitHub Actions (typecheck, linting, build verification) and owned production debugging and release stability, maintaining zero critical regressions",
      "Collaborated in cross-functional teams of 6–10 engineers and designers; led direct client calls for requirement gathering, feature scoping, and sprint delivery in Agile/Scrum environments",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Node.js",
      "NestJS",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "MongoDB",
      "TanStack Query",
      "Zustand",
      "GitHub Actions",
      "Docker",
      "Tailwind CSS",
    ],
  },
  {
    id: "exp-2",
    period: "2019 — 2023",
    role: "Bachelor of Engineering — Computer Engineering",
    company: "Gujarat Technological University",
    location: "Ahmedabad, Gujarat",
    description:
      "Graduated with CGPA 8.12 / 10. Built foundational mastery in computer science fundamentals, data structures, algorithms, relational database systems, and full-stack software engineering.",
    highlights: [
      "Graduated with 8.12 / 10 CGPA in Computer Engineering",
      "Specialized in Software Engineering, Relational Database Systems, and Web Technologies",
      "Designed and developed full-stack academic projects and capstone software applications",
    ],
    technologies: ["JavaScript", "SQL", "Database Systems", "Data Structures", "Algorithms", "Web Technologies"],
  },
];
