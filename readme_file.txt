# 🚀 Portfolio Mohamed Aziz Sellini

Portfolio personnel moderne et dynamique développé avec HTML5, CSS3 et JavaScript vanilla.

## 🌟 Fonctionnalités

- ✨ Design moderne avec animations fluides
- 📱 Responsive design (mobile, tablette, desktop)
- 🎨 Thème dégradé attractif avec glassmorphism
- 💫 Animations au scroll et effets parallax
- 📧 Formulaire de contact fonctionnel
- 🎯 Navigation smooth scroll avec highlight des sections
- 🔄 Filtrage des expériences (professionnelles/personnelles)
- 🚀 Performance optimisée
- 📊 Données facilement modifiables

## 📁 Structure du projet

```
portfolio-mohamed-aziz/
├── index.html              # Page principale
├── css/
│   └── style.css          # Styles CSS
├── js/
│   └── script.js          # JavaScript principal
├── data/
│   └── portfolio-data.js  # Données du portfolio (facilement modifiable)
├── images/
│   └── profile.jpg        # Photo de profil
├── README.md              # Ce fichier
└── vercel.json           # Configuration Vercel
```

## 🛠️ Comment modifier le contenu

### 1. Informations personnelles
Éditez le fichier `data/portfolio-data.js` et modifiez l'objet `personalInfo` :

```javascript
const personalInfo = {
    name: "Votre Nom",
    email: "votre@email.com",
    phone: "Votre téléphone",
    // ... autres informations
};
```

### 2. Ajouter une expérience
Dans `data/portfolio-data.js`, ajoutez un nouvel objet dans le tableau `experiences` :

```javascript
{
    title: "Titre du poste",
    company: "Nom de l'entreprise",
    date: "Date début - Date fin",
    type: "pro", // ou "perso"
    description: [
        "Description tâche 1",
        "Description tâche 2"
    ]
}
```

### 3. Ajouter un projet
Dans `data/portfolio-data.js`, ajoutez un nouvel objet dans le tableau `projects` :

```javascript
{
    title: "Nom du projet",
    description: "Description du projet",
    technologies: ["Tech1", "Tech2", "Tech3"],
    icon: "fas fa-code",
    link: "https://lien-projet.com"
}
```

### 4. Changer la photo de profil
- Remplacez le fichier `images/profile.jpg`
- Gardez le même nom de fichier
- Format recommandé : JPG/PNG, max 2MB

## 🚀 Déploiement

### Sur Vercel (Recommandé)

1. **Préparer le code :**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Créer un repository GitHub :**
   - Créez un nouveau repository sur GitHub
   - Pushez votre code :
   ```bash
   git remote add origin https://github.com/votre-username/portfolio-mohamed-aziz.git
   git push -u origin main
   ```

3. **Déployer sur Vercel :**
   - Allez sur [vercel.com](https://vercel.com)
   - Connectez votre compte GitHub
   - Importez votre repository
   - Déployez (aucune configuration supplémentaire nécessaire)

### Sur Netlify

1. Connectez-vous sur [netlify.com](https://netlify.com)
2. Glissez-déposez le dossier du projet
3. Ou connectez votre repository GitHub

### Sur GitHub Pages

1. Dans les paramètres de votre repository GitHub
2. Activez GitHub Pages
3. Sélectionnez la branche `main`

## 🎨 Personnalisation du design

### Changer les couleurs
Dans `css/style.css`, modifiez les variables CSS :

```css
:root {
    --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    --primary-color: #667eea;
    --secondary-color: #764ba2;
}
```

### Modifier les animations
Les animations sont dans `css/style.css` et `js/script.js`. Vous pouvez :
- Ajuster la durée des transitions
- Modifier les effets de hover
- Personnaliser les animations au scroll

## 📱 Responsive Design

Le portfolio est optimisé pour :
- 📱 Mobile (320px+)
- 📱 Tablette (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large screens (1200px+)

## 🔧 Technologies utilisées

- **HTML5** - Structure sémantique
- **CSS3** - Styles modernes avec Flexbox/Grid
- **JavaScript ES6+** - Interactivité et animations
- **Font Awesome** - Icônes
- **Google Fonts** - Typographie

## 📈 Performance

- ⚡ Chargement rapide avec CSS/JS optimisés
- 🖼️ Images optimisées
- 🔄 Animations performantes avec CSS
- 📦 Code minifié pour la production

## 🐛 Résolution de problèmes

### L'image de profil ne s'affiche pas
- Vérifiez que le fichier `images/profile.jpg` existe
- Vérifiez le nom exact du fichier
- Un placeholder s'affichera automatiquement si l'image n'est pas trouvée

### Les données ne s'affichent pas
- Vérifiez la syntaxe dans `data/portfolio-data.js`
- Ouvrez la console du navigateur pour voir les erreurs

### Le site ne se déploie pas sur Vercel
- Vérifiez que tous les fichiers sont commitées sur GitHub
- Assurez-vous que `index.html` est à la racine du projet

## 📞 Support

Si vous rencontrez des problèmes :
1. Vérifiez ce README
2. Consultez la console du navigateur pour les erreurs
3. Vérifiez que tous les fichiers sont correctement nommés et placés

## 📄 Licence

Ce projet est libre d'utilisation pour un usage personnel.

---

**Développé avec ❤️ par Mohamed Aziz Sellini**

Portfolio en ligne : [Votre URL Vercel ici après déploiement]