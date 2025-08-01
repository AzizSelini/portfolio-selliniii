// ============================================
// PORTFOLIO DATA - FACILEMENT MODIFIABLE
// ============================================

// Informations personnelles
const personalInfo = {
    name: "Mohamed Aziz Sellini",
    email: "azizselini@gmail.com",
    phone: "06 81 79 16 67",
    linkedin: "Mohamed Aziz Sellini",
    linkedinUrl: "https://linkedin.com/in/mohamed-aziz-sellini", // Ajoutez votre URL LinkedIn
    github: "azizselini", // Ajoutez votre username GitHub
    githubUrl: "https://github.com/azizselini", // Ajoutez votre URL GitHub
    location: "France",
    title: "Consultant Fonctionnel SAP & Designer UX/UI",
    subtitle: "Passionné par l'innovation et l'expérience utilisateur",
    description: [
        "Passionné et méticuleux, je combine expertise en consulting fonctionnel et design UX/UI pour créer des solutions innovantes et centrées sur l'utilisateur. Mon expérience couvre le paramétrage SAP S/4HANA, la conception d'interfaces web/mobile, et l'optimisation de l'expérience utilisateur.",
        "Actuellement en recherche d'une nouvelle opportunité, je souhaite contribuer à des projets stimulants et continuer à évoluer dans un environnement dynamique. Ma polyvalence me permet d'intervenir aussi bien sur les aspects techniques que fonctionnels des projets."
    ]
};

// Compétences organisées par catégories
const skills = [
    {
        category: "Systèmes & Outils",
        icon: "fas fa-cogs",
        items: [
            "Linux | MacOS | Windows",
            "SAP S/4HANA FI/CO",
            "Figma",
            "Github"
        ]
    },
    {
        category: "Développement",
        icon: "fas fa-code",
        items: [
            "Next.js & React",
            "JavaScript & TypeScript",
            "Node.js",
            "Prisma & Firebase",
            "Bootstrap & CSS"
        ]
    },
    {
        category: "Management",
        icon: "fas fa-users",
        items: [
            "Scrum & Agile",
            "Product Owner",
            "Gestion d'équipe",
            "Résolution de problèmes"
        ]
    },
    {
        category: "Langues",
        icon: "fas fa-language",
        items: [
            "Français (Natif)",
            "Anglais (Courant)",
            "Arabe (Natif)"
        ]
    }
];

// Expériences professionnelles et personnelles
const experiences = [
    {
        title: "Consultant Fonctionnel SAP S/4HANA",
        company: "E.C.A Expertise",
        date: "Mai 2025",
        type: "pro", // "pro" pour professionnel, "perso" pour personnel
        description: [
            "Paramétrage classique du module FI/CO : Configuration des structures organisationnelles, plans de comptes, centres de coûts et autres éléments de base",
            "Création des fiches clients et fournisseurs : Mise en place des données maîtres pour les partenaires commerciaux selon les exigences métier",
            "Ajout d'entreprises et de clients dans le système : Paramétrage des nouvelles entités légales et clients dans l'environnement SAP",
            "Analyse des besoins fonctionnels : Recueil des besoins auprès des utilisateurs pour adapter les processus financiers"
        ]
    },
    {
        title: "Designer UX/UI",
        company: "Innothink IT",
        date: "Juin 2023 – Juillet 2024",
        type: "pro",
        description: [
            "Conception des interfaces Web/Mobile : Élaboration, réalisation et refonte des interfaces web et mobile innovantes en adéquation avec les exigences fonctionnelles et techniques",
            "Optimisation des plateformes utilisateurs : Amélioration continue de l'expérience utilisateur et performance des plateformes pour garantir une utilisation fluide et efficace",
            "Réalisation de tests utilisateurs : Conception et exécution de tests utilisateurs pour valider et affiner les fonctionnalités et l'interface",
            "Analyse des enjeux et alignement des besoins : Identification des défis spécifiques des plateformes web et alignement avec les attentes des utilisateurs"
        ]
    },
    {
        title: "Consultant Technico-fonctionnel",
        company: "Goodwill",
        date: "Février 2023 - Avril 2023",
        type: "pro",
        description: [
            "Gestion des anomalies : Qualification, suivi, et livraison efficace des corrections pour résoudre les problèmes de manière rapide et fiable",
            "Préconisation et mise en œuvre d'actions correctives : Recommandation et déploiement de mesures correctives pour améliorer les processus",
            "Communication des analyses : Transmission claire et détaillée des résultats d'analyse aux équipes concernées",
            "Support à l'implémentation des paramétrages : Assistance dans la configuration et la personnalisation des systèmes",
            "Tests et validation technique : Réalisation de tests rigoureux pour vérifier la conformité technique et fonctionnelle"
        ]
    },
    {
        title: "Product Owner (Stage)",
        company: "Shazler IT",
        date: "Janvier 2022 - Juin 2022",
        type: "pro",
        description: [
            "Identification et analyse des besoins clients",
            "Définition des User Stories et création d'un backlog produit",
            "Support client et gestion des demandes d'évolutions"
        ]
    },
    {
        title: "Consultant Fonctionnel SAP FICO (Stage)",
        company: "Aymax",
        date: "Août 2021 - Septembre 2021",
        type: "pro",
        description: [
            "Support client pour les modules SAP FICO",
            "Gestion des demandes d'évolutions fonctionnelles",
            "Participation aux phases de tests et validation"
        ]
    }

    // POUR AJOUTER UNE NOUVELLE EXPÉRIENCE, COPIEZ CE MODÈLE :
    /*
    {
        title: "Titre du poste",
        company: "Nom de l'entreprise",
        date: "Date de début - Date de fin",
        type: "pro", // ou "perso"
        description: [
            "Description de la tâche 1",
            "Description de la tâche 2",
            "Description de la tâche 3"
        ]
    }
    */
];

