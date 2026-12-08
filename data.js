/* =====================================================================
   DATA.JS — Contenu du portfolio (français et anglais)
   Chaque texte : { fr: "…", en: "…" } ou une chaîne simple.
   ===================================================================== */
window.PORTFOLIO = {
  profile: {
    firstName: "Masy Najaina",
    lastName: "RATOLOJANAHARY",
    initials: "MR",
    title: {
      fr: "Développeur Full Stack · IA & Bases de données",
      en: "Full Stack Developer · AI & Databases"
    },
    location: {
      fr: "Campus universitaire Barikadimy, Toamasina — Madagascar",
      en: "University Campus Barikadimy, Toamasina — Madagascar"
    },
    availability: {
      fr: "Ouvert aux opportunités en développement full stack, IA et données",
      en: "Open to opportunities in full stack development, AI and data"
    },
    availabilityShort: {
      fr: "Disponible pour de nouvelles opportunités",
      en: "Available for new opportunities"
    },
    email: "masynajaina@gmail.com",
    phone: "+261 38 89 229 41",
    photo: "photo.png", // vide = initiales
    cv: { fr: "CV_Masy_Najaina_FR.pdf", en: "CV_Masy_Najaina_EN.pdf" },
    // Formulaire : laissez vide pour utiliser mailto, ou collez l'URL Formspree
    // (ex: "https://formspree.io/f/abcdwxyz") pour un envoi direct.
    formEndpoint: "",
    summary: {
      fr: "Informaticien polyvalent, spécialisé en développement full stack, en intelligence artificielle et en bases de données, co-fondateur et co-directeur de KORA COMPANY. Concepteur de la plateforme qui gère 100 % de l'ENS Toamasina, je mets mes compétences techniques et analytiques au service de projets numériques à fort impact.",
      en: "Versatile IT professional specialised in full stack development, artificial intelligence and databases, co-founder and co-director of KORA COMPANY. Having built the platform that runs 100% of ENS Toamasina, I put my technical and analytical skills to work on high-impact digital projects."
    },
    about: [
      {
        fr: "Titulaire d'un Master 1 en Mathématiques appliquées, actuellement en Master 2, et d'une licence en Mathématiques, Informatique et Statistique de l'Université de Toamasina, avec une spécialisation en intelligence artificielle et bases de données, j'allie rigueur mathématique, programmation scientifique et développement logiciel.",
        en: "Holder of a Master 1 in Applied Mathematics, currently in Master 2, and of a Bachelor's degree in Mathematics, Computer Science and Statistics from the University of Toamasina with a specialisation in AI and databases, I combine mathematical rigour, scientific programming and software development."
      },
      {
        fr: "Profondément autodidacte, j'apprends vite et en profondeur par moi-même : nouveaux langages, outils et domaines. Je maîtrise aussi la didactique : rendre clair un savoir complexe, concevoir des progressions et transmettre efficacement.",
        en: "A deeply self-taught learner, I pick up new languages, tools and fields quickly and thoroughly on my own. I am also strong in didactics: making complex knowledge clear, designing learning paths and teaching effectively."
      },
      {
        fr: "J'ai conçu et développé la plateforme numérique de l'ENS Toamasina : le logiciel ENS Note et le site web officiel, deux applications qui fonctionnent ensemble et assurent 100 % de la gestion de l'établissement. L'ENS Toamasina est ainsi totalement autonome sur le plan numérique.",
        en: "I designed and built the digital platform of ENS Toamasina: the ENS Note software and the official website, two applications that work together and handle 100% of the school's management. ENS Toamasina is now fully self-sufficient digitally."
      },
      {
        fr: "En 2026, j'ai co-fondé KORA COMPANY (Kajy Organisation Réseau Application), une entreprise informatique dont je suis co-directeur.",
        en: "In 2026, I co-founded KORA COMPANY (Kajy Organisation Réseau Application), an IT company that I co-direct."
      },
      {
        fr: "Curieux, motivé et désireux d'apprendre, je souhaite évoluer dans un environnement stimulant tout en contribuant à des projets à fort impact. J'aime aussi transmettre : formateur en développement web et enseignant de mathématiques.",
        en: "Curious, motivated and eager to learn, I want to grow in a stimulating environment while contributing to high-impact projects. I also enjoy teaching: web development trainer and mathematics teacher."
      }
    ],
    socials: [
      { name: { fr: "Email", en: "Email" },    url: "mailto:masynajaina@gmail.com", icon: "mail" },
      { name: { fr: "Téléphone", en: "Phone" }, url: "tel:+261388922941",            icon: "phone" },
      { name: "Facebook — Masy Najaina", url: "https://www.facebook.com/profile.php?id=100094881735160", icon: "facebook" }
      // Ajoutez vos profils :
      // { name: "GitHub",   url: "https://github.com/votre-pseudo",          icon: "github" },
      // { name: "LinkedIn", url: "https://www.linkedin.com/in/votre-profil", icon: "linkedin" }
    ]
  },

  // Entreprise — affichée sur l'accueil et dans l'écran de démarrage
  company: {
    name: "KORA COMPANY",
    full: "Kajy · Organisation · Réseau · Application",
    since: "2026",
    role: { fr: "Co-fondateur & Co-directeur", en: "Co-founder & Co-director" },
    text: { fr: "Entreprise informatique : calcul, organisation, réseaux et applications.",
            en: "IT company: computing, organisation, networks and applications." }
  },
  // Facebook
  facebook: {
    profile: { label: "Masy Najaina", url: "https://www.facebook.com/profile.php?id=100094881735160" },
    page: { label: "KORA COMPANY", url: "https://www.facebook.com/profile.php?id=61596075189033" }
  },

  stats: [
    { value: 100, suffix: "%", label: { fr: "De la gestion de l'ENS Toamasina numérisée", en: "Of ENS Toamasina's management digitised" } },
    { value: 1, suffix: "", label: { fr: "Entreprise co-fondée : KORA COMPANY", en: "Company co-founded: KORA COMPANY" } },
    { value: 5, suffix: "", label: { fr: "Expériences professionnelles", en: "Professional experiences" } }
  ],

  expertise: [
    { icon: "layers",
      title: { fr: "Développement full stack", en: "Full stack development" },
      text: { fr: "Conception d'applications web complètes : interfaces front-end, logique back-end, API et intégration des deux.",
              en: "Building complete web applications: front-end interfaces, back-end logic, APIs and the integration of both." } },
    { icon: "database",
      title: { fr: "Bases de données", en: "Databases" },
      text: { fr: "Modélisation, conception et administration de bases de données fiables, au cœur des applications métier.",
              en: "Modelling, designing and administering reliable databases at the heart of business applications." } },
    { icon: "brain",
      title: { fr: "Intelligence artificielle", en: "Artificial intelligence" },
      text: { fr: "Spécialisation universitaire en IA : méthodes d'apprentissage et exploitation intelligente des données.",
              en: "University specialisation in AI: learning methods and intelligent use of data." } },
    { icon: "chart",
      title: { fr: "Analyse de données", en: "Data analysis" },
      text: { fr: "Statistiques, mathématiques appliquées et analyse de données pour éclairer les décisions.",
              en: "Statistics, applied mathematics and data analysis to support decision-making." } },
    { icon: "access",
      title: { fr: "Web & accessibilité", en: "Web & accessibility" },
      text: { fr: "Sites web clairs, rapides et accessibles à tous les utilisateurs, sur ordinateur comme sur mobile.",
              en: "Clear, fast websites accessible to every user, on desktop and mobile." } },
    { icon: "sigma",
      title: { fr: "Mathématiques appliquées & programmation scientifique", en: "Applied mathematics & scientific programming" },
      text: { fr: "Master en mathématiques appliquées : modélisation, calcul numérique et maîtrise des langages de programmation pour les mathématiques.",
              en: "Master's in applied mathematics: modelling, numerical computing and strong command of programming languages for mathematics." } },
    { icon: "users",
      title: { fr: "Didactique & pédagogie", en: "Didactics & teaching" },
      text: { fr: "Solide maîtrise de la didactique : formateur en développement web et enseignant de mathématiques, je rends les savoirs complexes accessibles.",
              en: "Strong command of didactics: as a web development trainer and mathematics teacher, I make complex knowledge accessible." } },
    { icon: "spark",
      title: { fr: "Autodidaxie", en: "Self-directed learning" },
      text: { fr: "Capacité d'auto-apprentissage très élevée : je maîtrise rapidement et en autonomie de nouveaux langages, outils et domaines.",
              en: "Very strong self-learning ability: I quickly and independently master new languages, tools and fields." } },
    { icon: "briefcase",
      title: { fr: "Leadership & entrepreneuriat", en: "Leadership & entrepreneurship" },
      text: { fr: "Co-fondateur et co-directeur de KORA COMPANY ; concepteur de la plateforme qui gère 100 % de l'ENS Toamasina.",
              en: "Co-founder and co-director of KORA COMPANY; designer of the platform that runs 100% of ENS Toamasina." } }
  ],

  // level : 3 = Expert · 2 = Avancé · 1 = Confirmé (optionnel : sans "level", aucun niveau n'est affiché)
  skills: [
    { category: { fr: "Développement full stack", en: "Full stack development" }, items: [
      { name: { fr: "Conception d'applications web", en: "Web application design" } },
      { name: { fr: "Développement front-end", en: "Front-end development" } },
      { name: { fr: "Développement back-end", en: "Back-end development" } },
      { name: { fr: "Intégration front-end / back-end", en: "Front-end / back-end integration" } },
      { name: { fr: "Conception d'API et interconnexion d'applications", en: "API design and application integration" } },
      { name: { fr: "Applications de gestion (notes, utilisateurs)", en: "Management applications (grades, users)" } }
    ]},
    { category: { fr: "Bases de données", en: "Databases" }, items: [
      { name: { fr: "Modélisation et conception de bases de données", en: "Database modelling and design" } },
      { name: { fr: "Gestion et administration de bases de données", en: "Database management and administration" } },
      { name: { fr: "Partage de données entre applications", en: "Data sharing between applications" } },
      { name: { fr: "Vérification et qualité des données", en: "Data verification and quality" } }
    ]},
    { category: { fr: "Mathématiques appliquées & programmation", en: "Applied mathematics & programming" }, items: [
      { name: { fr: "Mathématiques appliquées (Master)", en: "Applied mathematics (Master's)" } },
      { name: { fr: "Python scientifique (NumPy, SciPy, SymPy, Pandas)", en: "Scientific Python (NumPy, SciPy, SymPy, Pandas)" } },
      { name: { fr: "MATLAB, Scilab et GNU Octave", en: "MATLAB, Scilab and GNU Octave" } },
      { name: { fr: "R et Julia pour le calcul et les statistiques", en: "R and Julia for computing and statistics" } },
      { name: { fr: "Calcul formel : Maple, Mathematica, SageMath", en: "Symbolic computing: Maple, Mathematica, SageMath" } },
      { name: { fr: "Rédaction scientifique en LaTeX", en: "Scientific writing in LaTeX" } },
      { name: { fr: "Calcul numérique et scientifique", en: "Numerical and scientific computing" } },
      { name: { fr: "Modélisation mathématique", en: "Mathematical modelling" } },
      { name: { fr: "Statistiques et probabilités", en: "Statistics and probability" } }
    ]},
    { category: { fr: "IA & analyse de données", en: "AI & data analysis" }, items: [
      { name: { fr: "Intelligence artificielle", en: "Artificial intelligence" } },
      { name: { fr: "Analyse de données", en: "Data analysis" } },
      { name: { fr: "Statistiques", en: "Statistics" } },
      { name: { fr: "Mathématiques appliquées", en: "Applied mathematics" } }
    ]},
    { category: { fr: "Web & accessibilité", en: "Web & accessibility" }, items: [
      { name: { fr: "Développement de sites web", en: "Website development" } },
      { name: { fr: "Accessibilité web", en: "Web accessibility" } },
      { name: { fr: "Design responsive (ordinateur et mobile)", en: "Responsive design (desktop and mobile)" } },
      { name: { fr: "Support utilisateurs", en: "User support" } }
    ]},
    { category: { fr: "Leadership, pédagogie & qualités", en: "Leadership, teaching & soft skills" }, items: [
      { name: { fr: "Co-direction d'entreprise (KORA COMPANY)", en: "Company co-direction (KORA COMPANY)" } },
      { name: { fr: "Pilotage de projets numériques de bout en bout", en: "End-to-end digital project management" } },
      { name: { fr: "Autodidaxie : capacité d'auto-apprentissage très élevée", en: "Self-directed learning: very strong self-learning ability" } },
      { name: { fr: "Didactique : conception et transmission des savoirs", en: "Didactics: designing and conveying knowledge" } },
      { name: { fr: "Formation en développement web", en: "Web development training" } },
      { name: { fr: "Enseignement des mathématiques (collège / lycée)", en: "Teaching mathematics (middle / high school)" } },
      { name: { fr: "Conception de modules de formation", en: "Training module design" } },
      { name: { fr: "Rigueur, autonomie, esprit de solution", en: "Rigour, autonomy, solution-oriented mindset" } }
    ]}
  ],

  // Technologies maîtrisées, par groupe — retirez ou ajoutez librement ; laissez [] pour masquer la section
  stack: [
    { group: { fr: "Langages de programmation", en: "Programming languages" },
      items: ["Python", "JavaScript", "TypeScript", "PHP", "Java", "C", "C++", "C#", "Dart", "Kotlin", "Bash"] },
    { group: { fr: "Langages pour les mathématiques", en: "Languages for mathematics" },
      items: ["Python scientifique", "MATLAB", "Scilab", "GNU Octave", "R", "Julia", "Maple", "Mathematica", "SageMath", "LaTeX"] },
    { group: { fr: "Calcul scientifique & IA", en: "Scientific computing & AI" },
      items: ["NumPy", "SciPy", "SymPy", "Pandas", "Matplotlib", "scikit-learn", "TensorFlow", "PyTorch", "Jupyter"] },
    { group: { fr: "Web — front-end", en: "Web — front-end" },
      items: ["HTML5", "CSS3", "React", "Vue.js", "Bootstrap", "Tailwind CSS"] },
    { group: { fr: "Web — back-end", en: "Web — back-end" },
      items: ["Node.js", "Express", "Laravel", "Django", "Flask", "API REST"] },
    { group: { fr: "Bases de données", en: "Databases" },
      items: ["SQL", "MySQL", "PostgreSQL", "SQLite", "MongoDB"] },
    { group: { fr: "Outils & environnement", en: "Tools & environment" },
      items: ["Git", "GitHub", "Docker", "Linux", "VS Code"] }
  ],

  experience: [
    {
      period: "2026",
      role: { fr: "Co-fondateur & Co-directeur", en: "Co-founder & Co-director" },
      company: "KORA COMPANY — Kajy Organisation Réseau Application",
      location: "Toamasina",
      bullets: [
        { fr: "Co-fondation de KORA COMPANY, entreprise informatique.",
          en: "Co-founded KORA COMPANY, an IT company." },
        { fr: "Co-direction de l'entreprise : orientations stratégiques et techniques.",
          en: "Co-direct the company: strategic and technical direction." },
        { fr: "Activités : calcul (Kajy), organisation, réseaux et applications.",
          en: "Activities: computing (Kajy), organisation, networks and applications." }
      ],
      tags: [
        { fr: "Entrepreneuriat", en: "Entrepreneurship" },
        { fr: "Direction", en: "Management" },
        { fr: "Réseaux", en: "Networks" },
        "Applications"
      ]
    },
    {
      period: { fr: "Octobre 2026", en: "October 2026" },
      role: { fr: "Concepteur & Développeur Full Stack — Plateforme numérique ENS Toamasina",
              en: "Designer & Full Stack Developer — ENS Toamasina digital platform" },
      company: { fr: "École Normale Supérieure (ENS) de Toamasina", en: "École Normale Supérieure (ENS) of Toamasina" },
      location: "Toamasina",
      bullets: [
        { fr: "Conception et réalisation de la plateforme numérique complète de l'ENS Toamasina, de l'analyse à la mise en service.",
          en: "Designed and delivered the complete ENS Toamasina digital platform, from analysis to launch." },
        { fr: "Logiciel ENS Note : gestion intégrale de l'établissement, dont la gestion des notes.",
          en: "ENS Note software: full management of the institution, including grade management." },
        { fr: "Site web officiel de l'ENS Toamasina, connecté au logiciel ENS Note.",
          en: "Official ENS Toamasina website, connected to the ENS Note software." },
        { fr: "100 % de la gestion de l'ENS assurée par la plateforme : l'établissement est totalement autonome sur le plan numérique.",
          en: "100% of ENS management handled by the platform: the institution is fully self-sufficient digitally." }
      ],
      tags: [
        "Full Stack",
        { fr: "Bases de données", en: "Databases" },
        { fr: "Site web", en: "Website" },
        { fr: "Logiciel de gestion", en: "Management software" },
        { fr: "Autonomie numérique", en: "Digital self-sufficiency" }
      ]
    },
    {
      period: { fr: "Avril — Juin 2026", en: "April — June 2026" },
      role: { fr: "Opérateur d'enrôlement biométrique", en: "Biometric Enrollment Operator" },
      company: "PRODIGY",
      location: { fr: "Site Bedidy", en: "Bedidy site" },
      bullets: [
        { fr: "Réalisation des opérations d'enrôlement biométrique.", en: "Carried out biometric enrollment operations." },
        { fr: "Vérification des données collectées.", en: "Verified the collected data." },
        { fr: "Accueil et accompagnement des usagers sur la plateforme Bedidy.", en: "Welcomed and supported users on the Bedidy platform." }
      ],
      tags: [
        { fr: "Biométrie", en: "Biometrics" },
        { fr: "Données", en: "Data" },
        { fr: "Support utilisateurs", en: "User support" }
      ]
    },
    {
      period: "2025",
      role: { fr: "Formateur en développement web", en: "Web Development Trainer" },
      company: { fr: "Association ZAMENSTO", en: "ZAMENSTO Association" },
      location: "Toamasina",
      bullets: [
        { fr: "Animation de sessions de formation en développement web.", en: "Delivered web development training sessions." },
        { fr: "Conception des modules de formation.", en: "Designed the training modules." },
        { fr: "Support technique et suivi des membres.", en: "Provided technical support and member follow-up." }
      ],
      tags: [
        { fr: "Formation", en: "Training" },
        { fr: "Développement web", en: "Web development" }
      ]
    },
    {
      period: { fr: "Pendant les études", en: "During university" },
      role: { fr: "Développeur Full Stack", en: "Full Stack Developer" },
      company: { fr: "Projets universitaires et numériques", en: "University and digital projects" },
      location: "Toamasina",
      bullets: [
        { fr: "Conception et développement d'applications web.", en: "Designed and developed web applications." },
        { fr: "Intégration du front-end et du back-end.", en: "Integrated front-end and back-end." },
        { fr: "Gestion de bases de données et participation à des projets numériques.", en: "Managed databases and took part in digital projects." }
      ],
      tags: ["Full Stack", { fr: "Bases de données", en: "Databases" }]
    }
  ],

  education: [
    {
      period: { fr: "En cours", en: "In progress" },
      degree: { fr: "Master 2 en Mathématiques appliquées", en: "Master 2 in Applied Mathematics" },
      school: { fr: "Université de Toamasina", en: "University of Toamasina" },
      location: "Toamasina",
      details: { fr: "Approfondissement de la modélisation, du calcul scientifique et de la programmation appliquée aux mathématiques.",
                 en: "Advanced study of modelling, scientific computing and programming applied to mathematics." }
    },
    {
      period: { fr: "Obtenu", en: "Completed" },
      degree: { fr: "Master 1 en Mathématiques appliquées", en: "Master 1 in Applied Mathematics" },
      school: { fr: "Université de Toamasina", en: "University of Toamasina" },
      location: "Toamasina",
      details: { fr: "Analyse, modélisation, méthodes numériques et outils de programmation pour les mathématiques.",
                 en: "Analysis, modelling, numerical methods and programming tools for mathematics." }
    },
    {
      period: { fr: "Spécialisation", en: "Specialisation" },
      degree: { fr: "Spécialisation en Intelligence Artificielle et Bases de Données",
                en: "Specialisation in Artificial Intelligence and Databases" },
      school: { fr: "Parcours spécialisé", en: "Specialised track" },
      location: "Toamasina",
      details: { fr: "Étude approfondie de l'intelligence artificielle, de la conception de bases de données et des technologies de développement full stack.",
                 en: "In-depth study of artificial intelligence, database design and full stack development technologies." }
    },
    {
      period: "2025",
      degree: { fr: "Licence en Mathématiques, Informatique et Statistique",
                en: "Bachelor's Degree in Mathematics, Computer Science and Statistics" },
      school: { fr: "Université de Toamasina", en: "University of Toamasina" },
      location: "Toamasina",
      details: { fr: "Formation pluridisciplinaire : informatique, mathématiques appliquées, statistiques et analyse de données.",
                 en: "Multidisciplinary training: computer science, applied mathematics, statistics and data analysis." }
    }
  ],

  // Ajoutez vos certifications ici — laissez vide pour masquer le bloc
  certifications: [],

  projects: [
    { title: { fr: "ENS Note — Logiciel de gestion de l'ENS", en: "ENS Note — ENS management software" },
      category: "ENS Toamasina", year: "2026", featured: true,
      text: { fr: "Logiciel de gestion intégrale de l'ENS Toamasina, dont les notes des étudiants. Avec le site officiel, il assure 100 % de la gestion de l'établissement.",
              en: "Software handling the full management of ENS Toamasina, including student grades. Together with the official website, it runs 100% of the institution." },
      tags: [{ fr: "Logiciel de gestion", en: "Management software" }, { fr: "Bases de données", en: "Databases" }, "Full Stack"],
      link: "", repo: "" },
    { title: { fr: "Site web de l'ENS Toamasina", en: "ENS Toamasina website" },
      category: "ENS Toamasina", year: "2026", featured: true,
      text: { fr: "Site web officiel de l'établissement, connecté à ENS Note : une plateforme unique qui rend l'ENS totalement autonome sur le plan numérique.",
              en: "The school's official website, connected to ENS Note: a single platform that makes ENS fully self-sufficient digitally." },
      tags: [{ fr: "Site web", en: "Website" }, { fr: "Accessibilité", en: "Accessibility" }, "Full Stack"],
      link: "", repo: "" },
    { title: "KORA COMPANY",
      category: { fr: "Entreprise", en: "Company" }, year: "2026", featured: true,
      text: { fr: "Entreprise informatique co-fondée et co-dirigée : Kajy Organisation Réseau Application.",
              en: "IT company I co-founded and co-direct: Kajy Organisation Réseau Application." },
      tags: [{ fr: "Entrepreneuriat", en: "Entrepreneurship" }, { fr: "Réseaux", en: "Networks" }, "Applications"],
      link: "", repo: "" },
    { title: { fr: "Modules de formation en développement web", en: "Web development training modules" },
      category: { fr: "Formation", en: "Training" }, year: "2025",
      text: { fr: "Conception et animation de modules de formation en développement web pour les membres de l'association ZAMENSTO.",
              en: "Designed and delivered web development training modules for members of the ZAMENSTO association." },
      tags: [{ fr: "Pédagogie", en: "Teaching" }, { fr: "Développement web", en: "Web development" }],
      link: "", repo: "" },
    { title: { fr: "Applications web universitaires", en: "University web applications" },
      category: { fr: "Projets universitaires", en: "University projects" }, year: "2021 — 2025",
      text: { fr: "Applications web développées pendant les études : interfaces, back-end et bases de données intégrés.",
              en: "Web applications built during university: interfaces, back-end and databases integrated." },
      tags: ["Full Stack", { fr: "Bases de données", en: "Databases" }],
      link: "", repo: "" }
  ],

  // Langues — à vérifier / compléter
  languages: [
    { name: "Malagasy", level: { fr: "Langue maternelle", en: "Native language" } },
    { name: { fr: "Français", en: "French" }, level: { fr: "Courant", en: "Fluent" } },
    { name: { fr: "Anglais", en: "English" }, level: { fr: "Professionnel", en: "Professional" } }
  ]
};
