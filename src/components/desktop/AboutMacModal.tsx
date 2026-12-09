"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { stats } from "@/data/projects";

interface Props {
  onClose: () => void;
}

const SPECS: [string, string][] = [
  ["macOS", "Sequoia 15 — Portfolio Edition"],
  ["Nom", "Imam-Said Diallo"],
  ["Rôle", "Senior AI/Data Engineer · CTO @ AfriAI Solutions"],
  ["Processeur", "Python + TypeScript · 2.6 GHz 10-core"],
  ["Mémoire", "6+ years hands-on AI/Data engineering"],
  ["Graphismes", "LangChain + RAG · ChromaDB / pgvector"],
  ["Stockage", `${stats.projects} projets livrés · ${stats.countries} pays`],
  ["Formation", "500+ personnes formées en IA/ML"],
  ["Distinctions", "Top 10 IndabaX · Champion GalsenAI"],
  ["Base", "Dakar, Sénégal 🇸🇳"],
];

export default function AboutMacModal({ onClose }: Props) {
  return (
    <motion.div
      className="about-mac-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      onClick={onClose}
    >
      <motion.div
        className="about-mac-window"
        initial={{ opacity: 0, scale: 0.94, y: -6 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: -6 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="about-mac-toolbar">
          <button
            className="traffic-light traffic-light-close"
            onClick={onClose}
            aria-label="Fermer"
          />
          <button className="traffic-light traffic-light-minimize" />
          <button className="traffic-light traffic-light-maximize" />
        </div>

        <div className="about-mac-body">
          <div className="about-mac-logo">
            <Image
              src="/photo.png"
              alt="Imam-Said"
              width={120}
              height={120}
              className="about-mac-avatar"
            />
          </div>

          <h2 className="about-mac-title">Portfolio OS</h2>
          <p className="about-mac-subtitle">
            Simulateur macOS/iOS — Next.js · React 19
          </p>

          <dl className="about-mac-specs">
            {SPECS.map(([k, v]) => (
              <div key={k} className="about-mac-spec">
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          <div className="about-mac-actions">
            <a
              href="https://afriaisolutions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="about-mac-btn"
            >
              Site AfriAI
            </a>
            <a
              href="mailto:contact@afriai.solutions"
              className="about-mac-btn about-mac-btn-primary"
            >
              Contacter
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
