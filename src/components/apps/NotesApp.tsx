"use client";

import { useState } from "react";
import { FileTextIcon, SearchIcon } from "@/components/icons/UIIcons";

const articles = [
  {
    id: 1,
    title: "RAG en production : Leçons apprises",
    date: "2024-11",
    preview:
      "Retour d'expérience sur la mise en production de systèmes RAG pour des entreprises africaines. Choix de modèles, chunking strategies, et optimisation des réponses.",
    tags: ["RAG", "LLM", "Production"],
  },
  {
    id: 2,
    title: "Airflow + Spark pour le data engineering en Afrique",
    date: "2024-09",
    preview:
      "Comment orchestrer des pipelines de données robustes avec Apache Airflow et Spark, même avec des contraintes réseau et infrastructure limitée.",
    tags: ["Airflow", "Spark", "Data Engineering"],
  },
  {
    id: 3,
    title: "NLP pour les langues africaines : Le défi Néné",
    date: "2024-07",
    preview:
      "Le Soussou et le Peul sont des langues peu dotées en ressources NLP. Voici comment nous construisons des datasets et fine-tunons des modèles pour ces langues.",
    tags: ["NLP", "Projet Néné", "Low-resource"],
  },
  {
    id: 4,
    title: "Multi-tenant SaaS avec Next.js et Supabase",
    date: "2024-05",
    preview:
      "Architecture complète pour un SaaS multi-tenant : RLS Supabase, isolation des données, gestion des rôles, et déploiement sur Vercel.",
    tags: ["SaaS", "Next.js", "Supabase"],
  },
  {
    id: 5,
    title: "De Conakry à Dakar : Mon parcours en IA",
    date: "2024-03",
    preview:
      "Réflexion sur mon parcours depuis la Licence en Informatique à Conakry jusqu'au Master IA à Dakar, en passant par la création d'AfriAI Solutions.",
    tags: ["Parcours", "IA", "Afrique"],
  },
];

export default function NotesApp() {
  const [selectedId, setSelectedId] = useState(1);
  const [search, setSearch] = useState("");
  const selected = articles.find((a) => a.id === selectedId);

  const filtered = search
    ? articles.filter(
        (a) =>
          a.title.toLowerCase().includes(search.toLowerCase()) ||
          a.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
      )
    : articles;

  return (
    <div className="notes-container">
      <div className="notes-sidebar">
        <div className="notes-search">
          <SearchIcon size={14} />
          <input
            type="text"
            placeholder="Rechercher"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="notes-list">
          {filtered.map((article) => (
            <button
              key={article.id}
              className={`notes-item ${selectedId === article.id ? "active" : ""}`}
              onClick={() => setSelectedId(article.id)}
            >
              <div className="notes-item-title">{article.title}</div>
              <div className="notes-item-date">{article.date}</div>
              <div className="notes-item-preview">
                {article.preview.slice(0, 60)}…
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="notes-main">
        {selected && (
          <>
            <h2 className="notes-title">{selected.title}</h2>
            <div className="notes-meta">
              <FileTextIcon size={14} />
              <span>{selected.date}</span>
            </div>
            <div className="notes-tags">
              {selected.tags.map((tag) => (
                <span key={tag} className="notes-tag">
                  {tag}
                </span>
              ))}
            </div>
            <p className="notes-body">{selected.preview}</p>
            <p className="notes-cta">
              Article complet bientôt disponible sur le blog...
            </p>
          </>
        )}
      </div>
    </div>
  );
}
