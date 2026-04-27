// src/data/index.ts — FOTSEU STEVE ULRICH
import { SkillsData, Project, Certification, Education, Leadership, Experience } from "@/types";

// ============================================
//              COMPÉTENCES
// ============================================

const backendSkills = [
  { name: "Python" },
  { name: "Spring Boot" },
  { name: "Django" },
  { name: "Node.js" },
  { name: "Java" },
  { name: "C" },
];

const frontendSkills = [
  { name: "React.js" },
  { name: "HTML5" },
  { name: "CSS3" },
  { name: "JavaScript" },
];

const databaseSkills = [
  { name: "PostgreSQL" },
  { name: "MySQL" },
];

const aiDataSkills = [
  { name: "NLP & Modèles de Langage" },
  { name: "Systèmes Multi-Agents" },
  { name: "CNN (Réseaux Convolutifs)" },
  { name: "Perceptron Multicouche" },
  { name: "Représentation des connaissances" },
];

const toolsAndMethodsSkills = [
  { name: "Git" },
  { name: "UML" },
  { name: "Administration Système" },
  { name: "Sécurité Informatique" },
  { name: "Réseau" },
  { name: "Conception SI" },
];

export const skillsData: SkillsData = {
  backend: backendSkills,
  frontend: frontendSkills,
  databases: databaseSkills,
  ai_data: aiDataSkills,
  tools_methods: toolsAndMethodsSkills,
};

// ============================================
//               PROJETS
// ============================================

export const projectsData: Project[] = [
  {
    id: "multi-agent-system",
    category: "academic",
    period: "2025",
    mainImageUrl: "/images/projects/multi-agent.png",
    technologies: ["Python", "NLP", "Systèmes Multi-Agents", "Représentation des connaissances"],
    repoUrl: undefined,
    isFeatured: true,
    isActive: true,
  },
  {
    id: "cnn-classification",
    category: "academic",
    period: "2023",
    mainImageUrl: "/images/projects/cnn-project.png",
    technologies: ["Python", "CNN", "Classification d'images", "TensorFlow"],
    repoUrl: undefined,
    isFeatured: true,
    isActive: true,
  },
  {
    id: "web-app-uni2grow",
    category: "professional",
    period: "2022",
    mainImageUrl: "/images/projects/uni2grow.png",
    technologies: ["Frontend", "Backend", "Web"],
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
    id: "java-programming",
    imageUrl: "", // Disponible mais pas visible
    pdfUrl: "", // Disponible mais pas accessible
  },
];

// ============================================
//              FORMATION
// ============================================

export const educationData: Education[] = [
  {
    id: "engineering-enspy",
    startDate: "2023",
    endDate: "current",
  },
  {
    id: "bachelor-dschang",
    startDate: "2022",
    endDate: "2023",
  },
  {
    id: "baccalaureate",
    startDate: "2019",
    endDate: "2019",
  },
];

// ============================================
//             LEADERSHIP
// ============================================

// ============================================
//             EXPÉRIENCES
// ============================================

export const experienceData: Experience[] = [
  { id: "security-afriland", period: "Juil. – Sept. 2025" },
  { id: "ai-multilayer", period: "Oct. – Déc. 2025" },
  { id: "admin-bandesoft", period: "Juin – Août 2024" },
  { id: "intern-uni2grow", period: "Juil. – Sept. 2022" },
];  
