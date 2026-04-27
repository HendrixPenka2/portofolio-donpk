# Portfolio Steve Ulrich - Deployment Guide

## Project Overview

Ce portfolio a été entièrement refactorisé pour présenter **Steve Ulrich**, développeur Backend spécialisé en IA et systèmes distribués.

### Refonte Complète:
- ✅ Données entièrement mises à jour (Steve Ulrich - Backend & IA)
- ✅ Design moderne avec animations dynamiques
- ✅ Cyan/Blue theme (pas de violet)
- ✅ Sections Hero, About, Skills, Projects, Experience, Education, Certifications, Contact
- ✅ Build production ready

---

## Quick Start

### Installation et Démarrage Local

```bash
cd /vercel/share/v0-project
npm install  # Si pas encore fait
npm run dev
```

Puis ouvrez http://localhost:3000 dans votre navigateur.

---

## Points Importants: Images & Assets

**Le site est prêt, mais vous devez ajouter les images!**

### Placer les Images Attendues:

```
public/
├── images/
│   ├── steve-profile.jpg          # Photo de profil (pour About section)
│   ├── projects/
│   │   ├── multi-agent-system.png
│   │   ├── cnn-classifier.png
│   │   ├── banking-system.png
│   │   ├── nlp-analyzer.png
│   │   └── admin-dashboard.png
│   └── certifs/
│       ├── java-programming.png
│       └── ml-certification.png
└── certifs/
    ├── java-programming-epfl.pdf
    └── machine-learning-cert.pdf
└── cv/
    └── steve-ulrich-cv.pdf
```

**Action Required**: Remplacez les chemins `/images/steve-profile.jpg` etc. par vos vraies images.

---

## Data Structure

### Données Principales (src/data/)

- **index.ts**: Données centrales (skills, projects, experience, education, certifications)
- **experience/**: Fichiers détail pour chaque expérience (afriland, enspy, bandesoft, uni2grow)
- **education/**: Formation (ENSPY, Dschang)
- **certifications/**: Certifications (Java EPFL, ML DeepLearning)
- **projects/**: 5 projets principaux avec technologies

### Traductions (src/dictionaries/)

- **fr.ts**: Contenu français
- **en.ts**: Contenu anglais

Les deux fichiers contiennent toutes les descriptions d'expériences, projets, et détails.

---

## Customization Guide

### Changer les Informations de Contact

**Dans `src/dictionaries/fr.ts` et `en.ts`:**

```typescript
contact: {
  invitation: "Votre message personnalisé",
  email: "steve.ulrich@email.com",  // ← Changez ceci
  button: "Me Contacter",
}
```

### Ajouter/Modifier une Expérience

1. Créer `src/data/experience/nom-entreprise.ts`:

```typescript
import { Experience } from "@/types";

export const nomExperience: Experience = {
  id: "unique-id",
  period: "Mois Année – Mois Année",
};
```

2. Ajouter dans `src/data/index.ts`:

```typescript
export const experienceData: Experience[] = [
  { id: "nouvelle-exp", period: "..." },
  // ...
];
```

3. Ajouter descriptions dans `src/dictionaries/fr.ts` et `en.ts`:

```typescript
experience: {
  'nouvelle-exp': {
    title: "Job Title",
    company: "Company Name",
    description: "Description détaillée...",
  }
}
```

### Modifier les Couleurs

**Dans `tailwind.config.ts`:**

```typescript
colors: {
  accent: {
    DEFAULT: '#0ea5e9',   // Sky Blue - changez pour une autre couleur
    light: '#0284c7',
  }
}
```

---

## Build & Deploy

### Production Build

```bash
npm run build
npm start
```

### Deploy sur Vercel

```bash
vercel
```

Le site sera automatiquement déployé et prêt!

---

## Sections et Fonctionnalités

### Hero Section
- Animations parallax sur scroll
- Badge "Available for work"
- CTA: Download CV + View Projects

### About Section
- Photo de profil avec animations
- Deux paragraphes de description
- 3 stats cards (Years, Projects, Specialty)

### Skills Section
- 5 catégories: Backend, Frontend, AI/ML, Databases, Tools/DevOps
- Animations staggered fade-in
- Gradient styling

### Experience Section
- Timeline verticale animée
- Alternating layout (desktop)
- Interactions au hover

### Projects Section
- Grille responsive
- Filtres par catégorie
- Modal détail pour chaque projet

### Education Section
- Timeline verticale
- Badges de statut
- Smooth animations

### Certifications Section
- Grille de cartes
- Download indicator
- Hover effects

### Contact Section
- Copy-to-clipboard email
- Social links
- Call-to-action animated

---

## Technologies Utilisées

- **Next.js 14** - Framework React moderne
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion patterns** - Smooth animations
- **Image Optimization** - Next.js Image component
- **Responsive Design** - Mobile-first approach

---

## Troubleshooting

### Images ne s'affichent pas?
→ Vérifiez que les chemins dans `public/images/` correspondent aux chemins dans le code.

### Build échoue?
```bash
npm run build
# Vérifiez les erreurs TypeScript
npm run lint
```

### Port 3000 déjà utilisé?
```bash
npm run dev -- -p 3001
```

---

## What's Ready

✅ Full TypeScript type-safe codebase
✅ Responsive design (mobile-first)
✅ Multilingual (FR/EN)
✅ Dark/Light theme support
✅ Production-optimized build
✅ All animations working
✅ SEO metadata ready
✅ Accessibility (ARIA, semantic HTML)

---

## Next Steps

1. **Ajouter les images** dans `public/`
2. **Tester localement** avec `npm run dev`
3. **Déployer** sur Vercel avec `vercel`
4. **Mettre à jour** le CV PDF dans `public/cv/`
5. **Ajouter liens** LinkedIn/GitHub dans `src/sections/Contact.tsx`

---

## Support

Si vous avez des questions ou besoin de modifications supplémentaires, toute la structure est modulaire et facile à customiser!

**Build Status**: ✅ Production Ready
**Last Updated**: 2026
