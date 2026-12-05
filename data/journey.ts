export const journeyChapters = [
  { year: "2022", label: "The beginning", title: "Building the foundations." },
  { year: "2024", label: "Exploration & recognition", title: "Beyond the classroom." },
  { year: "2025", label: "Real experience", title: "From ideas to implementation." },
  { year: "2026", label: "A new chapter", title: "The journey continues." },
] as const;

export const education = {
  institution: "Acropolis Institute of Technology and Research, Indore",
  degree: "B.Tech in Information Technology",
  start: { value: "2022-11", label: "November 2022" },
  end: { value: "2026-06", label: "June 2026" },
  coursework: [
    "Data Structures and Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Operating Systems",
    "Computer Networks",
  ],
} as const;

export const recognition = [
  {
    rank: "1st",
    event: "BLOCKATHON 2024",
    summary: "First place among 50+ competing teams. Led a team to develop a blockchain solution.",
  },
  {
    rank: "2nd",
    event: "DCC Hackathon 2024",
    summary: "Second place. Led frontend development for a real-time application using React and Tailwind CSS.",
  },
] as const;

export const internship = {
  company: "TechCoupling Solution LLP",
  role: "MERN Stack Intern",
  start: { value: "2025-09", label: "September 2025" },
  end: { value: "2026-01", label: "January 2026" },
  location: "Remote",
  summary: "Worked on enterprise resource planning software, contributing to business-critical modules and backend systems.",
  contributions: [
    "Developed and maintained Inventory, Payroll, GST Billing and Stock Ledger modules.",
    "Worked with React, Node.js, Express and MySQL.",
    "Designed JWT-based authentication and role-based access control.",
    "Developed RESTful APIs and worked on SQL query optimization and database indexing.",
    "Collaborated on production debugging, legacy code refactoring and feature releases.",
  ],
} as const;

export const leadership = {
  role: "Content Head",
  organization: "Blockchain Technology Club",
  count: "5+",
  summary: "Organized 5+ events and led blockchain awareness initiatives.",
} as const;
