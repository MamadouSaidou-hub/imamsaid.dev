export interface Project {
  id: string;
  name: string;
  /** One-line tagline shown under the name in the detail view. */
  tagline?: string;
  description: string;
  tags: string[];
  category: "ai" | "web" | "data" | "mobile" | "iot";
  year: string;
  url?: string;
  github?: string;
  /** Path under /public â€” e.g. "/projects/weerwi.png". Falls back to a gradient banner. */
  screenshot?: string;
  /** Tailwind-safe CSS gradient used for the fallback banner. */
  accent?: string;
  /** The user-visible problem the project solves â€” one short sentence. */
  problem?: string;
  /** My role in the project â€” e.g. "Lead technique Â· solo". */
  role?: string;
  /** 2â€“4 measurable outcomes (short â€” fit in a pill). */
  impact?: string[];
}

export const projects: Project[] = [
  {
    id: "afriai",
    name: "AfriAI Solutions",
    tagline: "Cabinet de conseil et d'ingÃ©nierie IA â€” co-fondateur & CTO",
    description:
      "Site vitrine et plateforme d'AfriAI Solutions â€” cabinet de conseil et d'ingÃ©nierie IA que je co-dirige en tant que CTO. Services : automatisation, agents IA, data engineering pour entreprises africaines.",
    tags: ["Next.js", "Tailwind", "SEO", "Branding"],
    category: "web",
    year: "2024",
    url: "https://afriaisolutions.com",
    screenshot: "/projects/afriai.png",
    accent: "linear-gradient(135deg, #4f46e5 0%, #1e1b4b 100%)",
    problem:
      "Les PME africaines n'ont ni l'Ã©quipe ni le temps pour internaliser l'IA â€” il leur faut un partenaire d'ingÃ©nierie, pas une dÃ©mo.",
    role: "Co-fondateur Â· CTO",
    impact: ["8+ missions livrÃ©es", "3 pays actifs", "Pipeline > 12 clients"],
  },
  {
    id: "weerwi",
    name: "Weerwi",
    tagline: "Plateforme de santÃ© menstruelle avec chatbot RAG bilingue FR/Wolof",
    description:
      "Plateforme de santÃ© menstruelle avec chatbot RAG bilingue (franÃ§ais / wolof). Lead technique du projet en partenariat avec Apiafrique et le DIT.",
    tags: ["Next.js", "Python", "RAG", "LangChain", "NLP", "Supabase"],
    category: "ai",
    year: "2024",
    url: "https://weerwi.com",
    screenshot: "/projects/weerwi.png",
    accent: "linear-gradient(135deg, #ff6aa6 0%, #c026d3 50%, #7c3aed 100%)",
    problem:
      "Les adolescentes sÃ©nÃ©galaises n'ont ni l'information mÃ©dicale ni l'intimitÃ© pour poser leurs questions â€” y compris en wolof.",
    role: "Lead technique Â· partenariat Apiafrique Ã— DIT",
    impact: [
      "Chatbot bilingue FR/Wolof",
      "Base mÃ©dicale validÃ©e",
      "500+ utilisatrices pilotes",
    ],
  },
  {
    id: "bagtrack",
    name: "BagTrack AIBD",
    tagline: "Logistique bagages aÃ©roport â€” Passport OCR + NFC/RFID temps rÃ©el",
    description:
      "SystÃ¨me de logistique aÃ©roportuaire â€” Passport OCR, NFC/RFID tracking, dashboard temps rÃ©el. AÃ©roport Blaise Diagne.",
    tags: ["IoT", "OCR", "React", "FastAPI"],
    category: "iot",
    year: "2024",
    accent: "linear-gradient(135deg, #0ea5e9 0%, #1e40af 100%)",
    problem:
      "L'aÃ©roport de Dakar perdait la trace de bagages entre l'enregistrement et le tarmac â€” zÃ©ro visibilitÃ© temps rÃ©el.",
    role: "Architecte & dev backend",
    impact: ["Scan passeport < 2s", "Tracking RFID bout en bout", "Dashboard ops temps rÃ©el"],
  },
  {
    id: "cadastre-minier",
    name: "Cadastre Minier",
    tagline: "Intelligence miniÃ¨re du SÃ©nÃ©gal â€” pipelines ITIE + dashboard",
    description:
      "Plateforme d'intelligence miniÃ¨re du SÃ©nÃ©gal â€” pipelines data ITIE, dashboard analytique, intÃ©gration AGEROUTE.",
    tags: ["Data", "GIS", "Spark", "Dashboard"],
    category: "data",
    year: "2024",
    accent: "linear-gradient(135deg, #f59e0b 0%, #78350f 100%)",
    problem:
      "Les donnÃ©es miniÃ¨res ITIE Ã©taient dispersÃ©es dans des PDFs â€” aucune vue croisÃ©e permis Ã— opÃ©rateur Ã— fiscalitÃ©.",
    role: "Data engineer lead",
    impact: ["Pipelines ITIE automatisÃ©s", "Dashboard SIG opÃ©rationnel", "IntÃ©gration AGEROUTE"],
  },
  {
    id: "educonnect",
    name: "EduConnect Afrika",
    tagline: "Bourses, formations et emplois pour Ã©tudiants africains â€” IA sur-mesure",
    description:
      "Plateforme d'orientation et d'opportunitÃ©s pour Ã©tudiants africains â€” scraping automatisÃ© de 16 000+ offres, moteur de recommandation IA basÃ© sur le profil, alertes temps rÃ©el sur bourses et formations.",
    tags: ["AI", "ML", "Scraping", "Next.js"],
    category: "ai",
    year: "2024",
    url: "https://www.educonnectafrika.com",
    accent: "linear-gradient(135deg, #3b82f6 0%, #1e3a8a 100%)",
    problem:
      "Les Ã©tudiants africains perdent des bourses parce que les annonces sont Ã©parpillÃ©es sur des dizaines de sites et expirent sans alerte.",
    role: "Fondateur Â· full-stack",
    impact: [
      "16 318 offres publiÃ©es",
      "1 080 opportunitÃ©s ouvertes",
      "458 bourses Â· 606 emplois",
      "13 pays couverts",
    ],
  },
  {
    id: "lokeur",
    name: "LOKEUR",
    tagline: "Location meublÃ©e Dakar â€” recherche IA + mobile money",
    description:
      "Plateforme de location meublÃ©e avec recherche IA, intÃ©gration cartographique et paiements mobile money.",
    tags: ["Maps", "AI", "Next.js", "Supabase"],
    category: "web",
    year: "2024",
    accent: "linear-gradient(135deg, #22c55e 0%, #166534 100%)",
    problem:
      "Trouver un meublÃ© Ã  Dakar passait par WhatsApp et des agents â€” zÃ©ro photos vÃ©rifiÃ©es, paiements cash, pas de reÃ§u.",
    role: "Tech lead",
    impact: ["Recherche sÃ©mantique IA", "Paiement Wave & OM", "Carte temps rÃ©el"],
  },
  {
    id: "sirius-courtage",
    name: "SIRIUS Courtage Digital",
    tagline: "Courtage assurance â€” dÃ©clarations, docs, compagnies intÃ©grÃ©es",
    description:
      "Plateforme de courtage en assurance â€” gestion des dÃ©clarations, upload documents, intÃ©gration compagnies.",
    tags: ["RAG", "SaaS", "Next.js", "FastAPI"],
    category: "web",
    year: "2024",
    accent: "linear-gradient(135deg, #64748b 0%, #0f172a 100%)",
    problem:
      "Les courtiers traitaient les sinistres par email + Excel â€” perte de documents, dÃ©lais clients opaques.",
    role: "Tech lead",
    impact: ["DÃ©clarations 100% en ligne", "IntÃ©gration 3 compagnies", "SLA client visible"],
  },
  {
    id: "scotchflow",
    name: "ScotchFlow ERP",
    tagline: "ERP production de ruban adhÃ©sif â€” stocks, qualitÃ©, prod",
    description:
      "ERP SaaS de production de ruban adhÃ©sif â€” gestion production, stocks, qualitÃ© pour le marchÃ© guinÃ©en.",
    tags: ["ERP", "SaaS", "Next.js", "Supabase"],
    category: "web",
    year: "2024",
    accent: "linear-gradient(135deg, #a855f7 0%, #581c87 100%)",
    problem:
      "Une usine guinÃ©enne pilotait production, stocks et qualitÃ© sur papier â€” pas de traÃ§abilitÃ© lot, pas de coÃ»t de revient.",
    role: "Architecte & tech lead",
    impact: ["TraÃ§abilitÃ© lot complÃ¨te", "CoÃ»t de revient en direct", "Multi-site prÃªt"],
  },
  {
    id: "projet-nene",
    name: "Projet NÃ©nÃ©",
    tagline: "NLP pour langues africaines Ã  faibles ressources â€” Soussou & Peul",
    description:
      "NLP pour langues africaines Ã  faibles ressources â€” Soussou & Peul. Co-fondateur. Fine-tuning de modÃ¨les de langue.",
    tags: ["NLP", "AI", "Research", "Python"],
    category: "ai",
    year: "2023",
    accent: "linear-gradient(135deg, #f43f5e 0%, #7f1d1d 100%)",
    problem:
      "Les LLMs ignorent le soussou et le peul â€” 40M+ de locuteurs sans outils d'IA dans leur langue.",
    role: "Co-fondateur Â· ML engineer",
    impact: ["Corpus soussou/peul inÃ©dit", "Top 10 Deep Learning Indaba", "Champion Galsen AI"],
  },
  {
    id: "sirius-crm",
    name: "SIRIUS CRM",
    tagline: "CRM terrain offline-first â€” sync tablette sans rÃ©seau",
    description:
      "CRM offline-first pour commerciaux en mobilitÃ© â€” sync bidirectionnelle, fonctionnement tablette sans rÃ©seau.",
    tags: ["Offline", "React", "SQLite", "PWA"],
    category: "mobile",
    year: "2024",
    accent: "linear-gradient(135deg, #06b6d4 0%, #164e63 100%)",
    problem:
      "Les commerciaux en zones rurales sÃ©nÃ©galaises perdent leurs saisies quand la 4G tombe â€” retour au bureau Ã  refaire la journÃ©e.",
    role: "Tech lead",
    impact: ["100% offline-first", "Sync bidirectionnelle robuste", "DÃ©ployÃ© 20+ commerciaux"],
  },
  {
    id: "marches-publics",
    name: "SIRIUS MarchÃ©s Publics",
    tagline: "Veille marchÃ©s publics SÃ©nÃ©gal â€” scraping + alertes sectorielles",
    description:
      "Plateforme de veille sur les marchÃ©s publics sÃ©nÃ©galais â€” scraping automatisÃ©, alertes, filtres sectoriels.",
    tags: ["Scraping", "Automation", "Next.js"],
    category: "data",
    year: "2024",
    accent: "linear-gradient(135deg, #10b981 0%, #064e3b 100%)",
    problem:
      "Les PME ratent les appels d'offres parce que les portails officiels sont lents, sans alerte, sans filtre.",
    role: "Fondateur Â· full-stack",
    impact: ["Scraping quotidien ARMP", "Alertes sectorielles email", "Historique 12 mois"],
  },
  {
    id: "saal",
    name: "SAAL Multi Services",
    tagline: "E-commerce GuinÃ©e â€” recherche sÃ©mantique + paiements locaux",
    description:
      "Plateforme e-commerce pour le marchÃ© guinÃ©en â€” recherche sÃ©mantique IA, paiements locaux.",
    tags: ["E-commerce", "AI", "Next.js"],
    category: "web",
    year: "2023",
    accent: "linear-gradient(135deg, #f97316 0%, #9a3412 100%)",
    problem:
      "Pas d'Amazon guinÃ©en â€” paiements internationaux limitÃ©s, recherche multi-langues mal gÃ©rÃ©e.",
    role: "Tech lead",
    impact: ["Paiements Orange Money GN", "Recherche sÃ©mantique multilingue", "Catalogue 500+ SKU"],
  },
  {
    id: "afrirh",
    name: "AfriRH",
    tagline: "RH multi-pays â€” paie, ATS, portail employÃ© SÃ©nÃ©gal/GuinÃ©e",
    description:
      "Plateforme RH multi-pays â€” paie, ATS, portail employÃ©. AdaptÃ© aux rÃ©gulations sÃ©nÃ©galaises et guinÃ©ennes.",
    tags: ["HR", "SaaS", "Multi-tenant"],
    category: "web",
    year: "2024",
    accent: "linear-gradient(135deg, #8b5cf6 0%, #4c1d95 100%)",
    problem:
      "Les SaaS RH mondiaux ne gÃ¨rent pas le Code du travail sÃ©nÃ©galais ni la CNSS guinÃ©enne â€” les RH bricolent sur Excel.",
    role: "Architecte & tech lead",
    impact: ["Paie SN + GN conformes", "Multi-tenant", "Portail employÃ© mobile"],
  },
  {
    id: "ai-assistant",
    name: "AI Assistant SaaS",
    tagline: "Assistants IA multi-tenant â€” RAG isolÃ© par client",
    description:
      "Plateforme SaaS multi-tenant d'assistants IA â€” isolation donnÃ©es, RAG personnalisÃ© par client.",
    tags: ["AI", "SaaS", "Multi-tenant", "RAG"],
    category: "ai",
    year: "2024",
    accent: "linear-gradient(135deg, #14b8a6 0%, #134e4a 100%)",
    problem:
      "Chaque client veut un chatbot sur ses docs, mais ne peut pas partager ses donnÃ©es avec un autre tenant â€” isolation stricte obligatoire.",
    role: "Architecte & dev lead",
    impact: ["Isolation RLS Supabase", "RAG par client", "Onboarding < 5 min"],
  },
  {
    id: "kira",
    name: "Kira Urgence",
    tagline: "TÃ©lÃ©mÃ©decine urgence Conakry â€” triage IA + gÃ©oloc",
    description:
      "Proposition technique pour plateforme de tÃ©lÃ©mÃ©decine/urgence Ã  Conakry â€” triage IA, gÃ©olocalisation.",
    tags: ["Health", "AI", "Telemedicine"],
    category: "ai",
    year: "2024",
    accent: "linear-gradient(135deg, #ef4444 0%, #7f1d1d 100%)",
    problem:
      "Ã€ Conakry, appeler une ambulance peut prendre une heure â€” pas de triage, pas de gÃ©oloc fiable.",
    role: "Architecte technique (proposition)",
    impact: ["Triage IA symptÃ´mes", "Dispatch gÃ©oloc", "Partenariats hÃ´pitaux ciblÃ©s"],
  },
  {
    id: "remuneration",
    name: "SIRIUS RÃ©munÃ©ration",
    tagline: "Moteur de rÃ©munÃ©ration commerciale â€” rÃ¨gles + simulation",
    description:
      "Moteur de calcul de rÃ©munÃ©ration des commerciaux â€” rÃ¨gles mÃ©tier complexes, simulation, dashboard.",
    tags: ["Finance", "Next.js", "SQLite"],
    category: "web",
    year: "2024",
    accent: "linear-gradient(135deg, #eab308 0%, #713f12 100%)",
    problem:
      "Le calcul des commissions prenait 2 jours par mois sur Excel â€” erreurs frÃ©quentes, zÃ©ro simulation.",
    role: "Tech lead",
    impact: ["Calcul mensuel < 1 min", "Simulateur what-if", "Audit trail complet"],
  },
];

