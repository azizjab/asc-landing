# 🚀 Guide de Déploiement - Vercel (Gratuit)

## Option 1 : Déploiement via l'interface Vercel (Recommandé)

### Étapes :

1. **Créer un compte Vercel** (gratuit)
   - Allez sur https://vercel.com
   - Cliquez sur "Sign Up" et connectez-vous avec GitHub, GitLab ou Email

2. **Préparer votre projet sur GitHub**
   - Créez un compte GitHub si vous n'en avez pas (gratuit)
   - Créez un nouveau repository (ex: "asc-landing")
   - Dans votre terminal, exécutez :
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/VOTRE_USERNAME/asc-landing.git
   git push -u origin main
   ```

3. **Déployer sur Vercel**
   - Allez sur https://vercel.com/new
   - Cliquez sur "Import Git Repository"
   - Sélectionnez votre repository GitHub
   - Vercel détectera automatiquement Next.js
   - Cliquez sur "Deploy"
   - Attendez 2-3 minutes
   - Votre site sera en ligne avec une URL comme : `https://asc-landing.vercel.app`

## Option 2 : Déploiement via CLI Vercel

1. **Installer Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Déployer**
   ```bash
   vercel
   ```
   - Suivez les instructions à l'écran
   - Connectez-vous avec votre compte Vercel
   - Le site sera déployé automatiquement

## 🌐 Autres options gratuites

### Netlify (Alternative)
1. Allez sur https://www.netlify.com
2. Créez un compte gratuit
3. Connectez votre repository GitHub
4. Netlify détectera Next.js automatiquement
5. Cliquez sur "Deploy"

### GitHub Pages (Plus complexe)
- Nécessite une configuration spéciale pour Next.js
- Moins recommandé pour Next.js

## 📝 Notes importantes

- ✅ Vercel offre un plan gratuit généreux (100GB bandwidth/mois)
- ✅ Déploiement automatique à chaque push sur GitHub
- ✅ HTTPS inclus automatiquement
- ✅ URL personnalisée possible (ex: asc.vercel.app)
- ✅ Pas de carte bancaire requise

## 🔗 Après le déploiement

Une fois déployé, vous recevrez une URL comme :
- `https://asc-landing-xyz.vercel.app`
- Vous pouvez la partager avec votre ami !

Vous pouvez aussi configurer un domaine personnalisé gratuit (sous-domaine .vercel.app) dans les paramètres.

