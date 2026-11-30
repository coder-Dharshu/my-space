export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  type: "Internship" | "Full-time" | "Contract" | "Academic";
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export const experienceData: ExperienceItem[] = [
  {
    id: "airkrit-data-analyst-intern",
    role: "Data Analyst Intern",
    organization: "Airkrit India",
    period: "[Start Date] — [End Date]", // Update with actual dates from your resume
    location: "India",
    type: "Internship",
    description:
      "Supported data analysis and reporting operations using Python and SQL, contributing to improved operational visibility and automated reporting workflows.",
    responsibilities: [
      "Performed Python and SQL-based data analysis to surface operational insights.",
      "Built automated reporting summaries that reduced manual effort on recurring data tasks.",
      "Contributed to improving operational visibility through structured data pipelines.",
    ],
    technologies: ["Python", "SQL"],
  },
];