// Projets académiques et personnels
const projects = [
    {
        title: "Delivair",
        description: "Application mobile innovante permettant aux utilisateurs de choisir entre être expéditeurs ou chargeurs, facilitant l'expédition de produits via les bagages d'avion. Interface de communication instantanée entre utilisateurs avec gestion des annonces et prix par KG.",
        technologies: ["Next.js", "React", "Bootstrap", "JavaScript", "TypeScript", "Prisma", "Socket.io", "Node.js", "Firebase"],
        icon: "fas fa-plane",
        link: "" // Ajoutez le lien si disponible
    },
    {
        title: "D&C",
        description: "Site de vente en ligne spécialisé dans les vêtements et accessoires pour animaux de compagnie. Interface utilisateur moderne avec expérience d'achat optimisée et gestion complète du catalogue produits.",
        technologies: ["Next.js", "JavaScript", "TypeScript", "CSS", "Cloudinary", "Node.js"],
        icon: "fas fa-shopping-cart",
        link: "" // Ajoutez le lien si disponible
    }

    // POUR AJOUTER UN NOUVEAU PROJET, COPIEZ CE MODÈLE :
    /*
    {
        title: "Nom du projet",
        description: "Description détaillée du projet et de ses fonctionnalités principales.",
        technologies: ["Tech1", "Tech2", "Tech3", "Tech4"],
        icon: "fas fa-code", // Icône FontAwesome
        link: "https://lien-vers-projet.com" // Optionnel
    }
    */
];

// Formation (optionnel - vous pouvez ajouter une section formation)
const education = [
    {
        degree: "Développement Web Full Stack",
        school: "RBK",
        date: "Septembre 2022 - Janvier 2023",
        description: "Formation intensive en développement web full stack"
    },
    {
        degree: "Master en Management Digital et Systèmes d'Information",
        school: "Esprit School of Business",
        date: "Septembre 2020 - Janvier 2022",
        description: "Spécialisation en transformation digitale et systèmes d'information"
    },
    {
        degree: "Licence fondamentale en Économie et Gestion Quantitatives",
        school: "Faculté d'économie et de gestion de Tunis Manar",
        date: "Septembre 2017 - Juin 2020",
        description: "Formation en économie et gestion avec focus sur les méthodes quantitatives"
    },
    {
        degree: "Baccalauréat Sciences Expérimentales",
        school: "Lycée Boukornine",
        date: "Juin 2017",
        description: "Baccalauréat section sciences expérimentales"
    }
];

// ============================================
// INSTRUCTIONS POUR MODIFIER VOS DONNÉES
// ============================================

/*
COMMENT MODIFIER VOTRE PORTFOLIO :

1. INFORMATIONS PERSONNELLES :
   - Modifiez l'objet 'personalInfo' avec vos vraies informations
   - Ajoutez vos vrais liens LinkedIn et GitHub

2. AJOUTER UNE EXPÉRIENCE :
   - Copiez le modèle commenté dans la section 'experiences'
   - Remplissez les champs : title, company, date, type, description
   - type: "pro" pour professionnel, "perso" pour personnel

3. SUPPRIMER UNE EXPÉRIENCE :
   - Supprimez l'objet complet de l'expérience dans le tableau 'experiences'

4. AJOUTER UN PROJET :
   - Copiez le modèle commenté dans la section 'projects'
   - Remplissez les champs : title, description, technologies, icon, link
   - Pour l'icône, utilisez les classes FontAwesome (fas fa-code, fas fa-mobile, etc.)

5. MODIFIER VOS COMPÉTENCES :
   - Modifiez les tableaux dans l'objet 'skills'
   - Ajoutez ou supprimez des catégories selon vos besoins

6. CHANGER VOTRE PHOTO :
   - Remplacez le fichier 'images/profile.jpg' par votre photo
   - Gardez le même nom de fichier

APRÈS MODIFICATION :
- Sauvegardez le fichier
- Commitez sur GitHub
- Vercel redéploiera automatiquement votre site
*/