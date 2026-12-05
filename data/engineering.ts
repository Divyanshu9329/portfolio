export const principles = [
  { title: "Understand before building.", note: "Start with the people, the problem and the constraints. Then decide what the software needs to do." },
  { title: "Simplicity is a feature.", note: "Make the common path easy to follow and keep the system easy to change." },
  { title: "Design for real people.", note: "Treat accessibility, clear feedback and useful error messages as part of the work." },
  { title: "Question the defaults.", note: "Choose tools and patterns that fit the problem. Revisit the choice when the constraints change." },
  { title: "Never stop learning.", note: "Try ideas in small projects, study what breaks and carry those lessons into the next build." },
] as const;

export const toolkit = [
  { name: "Languages", items: ["JavaScript", "C/C++", "SQL"] },
  { name: "Frontend", items: ["React", "HTML", "CSS", "Tailwind CSS"] },
  { name: "Backend", items: ["Node.js", "Express.js", "REST APIs", "WebSockets", "JWT authentication"] },
  { name: "Databases", items: ["MySQL", "MongoDB"] },
  { name: "Fundamentals", items: ["Data structures & algorithms", "Object-oriented programming", "Database management systems", "Operating systems", "Computer networks"] },
  { name: "Tools", items: ["Git", "GitHub", "Postman", "VS Code"] },
] as const;
