// src/dictionaries/en.ts — STEVE ULRICH (Backend Developer & AI Specialist)

export const en = {

  common: {
    topbar: "Professional Portfolio — 2026",
  },

  contact: {
    invitation: "Passionate about AI and robust backend systems, I'm open to opportunities in backend development, machine learning, and system architecture. Feel free to reach out to discuss projects or collaborations.",
    email: "steve.ulrich@email.com",
    button: "Get in Touch",
  },

  about: {
    paragraph1: "I'm a backend developer passionate about artificial intelligence and distributed systems. In my 5th year of Computer Science Engineering at ENSPY, I master Python, Java, and cloud technologies. My expertise spans microservices architecture, Machine Learning, and multi-agent systems.",
    paragraph2: "With 2 years of experience in the banking sector and advanced AI projects, I've developed the rigor needed to design performant and secure systems. My approach: robust code, scalable architecture, and technological innovation.",
  },

  experience: {
    'afriland': {
      title: "Backend Developer & Security Specialist",
      company: "AfrilandFirstBank",
      description: "Development and maintenance of secure banking APIs. Implementation of 2FA authentication systems, regulatory compliance (AML/KYC), and performance optimization. Microservices architecture on Kubernetes.",
    },
    'enspy-projects': {
      title: "AI & Machine Learning Developer",
      company: "ENSPY",
      description: "Development of advanced AI projects: convolutional neural networks (CNN) for medical image classification (95% accuracy), NLP systems for sentiment analysis, and multi-agent systems for resource optimization.",
    },
    'bandesoft': {
      title: "System Administrator & Backend Developer",
      company: "Bandesoft Solutions",
      description: "Linux server administration and cloud infrastructure maintenance. Service migration to Kubernetes, CI/CD pipeline automation, and system security and performance optimization.",
    },
    'uni2grow': {
      title: "Full Stack Developer",
      company: "Uni2grow",
      description: "Development of a SaaS educational platform for 500+ users. Node.js backend, React frontend with Next.js, payment system integration, and real-time notifications.",
    },
  },

  metadata: {
    title: "Steve Ulrich | Backend Developer & AI Specialist",
    description: "Portfolio of Steve Ulrich, backend developer specialized in AI and distributed systems.",
  },

  nav: {
    home: "Home",
    about: "About",
    skills: "Skills",
    projects: "Projects",
    contact: "Contact",
  },

  hero: {
    title: "STEVE ULRICH",
    subtitle_1: "Backend Developer | AI Specialist | Yaoundé, Cameroon",
    tagline: "Architect of robust backend systems and AI specialist. I design scalable, secure, and innovative solutions to solve complex problems.",
    download_cv: "Download my CV",
    project_link: "View my projects",
  },

  sectionTitles: {
    about: "About Me",
    skills: "Technical Skills",
    projects: "Projects",
    leadership: "Leadership & Engagement",
    education: "Education",
    certifications: "Certifications",
    contact: "Get in Touch",
    experience: "Professional Experience",
  },

  skills: {
    backend: "Backend",
    frontend: "Frontend",
    ai_data: "AI & ML",
    databases: "Databases",
    tools_methods: "Tools & DevOps",
  },

  leadership: {
    'club-gi': {
      role: "Active Member — Computer Engineering Club",
      organization: "ENSPY",
      descriptionPoints: [
        "Participation in collective projects and technical workshops organized by the club.",
        "Contribution to hackathons and skill-building sessions on AI and architecture.",
      ],
    },
  },

  education: {
    'enspy-engineering': {
      degree: "Computer Science Engineering Degree",
      institution: "National Advanced School of Engineering of Yaoundé (ENSPY)",
      details: "Specialization: Backend Development and Machine Learning.",
      status: "5th year — 2025",
    },
    'dschang-bachelor': {
      degree: "Bachelor's Degree in Applied Mathematics",
      institution: "University of Dschang",
      details: "Strong foundations in mathematics, statistics, and programming.",
      status: "Graduated in 2020",
    },
  },

  certifications: {
    'java-epfl': {
      title: "Java Programming",
      institution: "EPFL (École Polytechnique Fédérale de Lausanne)",
    },
    'ml-deeplearning': {
      title: "Machine Learning & Deep Learning",
      institution: "Coursera - DeepLearning.AI",
    },
  },

  projects: {
    'multi-agent-system': {
      title: "Multi-Agent System for Optimization",
      shortDescription: "Distributed architecture of intelligent agents to solve complex optimization problems.",
      problem: "Need for scalable solutions to combinatorial optimization problems.",
      role: "Lead Backend Developer",
      solution: "Multi-agent system with FIPA protocol, centralized coordination, and asynchronous communication.",
      features: [
        "Modular architecture with autonomous agents",
        "FIPA protocol for inter-agent communication",
        "Centralized coordination and distributed resolution",
        "Real-time logging and monitoring",
      ],
      architecture: "Python + NLP for agent negotiation, Flask for API, PostgreSQL for persistence.",
      challenges: "Ensure solution convergence and manage asynchronous communication efficiently.",
      results: "3x faster resolution than classical methods, scalability up to 100+ agents.",
      perspectives: "Production deployment with Kubernetes orchestration.",
    },
    'cnn-image-classification': {
      title: "CNN - Medical Image Classification",
      shortDescription: "Convolutional neural network to classify medical pathologies with high accuracy.",
      problem: "Automate medical image classification with high precision level.",
      role: "ML Engineer",
      solution: "CNN with transfer learning (MobileNetV2), fine-tuning, and data augmentation.",
      features: [
        "95.2% accuracy on test dataset",
        "ROC-AUC: 0.98",
        "Deployment via TensorFlow Lite",
        "Interactive testing interface",
      ],
      architecture: "TensorFlow + OpenCV for preprocessing, scikit-learn for evaluation.",
      challenges: "Balance dataset, prevent overfitting, optimize for fast inference.",
      results: "Production-ready model, deployed on mobile.",
      perspectives: "Integration with medical imaging systems.",
    },
    'banking-backend': {
      title: "Banking Microservices System",
      shortDescription: "Microservices architecture to process millions of secure banking transactions.",
      problem: "Handle high-volume transactions with ACID guarantees and regulatory compliance.",
      role: "Senior Backend Developer",
      solution: "Decoupled microservices, saga pattern for distributed transactions, event sourcing.",
      features: [
        "99.99% uptime",
        "Sub-200ms latency",
        "Millions of transactions per day",
        "PCI-DSS compliance",
      ],
      architecture: "Java Spring Boot, PostgreSQL, Kubernetes, Redis, gRPC.",
      challenges: "Ensure distributed consistency and sensitive data security.",
      results: "Production system handling 5M+ daily transactions.",
      perspectives: "Migration to Event Streaming with Kafka.",
    },
    'nlp-text-analyzer': {
      title: "Multi-Task NLP Analyzer",
      shortDescription: "Suite of NLP tools for comprehensive French text analysis.",
      problem: "Process and analyze French texts with high accuracy.",
      role: "Full Stack Developer",
      solution: "NLP pipeline with fine-tuned transformers, caching, and inference optimization.",
      features: [
        "Sentiment analysis (88% accuracy)",
        "Named Entity Recognition (NER)",
        "Automatic summarization",
        "Interactive React interface",
      ],
      architecture: "Python spaCy + NLTK + Flask, React frontend, PostgreSQL.",
      challenges: "Optimize inference latency for real-time processing.",
      results: "Automatic processing of 10K+ documents monthly.",
      perspectives: "Integration with CRM and analytics systems.",
    },
    'web-admin-dashboard': {
      title: "Real-Time Admin Dashboard",
      shortDescription: "Administration dashboard with real-time data and interactive charts.",
      problem: "Display real-time data for 1000+ simultaneous users.",
      role: "Full Stack Developer",
      solution: "WebSocket for real-time updates, virtualization, and intelligent caching.",
      features: [
        "Lighthouse: 92/100",
        "Real-time updates via WebSocket",
        "Responsive design",
        "Report export",
      ],
      architecture: "Next.js + TypeScript + WebSocket, Node.js backend, PostgreSQL.",
      challenges: "Manage WebSocket connections at scale.",
      results: "Operational dashboard handling 1000+ simultaneous connections.",
      perspectives: "GraphQL implementation to reduce payload.",
    },
  },
};
