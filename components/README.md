# Components

Ce dossier contient tous les composants React réutilisables du projet.

## HeroSection

Le composant principal de la page d'accueil qui affiche la hero section en dark mode.

### Props

Aucune prop requise - le composant est autonome.

### Utilisation

```tsx
import HeroSection from '@/components/HeroSection';

export default function Home() {
  return <HeroSection />;
}
```

### Structure

Le composant est divisé en 4 sections :

1. **Bulle avec logo** - Badge blanc avec texte et logo
2. **Headline** - Titre principal avec mise en forme spéciale
3. **Subheadline** - Description des services
4. **Boutons CTA** - Deux boutons d'action

### Dépendances

- `next/image` - Pour l'optimisation des images
- `react-icons/fa` - Pour les icônes Font Awesome
  - `FaCalendarAlt` - Icône calendrier
  - `FaArrowDown` - Icône flèche vers le bas
