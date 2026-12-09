"use client";

import { useState } from "react";
import { GlobeIcon, ExternalLinkIcon } from "@/components/icons/UIIcons";
import {
  GitHubLogo,
  LinkedInLogo,
  XLogo,
  AfriAILogo,
} from "@/components/icons/BrandIcons";

const links = [
  {
    id: "github",
    label: "GitHub",
    url: "https://github.com/imamsaid",
    icon: <GitHubLogo size={32} />,
    description: "Projets open source & contributions",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/imamsaid-diallo/",
    icon: <LinkedInLogo size={32} />,
    description: "Réseau professionnel & expérience",
  },
  {
    id: "twitter",
    label: "X / Twitter",
    url: "https://twitter.com/imamsaid_dev",
    icon: <XLogo size={32} />,
    description: "Pensées tech & communauté",
  },
  {
    id: "afriai",
    label: "AfriAI Solutions",
    url: "https://afriai.solutions",
    icon: <AfriAILogo size={32} />,
    description: "Conseil & ingénierie IA",
  },
];

export default function SafariApp() {
  const [activeUrl, setActiveUrl] = useState("https://imam-said.dev/links");

  return (
    <div className="safari-container">
      <div className="safari-url-bar">
        <div className="safari-url-input">
          <GlobeIcon size={12} className="text-[#86868b]" />
          <span>{activeUrl}</span>
        </div>
      </div>

      <div className="safari-content">
        <div className="safari-favorites-title">Favoris</div>
        <div className="safari-grid">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="safari-card"
              onMouseEnter={() => setActiveUrl(link.url)}
              onMouseLeave={() => setActiveUrl("https://imam-said.dev/links")}
            >
              <div className="safari-card-icon">{link.icon}</div>
              <div className="safari-card-info">
                <span className="safari-card-label">{link.label}</span>
                <span className="safari-card-desc">{link.description}</span>
              </div>
              <ExternalLinkIcon size={14} className="safari-card-external" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
