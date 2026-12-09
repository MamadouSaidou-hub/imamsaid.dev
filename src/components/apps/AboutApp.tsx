"use client";

import Image from "next/image";
import {
  MapPinIcon,
  BriefcaseIcon,
  GraduationCapIcon,
  AwardIcon,
} from "@/components/icons/UIIcons";
import {
  TrophyIcon,
  MedalIcon,
  GraduationIcon,
  EarthIcon,
} from "@/components/icons/ProjectThemeIcons";
import PrintableCV from "@/components/shared/PrintableCV";

export default function AboutApp() {
  return (
    <div className="about-container">
      <div className="about-header">
        <div className="about-photo-wrapper">
          <Image
            src="/photo.png"
            alt="Imam-Said"
            width={160}
            height={160}
            className="about-photo"
            priority
          />
        </div>
        <div className="about-intro">
          <h1 className="about-name">Mamadou Saidou Diallo</h1>
          <p className="about-alias">Imam-Said</p>
          <p className="about-title">
            Senior AI/Data Engineer · CTO @ AfriAI Solutions
          </p>
          <div className="about-location">
            <MapPinIcon size={14} />
            <span>Dakar, Sénégal</span>
          </div>
          <button
            type="button"
            className="about-cv-btn"
            onClick={() => window.print()}
            aria-label="Télécharger le CV en PDF"
          >
            ⤓  Télécharger CV (PDF)
          </button>
        </div>
      </div>

      <PrintableCV />

      <div className="about-bio">
        <p>
          Passionné par l&apos;IA et l&apos;ingénierie data appliquées aux défis
          africains. Je conçois des plateformes SaaS multi-tenants, des
          pipelines big data, et des systèmes IA/ML pour des organisations
          au Sénégal, en Guinée et à Djibouti.
        </p>
        <p>
          Co-fondateur de Projet Néné (NLP pour langues africaines peu dotées),
          membre actif de GalsenAI et co-fondateur d&apos;AI Community Guinea &
          IndabaX Guinée.
        </p>
      </div>

      <div className="about-cards">
        <div className="about-card">
          <BriefcaseIcon size={20} />
          <div>
            <h3>Expérience</h3>
            <p>Consultant Digitalisation & IA — SIRIUS Assurances</p>
            <p>Ex Data Engineer — Sigma AI (full remote)</p>
            <p>Lead Technique — Weerwi (DIT / Apiafrique)</p>
          </div>
        </div>

        <div className="about-card">
          <GraduationCapIcon size={20} />
          <div>
            <h3>Formation</h3>
            <p>Master 2 IA — Dakar Institute of Technology (Major de promo)</p>
            <p>Licence Informatique — Université Nongo Conakry</p>
          </div>
        </div>

        <div className="about-card">
          <AwardIcon size={20} />
          <div>
            <h3>Réalisations</h3>
            <p className="about-achievement">
              <TrophyIcon size={14} /> Top 10 IndabaX — Deep Learning Indaba
            </p>
            <p className="about-achievement">
              <MedalIcon size={14} /> Champion GalsenAI Hackathon
            </p>
            <p className="about-achievement">
              <GraduationIcon size={14} /> 500+ personnes formées en IA/ML
            </p>
            <p className="about-achievement">
              <EarthIcon size={14} /> 15+ projets livrés dans 5 pays
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
