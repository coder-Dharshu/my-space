export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  cgpa?: string;
  details: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year?: string;
  description: string;
  credentialUrl?: string;
}

export const educationData: EducationItem[] = [
  {
    id: "btech-aiml",
    degree: "B.Tech — Computer Science Engineering (AI/ML)",
    institution: "Alliance University",
    period: "[Start Year] — [End Year]", // Update with actual years from your resume
    location: "Bangalore, India",
    cgpa: "8.1",
    details: [
      "Specialisation in Artificial Intelligence and Machine Learning within the Computer Science Engineering programme.",
      "Coursework encompassed machine learning fundamentals, natural language processing, computer vision, data structures, algorithms, and software engineering principles.",
    ],
  },
];

export const certificationsData: CertificationItem[] = [
  {
    id: "microsoft-ai-900",
    title: "Microsoft Certified: Azure AI Fundamentals",
    issuer: "Microsoft",
    description:
      "Covers core AI and machine learning concepts on Microsoft Azure, including cognitive services, computer vision, NLP, and responsible AI principles.",
  },
  {
    id: "oracle-cloud-ai",
    title: "Oracle Cloud Infrastructure AI Foundations Associate",
    issuer: "Oracle",
    description:
      "Demonstrates foundational knowledge of AI and machine learning services available on Oracle Cloud Infrastructure.",
  },
];
