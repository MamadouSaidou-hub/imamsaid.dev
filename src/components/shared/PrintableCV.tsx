// Hidden CV layout — only visible during window.print(), via @media print rules.
// Save-as-PDF from the browser's print dialog produces a clean one-page résumé.

import { projects, skills, stats } from "@/data/projects";

export default function PrintableCV() {
  return (
    <div className="cv-print" aria-hidden>
      <header className="cv-print-header">
        <div>
          <h1>Mamadou Saidou Diallo</h1>
          <p className="cv-print-alias">Imam-Said — Senior AI/Data Engineer</p>
          <p className="cv-print-contact">
            CTO @ AfriAI Solutions · Dakar, Sénégal
            {" · "}contact@afriai.solutions · afriaisolutions.com
          </p>
        </div>
      </header>

      <section className="cv-print-section">
        <h2>Profil</h2>
        <p>
          Senior AI/Data Engineer avec 6+ ans d&apos;expérience en conception de
          plateformes SaaS multi-tenants, pipelines big data et systèmes IA/ML.
          Co-fondateur de Projet Néné (NLP pour langues africaines), CTO
          d&apos;AfriAI Solutions, et formateur de {stats.trained} personnes
          en IA/ML au Sénégal, Guinée et Djibouti.
        </p>
      </section>

      <section className="cv-print-section">
        <h2>Expérience</h2>
        <ul>
          <li>
            <strong>CTO & Co-fondateur</strong> — AfriAI Solutions · 2023 — aujourd&apos;hui
          </li>
          <li>
            <strong>Consultant Digitalisation & IA</strong> — SIRIUS Assurances
          </li>
          <li>
            <strong>Data Engineer</strong> — Sigma AI (full remote)
          </li>
          <li>
            <strong>Lead Technique</strong> — Weerwi (DIT / Apiafrique)
          </li>
        </ul>
      </section>

      <section className="cv-print-section">
        <h2>Compétences</h2>
        {Object.entries(skills).map(([cat, list]) => (
          <p key={cat}>
            <strong style={{ textTransform: "capitalize" }}>{cat}</strong>
            {" : "}
            {list.map((s) => s.name).join(" · ")}
          </p>
        ))}
      </section>

      <section className="cv-print-section">
        <h2>Projets phares</h2>
        <ul>
          {projects.slice(0, 8).map((p) => (
            <li key={p.id}>
              <strong>{p.name}</strong> ({p.year}) — {p.description}
            </li>
          ))}
        </ul>
      </section>

      <section className="cv-print-section">
        <h2>Formation</h2>
        <ul>
          <li>
            Master 2 IA — Dakar Institute of Technology (Major de promo)
          </li>
          <li>Licence Informatique — Université Nongo Conakry</li>
        </ul>
      </section>

      <section className="cv-print-section">
        <h2>Distinctions</h2>
        <ul>
          <li>Top 10 IndabaX — Deep Learning Indaba</li>
          <li>Champion GalsenAI Hackathon</li>
          <li>{stats.projects} projets livrés dans {stats.countries} pays</li>
          <li>{stats.trained} personnes formées en IA / ML</li>
        </ul>
      </section>

      <footer className="cv-print-footer">
        Généré depuis le portfolio OS d&apos;Imam-Said Diallo ·{" "}
        {new Date().toLocaleDateString("fr-FR")}
      </footer>
    </div>
  );
}
