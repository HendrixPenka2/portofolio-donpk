# Setup Images - Quick Reference

## Structure de Dossiers Requise

Créez cette structure dans `public/`:

```
public/
├── images/
│   ├── steve-profile.jpg              # IMPORTANT: Photo profil
│   ├── projects/
│   │   ├── multi-agent-system.png     # Système Multi-Agents
│   │   ├── cnn-classifier.png         # CNN Classification
│   │   ├── banking-system.png         # Banking Microservices
│   │   ├── nlp-analyzer.png           # NLP Analyzer
│   │   └── admin-dashboard.png        # Admin Dashboard
│   └── certifs/
│       ├── java-programming.png       # Java EPFL cert
│       └── ml-certification.png       # ML DeepLearning cert
├── certifs/                           # Dossier PDFs certifications
│   ├── java-programming-epfl.pdf
│   └── machine-learning-cert.pdf
└── cv/                                # Dossier CV
    └── steve-ulrich-cv.pdf
```

## Détails des Fichiers

### Photo Profil (CRITIQUE)
- **Fichier**: `public/images/steve-profile.jpg`
- **Utilisé dans**: About section
- **Format**: JPG ou PNG
- **Taille recommandée**: 600x600px ou carré
- **Alt text**: "Steve Ulrich"

### Images Projets (Important)
**Dossier**: `public/images/projects/`

| Projet | Fichier | Dimensions | Description |
|--------|---------|-----------|-------------|
| Multi-Agent System | `multi-agent-system.png` | 1200x600 | Système distribué d'agents |
| CNN Classifier | `cnn-classifier.png` | 1200x600 | Classification d'images médicales |
| Banking System | `banking-system.png` | 1200x600 | Architecture microservices |
| NLP Analyzer | `nlp-analyzer.png` | 1200x600 | Analyse texte multi-tâches |
| Admin Dashboard | `admin-dashboard.png` | 1200x600 | Dashboard temps réel |

### Images Certifications (Important)
**Dossier**: `public/images/certifs/`

| Certificat | Fichier | Format |
|-----------|---------|--------|
| Java Programming EPFL | `java-programming.png` | PNG/JPG |
| ML & Deep Learning | `ml-certification.png` | PNG/JPG |

### PDFs (Important)
**Dossier**: `public/certifs/` et `public/cv/`

```
public/
├── certifs/
│   ├── java-programming-epfl.pdf      # CV complet Java
│   └── machine-learning-cert.pdf      # CV complet ML
└── cv/
    └── steve-ulrich-cv.pdf            # CV principal (lien Hero)
```

## Remplissage Rapide (Sans Images Réelles)

Si vous n'avez pas les images, créez des fichiers placeholder simples:

### Option 1: Fichiers Vides (Le plus simple)
```bash
# Dans le dossier public/
mkdir -p images/projects images/certifs certifs cv

# Créer fichiers vides
touch images/steve-profile.jpg
touch images/projects/multi-agent-system.png
touch images/projects/cnn-classifier.png
touch images/projects/banking-system.png
touch images/projects/nlp-analyzer.png
touch images/projects/admin-dashboard.png
touch images/certifs/java-programming.png
touch images/certifs/ml-certification.png
touch certifs/java-programming-epfl.pdf
touch certifs/machine-learning-cert.pdf
touch cv/steve-ulrich-cv.pdf
```

### Option 2: Images Couleur Simple (Linux/Mac)
```bash
# Créer une image PNG simple 1200x600
convert -size 1200x600 xc:'#0ea5e9' images/projects/multi-agent-system.png
```

## Vérification

Après avoir ajouté les fichiers, testez:

```bash
npm run dev
```

Puis naviguez à http://localhost:3000 et vérifiez que:
- [ ] Photo profil s'affiche dans About
- [ ] Toutes les images de projets s'affichent
- [ ] Images certifications s'affichent
- [ ] Les liens PDF fonctionnent (cliquables)
- [ ] Le CV se télécharge

## Chemins dans le Code

**Ne pas modifier!** Les chemins sont déjà configurés:

- `Hero.tsx`: `/cv/steve-ulrich-cv.pdf`
- `About.tsx`: `/images/steve-profile.jpg`
- `Projects/ProjectCard.tsx`: `/images/projects/{projectId}.png`
- `Certifications.tsx`: `/images/certifs/{certId}.png` et `/certifs/{certId}.pdf`

---

## Checklist Final

Avant de déployer:

- [ ] `public/images/steve-profile.jpg` existe
- [ ] `public/images/projects/` a 5 images
- [ ] `public/images/certifs/` a 2 images
- [ ] `public/certifs/` a 2 PDFs
- [ ] `public/cv/steve-ulrich-cv.pdf` existe
- [ ] `npm run dev` fonctionne sans erreurs
- [ ] Site s'affiche sans "missing image" warnings
- [ ] Clics sur PDF fonctionnent

---

**Une fois complété, exécutez `npm run build && vercel` pour déployer!**
