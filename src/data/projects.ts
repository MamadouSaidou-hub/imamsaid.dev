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
  /** Path under /public — e.g. "/projects/weerwi.png". Falls back to a gradient banner. */
  screenshot?: string;
  /** Tailwind-safe CSS gradient used for the fallback banner. */
  accent?: string;
  /** The user-visible problem the project solves — one short sentence. */
  problem?: string;
  /** My role in the project — e.g. "Lead technique · solo". */
  role?: string;
  /** 2–4 measurable outcomes (short — fit in a pill). */
  impact?: string[];
  /** Pin at the top of the Finder grid as a hero card. */
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "afriai",
    name: "AfriAI Solutions",
    tagline: "Cabinet de conseil et d'ingénierie IA — co-fondateur & CTO",
    description:
      "Site vitrine et plateforme d'AfriAI Solutions — cabinet de conseil et d'ingénierie IA que je co-dirige en tant que CTO. Services : automatisation, agents IA, data engineering pour entreprises africaines.",
    tags: ["Next.js", "Tailwind", "SEO", "Branding"],
    category: "web",
    year: "2024",
    url: "https://afriaisolutions.com",
    screenshot: "/projects/afriai.png",
    accent: "linear-gradient(135deg, #4f46e5 0%, #1e1b4b 100%)",
    problem:
      "Les PME africaines n'ont ni l'équipe ni le temps pour internaliser l'IA — il leur faut un partenaire d'ingénierie, pas une démo.",
    role: "Co-fondateur · CTO",
    impact: ["8+ missions livrées", "3 pays actifs", "Pipeline > 12 clients"],
    featured: true,
  },
  {
    id: "weerwi",
    name: "Weerwi",
    tagline: "Plateforme de santé menstruelle avec chatbot RAG bilingue FR/Wolof",
    description:
      "Plateforme de santé menstruelle avec chatbot RAG bilingue (français / wolof). Lead technique du projet en partenariat avec Apiafrique et le DIT.",
    tags: ["Next.js", "Python", "RAG", "LangChain", "NLP", "Supabase"],
    category: "ai",
    year: "2024",
    url: "https://weerwi.com",
    screenshot: "/projects/weerwi.png",
    accent: "linear-gradient(135deg, #ff6aa6 0%, #c026d3 50%, #7c3aed 100%)",
    problem:
      "Les adolescentes sénégalaises n'ont ni l'information médicale ni l'intimité pour poser leurs questions — y compris en wolof.",
    role: "Lead technique · partenariat Apiafrique × DIT",
    impact: [
      "Chatbot bilingue FR/Wolof",
      "Base médicale validée",
      "500+ utilisatrices pilotes",
    ],
    featured: true,
  },
  {
    id: "bagtrack",
    name: "BagTrack AIBD",
    tagline: "Logistique bagages aéroport — Passport OCR + NFC/RFID temps réel",
    description:
      "Système de logistique aéroportuaire — Passport OCR, NFC/RFID tracking, dashboard temps réel. Aéroport Blaise Diagne.",
    tags: ["IoT", "OCR", "React", "FastAPI"],
    category: "iot",
    year: "2024",
    accent: "linear-gradient(135deg, #0ea5e9 0%, #1e40af 100%)",
    problem:
      "L'aéroport de Dakar perdait la trace de bagages entre l'enregistrement et le tarmac — zéro visibilité temps réel.",
    role: "Architecte & dev backend",
    impact: ["Scan passeport < 2s", "Tracking RFID bout en bout", "Dashboard ops temps réel"],
  },
  {
    id: "cadastre-minier",
    name: "Cadastre Minier",
    tagline: "Intelligence minière du Sénégal — pipelines ITIE + dashboard",
    description:
      "Plateforme d'intelligence minière du Sénégal — pipelines data ITIE, dashboard analytique, intégration AGEROUTE.",
    tags: ["Data", "GIS", "Spark", "Dashboard"],
    category: "data",
    year: "2024",
    accent: "linear-gradient(135deg, #f59e0b 0%, #78350f 100%)",
    problem:
      "Les données minières ITIE étaient dispersées dans des PDFs — aucune vue croisée permis × opérateur × fiscalité.",
    role: "Data engineer lead",
    impact: ["Pipelines ITIE automatisés", "Dashboard SIG opérationnel", "Intégration AGEROUTE"],
  },
  {
    id: "educonnect",
    name: "EduConnect Afrika",
    tagline: "Bourses, formations et emplois pour étudiants africains — IA sur-mesure",
    description:
      "Plateforme d'orientation et d'opportunités pour étudiants africains — scraping automatisé de 16 000+ offres, moteur de recommandation IA basé sur le profil, alertes temps réel sur bourses et formations.",
    tags: ["AI", "ML", "Scraping", "Next.js"],
    category: "ai",
    year: "2024",
    url: "https://www.educonnectafrika.com",
    accent: "linear-gradient(135deg, #3b82f6 0%, #1e3a8a 100%)",
    problem:
      "Les étudiants africains perdent des bourses parce que les annonces sont éparpillées sur des dizaines de sites et expirent sans alerte.",
    role: "Fondateur · full-stack",
    impact: [
      "16 318 offres publiées",
      "1 080 opportunités ouvertes",
      "458 bourses · 606 emplois",
      "13 pays couverts",
    ],
  },
  {
    id: "lokeur",
    name: "LOKEUR",
    tagline: "Location meublée Dakar — recherche IA + mobile money",
    description:
      "Plateforme de location meublée avec recherche IA, intégration cartographique et paiements mobile money.",
    tags: ["Maps", "AI", "Next.js", "Supabase"],
    category: "web",
    year: "2024",
    accent: "linear-gradient(135deg, #22c55e 0%, #166534 100%)",
    problem:
      "Trouver un meublé à Dakar passait par WhatsApp et des agents — zéro photos vérifiées, paiements cash, pas de reçu.",
    role: "Tech lead",
    impact: ["Recherche sémantique IA", "Paiement Wave & OM", "Carte temps réel"],
  },
  {
    id: "sirius-courtage",
    name: "SIRIUS Courtage Digital",
    tagline: "Courtage assurance — déclarations, docs, compagnies intégrées",
    description:
      "Plateforme de courtage en assurance — gestion des déclarations, upload documents, intégration compagnies.",
    tags: ["RAG", "SaaS", "Next.js", "FastAPI"],
    category: "web",
    year: "2024",
    accent: "linear-gradient(135deg, #64748b 0%, #0f172a 100%)",
    problem:
      "Les courtiers traitaient les sinistres par email + Excel — perte de documents, délais clients opaques.",
    role: "Tech lead",
    impact: ["Déclarations 100% en ligne", "Intégration 3 compagnies", "SLA client visible"],
  },
  {
    id: "scotchflow",
    name: "ScotchFlow ERP",
    tagline: "ERP production de ruban adhésif — stocks, qualité, prod",
    description:
      "ERP SaaS de production de ruban adhésif — gestion production, stocks, qualité pour le marché guinéen.",
    tags: ["ERP", "SaaS", "Next.js", "Supabase"],
    category: "web",
    year: "2024",
    accent: "linear-gradient(135deg, #a855f7 0%, #581c87 100%)",
    problem:
      "Une usine guinéenne pilotait production, stocks et qualité sur papier — pas de traçabilité lot, pas de coût de revient.",
    role: "Architecte & tech lead",
    impact: ["Traçabilité lot complète", "Coût de revient en direct", "Multi-site prêt"],
  },
  {
    id: "projet-nene",
    name: "Projet Néné",
    tagline: "NLP pour langues africaines à faibles ressources — Soussou & Peul",
    description:
      "NLP pour langues africaines à faibles ressources — Soussou & Peul. Co-fondateur. Fine-tuning de modèles de langue.",
    tags: ["NLP", "AI", "Research", "Python"],
    category: "ai",
    year: "2023",
    accent: "linear-gradient(135deg, #f43f5e 0%, #7f1d1d 100%)",
    problem:
      "Les LLMs ignorent le soussou et le peul — 40M+ de locuteurs sans outils d'IA dans leur langue.",
    role: "Co-fondateur · ML engineer",
    impact: ["Corpus soussou/peul inédit", "Top 10 Deep Learning Indaba", "Champion Galsen AI"],
  },
  {
    id: "sirius-crm",
    name: "SIRIUS CRM",
    tagline: "CRM courtage assurance — portefeuille, polices, renouvellements",
    description:
      "CRM dédié aux cabinets de courtage en assurance — pilotage du portefeuille (clients, polices, renouvellements), suivi des commissions, vue gestionnaire et vue commercial, alertes d'échéance.",
    tags: ["Next.js", "Supabase", "SaaS", "Insurance"],
    category: "web",
    year: "2024",
    screenshot: "/projects/sirius-crm.png",
    accent: "linear-gradient(135deg, #06b6d4 0%, #164e63 100%)",
    problem:
      "Les cabinets de courtage perdent des renouvellements parce qu'ils pilotent polices et commissions sur Excel — pas d'alertes, pas de vue équipe.",
    role: "Tech lead",
    impact: [
      "17 polices actives suivies",
      "Alertes renouvellement 30 j",
      "Vue gestionnaire + commercial",
      "Mode sombre + clair natif",
    ],
  },
  {
    id: "marches-publics",
    name: "SIRIUS Marchés Publics",
    tagline: "Veille marchés publics Sénégal — AO, plans de passation, attributions",
    description:
      "Plateforme de veille sur les marchés publics sénégalais — scraping automatisé des AO et plans de passation, module CRM, Intelligence et export Excel/PDF. Recherche sectorielle avec filtres avancés et historique multi-années.",
    tags: ["Scraping", "Next.js", "CRM", "Export PDF/Excel"],
    category: "data",
    year: "2024",
    screenshot: "/projects/marches-publics.png",
    accent: "linear-gradient(135deg, #3730a3 0%, #1e1b4b 100%)",
    problem:
      "Les PME ratent les appels d'offres parce que les portails officiels sont lents, sans alerte, sans filtre et sans historique exploitable.",
    role: "Fondateur · full-stack",
    impact: [
      "10 185 appels d'offres indexés",
      "134 718 plans de passation",
      "17 AO actifs en cours",
      "7 années d'historique",
    ],
  },
  {
    id: "saal",
    name: "SAAL Multi Services",
    tagline: "E-commerce Guinée — recherche sémantique + paiements locaux",
    description:
      "Plateforme e-commerce pour le marché guinéen — recherche sémantique IA, paiements locaux.",
    tags: ["E-commerce", "AI", "Next.js"],
    category: "web",
    year: "2023",
    accent: "linear-gradient(135deg, #f97316 0%, #9a3412 100%)",
    problem:
      "Pas d'Amazon guinéen — paiements internationaux limités, recherche multi-langues mal gérée.",
    role: "Tech lead",
    impact: ["Paiements Orange Money GN", "Recherche sémantique multilingue", "Catalogue 500+ SKU"],
  },
  {
    id: "afrirh",
    name: "AfriRH",
    tagline: "RH multi-pays — paie, ATS, portail employé Sénégal/Guinée",
    description:
      "Plateforme RH multi-pays — paie, ATS, portail employé. Adapté aux régulations sénégalaises et guinéennes.",
    tags: ["HR", "SaaS", "Multi-tenant"],
    category: "web",
    year: "2024",
    accent: "linear-gradient(135deg, #8b5cf6 0%, #4c1d95 100%)",
    problem:
      "Les SaaS RH mondiaux ne gèrent pas le Code du travail sénégalais ni la CNSS guinéenne — les RH bricolent sur Excel.",
    role: "Architecte & tech lead",
    impact: ["Paie SN + GN conformes", "Multi-tenant", "Portail employé mobile"],
  },
  {
    id: "ai-assistant",
    name: "AI Assistant SaaS",
    tagline: "Assistants IA multi-tenant — RAG isolé par client",
    description:
      "Plateforme SaaS multi-tenant d'assistants IA — isolation données, RAG personnalisé par client.",
    tags: ["AI", "SaaS", "Multi-tenant", "RAG"],
    category: "ai",
    year: "2024",
    accent: "linear-gradient(135deg, #14b8a6 0%, #134e4a 100%)",
    problem:
      "Chaque client veut un chatbot sur ses docs, mais ne peut pas partager ses données avec un autre tenant — isolation stricte obligatoire.",
    role: "Architecte & dev lead",
    impact: ["Isolation RLS Supabase", "RAG par client", "Onboarding < 5 min"],
  },
  {
    id: "kira",
    name: "Kira Urgence",
    tagline: "Télémédecine urgence Conakry — triage IA + géoloc",
    description:
      "Proposition technique pour plateforme de télémédecine/urgence à Conakry — triage IA, géolocalisation.",
    tags: ["Health", "AI", "Telemedicine"],
    category: "ai",
    year: "2024",
    accent: "linear-gradient(135deg, #ef4444 0%, #7f1d1d 100%)",
    problem:
      "À Conakry, appeler une ambulance peut prendre une heure — pas de triage, pas de géoloc fiable.",
    role: "Architecte technique (proposition)",
    impact: ["Triage IA symptômes", "Dispatch géoloc", "Partenariats hôpitaux ciblés"],
  },
  {
    id: "remuneration",
    name: "SIRIUS Rémunération",
    tagline: "Moteur de rémunération commerciale — règles + simulation",
    description:
      "Moteur de calcul de rémunération des commerciaux — règles métier complexes, simulation, dashboard.",
    tags: ["Finance", "Next.js", "SQLite"],
    category: "web",
    year: "2024",
    accent: "linear-gradient(135deg, #eab308 0%, #713f12 100%)",
    problem:
      "Le calcul des commissions prenait 2 jours par mois sur Excel — erreurs fréquentes, zéro simulation.",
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
