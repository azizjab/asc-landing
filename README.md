# ASC - Académie Sacré Cœur Landing Page

Landing page ultra-moderne et performante pour l'Académie Sacré Cœur, centre d'excellence situé au Lac 3 (Tunis) dédié à la préparation du Bac Français.

## 🚀 Technologies

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animations fluides)
- **Lucide React** (icônes)

## 📦 Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 🎨 Design System

### Palette de couleurs
- **Primaire** : Bordeaux Profond (#800020, #8b0000)
- **Secondaire** : Or/Doré (#D4AF37) pour les accents
- **Fond** : Blanc cassé/Crème (#FAFAF9)
- **Texte** : Gris anthracite (#1F2937)

### Polices
- **Titres** : Playfair Display (prestige)
- **Corps** : Inter (lisibilité)

## 📁 Structure du projet

```
├── app/
│   ├── layout.tsx      # Layout principal avec polices
│   ├── page.tsx        # Page d'accueil
│   └── globals.css     # Styles globaux
├── components/
│   ├── Navbar.tsx      # Navigation sticky avec glassmorphism
│   ├── Hero.tsx        # Section hero avec CTA
│   ├── Stats.tsx       # Statistiques animées
│   ├── WhyASC.tsx      # Section "Pourquoi ASC" (Bento Grid)
│   ├── Programs.tsx    # Programmes avec cartes interactives
│   ├── Contact.tsx     # Formulaire de contact
│   ├── Footer.tsx      # Footer minimaliste
│   └── WhatsAppFloat.tsx # Bouton WhatsApp flottant
└── ...
```

## ✨ Fonctionnalités

- ✅ Navigation sticky avec effet glassmorphism
- ✅ Animations au scroll (FadeIn, SlideUp)
- ✅ Compteurs animés pour les statistiques
- ✅ Cartes interactives avec effets hover
- ✅ Formulaire de contact fonctionnel
- ✅ Design responsive (Mobile First)
- ✅ Bouton WhatsApp flottant avec pulsation
- ✅ Micro-interactions sur tous les éléments

## 🔧 Configuration

### Variables à personnaliser

1. **Numéro WhatsApp** : Remplacer `216XXXXXXXXX` dans :
   - `components/Hero.tsx`
   - `components/WhatsAppFloat.tsx`

2. **Informations de contact** : Modifier dans `components/Contact.tsx` :
   - Téléphone
   - Email
   - Adresse complète

3. **Liens sociaux** : Mettre à jour dans `components/Footer.tsx`

## 📱 Responsive

Le site est entièrement responsive et optimisé pour :
- Mobile (< 640px)
- Tablet (640px - 1024px)
- Desktop (> 1024px)

## 🎯 Performance

- Optimisation des images avec Next.js Image
- Code splitting automatique
- Animations performantes avec Framer Motion
- CSS optimisé avec Tailwind

## 📄 Licence

© 2025 Académie Sacré Cœur. Tous droits réservés.