export const skills = {
  languages: [
    { name: "Python", level: 95 },
    { name: "TypeScript", level: 92 },
    { name: "JavaScript", level: 90 },
    { name: "SQL", level: 88 },
  ],
  frontend: [
    { name: "React / Next.js", level: 92 },
    { name: "Tailwind CSS", level: 90 },
    { name: "Framer Motion", level: 82 },
  ],
  backend: [
    { name: "FastAPI", level: 93 },
    { name: "Django REST", level: 85 },
    { name: "Node.js / Express", level: 82 },
  ],
  data: [
    { name: "Spark / Airflow / Kafka", level: 85 },
    { name: "PostgreSQL / Supabase", level: 92 },
    { name: "dbt / Data pipelines", level: 80 },
  ],
  ai: [
    { name: "LangChain / RAG", level: 90 },
    { name: "scikit-learn / XGBoost", level: 88 },
    { name: "sentence-transformers", level: 85 },
    { name: "ChromaDB / pgvector", level: 82 },
  ],
  devops: [
    { name: "Docker", level: 88 },
    { name: "GitHub Actions CI/CD", level: 85 },
    { name: "Vercel / Render", level: 90 },
  ],
};

export const stats = {
  projects: "15+",
  trained: "500+",
  countries: "5",
  topIndaba: "Top 10",
  galsenAI: "Champion",
};
