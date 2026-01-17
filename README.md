# Hero Section Dark Mode - Next.js

Une hero section moderne en dark mode construite avec Next.js, Tailwind CSS et React Icons.

## Aperçu de la maquette

![Maquette Hero Section](./public/assets/1_Maquette.png)

## Caractéristiques

- Design dark mode avec fond `#1C1C1C`
- Couleur d'accent mint `#71DDAE`
- Approche mobile-first
- 4 sections principales :
  1. **Bulle** : Badge avec logo et texte "CRÉER UN SITE WEB VRAIMENT UNIQUE"
  2. **Headline** : Titre principal avec mots-clés en mint et texte barré
  3. **Subheadline** : Description des services
  4. **CTA Buttons** : Deux boutons d'action avec icônes

## Installation

### 1. Installer les dépendances

Le projet utilise déjà Next.js et Tailwind CSS. Vous devez installer React Icons :

```bash
npm install react-icons
```

### 2. Structure des fichiers

```
test-pratique/
├── app/
│   ├── page.tsx          # Page d'accueil avec HeroSection
│   ├── layout.tsx
│   └── globals.css
├── components/
│   └── HeroSection.tsx   # Composant Hero Section
├── public/
│   └── assets/
│       ├── 1_Maquette.png
│       ├── 2_Logo_Bulle.png
│       └── 3_Un_Ptit_Click.png
└── README.md
```

### 3. Lancer le projet

```bash
# Mode développement
npm run dev

# Build production
npm run build

# Lancer en production
npm start
```

Le site sera accessible sur [http://localhost:3000](http://localhost:3000)

## Spécifications techniques

### Couleurs

- **Fond** : `#1C1C1C`
- **Accent (Mint)** : `#71DDAE`
- **Texte principal** : `white`
- **Texte secondaire** : `gray-300`

### Sections

#### 1. Bulle (Badge)
- Fond blanc avec box-shadow mint
- Logo `/assets/2_Logo_Bulle.png`
- Texte "CRÉER UN SITE WEB **VRAIMENT** UNIQUE" (vraiment souligné)
- Coins arrondis complets (rounded-full)

#### 2. Headline
- Taille responsive : `text-3xl` à `text-6xl`
- Mots-clés en mint : "site", "donner envie", "rester"
- Texte barré : "revenir en arrière" avec trait `#1C1C1C` et bordure mint

#### 3. Subheadline
- Couleur : `gray-300`
- Texte : "Design moderne, SEO solide, Suivi complet : on construit un site qui retient vos visiteurs et vous apporte des résultats."

#### 4. Boutons

**Bouton 1 : Prendre RDV**
- Dégradé mint : `from-[#71DDAE] to-[#71DDAE]`
- Icône : `FaCalendarAlt` de React Icons
- Shadow mint : `shadow-[0_8px_30px_rgba(113,221,174,0.4)]`
- Font bold
- Pas d'effet hover

**Bouton 2 : Découvrir nos projets**
- Bordure mint : `border-2 border-[#71DDAE]`
- Fond transparent
- Icône : `FaArrowDown` de React Icons
- Font bold
- `whitespace-nowrap`
- Pas d'effet hover

### Responsive Design

#### Mobile (par défaut)
- Boutons en colonne (`flex-col`)
- Largeur max : `min-w-[260px]`
- Même taille pour les deux boutons
- Image "Un ptit click" cachée

#### Desktop (lg et plus)
- Boutons en ligne (`flex-row`)
- Bouton 1 : `w-[280px]`
- Bouton 2 : `w-[220px]`
- Image "Un ptit click" visible
  - Position : `absolute -left-16 top-8`
  - Source : `/assets/3_Un_Ptit_Click.png`

## Technologies utilisées

- **Next.js 16.1.3** - Framework React
- **React 19.2.3** - Bibliothèque UI
- **Tailwind CSS v4** - Framework CSS utility-first
- **TypeScript 5** - Typage statique
- **React Icons** - Bibliothèque d'icônes (FaCalendarAlt, FaArrowDown)

## Composant principal

Le composant `HeroSection` (`/components/HeroSection.tsx`) contient toute la logique et le markup de la hero section. Il est importé et utilisé dans la page d'accueil (`/app/page.tsx`).

## Assets requis

Les assets suivants doivent être présents dans `/public/assets/` :

1. `2_Logo_Bulle.png` - Logo pour la bulle
2. `3_Un_Ptit_Click.png` - Image décorative sous le bouton "Prendre RDV"
3. `1_Maquette.png` - Maquette de référence

## Notes importantes

- Les boutons n'ont **pas d'effet hover** (`transition-none`)
- Le design suit une approche **mobile-first**
- Les ombres utilisent la couleur mint avec transparence
- Le texte barré utilise une bordure mint sur fond dark pour créer l'effet

## Personnalisation

Pour modifier les couleurs, ajustez les valeurs suivantes dans le composant :

```tsx
// Fond principal
bg-[#1C1C1C]

// Accent mint
text-[#71DDAE]
border-[#71DDAE]
from-[#71DDAE]
```

Pour modifier les textes, éditez directement le contenu dans `components/HeroSection.tsx`.

## Support

Pour toute question ou problème, référez-vous à la maquette originale dans `/public/assets/1_Maquette.png`.
