/* =====================================================================
   DATA.JS — Ovay eto daholo ny mombamomba anao (tsy mila mikitika code hafa)
   Modifiez uniquement ce fichier pour personnaliser le portfolio.

   Fiteny 3 : ny soratra tsirairay dia azo soratana hoe
     { fr: "…", en: "…", mg: "…" }
   na soratra tsotra (mitovy amin'ny fiteny rehetra).
   ===================================================================== */
window.PORTFOLIO = {
  profile: {
    firstName: "Masy Najaina",
    lastName: "RATOLOJANAHARY",
    initials: "MR",
    title: {
      fr: "Développeur Full Stack · IA & Bases de données",
      en: "Full Stack Developer · AI & Databases",
      mg: "Mpamorona rindrankajy Full Stack · IA sy banky angona"
    },
    location: {
      fr: "Campus universitaire Barikadimy, Toamasina — Madagascar",
      en: "University Campus Barikadimy, Toamasina — Madagascar",
      mg: "Campus universitaire Barikadimy, Toamasina — Madagasikara"
    },
    availability: {
      fr: "Ouvert aux opportunités en développement full stack, IA et données",
      en: "Open to opportunities in full stack development, AI and data",
      mg: "Vonona handray tolotra amin'ny famoronana Full Stack, IA ary angona"
    },
    availabilityShort: {
      fr: "Disponible pour de nouvelles opportunités",
      en: "Available for new opportunities",
      mg: "Vonona amin'ny tolotra vaovao"
    },
    email: "masynajaina@gmail.com",
    phone: "+261 38 89 229 41",
    photo: "photo.png", // vide = initiales
    cv: "",    // ex: "cv.pdf" — vide = impression de la page en PDF
    // Formulaire : laissez vide pour utiliser mailto, ou collez l'URL Formspree
    // (ex: "https://formspree.io/f/abcdwxyz") pour un envoi direct.
    formEndpoint: "",
    summary: {
      fr: "Informaticien polyvalent, spécialisé en développement full stack, en intelligence artificielle et en bases de données, co-fondateur et co-directeur de KORA COMPANY. Concepteur de la plateforme qui gère 100 % de l'ENS Toamasina, je mets mes compétences techniques et analytiques au service de projets numériques à fort impact.",
      en: "Versatile IT professional specialised in full stack development, artificial intelligence and databases, co-founder and co-director of KORA COMPANY. Having built the platform that runs 100% of ENS Toamasina, I put my technical and analytical skills to work on high-impact digital projects.",
      mg: "Manam-pahaizana momba ny informatika amin'ny sehatra maro, manokana amin'ny famoronana Full Stack, ny faharanitan-tsaina artifisialy (IA) ary ny banky angona, ary mpiara-manorina sy mpiara-mitantana ny KORA COMPANY. Izaho no namorona ny sehatra nomerika mitantana 100% ny ENS Toamasina, ka ampiasaiko ho an'ny tetikasa nomerika misy fiantraikany ny fahaizako ara-teknika sy ara-pandalinana."
    },
    about: [
      {
        fr: "Titulaire d'un Master 1 en Mathématiques appliquées, actuellement en Master 2, et d'une licence en Mathématiques, Informatique et Statistique de l'Université de Toamasina, avec une spécialisation en intelligence artificielle et bases de données, j'allie rigueur mathématique, programmation scientifique et développement logiciel.",
        en: "Holder of a Master 1 in Applied Mathematics, currently in Master 2, and of a Bachelor's degree in Mathematics, Computer Science and Statistics from the University of Toamasina with a specialisation in AI and databases, I combine mathematical rigour, scientific programming and software development.",
        mg: "Nahavita Master 1 amin'ny Matematika ampiharina aho, ary manohy ny Master 2 amin'izao fotoana izao. Manana Licence amin'ny Matematika, Informatika ary Statistika avy amin'ny Oniversiten'i Toamasina koa aho, miaraka amin'ny fanampiana manokana amin'ny IA sy banky angona. Ampifandraisiko ny hentitra ara-matematika, ny programmation ara-tsiansa ary ny famoronana rindrankajy."
      },
      {
        fr: "Profondément autodidacte, j'apprends vite et en profondeur par moi-même : nouveaux langages, outils et domaines. Je maîtrise aussi la didactique : rendre clair un savoir complexe, concevoir des progressions et transmettre efficacement.",
        en: "A deeply self-taught learner, I pick up new languages, tools and fields quickly and thoroughly on my own. I am also strong in didactics: making complex knowledge clear, designing learning paths and teaching effectively.",
        mg: "Mahay mianatra irery tokoa aho (autodidacte): haingana sy lalina ny fianarako ireo fiteny, fitaovana ary sehatra vaovao. Matanjaka amin'ny didactique koa aho: manazava fahalalana sarotra, mandrafitra ny dingan'ny fianarana ary mampita mahomby."
      },
      {
        fr: "J'ai conçu et développé la plateforme numérique de l'ENS Toamasina : le logiciel ENS Note et le site web officiel, deux applications qui fonctionnent ensemble et assurent 100 % de la gestion de l'établissement. L'ENS Toamasina est ainsi totalement autonome sur le plan numérique.",
        en: "I designed and built the digital platform of ENS Toamasina: the ENS Note software and the official website, two applications that work together and handle 100% of the school's management. ENS Toamasina is now fully self-sufficient digitally.",
        mg: "Izaho no namolavola sy nanamboatra ny sehatra nomerikan'ny ENS Toamasina: ny rindrankajy ENS Note sy ny tranonkala ofisialy, fampiharana roa miara-miasa ary mitantana 100% ny sekoly manontolo. Noho izany, mahaleo tena tanteraka amin'ny sehatra nomerika ny ENS Toamasina."
      },
      {
        fr: "En 2026, j'ai co-fondé KORA COMPANY (Kajy Organisation Réseau Application), une entreprise informatique dont je suis co-directeur.",
        en: "In 2026, I co-founded KORA COMPANY (Kajy Organisation Réseau Application), an IT company that I co-direct.",
        mg: "Tamin'ny 2026, niara-nanorina ny KORA COMPANY (Kajy Organisation Réseau Application) aho, orinasa informatika izay iarahako mitantana."
      },
      {
        fr: "Curieux, motivé et désireux d'apprendre, je souhaite évoluer dans un environnement stimulant tout en contribuant à des projets à fort impact. J'aime aussi transmettre : formateur en développement web et enseignant de mathématiques.",
        en: "Curious, motivated and eager to learn, I want to grow in a stimulating environment while contributing to high-impact projects. I also enjoy teaching: web development trainer and mathematics teacher.",
        mg: "Te hahafantatra, mazoto ary liana hianatra aho, ka maniry ny hivoatra ao anaty tontolo manentana sady handray anjara amin'ny tetikasa misy fiantraikany. Tiako koa ny mampita fahalalana: mpampiofana amin'ny famoronana tranonkala sy mpampianatra matematika."
      }
    ],
    socials: [
      { name: { fr: "Email", en: "Email", mg: "Mailaka" },    url: "mailto:masynajaina@gmail.com", icon: "mail" },
      { name: { fr: "Téléphone", en: "Phone", mg: "Finday" }, url: "tel:+261388922941",            icon: "phone" },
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
    role: { fr: "Co-fondateur & Co-directeur", en: "Co-founder & Co-director", mg: "Mpiara-manorina sy Mpiara-mitantana" },
    text: { fr: "Entreprise informatique : calcul, organisation, réseaux et applications.",
            en: "IT company: computing, organisation, networks and applications.",
            mg: "Orinasa informatika: kajy, fandaminana, tambajotra ary fampiharana." }
  },
  // Facebook
  facebook: {
    profile: { label: "Masy Najaina", url: "https://www.facebook.com/profile.php?id=100094881735160" },
    page: { label: "KORA COMPANY", url: "https://www.facebook.com/profile.php?id=61596075189033" }
  },

  stats: [
    { value: 100, suffix: "%", label: { fr: "De la gestion de l'ENS Toamasina numérisée", en: "Of ENS Toamasina's management digitised", mg: "Amin'ny fitantanana ny ENS Toamasina atao nomerika" } },
    { value: 1, suffix: "", label: { fr: "Entreprise co-fondée : KORA COMPANY", en: "Company co-founded: KORA COMPANY", mg: "Orinasa niara-naorina: KORA COMPANY" } },
    { value: 5, suffix: "", label: { fr: "Expériences professionnelles", en: "Professional experiences", mg: "Traikefa ara-piasana" } }
  ],

  expertise: [
    { icon: "layers",
      title: { fr: "Développement full stack", en: "Full stack development", mg: "Famoronana Full Stack" },
      text: { fr: "Conception d'applications web complètes : interfaces front-end, logique back-end, API et intégration des deux.",
              en: "Building complete web applications: front-end interfaces, back-end logic, APIs and the integration of both.",
              mg: "Famoronana fampiharana tranonkala feno: endrika front-end, lojika back-end, API ary ny fampifandraisana azy ireo." } },
    { icon: "database",
      title: { fr: "Bases de données", en: "Databases", mg: "Banky angona" },
      text: { fr: "Modélisation, conception et administration de bases de données fiables, au cœur des applications métier.",
              en: "Modelling, designing and administering reliable databases at the heart of business applications.",
              mg: "Famolavolana sy fitantanana banky angona azo antoka, foto-pototry ny fampiharana ara-asa." } },
    { icon: "brain",
      title: { fr: "Intelligence artificielle", en: "Artificial intelligence", mg: "Faharanitan-tsaina artifisialy" },
      text: { fr: "Spécialisation universitaire en IA : méthodes d'apprentissage et exploitation intelligente des données.",
              en: "University specialisation in AI: learning methods and intelligent use of data.",
              mg: "Fanampiana manokana amin'ny IA tany amin'ny oniversite: fomba fianaran'ny milina sy fampiasana mahira-tsaina ny angona." } },
    { icon: "chart",
      title: { fr: "Analyse de données", en: "Data analysis", mg: "Famakafakana angona" },
      text: { fr: "Statistiques, mathématiques appliquées et analyse de données pour éclairer les décisions.",
              en: "Statistics, applied mathematics and data analysis to support decision-making.",
              mg: "Statistika, matematika ampiharina ary famakafakana angona hanazavana ny fanapahan-kevitra." } },
    { icon: "access",
      title: { fr: "Web & accessibilité", en: "Web & accessibility", mg: "Tranonkala sy fahafahana miditra" },
      text: { fr: "Sites web clairs, rapides et accessibles à tous les utilisateurs, sur ordinateur comme sur mobile.",
              en: "Clear, fast websites accessible to every user, on desktop and mobile.",
              mg: "Tranonkala mazava, haingana ary azon'ny mpampiasa rehetra ampiasaina, na amin'ny solosaina na amin'ny finday." } },
    { icon: "sigma",
      title: { fr: "Mathématiques appliquées & programmation scientifique", en: "Applied mathematics & scientific programming", mg: "Matematika ampiharina sy programmation ara-tsiansa" },
      text: { fr: "Master en mathématiques appliquées : modélisation, calcul numérique et maîtrise des langages de programmation pour les mathématiques.",
              en: "Master's in applied mathematics: modelling, numerical computing and strong command of programming languages for mathematics.",
              mg: "Master amin'ny matematika ampiharina: famolavolana modely, kajy nomerika ary fahaizana tsara ireo fiteny programmation ho an'ny matematika." } },
    { icon: "users",
      title: { fr: "Didactique & pédagogie", en: "Didactics & teaching", mg: "Didactique sy fampianarana" },
      text: { fr: "Solide maîtrise de la didactique : formateur en développement web et enseignant de mathématiques, je rends les savoirs complexes accessibles.",
              en: "Strong command of didactics: as a web development trainer and mathematics teacher, I make complex knowledge accessible.",
              mg: "Matanjaka amin'ny didactique: mpampiofana amin'ny tranonkala sy mpampianatra matematika, mahay manamora ny fahalalana sarotra." } },
    { icon: "spark",
      title: { fr: "Autodidaxie", en: "Self-directed learning", mg: "Fianarana irery (autodidaxie)" },
      text: { fr: "Capacité d'auto-apprentissage très élevée : je maîtrise rapidement et en autonomie de nouveaux langages, outils et domaines.",
              en: "Very strong self-learning ability: I quickly and independently master new languages, tools and fields.",
              mg: "Fahaiza-mianatra irery avo dia avo: haingana sy mahaleo tena ny fifehezako fiteny, fitaovana ary sehatra vaovao." } },
    { icon: "briefcase",
      title: { fr: "Leadership & entrepreneuriat", en: "Leadership & entrepreneurship", mg: "Fitarihana sy fandraharahana" },
      text: { fr: "Co-fondateur et co-directeur de KORA COMPANY ; concepteur de la plateforme qui gère 100 % de l'ENS Toamasina.",
              en: "Co-founder and co-director of KORA COMPANY; designer of the platform that runs 100% of ENS Toamasina.",
              mg: "Mpiara-manorina sy mpiara-mitantana ny KORA COMPANY; namolavola ny sehatra mitantana 100% ny ENS Toamasina." } }
  ],

  // level : 3 = Expert · 2 = Avancé · 1 = Confirmé (optionnel : sans "level", aucun niveau n'est affiché)
  skills: [
    { category: { fr: "Développement full stack", en: "Full stack development", mg: "Famoronana Full Stack" }, items: [
      { name: { fr: "Conception d'applications web", en: "Web application design", mg: "Famolavolana fampiharana tranonkala" } },
      { name: { fr: "Développement front-end", en: "Front-end development", mg: "Famoronana front-end" } },
      { name: { fr: "Développement back-end", en: "Back-end development", mg: "Famoronana back-end" } },
      { name: { fr: "Intégration front-end / back-end", en: "Front-end / back-end integration", mg: "Fampifandraisana front-end / back-end" } },
      { name: { fr: "Conception d'API et interconnexion d'applications", en: "API design and application integration", mg: "Famolavolana API sy fampifandraisana fampiharana" } },
      { name: { fr: "Applications de gestion (notes, utilisateurs)", en: "Management applications (grades, users)", mg: "Fampiharana fitantanana (naoty, mpampiasa)" } }
    ]},
    { category: { fr: "Bases de données", en: "Databases", mg: "Banky angona" }, items: [
      { name: { fr: "Modélisation et conception de bases de données", en: "Database modelling and design", mg: "Famolavolana banky angona" } },
      { name: { fr: "Gestion et administration de bases de données", en: "Database management and administration", mg: "Fitantanana banky angona" } },
      { name: { fr: "Partage de données entre applications", en: "Data sharing between applications", mg: "Fifampizarana angona eo amin'ny fampiharana" } },
      { name: { fr: "Vérification et qualité des données", en: "Data verification and quality", mg: "Fanamarinana sy kalitaon'ny angona" } }
    ]},
    { category: { fr: "Mathématiques appliquées & programmation", en: "Applied mathematics & programming", mg: "Matematika ampiharina sy programmation" }, items: [
      { name: { fr: "Mathématiques appliquées (Master)", en: "Applied mathematics (Master's)", mg: "Matematika ampiharina (Master)" } },
      { name: { fr: "Python scientifique (NumPy, SciPy, SymPy, Pandas)", en: "Scientific Python (NumPy, SciPy, SymPy, Pandas)", mg: "Python ara-tsiansa (NumPy, SciPy, SymPy, Pandas)" } },
      { name: { fr: "MATLAB, Scilab et GNU Octave", en: "MATLAB, Scilab and GNU Octave", mg: "MATLAB, Scilab ary GNU Octave" } },
      { name: { fr: "R et Julia pour le calcul et les statistiques", en: "R and Julia for computing and statistics", mg: "R sy Julia ho an'ny kajy sy statistika" } },
      { name: { fr: "Calcul formel : Maple, Mathematica, SageMath", en: "Symbolic computing: Maple, Mathematica, SageMath", mg: "Kajy ara-endrika: Maple, Mathematica, SageMath" } },
      { name: { fr: "Rédaction scientifique en LaTeX", en: "Scientific writing in LaTeX", mg: "Fanoratana ara-tsiansa amin'ny LaTeX" } },
      { name: { fr: "Calcul numérique et scientifique", en: "Numerical and scientific computing", mg: "Kajy nomerika sy ara-tsiansa" } },
      { name: { fr: "Modélisation mathématique", en: "Mathematical modelling", mg: "Famolavolana modely matematika" } },
      { name: { fr: "Statistiques et probabilités", en: "Statistics and probability", mg: "Statistika sy probabilité" } }
    ]},
    { category: { fr: "IA & analyse de données", en: "AI & data analysis", mg: "IA sy famakafakana angona" }, items: [
      { name: { fr: "Intelligence artificielle", en: "Artificial intelligence", mg: "Faharanitan-tsaina artifisialy" } },
      { name: { fr: "Analyse de données", en: "Data analysis", mg: "Famakafakana angona" } },
      { name: { fr: "Statistiques", en: "Statistics", mg: "Statistika" } },
      { name: { fr: "Mathématiques appliquées", en: "Applied mathematics", mg: "Matematika ampiharina" } }
    ]},
    { category: { fr: "Web & accessibilité", en: "Web & accessibility", mg: "Tranonkala sy fahafahana miditra" }, items: [
      { name: { fr: "Développement de sites web", en: "Website development", mg: "Famoronana tranonkala" } },
      { name: { fr: "Accessibilité web", en: "Web accessibility", mg: "Fahafahan'ny rehetra miditra amin'ny tranonkala" } },
      { name: { fr: "Design responsive (ordinateur et mobile)", en: "Responsive design (desktop and mobile)", mg: "Endrika mifanaraka amin'ny solosaina sy finday" } },
      { name: { fr: "Support utilisateurs", en: "User support", mg: "Fanampiana ny mpampiasa" } }
    ]},
    { category: { fr: "Leadership, pédagogie & qualités", en: "Leadership, teaching & soft skills", mg: "Fitarihana, fampianarana sy toetra" }, items: [
      { name: { fr: "Co-direction d'entreprise (KORA COMPANY)", en: "Company co-direction (KORA COMPANY)", mg: "Fiarahana mitantana orinasa (KORA COMPANY)" } },
      { name: { fr: "Pilotage de projets numériques de bout en bout", en: "End-to-end digital project management", mg: "Fitantanana tetikasa nomerika manontolo" } },
      { name: { fr: "Autodidaxie : capacité d'auto-apprentissage très élevée", en: "Self-directed learning: very strong self-learning ability", mg: "Autodidaxie: fahaiza-mianatra irery avo dia avo" } },
      { name: { fr: "Didactique : conception et transmission des savoirs", en: "Didactics: designing and conveying knowledge", mg: "Didactique: famolavolana sy fampitana fahalalana" } },
      { name: { fr: "Formation en développement web", en: "Web development training", mg: "Fampiofanana amin'ny famoronana tranonkala" } },
      { name: { fr: "Enseignement des mathématiques (collège / lycée)", en: "Teaching mathematics (middle / high school)", mg: "Fampianarana matematika (CEG / lycée)" } },
      { name: { fr: "Conception de modules de formation", en: "Training module design", mg: "Famolavolana lesona fampiofanana" } },
      { name: { fr: "Rigueur, autonomie, esprit de solution", en: "Rigour, autonomy, solution-oriented mindset", mg: "Hentitra, fahaleovan-tena, fitadiavana vahaolana" } }
    ]}
  ],

  // Technologies maîtrisées, par groupe — retirez ou ajoutez librement ; laissez [] pour masquer la section
  stack: [
    { group: { fr: "Langages de programmation", en: "Programming languages", mg: "Fiteny programmation" },
      items: ["Python", "JavaScript", "TypeScript", "PHP", "Java", "C", "C++", "C#", "Dart", "Kotlin", "Bash"] },
    { group: { fr: "Langages pour les mathématiques", en: "Languages for mathematics", mg: "Fiteny ho an'ny matematika" },
      items: ["Python scientifique", "MATLAB", "Scilab", "GNU Octave", "R", "Julia", "Maple", "Mathematica", "SageMath", "LaTeX"] },
    { group: { fr: "Calcul scientifique & IA", en: "Scientific computing & AI", mg: "Kajy ara-tsiansa sy IA" },
      items: ["NumPy", "SciPy", "SymPy", "Pandas", "Matplotlib", "scikit-learn", "TensorFlow", "PyTorch", "Jupyter"] },
    { group: { fr: "Web — front-end", en: "Web — front-end", mg: "Tranonkala — front-end" },
      items: ["HTML5", "CSS3", "React", "Vue.js", "Bootstrap", "Tailwind CSS"] },
    { group: { fr: "Web — back-end", en: "Web — back-end", mg: "Tranonkala — back-end" },
      items: ["Node.js", "Express", "Laravel", "Django", "Flask", "API REST"] },
    { group: { fr: "Bases de données", en: "Databases", mg: "Banky angona" },
      items: ["SQL", "MySQL", "PostgreSQL", "SQLite", "MongoDB"] },
    { group: { fr: "Outils & environnement", en: "Tools & environment", mg: "Fitaovana sy tontolo iasana" },
      items: ["Git", "GitHub", "Docker", "Linux", "VS Code"] }
  ],

  experience: [
    {
      period: "2026",
      role: { fr: "Co-fondateur & Co-directeur", en: "Co-founder & Co-director", mg: "Mpiara-manorina sy Mpiara-mitantana" },
      company: "KORA COMPANY — Kajy Organisation Réseau Application",
      location: "Toamasina",
      bullets: [
        { fr: "Co-fondation de KORA COMPANY, entreprise informatique.",
          en: "Co-founded KORA COMPANY, an IT company.",
          mg: "Niara-nanorina ny KORA COMPANY, orinasa informatika." },
        { fr: "Co-direction de l'entreprise : orientations stratégiques et techniques.",
          en: "Co-direct the company: strategic and technical direction.",
          mg: "Miara-mitantana ny orinasa: tari-dalana ara-paikady sy ara-teknika." },
        { fr: "Activités : calcul (Kajy), organisation, réseaux et applications.",
          en: "Activities: computing (Kajy), organisation, networks and applications.",
          mg: "Asa ataony: kajy, fandaminana, tambajotra ary fampiharana (applications)." }
      ],
      tags: [
        { fr: "Entrepreneuriat", en: "Entrepreneurship", mg: "Fandraharahana" },
        { fr: "Direction", en: "Management", mg: "Fitantanana" },
        { fr: "Réseaux", en: "Networks", mg: "Tambajotra" },
        "Applications"
      ]
    },
    {
      period: { fr: "Octobre 2026", en: "October 2026", mg: "Oktobra 2026" },
      role: { fr: "Concepteur & Développeur Full Stack — Plateforme numérique ENS Toamasina",
              en: "Designer & Full Stack Developer — ENS Toamasina digital platform",
              mg: "Mpamolavola sy Mpamorona Full Stack — Sehatra nomerikan'ny ENS Toamasina" },
      company: { fr: "École Normale Supérieure (ENS) de Toamasina", en: "École Normale Supérieure (ENS) of Toamasina", mg: "École Normale Supérieure (ENS) Toamasina" },
      location: "Toamasina",
      bullets: [
        { fr: "Conception et réalisation de la plateforme numérique complète de l'ENS Toamasina, de l'analyse à la mise en service.",
          en: "Designed and delivered the complete ENS Toamasina digital platform, from analysis to launch.",
          mg: "Famolavolana sy fanatanterahana ny sehatra nomerika feno an'ny ENS Toamasina, nanomboka tamin'ny fandalinana ka hatramin'ny fampandehanana." },
        { fr: "Logiciel ENS Note : gestion intégrale de l'établissement, dont la gestion des notes.",
          en: "ENS Note software: full management of the institution, including grade management.",
          mg: "Rindrankajy ENS Note: fitantanana manontolo ny sekoly, anisan'izany ny fitantanana ny naoty." },
        { fr: "Site web officiel de l'ENS Toamasina, connecté au logiciel ENS Note.",
          en: "Official ENS Toamasina website, connected to the ENS Note software.",
          mg: "Tranonkala ofisialin'ny ENS Toamasina, mifandray amin'ny rindrankajy ENS Note." },
        { fr: "100 % de la gestion de l'ENS assurée par la plateforme : l'établissement est totalement autonome sur le plan numérique.",
          en: "100% of ENS management handled by the platform: the institution is fully self-sufficient digitally.",
          mg: "100% ny fitantanana ny ENS no tanterahin'ny sehatra: mahaleo tena tanteraka amin'ny sehatra nomerika ny sekoly." }
      ],
      tags: [
        "Full Stack",
        { fr: "Bases de données", en: "Databases", mg: "Banky angona" },
        { fr: "Site web", en: "Website", mg: "Tranonkala" },
        { fr: "Logiciel de gestion", en: "Management software", mg: "Rindrankajy fitantanana" },
        { fr: "Autonomie numérique", en: "Digital self-sufficiency", mg: "Fahaleovan-tena nomerika" }
      ]
    },
    {
      period: { fr: "Avril — Juin 2026", en: "April — June 2026", mg: "Aprily — Jona 2026" },
      role: { fr: "Opérateur d'enrôlement biométrique", en: "Biometric Enrollment Operator", mg: "Mpandraharaha fisoratana biometrika" },
      company: "PRODIGY",
      location: { fr: "Site Bedidy", en: "Bedidy site", mg: "Toerana Bedidy" },
      bullets: [
        { fr: "Réalisation des opérations d'enrôlement biométrique.", en: "Carried out biometric enrollment operations.", mg: "Fanatanterahana ny fisoratana biometrika." },
        { fr: "Vérification des données collectées.", en: "Verified the collected data.", mg: "Fanamarinana ny angona voaangona." },
        { fr: "Accueil et accompagnement des usagers sur la plateforme Bedidy.", en: "Welcomed and supported users on the Bedidy platform.", mg: "Fandraisana sy fanampiana ny olona tamin'ny sehatra Bedidy." }
      ],
      tags: [
        { fr: "Biométrie", en: "Biometrics", mg: "Biometrika" },
        { fr: "Données", en: "Data", mg: "Angona" },
        { fr: "Support utilisateurs", en: "User support", mg: "Fanampiana mpampiasa" }
      ]
    },
    {
      period: "2025",
      role: { fr: "Formateur en développement web", en: "Web Development Trainer", mg: "Mpampiofana amin'ny famoronana tranonkala" },
      company: { fr: "Association ZAMENSTO", en: "ZAMENSTO Association", mg: "Fikambanana ZAMENSTO" },
      location: "Toamasina",
      bullets: [
        { fr: "Animation de sessions de formation en développement web.", en: "Delivered web development training sessions.", mg: "Fitarihana fampiofanana momba ny famoronana tranonkala." },
        { fr: "Conception des modules de formation.", en: "Designed the training modules.", mg: "Famolavolana ireo lesona fampiofanana." },
        { fr: "Support technique et suivi des membres.", en: "Provided technical support and member follow-up.", mg: "Fanohanana ara-teknika sy fanaraha-maso ny mpikambana." }
      ],
      tags: [
        { fr: "Formation", en: "Training", mg: "Fampiofanana" },
        { fr: "Développement web", en: "Web development", mg: "Famoronana tranonkala" }
      ]
    },
    {
      period: { fr: "Pendant les études", en: "During university", mg: "Nandritra ny fianarana" },
      role: { fr: "Développeur Full Stack", en: "Full Stack Developer", mg: "Mpamorona Full Stack" },
      company: { fr: "Projets universitaires et numériques", en: "University and digital projects", mg: "Tetikasa tany amin'ny oniversite sy nomerika" },
      location: "Toamasina",
      bullets: [
        { fr: "Conception et développement d'applications web.", en: "Designed and developed web applications.", mg: "Famolavolana sy famoronana fampiharana tranonkala." },
        { fr: "Intégration du front-end et du back-end.", en: "Integrated front-end and back-end.", mg: "Fampifandraisana ny front-end sy ny back-end." },
        { fr: "Gestion de bases de données et participation à des projets numériques.", en: "Managed databases and took part in digital projects.", mg: "Fitantanana banky angona sy fandraisana anjara amin'ny tetikasa nomerika." }
      ],
      tags: ["Full Stack", { fr: "Bases de données", en: "Databases", mg: "Banky angona" }]
    }
  ],

  education: [
    {
      period: { fr: "En cours", en: "In progress", mg: "Mbola manohy" },
      degree: { fr: "Master 2 en Mathématiques appliquées", en: "Master 2 in Applied Mathematics", mg: "Master 2 amin'ny Matematika ampiharina" },
      school: { fr: "Université de Toamasina", en: "University of Toamasina", mg: "Oniversiten'i Toamasina" },
      location: "Toamasina",
      details: { fr: "Approfondissement de la modélisation, du calcul scientifique et de la programmation appliquée aux mathématiques.",
                 en: "Advanced study of modelling, scientific computing and programming applied to mathematics.",
                 mg: "Fandalinana lalina ny famolavolana modely, ny kajy ara-tsiansa ary ny programmation ampiharina amin'ny matematika." }
    },
    {
      period: { fr: "Obtenu", en: "Completed", mg: "Vita" },
      degree: { fr: "Master 1 en Mathématiques appliquées", en: "Master 1 in Applied Mathematics", mg: "Master 1 amin'ny Matematika ampiharina" },
      school: { fr: "Université de Toamasina", en: "University of Toamasina", mg: "Oniversiten'i Toamasina" },
      location: "Toamasina",
      details: { fr: "Analyse, modélisation, méthodes numériques et outils de programmation pour les mathématiques.",
                 en: "Analysis, modelling, numerical methods and programming tools for mathematics.",
                 mg: "Fandalinana, famolavolana modely, fomba nomerika ary fitaovana programmation ho an'ny matematika." }
    },
    {
      period: { fr: "Spécialisation", en: "Specialisation", mg: "Fanampiana manokana" },
      degree: { fr: "Spécialisation en Intelligence Artificielle et Bases de Données",
                en: "Specialisation in Artificial Intelligence and Databases",
                mg: "Fanampiana manokana amin'ny Faharanitan-tsaina artifisialy sy Banky angona" },
      school: { fr: "Parcours spécialisé", en: "Specialised track", mg: "Lalam-pianarana manokana" },
      location: "Toamasina",
      details: { fr: "Étude approfondie de l'intelligence artificielle, de la conception de bases de données et des technologies de développement full stack.",
                 en: "In-depth study of artificial intelligence, database design and full stack development technologies.",
                 mg: "Fandalinana lalina ny IA, ny famolavolana banky angona ary ny teknolojia famoronana Full Stack." }
    },
    {
      period: "2025",
      degree: { fr: "Licence en Mathématiques, Informatique et Statistique",
                en: "Bachelor's Degree in Mathematics, Computer Science and Statistics",
                mg: "Licence amin'ny Matematika, Informatika ary Statistika" },
      school: { fr: "Université de Toamasina", en: "University of Toamasina", mg: "Oniversiten'i Toamasina" },
      location: "Toamasina",
      details: { fr: "Formation pluridisciplinaire : informatique, mathématiques appliquées, statistiques et analyse de données.",
                 en: "Multidisciplinary training: computer science, applied mathematics, statistics and data analysis.",
                 mg: "Fianarana amin'ny sehatra maro: informatika, matematika ampiharina, statistika ary famakafakana angona." }
    }
  ],

  // Ajoutez vos certifications ici — laissez vide pour masquer le bloc
  certifications: [],

  projects: [
    { title: { fr: "ENS Note — Logiciel de gestion de l'ENS", en: "ENS Note — ENS management software", mg: "ENS Note — Rindrankajy fitantanana ny ENS" },
      category: "ENS Toamasina", year: "2026", featured: true,
      text: { fr: "Logiciel de gestion intégrale de l'ENS Toamasina, dont les notes des étudiants. Avec le site officiel, il assure 100 % de la gestion de l'établissement.",
              en: "Software handling the full management of ENS Toamasina, including student grades. Together with the official website, it runs 100% of the institution.",
              mg: "Rindrankajy mitantana manontolo ny ENS Toamasina, anisan'izany ny naotin'ny mpianatra. Miaraka amin'ny tranonkala ofisialy, mitantana 100% ny sekoly izy." },
      tags: [{ fr: "Logiciel de gestion", en: "Management software", mg: "Rindrankajy fitantanana" }, { fr: "Bases de données", en: "Databases", mg: "Banky angona" }, "Full Stack"],
      link: "", repo: "" },
    { title: { fr: "Site web de l'ENS Toamasina", en: "ENS Toamasina website", mg: "Tranonkalan'ny ENS Toamasina" },
      category: "ENS Toamasina", year: "2026", featured: true,
      text: { fr: "Site web officiel de l'établissement, connecté à ENS Note : une plateforme unique qui rend l'ENS totalement autonome sur le plan numérique.",
              en: "The school's official website, connected to ENS Note: a single platform that makes ENS fully self-sufficient digitally.",
              mg: "Tranonkala ofisialin'ny sekoly, mifandray amin'ny ENS Note: sehatra tokana mahatonga ny ENS ho mahaleo tena tanteraka amin'ny sehatra nomerika." },
      tags: [{ fr: "Site web", en: "Website", mg: "Tranonkala" }, { fr: "Accessibilité", en: "Accessibility", mg: "Fahafahana miditra" }, "Full Stack"],
      link: "", repo: "" },
    { title: "KORA COMPANY",
      category: { fr: "Entreprise", en: "Company", mg: "Orinasa" }, year: "2026", featured: true,
      text: { fr: "Entreprise informatique co-fondée et co-dirigée : Kajy Organisation Réseau Application.",
              en: "IT company I co-founded and co-direct: Kajy Organisation Réseau Application.",
              mg: "Orinasa informatika niara-naorina sy iarahana mitantana: Kajy Organisation Réseau Application." },
      tags: [{ fr: "Entrepreneuriat", en: "Entrepreneurship", mg: "Fandraharahana" }, { fr: "Réseaux", en: "Networks", mg: "Tambajotra" }, "Applications"],
      link: "", repo: "" },
    { title: { fr: "Modules de formation en développement web", en: "Web development training modules", mg: "Lesona fampiofanana momba ny tranonkala" },
      category: { fr: "Formation", en: "Training", mg: "Fampiofanana" }, year: "2025",
      text: { fr: "Conception et animation de modules de formation en développement web pour les membres de l'association ZAMENSTO.",
              en: "Designed and delivered web development training modules for members of the ZAMENSTO association.",
              mg: "Famolavolana sy fitarihana lesona momba ny famoronana tranonkala ho an'ny mpikambana ao amin'ny fikambanana ZAMENSTO." },
      tags: [{ fr: "Pédagogie", en: "Teaching", mg: "Fampianarana" }, { fr: "Développement web", en: "Web development", mg: "Famoronana tranonkala" }],
      link: "", repo: "" },
    { title: { fr: "Applications web universitaires", en: "University web applications", mg: "Fampiharana tranonkala tany amin'ny oniversite" },
      category: { fr: "Projets universitaires", en: "University projects", mg: "Tetikasa oniversite" }, year: "2021 — 2025",
      text: { fr: "Applications web développées pendant les études : interfaces, back-end et bases de données intégrés.",
              en: "Web applications built during university: interfaces, back-end and databases integrated.",
              mg: "Fampiharana tranonkala natao nandritra ny fianarana: endrika, back-end ary banky angona mifandray." },
      tags: ["Full Stack", { fr: "Bases de données", en: "Databases", mg: "Banky angona" }],
      link: "", repo: "" }
  ],

  // Langues — à vérifier / compléter
  languages: [
    { name: "Malagasy", level: { fr: "Langue maternelle", en: "Native language", mg: "Fiteny reny" } },
    { name: { fr: "Français", en: "French", mg: "Frantsay" }, level: { fr: "Courant", en: "Fluent", mg: "Mahay tsara" } },
    { name: { fr: "Anglais", en: "English", mg: "Anglisy" }, level: { fr: "Professionnel", en: "Professional", mg: "Ampy hiasana" } }
  ]
};
