// src/data/index.ts — STEVE ULRICH (Backend Developer & IA Specialist)
import { SkillsData, Project, Certification, Education, Leadership, Experience } from "@/types";

// ============================================
//              COMPÉTENCES
// ============================================

const backendSkills = [
  { name: "Python" },
  { name: "Java (Spring Boot)" },
  { name: "Node.js / NestJS" },
  { name: "Django" },
  { name: "API REST" },
  { name: "Microservices" },
];

const frontendSkills = [
  { name: "React.js" },
  { name: "Next.js" },
  { name: "TypeScript" },
  { name: "JavaScript" },
  { name: "HTML / CSS" },
];

const databaseSkills = [
  { name: "PostgreSQL" },
  { name: "MySQL" },
  { name: "MongoDB" },
  { name: "Redis" },
];

const toolsAndMethodsSkills = [
  { name: "Git / GitHub" },
  { name: "Docker / Kubernetes" },
  { name: "Linux / Bash" },
  { name: "API REST" },
  { name: "Agile/Scrum" },
  { name: "CI/CD Pipelines" },
];

const aiDataSkills = [
  { name: "Machine Learning" },
  { name: "NLP (Natural Language Processing)" },
  { name: "CNN (Convolutional Neural Networks)" },
  { name: "TensorFlow / PyTorch" },
  { name: "Systèmes Multi-Agents" },
  { name: "Data Analysis" },
];

export const skillsData: SkillsData = {
  backend: backendSkills,
  frontend: frontendSkills,
  databases: databaseSkills,
  tools_methods: toolsAndMethodsSkills,
  ai_data: aiDataSkills,
};

// ============================================
//               PROJETS
// ============================================

export const projectsData: Project[] = [
  {
    id: "multi-agent-system",
    category: "professional",
    period: "2024-2025",
    mainImageUrl: "/images/projects/multi-agent-system.png",
    technologies: ["Python", "NLP", "Multi-Agents", "Flask", "PostgreSQL"],
    repoUrl: undefined,
    isFeatured: true,
    isActive: true,
  },
  {
    id: "cnn-image-classification",
    category: "personal",
    period: "2024",
    mainImageUrl: "/images/projects/cnn-classifier.png",
    technologies: ["Python", "TensorFlow", "CNN", "OpenCV", "Jupyter"],
    repoUrl: "https://github.com/steve-ulrich",
    isFeatured: true,
    isActive: true,
  },
  {
    id: "banking-backend",
    category: "professional",
    period: "2023-2024",
    mainImageUrl: "/images/projects/banking-system.png",
    technologies: ["Java", "Spring Boot", "PostgreSQL", "Kubernetes", "Microservices"],
    repoUrl: undefined,
    isFeatured: true,
    isActive: true,
  },
  {
    id: "nlp-text-analyzer",
    category: "personal",
    period: "2024",
    mainImageUrl: "/images/projects/nlp-analyzer.png",
    technologies: ["Python", "NLP", "NLTK", "spaCy", "React"],
    repoUrl: "https://github.com/steve-ulrich",
    isFeatured: false,
    isActive: true,
  },
  {
    id: "web-admin-dashboard",
    category: "professional",
    period: "2023",
    mainImageUrl: "/images/projects/admin-dashboard.png",
    technologies: ["React", "TypeScript", "Next.js", "Node.js", "PostgreSQL"],
    repoUrl: undefined,
    isFeatured: false,
    isActive: true,
  },
];

// ============================================
//            CERTIFICATIONS
// ============================================

export const certificationsData: Certification[] = [
  {
    id: "java-epfl",
    imageUrl: "/images/certifs/java-programming.png",
    pdfUrl: "/certifs/java-programming-epfl.pdf",
  },
  {
    id: "ml-deeplearning",
    imageUrl: "/images/certifs/ml-certification.png",
    pdfUrl: "/certifs/machine-learning-cert.pdf",
  },
];

// ============================================
//              FORMATION
// ============================================

export const educationData: Education[] = [
  {
    id: "enspy-engineering",
    startDate: "2020",
    endDate: "2025",
  },
  {
    id: "dschang-bachelor",
    startDate: "2018",
    endDate: "2020",
  },
];

// ============================================
//             LEADERSHIP
// ============================================

export const leadershipData: Leadership[] = [
  {
    id: "club-gi",
    startDate: "2023",
    endDate: "current",
  },
];

// ============================================
//             EXPÉRIENCES
// ============================================

export const experienceData: Experience[] = [
  { id: "afriland", period: "Jan. 2024 – Déc. 2024" },
  { id: "enspy-projects", period: "Sept. 2023 – Déc. 2023" },
  { id: "bandesoft", period: "Juil. 2023 – Août 2023" },
  { id: "uni2grow", period: "Mars 2023 – Juil. 2023" },
];  
