export const profileInfo = {
  name: "Giren M. Bergonio",
  role: "BSIT Student & Aspiring Full-Stack Developer",
  location: "Pasay City, Philippines",
  bio: "Building responsive web and mobile applications with modern JavaScript, React, Tailwind CSS, and clean UI architecture.",
  email: "your.email@example.com",
  githubUrl: "https://github.com/girenbergonio-pixel",
  linkedinUrl: "https://linkedin.com/in/your-profile",
  categories: ["All", "Web", "Mobile", "Systems"],
};

export const skillsData = [
  { id: "sk-1", name: "React & Vite", level: "Intermediate", category: "Web" },
  { id: "sk-2", name: "JavaScript (ES6+)", level: "Intermediate", category: "Web" },
  { id: "sk-3", name: "Tailwind CSS", level: "Intermediate", category: "Web" },
  { id: "sk-4", name: "HTML5 & CSS3", level: "Intermediate", category: "Web" },
  { id: "sk-5", name: "Flutter & Dart", level: "Beginner", category: "Mobile" },
  { id: "sk-6", name: "Java & OOP", level: "Intermediate", category: "Systems" },
  { id: "sk-7", name: "Git & GitHub", level: "Intermediate", category: "Systems" },
];

export const experienceData = [
  {
    id: "exp-1",
    type: "Education",
    title: "BS in Information Technology",
    organization: "Asia Pacific College",
    period: "Present",
    description:
      "Focusing on web programming, application development, networking fundamentals, and structured software engineering.",
  },
  {
    id: "exp-2",
    type: "Project / Lab",
    title: "Web & Application Development Labs",
    organization: "Academic Coursework",
    period: "2026",
    description:
      "Developed interactive web apps, data-driven UI components, and deployed projects using Git and GitHub.",
  },
];

export const projectsData = [
  {
    id: "proj-1",
    title: "Developer Portfolio SPA",
    category: "Web",
    summary: "Single-page portfolio built with React, Vite, and Tailwind CSS with dark mode and live search.",
    details:
      "Designed with modular React components, array-driven rendering, category filtering, keyword search, and an interactive modal preview.",
    techStack: ["React", "Vite", "Tailwind CSS"],
    repoUrl: "https://github.com/girenbergonio-pixel/developer-portfolio",
    liveUrl: "https://girenbergonio-pixel.github.io/developer-portfolio/",
    highlights: [
      "Persistent light/dark theme synced with localStorage",
      "Real-time search and category filter pills",
      "Responsive layout from mobile screens to desktop",
    ],
  },
  {
    id: "proj-2",
    title: "Mini Expense Tracker",
    category: "Web",
    summary: "Interactive expense tracking web app using modern JavaScript array methods.",
    details:
      "Supports adding and removing transactions, computing balances and category totals with .filter(), .map(), and .reduce(), and validating inputs.",
    techStack: ["HTML5", "CSS3", "JavaScript"],
    repoUrl: "https://github.com/girenbergonio-pixel",
    liveUrl: "",
    highlights: [
      "Uses ES6 destructuring and spread syntax",
      "Calculates income, expenses, and net balance dynamically",
      "Clean, responsive card layout",
    ],
  },
  {
    id: "proj-3",
    title: "Mobile Profile & UI Showcase",
    category: "Mobile",
    summary: "Cross-platform mobile UI screens featuring form validation and interactive dialogs.",
    details:
      "Built structured mobile layouts with form state validation, user feedback dialogs, and reusable widget components.",
    techStack: ["Flutter", "Dart"],
    repoUrl: "https://github.com/girenbergonio-pixel",
    liveUrl: "",
    highlights: [
      "Form input validation with clear user prompts",
      "Layered UI composition and interactive controls",
    ],
  },
];