// src/dictionaries/fr.ts — FOTSEU STEVE ULRICH

export const fr = {

  common: {
    topbar: "Version 1.0 — 2026",
  },

  contact: {
    invitation: "Intéressé par une collaboration sur des projets d'IA ou des systèmes backend? Je suis toujours ouvert à discuter de nouvelles opportunités. N'hésitez pas à me contacter!",
    email: "steveulrichfotseu@gmail.com",
    button: "Me Contacter",
  },

  about: {
    paragraph1: "Je suis Steve Ulrich Fotseu, Développeur Backend et Spécialiste IA en 5e année à l'ENSPY. Titulaire d'une licence en informatique de l'Université de Dschang, je me spécialise dans les architectures backend robustes (Python, Spring Boot, Django) et l'application de technologies d'IA (NLP, CNN, Systèmes Multi-Agents, Modèles de Langage).",
    paragraph2: "Mon parcours combine des expériences variées en sécurité informatique, administration système et développement web. Je suis passionné par la résolution de problèmes complexes grâce à des systèmes intelligents et la création de solutions backend scalables et sécurisées. Mon approche : un code propre, l'excellence architecturale et l'exploitation de l'IA pour créer des solutions innovantes.",
  },

  experience: {
    'security-afriland': {
      title: "Spécialiste en Sécurité Informatique",
      company: "AfrilandFirstBank",
      description: "Participation aux activités de sécurité des systèmes d'information au sein du département SI d'une banque de premier plan. Analyse de vulnérabilités et contrôle de conformité des systèmes.",
    },
    'ai-multilayer': {
      title: "Développeur IA — Perceptron Multicouche",
      company: "ENSPY",
      description: "Implémentation et entraînement d'un réseau de neurones Perceptron multicouche dans le cadre des travaux pratiques avancés d'IA.",
    },
    'admin-bandesoft': {
      title: "Administrateur Système",
      company: "Bandesoft",
      description: "Administration et maintenance des systèmes informatiques de l'entreprise. Gestion des utilisateurs, supervision des serveurs et maintien de la disponibilité des services.",
    },
    'intern-uni2grow': {
      title: "Stagiaire Développeur Web",
      company: "Uni2grow Cameroun",
      description: "Développement d'une application web complète : conception et intégration frontend/backend.",
    },
  },

  metadata: {
    title: "Steve Ulrich Fotseu | Développeur Backend & IA",
    description: "Portfolio de Steve Ulrich Fotseu, Développeur Backend et Spécialiste IA en Python, Spring Boot, Django et NLP.",
  },

  nav: {
    home: "Accueil",
    about: "À propos",
    skills: "Compétences",
    projects: "Projets",
    contact: "Contact",
  },

  hero: {
    title: "STEVE ULRICH FOTSEU",
    subtitle_1: "Développeur Backend & IA | Python · Spring Boot · Django · NLP",
    tagline: "Je conçois des systèmes backend robustes et des solutions IA intelligentes. Des API REST aux réseaux de neurones, je crée des architectures scalables et exploite l'apprentissage automatique pour résoudre des défis complexes.",
    download_cv: "Télécharger le CV",
    project_link: "Voir mon travail",
  },

  sectionTitles: {
    about: "À Propos de Moi",
    skills: "Compétences Techniques",
    projects: "Projets & Recherche",
    leadership: "Leadership & Engagement",
    education: "Formation",
    certifications: "Certifications",
    contact: "Me Contacter",
    experience: "Expérience Professionnelle",
  },

  skills: {
    backend: "Back-End",
    frontend: "Front-End",
    ai_data: "IA & Machine Learning",
    databases: "Bases de Données",
    tools_methods: "Outils & Systèmes",
  },

  education: {
    'engineering-enspy': {
      degree: "Diplôme d'Ingénieur en Génie Informatique",
      institution: "École Nationale Supérieure Polytechnique de Yaoundé (ENSPY)",
      details: "Spécialisation IA & Systèmes logiciels — 5e année",
      status: "En cours",
    },
    'bachelor-dschang': {
      degree: "Licence en Informatique",
      institution: "Université de Dschang",
      details: "",
      status: "Obtenu en 2023",
    },
    'baccalaureate': {
      degree: "Baccalauréate",
      institution: "Lycée Bilingue d'Ékounou",
      details: "",
      status: "2019",
    },
  },

  certifications: {
    'java-programming': {
      title: "Java Programming",
      institution: "EPFL",
    },
  },

  projects: {
    'multi-agent-system': {
      title: "Système Multi-Agents",
      shortDescription: "Modélisation et implémentation d'un SMA pour la simulation d'interactions dans un environnement socio-technique.",
      problem: "Simuler des interactions complexes dans les systèmes socio-techniques.",
      role: "Chercheur IA (Projet Académique)",
      solution: "Implémentation complète d'un SMA avec représentation des connaissances et intégration NLP.",
      features: [
        "Modélisation multi-agents",
        "Représentation des connaissances",
        "Traitement du Langage Naturel",
        "Architecture basée Python",
      ],
      architecture: "Python avec framework multi-agents, librairies NLP et graphes de connaissances.",
      challenges: "Coordonner les communications des agents et le partage de connaissances dans des environnements complexes.",
      results: "SMA fonctionnel démontrant les concepts avancés d'IA et de coordination multi-agents.",
      perspectives: "Mise à l'échelle vers des environnements plus larges et des applications réelles.",
    },
    'cnn-classification': {
      title: "Classification d'Images par CNN",
      shortDescription: "Implémentation d'un modèle CNN pour la classification d'images en recherche académique.",
      problem: "Développer un système efficace de classification d'images pour les tâches de vision par ordinateur.",
      role: "Développeur ML (Projet Académique)",
      solution: "Implémentation du modèle CNN avec pipeline d'entraînement approprié et métriques d'évaluation.",
      features: [
        "Réseaux Convolutifs Profonds",
        "Prétraitement d'images",
        "Entraînement et évaluation de modèles",
        "Analyse des métriques de performance",
      ],
      architecture: "CNN basé Python utilisant des frameworks d'apprentissage profond.",
      challenges: "Optimiser l'architecture du modèle pour l'exactitude et l'efficacité computationnelle.",
      results: "Modèle CNN fonctionnel atteignant une forte précision de classification sur les ensembles de test.",
      perspectives: "Implémentation d'architectures avancées comme ResNet ou Vision Transformers.",
    },
    'web-app-uni2grow': {
      title: "Application Web Complète",
      shortDescription: "Application web complète avec intégration frontend et backend.",
      problem: "Construire une plateforme web complète avec frontend et backend intégrés.",
      role: "Développeur Full-Stack (Stage)",
      solution: "Application web full-stack avec séparation appropriée des préoccupations.",
      features: [
        "Interface frontend",
        "API backend",
        "Intégration base de données",
        "Authentification utilisateur",
      ],
      architecture: "Architecture web full-stack avec couches frontend, backend et base de données.",
      challenges: "Coordonner le développement frontend et backend pour une intégration transparente.",
      results: "Application web fonctionnelle livrée et déployée.",
      perspectives: "Ajout de fonctionnalités avancées et optimisation.",
    },
  },
};
