export interface GitHubRepoItem {
  name: string;
  title: string;
  language: string;
  description: string;
  githubUrl: string;
  updatedAt: string;
  category: "AI & ML" | "Full Stack & Web" | "Systems & Tools";
  highlighted?: boolean;
}

/**
 * Real public repositories fetched from https://github.com/coder-Dharshu
 * (Excluding RAG, Test, and Pramaan which have full case studies in projectsData).
 */
export const githubReposData: GitHubRepoItem[] = [
  // ── 6 Explicitly Highlighted GitHub Projects ──
  {
    name: "personal_voice_assistant",
    title: "Personal Voice Assistant",
    language: "Python",
    description: "Python-based voice assistant application hosted on GitHub.",
    githubUrl: "https://github.com/coder-Dharshu/personal_voice_assistant",
    updatedAt: "2026-03-04",
    category: "AI & ML",
    highlighted: true,
  },
  {
    name: "healthcare",
    title: "Healthcare Web Application",
    language: "JavaScript",
    description: "JavaScript healthcare application repository.",
    githubUrl: "https://github.com/coder-Dharshu/healthcare",
    updatedAt: "2026-03-06",
    category: "Full Stack & Web",
    highlighted: true,
  },
  {
    name: "Greencare_AI",
    title: "Greencare AI",
    language: "TypeScript",
    description: "TypeScript AI-powered sustainability and care application.",
    githubUrl: "https://github.com/coder-Dharshu/Greencare_AI",
    updatedAt: "2026-03-13",
    category: "AI & ML",
    highlighted: true,
  },
  {
    name: "AutoAP",
    title: "AutoAP",
    language: "Python",
    description: "Python automation system repository.",
    githubUrl: "https://github.com/coder-Dharshu/AutoAP",
    updatedAt: "2026-04-23",
    category: "Systems & Tools",
    highlighted: true,
  },
  {
    name: "face_emotion",
    title: "Face Emotion Detection",
    language: "Python",
    description: "Python computer vision repository for facial emotion detection.",
    githubUrl: "https://github.com/coder-Dharshu/face_emotion",
    updatedAt: "2026-08-17",
    category: "AI & ML",
    highlighted: true,
  },
  {
    name: "chatbot",
    title: "Chatbot Interface (chatbot)",
    language: "HTML",
    description: "HTML conversational chatbot web interface.",
    githubUrl: "https://github.com/coder-Dharshu/chatbot",
    updatedAt: "2026-10-28",
    category: "Full Stack & Web",
    highlighted: true,
  },

  // ── Remaining Public Repositories on coder-Dharshu ──
  {
    name: "Nexus-Ai",
    title: "Nexus AI",
    language: "Python",
    description: "Python AI application repository.",
    githubUrl: "https://github.com/coder-Dharshu/Nexus-Ai",
    updatedAt: "2026-04-05",
    category: "AI & ML",
  },
  {
    name: "Design-Project",
    title: "Design Project — Recommendation & Disease Detection",
    language: "TypeScript",
    description: "Recommendation and disease detection.",
    githubUrl: "https://github.com/coder-Dharshu/Design-Project",
    updatedAt: "2026-02-13",
    category: "AI & ML",
  },
  {
    name: "Credit-Committee",
    title: "Credit Committee",
    language: "JavaScript",
    description: "JavaScript evaluation and workflow web application.",
    githubUrl: "https://github.com/coder-Dharshu/Credit-Committee",
    updatedAt: "2026-05-06",
    category: "Full Stack & Web",
  },
  {
    name: "Binance_bot",
    title: "Binance Bot",
    language: "Python",
    description: "Python algorithmic trading automation bot.",
    githubUrl: "https://github.com/coder-Dharshu/Binance_bot",
    updatedAt: "2026-04-16",
    category: "Systems & Tools",
  },
  {
    name: "Day-3-Alliance",
    title: "Used Cars Price Prediction",
    language: "Python",
    description: "Used cars price prediction.",
    githubUrl: "https://github.com/coder-Dharshu/Day-3-Alliance",
    updatedAt: "2026-03-11",
    category: "AI & ML",
  },
  {
    name: "Optimization",
    title: "Optimization",
    language: "Python",
    description: "Python optimization algorithms and experiments.",
    githubUrl: "https://github.com/coder-Dharshu/Optimization",
    updatedAt: "2026-04-10",
    category: "Systems & Tools",
  },
  {
    name: "jarvis-assistant",
    title: "Jarvis Assistant",
    language: "Repository",
    description: "Desktop assistant exploration repository.",
    githubUrl: "https://github.com/coder-Dharshu/jarvis-assistant",
    updatedAt: "2026-01-24",
    category: "AI & ML",
  },
  {
    name: "hackathon",
    title: "Hackathon",
    language: "Python",
    description: "Python hackathon project repository.",
    githubUrl: "https://github.com/coder-Dharshu/hackathon",
    updatedAt: "2025-08-22",
    category: "Systems & Tools",
  },
  {
    name: "cricteam",
    title: "CricTeam",
    language: "HTML",
    description: "HTML sports team web interface.",
    githubUrl: "https://github.com/coder-Dharshu/cricteam",
    updatedAt: "2026-09-22",
    category: "Full Stack & Web",
  },
  {
    name: "Management-System",
    title: "Management System",
    language: "Repository",
    description: "Management system repository.",
    githubUrl: "https://github.com/coder-Dharshu/Management-System",
    updatedAt: "2026-06-02",
    category: "Full Stack & Web",
  },
  {
    name: "web-development",
    title: "Web Development",
    language: "Web",
    description: "complete development.",
    githubUrl: "https://github.com/coder-Dharshu/web-development",
    updatedAt: "2025-06-13",
    category: "Full Stack & Web",
  },
  {
    name: "python",
    title: "Python",
    language: "Python",
    description: "Python scripts and foundational coursework.",
    githubUrl: "https://github.com/coder-Dharshu/python",
    updatedAt: "2025-03-31",
    category: "Systems & Tools",
  },
];
