export interface Project {
  id: string;
  name: string;
  description: string;
  tags: string[];
  category: "ai" | "web" | "data" | "mobile" | "iot";
  emoji: string;
  year: string;
  url?: string;
  github?: string;
  /** Path under /public — e.g. "/projects/weerwi.png". Falls back to a gradient banner. */
  screenshot?: string;
  /** Tailwind-safe CSS gradient used for the fallback banner. */
  accent?: string;
}

export const projects: Project[] = [
  {
    id: "afriai",
    name: "AfriAI Solutions",
    description:
      "Site vitrine et plateforme d'AfriAI Solutions — cabinet de conseil et d'ingénierie IA que je co-dirige en tant que CTO. Services : automatisation, agents IA, data engineering pour entreprises africaines.",
    tags: ["Next.js", "Tailwind", "SEO", "Branding"],
    category: "web",
    emoji: "🧠",
    year: "2024",
    url: "https://afriaisolutions.com",
    screenshot: "/projects/afriai.png",
    accent: "linear-gradient(135deg, #4f46e5 0%, #1e1b4b 100%)",
  },
  {
    id: "weerwi",
    name: "Weerwi",
    description:
      "Plateforme de santé menstruelle avec chatbot RAG bilingue (français / wolof). Lead technique du projet en partenariat avec Apiafrique et le DIT.",
    tags: ["Next.js", "Python", "RAG", "LangChain", "NLP", "Supabase"],
    category: "ai",
    emoji: "🩺",
    year: "2024",
    url: "https://weerwi.com",
    screenshot: "/projects/weerwi.png",
    accent: "linear-gradient(135deg, #ff6aa6 0%, #c026d3 50%, #7c3aed 100%)",
  },
  {
    id: "bagtrack",
    name: "BagTrack AIBD",
    description:
      "Système de logistique aéroportuaire — Passport OCR, NFC/RFID tracking, dashboard temps réel. Aéroport Blaise Diagne.",
    tags: ["IoT", "OCR", "React", "FastAPI"],
    category: "iot",
    emoji: "✈️",
    year: "2024",
    accent: "linear-gradient(135deg, #0ea5e9 0%, #1e40af 100%)",
  },
  {
    id: "cadastre-minier",
    name: "Cadastre Minier",
    description:
      "Plateforme d'intelligence minière du Sénégal — pipelines data ITIE, dashboard analytique, intégration AGEROUTE.",
    tags: ["Data", "GIS", "Spark", "Dashboard"],
    category: "data",
    emoji: "⛏️",
    year: "2024",
    accent: "linear-gradient(135deg, #f59e0b 0%, #78350f 100%)",
  },
  {
    id: "educonnect",
    name: "EduConnect Afrika",
    description:
      "Agrégateur de 900+ opportunités éducatives en Afrique — scraping intelligent, moteur de recommandation ML.",
    tags: ["AI", "ML", "Scraping", "Next.js"],
    category: "ai",
    emoji: "🎓",
    year: "2024",
    accent: "linear-gradient(135deg, #3b82f6 0%, #1e3a8a 100%)",
  },
  {
    id: "lokeur",
    name: "LOKEUR",
    description:
      "Plateforme de location meublée avec recherche IA, intégration cartographique et paiements mobile money.",
    tags: ["Maps", "AI", "Next.js", "Supabase"],
    category: "web",
    emoji: "🏠",
    year: "2024",
    accent: "linear-gradient(135deg, #22c55e 0%, #166534 100%)",
  },
  {
    id: "sirius-courtage",
    name: "SIRIUS Courtage Digital",
    description:
      "Plateforme de courtage en assurance — gestion des déclarations, upload documents, intégration compagnies.",
    tags: ["RAG", "SaaS", "Next.js", "FastAPI"],
    category: "web",
    emoji: "🛡️",
    year: "2024",
    accent: "linear-gradient(135deg, #64748b 0%, #0f172a 100%)",
  },
  {
    id: "scotchflow",
    name: "ScotchFlow ERP",
    description:
      "ERP SaaS de production de ruban adhésif — gestion production, stocks, qualité pour le marché guinéen.",
    tags: ["ERP", "SaaS", "Next.js", "Supabase"],
    category: "web",
    emoji: "🏭",
    year: "2024",
    accent: "linear-gradient(135deg, #a855f7 0%, #581c87 100%)",
  },
  {
    id: "projet-nene",
    name: "Projet Néné",
    description:
      "NLP pour langues africaines à faibles ressources — Soussou & Peul. Co-fondateur. Fine-tuning de modèles de langue.",
    tags: ["NLP", "AI", "Research", "Python"],
    category: "ai",
    emoji: "🗣️",
    year: "2023",
    accent: "linear-gradient(135deg, #f43f5e 0%, #7f1d1d 100%)",
  },
  {
    id: "sirius-crm",
    name: "SIRIUS CRM",
    description:
      "CRM offline-first pour commerciaux en mobilité — sync bidirectionnelle, fonctionnement tablette sans réseau.",
    tags: ["Offline", "React", "SQLite", "PWA"],
    category: "mobile",
    emoji: "📱",
    year: "2024",
    accent: "linear-gradient(135deg, #06b6d4 0%, #164e63 100%)",
  },
  {
    id: "marches-publics",
    name: "SIRIUS Marchés Publics",
    description:
      "Plateforme de veille sur les marchés publics sénégalais — scraping automatisé, alertes, filtres sectoriels.",
    tags: ["Scraping", "Automation", "Next.js"],
    category: "data",
    emoji: "📋",
    year: "2024",
    accent: "linear-gradient(135deg, #10b981 0%, #064e3b 100%)",
  },
  {
    id: "saal",
    name: "SAAL Multi Services",
    description:
      "Plateforme e-commerce pour le marché guinéen — recherche sémantique IA, paiements locaux.",
    tags: ["E-commerce", "AI", "Next.js"],
    category: "web",
    emoji: "🛒",
    year: "2023",
    accent: "linear-gradient(135deg, #f97316 0%, #9a3412 100%)",
  },
  {
    id: "afrirh",
    name: "AfriRH",
    description:
      "Plateforme RH multi-pays — paie, ATS, portail employé. Adapté aux régulations sénégalaises et guinéennes.",
    tags: ["HR", "SaaS", "Multi-tenant"],
    category: "web",
    emoji: "👥",
    year: "2024",
    accent: "linear-gradient(135deg, #8b5cf6 0%, #4c1d95 100%)",
  },
  {
    id: "ai-assistant",
    name: "AI Assistant SaaS",
    description:
      "Plateforme SaaS multi-tenant d'assistants IA — isolation données, RAG personnalisé par client.",
    tags: ["AI", "SaaS", "Multi-tenant", "RAG"],
    category: "ai",
    emoji: "🤖",
    year: "2024",
    accent: "linear-gradient(135deg, #14b8a6 0%, #134e4a 100%)",
  },
  {
    id: "kira",
    name: "Kira Urgence",
    description:
      "Proposition technique pour plateforme de télémédecine/urgence à Conakry — triage IA, géolocalisation.",
    tags: ["Health", "AI", "Telemedicine"],
    category: "ai",
    emoji: "🚑",
    year: "2024",
    accent: "linear-gradient(135deg, #ef4444 0%, #7f1d1d 100%)",
  },
  {
    id: "remuneration",
    name: "SIRIUS Rémunération",
    description:
      "Moteur de calcul de rémunération des commerciaux — règles métier complexes, simulation, dashboard.",
    tags: ["Finance", "Next.js", "SQLite"],
    category: "web",
    emoji: "💰",
    year: "2024",
    accent: "linear-gradient(135deg, #eab308 0%, #713f12 100%)",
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
