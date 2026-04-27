// src/dictionaries/fr.ts — STEVE ULRICH (Backend Developer & AI Specialist)

export const fr = {

  common: {
    topbar: "Portfolio Professionnel — 2026",
  },

  contact: {
    invitation: "Passionné par l'IA et les systèmes backend robustes, je suis ouvert aux opportunités en développement backend, machine learning et architecture de systèmes. N'hésitez pas à me contacter pour discuter de projets ou collaborations.",
    email: "steve.ulrich@email.com",
    button: "Me Contacter",
  },

  about: {
    paragraph1: "Je suis un développeur backend passionné par l'intelligence artificielle et les systèmes distribués. En 5e année d'ingénieur informatique à l'ENSPY, je maîtrise Python, Java et les technologies cloud. Mon expertise couvre l'architecture microservices, le Machine Learning et les systèmes multi-agents.",
    paragraph2: "Avec 2 ans d'expérience dans le secteur bancaire et des projets d'IA avancés, j'ai acquis la rigueur nécessaire pour concevoir des systèmes performants et sécurisés. Mon approche : code robuste, architecture scalable et innovation technologique.",
  },

  experience: {
    'afriland': {
      title: "Backend Developer & Security Specialist",
      company: "AfrilandFirstBank",
      description: "Développement et maintenance d'APIs bancaires sécurisées. Implémentation de systèmes d'authentification 2FA, conformité réglementaire (AML/KYC) et optimisation des performances. Architecture microservices en Kubernetes.",
    },
    'enspy-projects': {
      title: "AI & Machine Learning Developer",
      company: "ENSPY",
      description: "Développement de projets IA avancés : réseaux de neurones convolutifs (CNN) pour classification d'images médicales (95% accuracy), systèmes NLP pour analyse de sentiments, et systèmes multi-agents pour optimisation de ressources.",
    },
    'bandesoft': {
      title: "System Administrator & Backend Developer",
      company: "Bandesoft Solutions",
      description: "Administration de serveurs Linux et maintenance d'infrastructure cloud. Migration de services vers Kubernetes, automatisation de pipelines CI/CD et optimisation de la sécurité et performance des systèmes.",
    },
    'uni2grow': {
      title: "Full Stack Developer",
      company: "Uni2grow",
      description: "Développement d'une plateforme éducative SaaS pour 500+ utilisateurs. Backend Node.js, frontend React avec Next.js, intégration de systèmes de paiement et notifications temps réel.",
    },
  },

  metadata: {
    title: "Steve Ulrich | Backend Developer & AI Specialist",
    description: "Portfolio de Steve Ulrich, développeur backend spécialisé en IA et systèmes distribués.",
  },

  nav: {
    home: "Accueil",
    about: "À propos",
    skills: "Compétences",
    projects: "Projets",
    contact: "Contact",
  },

  hero: {
    title: "STEVE ULRICH",
    subtitle_1: "Backend Developer | AI Specialist | Yaoundé, Cameroun",
    tagline: "Architecte de systèmes backend robustes et spécialiste en IA. Je conçois des solutions scalables, sécurisées et innovantes pour résoudre des problèmes complexes.",
    download_cv: "Télécharger mon CV",
    project_link: "Voir mes projets",
  },

  sectionTitles: {
    about: "À Propos de Moi",
    skills: "Compétences Techniques",
    projects: "Projets",
    leadership: "Leadership & Engagement",
    education: "Formation",
    certifications: "Certifications",
    contact: "Me Contacter",
    experience: "Expérience Professionnelle",
  },

  skills: {
    backend: "Backend",
    frontend: "Frontend",
    ai_data: "IA & ML",
    databases: "Bases de Données",
    tools_methods: "Outils & DevOps",
  },

  leadership: {
    'club-gi': {
      role: "Membre Actif — Club Génie Informatique",
      organization: "ENSPY",
      descriptionPoints: [
        "Participation aux projets collectifs et ateliers techniques du club.",
        "Contribution aux hackathons et sessions de montée en compétence en IA et architecture.",
      ],
    },
  },

  education: {
    'enspy-engineering': {
      degree: "Diplôme d'Ingénieur en Informatique",
      institution: "École Nationale Supérieure Polytechnique de Yaoundé (ENSPY)",
      details: "Spécialisation : Backend Development et Machine Learning.",
      status: "5e année — 2025",
    },
    'dschang-bachelor': {
      degree: "Licence en Mathématiques Appliquées",
      institution: "Université de Dschang",
      details: "Fondations solides en mathématiques, statistiques et programmation.",
      status: "Obtenu en 2020",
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
      title: "Système Multi-Agents pour Optimisation",
      shortDescription: "Architecture distribuée d'agents intelligents pour résoudre des problèmes d'optimisation complexes.",
      problem: "Besoin de solutions scalables pour problèmes d'optimisation combinatoires.",
      role: "Lead Backend Developer",
      solution: "Système multi-agents avec protocole FIPA, coordination centralisée et communication asynchrone.",
      features: [
        "Architecture modulaire avec agents autonomes",
        "Protocole FIPA pour communication inter-agents",
        "Coordination centralisée et résolution distribuée",
        "Logging et monitoring temps réel",
      ],
      architecture: "Python + NLP pour négociation entre agents, Flask pour API, PostgreSQL pour persistance.",
      challenges: "Garantir convergence des solutions et gérer communication asynchrone efficacement.",
      results: "Résolution 3x plus rapide que méthodes classiques, scalabilité jusqu'à 100+ agents.",
      perspectives: "Déploiement en production avec orchestration Kubernetes.",
    },
    'cnn-image-classification': {
      title: "CNN - Classification d'Images Médicales",
      shortDescription: "Réseau de neurones convolutif pour classifier des pathologies médicales avec haute précision.",
      problem: "Automatiser la classification d'images médicales avec haut niveau de précision.",
      role: "ML Engineer",
      solution: "CNN avec transfer learning (MobileNetV2), fine-tuning et data augmentation.",
      features: [
        "95.2% accuracy sur dataset test",
        "ROC-AUC: 0.98",
        "Deployment via TensorFlow Lite",
        "Interface de test interactive",
      ],
      architecture: "TensorFlow + OpenCV pour preprocessing, scikit-learn pour évaluation.",
      challenges: "Équilibrer dataset, éviter overfitting, optimiser pour inférence rapide.",
      results: "Modèle production-ready, déployé sur mobile.",
      perspectives: "Intégration avec systèmes d'imagerie médicale.",
    },
    'banking-backend': {
      title: "Système Bancaire Microservices",
      shortDescription: "Architecture microservices pour traiter millions de transactions bancaires sécurisées.",
      problem: "Gérer transactions à haut volume avec garanties ACID et conformité réglementaire.",
      role: "Senior Backend Developer",
      solution: "Microservices découplés, saga pattern pour transactions distribuées, event sourcing.",
      features: [
        "99.99% uptime",
        "Sub-200ms latency",
        "Millions de transactions par jour",
        "Conformité PCI-DSS",
      ],
      architecture: "Java Spring Boot, PostgreSQL, Kubernetes, Redis, gRPC.",
      challenges: "Garantir cohérence distribue et sécurité des données sensibles.",
      results: "Système production traité 5M+ transactions quotidiennement.",
      perspectives: "Migration vers Event Streaming avec Kafka.",
    },
    'nlp-text-analyzer': {
      title: "Analyseur NLP Multi-Tâches",
      shortDescription: "Suite d'outils NLP pour analyse complète de texte en français.",
      problem: "Traiter et analyser textes français avec haute précision.",
      role: "Full Stack Developer",
      solution: "Pipeline NLP avec transformers fine-tunés, caching et optimisation d'inférence.",
      features: [
        "Analyse de sentiments (88% accuracy)",
        "Named Entity Recognition (NER)",
        "Résumé automatique",
        "Interface React interactive",
      ],
      architecture: "Python spaCy + NLTK + Flask, React frontend, PostgreSQL.",
      challenges: "Optimiser latence d'inférence pour traitement temps réel.",
      results: "Traitement automatique de 10K+ documents mensuellement.",
      perspectives: "Intégration avec systèmes CRM et analytics.",
    },
    'web-admin-dashboard': {
      title: "Dashboard Admin Temps Réel",
      shortDescription: "Tableau de bord d'administration avec données temps réel et graphiques interactifs.",
      problem: "Afficher données temps réel pour 1000+ utilisateurs simultanément.",
      role: "Full Stack Developer",
      solution: "WebSocket pour updates temps réel, virtualisation et caching intelligent.",
      features: [
        "Lighthouse: 92/100",
        "Real-time updates via WebSocket",
        "Responsive design",
        "Export de rapports",
      ],
      architecture: "Next.js + TypeScript + WebSocket, Node.js backend, PostgreSQL.",
      challenges: "Gérer connections WebSocket à grande échelle.",
      results: "Dashboard opérationnel gérant 1000+ connections simultanées.",
      perspectives: "Implémentation GraphQL pour réduire payload.",
    },
  },
};
