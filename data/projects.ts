export type Project = {
  id: string;
  name: string;
  category: string;
  subtitle: string;
  year: string;
  summary: string;
  technologies: readonly string[];
  topics: readonly string[];
  repository?: string;
  preview?: { src: string; width: number; height: number; alt: string };
};

export const projects: readonly Project[] = [
  {
    id: "flowstateos",
    name: "FlowStateOS",
    category: "Real-Time Systems",
    subtitle: "Real-Time Developer Workspace",
    year: "2025",
    summary: "A unified developer workspace bringing code, notes, tasks and real-time collaboration together.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "WebSockets", "JWT"],
    topics: [
      "Modular workspace architecture for editing, notes and tasks",
      "WebSocket communication and state synchronization",
      "Session management and persistent workspace data",
      "JWT authentication and protected routes",
    ],
  },
  {
    id: "quickai",
    name: "QuickAI",
    category: "Artificial Intelligence",
    subtitle: "AI SaaS Platform",
    year: "2025",
    summary: "A full-stack SaaS platform for AI-powered content generation and image processing.",
    technologies: ["React", "Tailwind CSS", "Node.js", "Express.js", "AI APIs"],
    topics: [
      "Third-party AI API integration and REST API workflows",
      "Backend validation, error handling and rate control",
      "User sessions and usage tracking",
    ],
    repository: "https://github.com/Divyanshu9329/QuickAI",
  },
  {
    id: "youspot",
    name: "YouSpot",
    category: "Decentralized Technology",
    subtitle: "Decentralized Media Streaming Platform",
    year: "2024",
    summary: "A Web3 media platform exploring decentralized storage and digital content ownership.",
    technologies: ["React", "Solidity", "IPFS"],
    topics: [
      "Decentralized content storage and smart contract integration",
      "Content publishing and transaction logic",
      "Responsive UI development in a three-member team",
    ],
  },
];
