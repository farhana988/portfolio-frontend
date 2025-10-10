export const paragraphs: string[] = [
  `I'm a web developer with a passion for turning ideas into interactive, user-friendly experiences using React, JavaScript, and Tailwind CSS.`,
  `With skills in both front-end and back-end (Node.js), I enjoy building full-stack applications that are clean, efficient, and intuitive.`,
];
export interface Experience {
  role: string;
  company: string;
  period: string;
  details: string;
}
export interface ExperienceProps {
  experiences: Experience[];
}

export const experiences: Experience[] = [
  {
    role: "Frontend Developer",
    company: "Tech Solutions Inc.",
    period: "2022 - Present",
    details:
      "Developed responsive web applications using React, Tailwind CSS, and integrated APIs to enhance user experience.",
  },
  {
    role: "Full-stack Developer",
    company: "Innovate Labs",
    period: "2020 - 2022",
    details:
      "Built and maintained scalable full-stack applications with Node.js backend and React frontend.",
  },
];

export interface SkillsProps {
  skills: string[];
}
export const skills: string[] = [
  "React",
  "JavaScript (ES6+)",
  "Node.js",
  "Tailwind CSS",
  "Next.js",
  "RESTful APIs",
  "Git & GitHub",
  "MongoDB",
];
