"use client";

import { useState } from "react";
import Image from "next/image";
import { projects, Project } from "@/data/projects";
import {
  GlobeIcon,
  ExternalLinkIcon,
} from "@/components/icons/UIIcons";
import {
  AllProjectsIcon,
  AiIcon,
  WebIcon,
  DataIcon,
  MobileIcon,
  IotIcon,
} from "@/components/icons/FinderSidebarIcons";
import { iconForProject } from "@/components/icons/ProjectThemeIcons";

const categories: {
  id: string;
  label: string;
  icon: React.ReactNode;
}[] = [
  { id: "all", label: "Tous les projets", icon: <AllProjectsIcon /> },
  { id: "ai", label: "IA / ML", icon: <AiIcon /> },
  { id: "web", label: "Web Apps", icon: <WebIcon /> },
  { id: "data", label: "Data / Big Data", icon: <DataIcon /> },
  { id: "mobile", label: "Mobile", icon: <MobileIcon /> },
  { id: "iot", label: "IoT", icon: <IotIcon /> },
];

const DEFAULT_ACCENT =
  "linear-gradient(135deg, #0a84ff 0%, #5856d6 100%)";

// Pretty-print a URL as the browser chrome would: no scheme, no trailing slash.
function prettyUrl(url?: string): string {
  if (!url) return "localhost";
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function BrowserFrame({
  src,
  alt,
  url,
}: {
  src: string;
  alt: string;
  url?: string;
}) {
  return (
    <div className="browser-frame">
      <div className="browser-chrome">
        <span className="chrome-dot chrome-dot-red" />
        <span className="chrome-dot chrome-dot-amber" />
        <span className="chrome-dot chrome-dot-green" />
        <span className="chrome-url">{prettyUrl(url)}</span>
      </div>
      <div className="browser-view">
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={700}
          className="browser-view-img"
          priority
        />
      </div>
    </div>
  );
}

function ProjectBanner({ project }: { project: Project }) {
  if (project.screenshot) {
    return (
      <BrowserFrame
        src={project.screenshot}
        alt={project.name}
        url={project.url}
      />
    );
  }
  return (
    <div
      className="project-banner"
      style={{ ["--project-accent" as string]: project.accent ?? DEFAULT_ACCENT }}
    >
      <span className="project-banner-glow" aria-hidden />
      <span className="project-banner-icon">
        {iconForProject(project.id, 72)}
      </span>
      <span className="project-banner-name">{project.name}</span>
    </div>
  );
}

function FeaturedCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      className="finder-featured"
      onClick={onOpen}
    >
      {project.screenshot ? (
        <div className="finder-featured-media">
          <Image
            src={project.screenshot}
            alt={project.name}
            width={1200}
            height={700}
            className="finder-featured-img"
            priority
          />
          {project.tagline && (
            <div className="finder-featured-caption">{project.tagline}</div>
          )}
        </div>
      ) : (
        <div
          className="finder-featured-media finder-featured-fallback"
          style={{ ["--project-accent" as string]: project.accent ?? DEFAULT_ACCENT }}
        >
          <span className="project-banner-glow" aria-hidden />
          <span className="finder-featured-icon">
            {iconForProject(project.id, 80)}
          </span>
        </div>
      )}

      <div className="finder-featured-body">
        <div className="finder-featured-head">
          <span className="finder-featured-icon-sm">
            {iconForProject(project.id, 22)}
          </span>
          <span className="finder-featured-name">{project.name}</span>
          <span className="finder-featured-badge">À la une</span>
        </div>
        {project.impact && project.impact.length > 0 && (
          <div className="finder-featured-impact">
            {project.impact.slice(0, 3).map((item) => (
              <span key={item} className="finder-featured-metric">
                {item}
              </span>
            ))}
          </div>
        )}
      </div>
    </button>
  );
}

export default function FinderApp() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const featured = filtered.filter((p) => p.featured);
  const rest = filtered.filter((p) => !p.featured);

  return (
    <div className="finder-container">
      <div className="finder-sidebar">
        <div className="finder-sidebar-title">Favoris</div>
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`finder-sidebar-item ${activeCategory === cat.id ? "active" : ""}`}
            onClick={() => {
              setActiveCategory(cat.id);
              setSelectedProject(null);
            }}
          >
            <span className="finder-sidebar-icon">{cat.icon}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      <div className="finder-main">
        {selectedProject ? (
          <div className="finder-detail">
            <button
              className="finder-back"
              onClick={() => setSelectedProject(null)}
            >
              ← Retour
            </button>

            <ProjectBanner project={selectedProject} />

            <div className="finder-detail-header">
              <span className="finder-detail-icon">
                {iconForProject(selectedProject.id, 36)}
              </span>
              <div>
                <h2>{selectedProject.name}</h2>
                <p className="finder-detail-year">
                  {selectedProject.role
                    ? `${selectedProject.role} · ${selectedProject.year}`
                    : selectedProject.year}
                </p>
              </div>
            </div>

            {selectedProject.tagline && (
              <p className="finder-detail-tagline">{selectedProject.tagline}</p>
            )}

            {selectedProject.problem && (
              <div className="finder-detail-block">
                <div className="finder-detail-label">Problème</div>
                <p className="finder-detail-text">{selectedProject.problem}</p>
              </div>
            )}

            {selectedProject.impact && selectedProject.impact.length > 0 && (
              <div className="finder-detail-block">
                <div className="finder-detail-label">Impact</div>
                <div className="finder-impact-row">
                  {selectedProject.impact.map((item) => (
                    <span key={item} className="finder-impact-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="finder-detail-block">
              <div className="finder-detail-label">Contexte</div>
              <p className="finder-detail-text">{selectedProject.description}</p>
            </div>

            <div className="finder-detail-stack">
              <span className="finder-stack-label">Stack</span>
              <span className="finder-stack-value">
                {selectedProject.tags.join(" · ")}
              </span>
            </div>

            <div className="finder-detail-links">
              {selectedProject.url && (
                <a
                  href={selectedProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="finder-link finder-link-primary"
                >
                  <GlobeIcon size={14} /> Voir le site
                </a>
              )}
              {selectedProject.github && (
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="finder-link"
                >
                  <ExternalLinkIcon size={14} /> GitHub
                </a>
              )}
            </div>
          </div>
        ) : (
          <>
            {featured.length > 0 && (
              <div className="finder-featured-row">
                {featured.map((project) => (
                  <FeaturedCard
                    key={project.id}
                    project={project}
                    onOpen={() => setSelectedProject(project)}
                  />
                ))}
              </div>
            )}

            <div className="finder-grid">
              {rest.map((project) => (
                <button
                  key={project.id}
                  className="finder-item"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="finder-item-icon">
                    {iconForProject(project.id, 42)}
                  </div>
                  <span className="finder-item-name">{project.name}</span>
                  {project.tagline && (
                    <span className="finder-item-tagline">{project.tagline}</span>
                  )}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
