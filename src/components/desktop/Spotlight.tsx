"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWindowStore, AppId } from "@/stores/useWindowStore";
import { projects, skills } from "@/data/projects";
import { SpotlightIcon } from "@/components/icons/UIIcons";

type ResultKind = "app" | "project" | "skill" | "command" | "link";

interface SpotlightResult {
  id: string;
  kind: ResultKind;
  title: string;
  subtitle?: string;
  keywords: string;
  action: () => void;
}

const APP_ENTRIES: {
  id: AppId;
  title: string;
  subtitle: string;
  keywords: string;
}[] = [
  {
    id: "finder",
    title: "Projets",
    subtitle: "Finder — portfolio",
    keywords: "finder projets portfolio projects",
  },
  {
    id: "terminal",
    title: "Terminal",
    subtitle: "Shell interactif",
    keywords: "terminal shell console",
  },
  {
    id: "about",
    title: "À propos",
    subtitle: "Contacts — bio & parcours",
    keywords: "about bio parcours contact imam said mamadou",
  },
  {
    id: "mail",
    title: "Contact",
    subtitle: "Mail — écrire un message",
    keywords: "mail contact email message",
  },
  {
    id: "safari",
    title: "Liens",
    subtitle: "Safari — GitHub, LinkedIn, X",
    keywords: "safari links github linkedin twitter x afriai",
  },
  {
    id: "activity-monitor",
    title: "Compétences",
    subtitle: "Activity Monitor — stack technique",
    keywords: "skills competences activity monitor stack tech",
  },
  {
    id: "classroom",
    title: "Enseignement",
    subtitle: "Classroom — cours & formations",
    keywords: "teaching classroom cours formation education",
  },
  {
    id: "notes",
    title: "Blog",
    subtitle: "Notes — articles",
    keywords: "notes blog articles ecrits writing",
  },
];

/** Case-insensitive token match score. Higher = better. 0 = no match. */
function score(entry: string, query: string): number {
  if (!query) return 1;
  const e = entry.toLowerCase();
  const q = query.toLowerCase().trim();
  if (!q) return 1;

  if (e.startsWith(q)) return 100;
  if (e.includes(` ${q}`)) return 80;
  if (e.includes(q)) return 60;

  // Token-by-token
  const tokens = q.split(/\s+/).filter(Boolean);
  const hits = tokens.filter((t) => e.includes(t)).length;
  if (hits === 0) return 0;
  return 20 + 10 * hits;
}

export default function Spotlight() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const openWindow = useWindowStore((s) => s.openWindow);

  // Global hotkey: ⌘+Space / Ctrl+Space to toggle, Esc to close.
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.code === "Space") {
        e.preventDefault();
        setIsOpen((v) => !v);
      } else if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Autofocus when opening, reset when closing.
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 10);
    } else {
      setQuery("");
      setCursor(0);
    }
  }, [isOpen]);

  const allItems = useMemo<SpotlightResult[]>(() => {
    const items: SpotlightResult[] = [];

    for (const a of APP_ENTRIES) {
      items.push({
        id: `app:${a.id}`,
        kind: "app",
        title: a.title,
        subtitle: a.subtitle,
        keywords: `${a.title} ${a.subtitle} ${a.keywords}`,
        action: () => {
          openWindow(a.id);
          setIsOpen(false);
        },
      });
    }

    for (const p of projects) {
      items.push({
        id: `project:${p.id}`,
        kind: "project",
        title: `${p.emoji}  ${p.name}`,
        subtitle: `${p.year} · ${p.tags.slice(0, 3).join(" · ")}`,
        keywords: `${p.name} ${p.description} ${p.tags.join(" ")} ${p.category}`,
        action: () => {
          openWindow("finder");
          setIsOpen(false);
        },
      });
    }

    for (const [cat, list] of Object.entries(skills)) {
      for (const s of list) {
        items.push({
          id: `skill:${cat}:${s.name}`,
          kind: "skill",
          title: s.name,
          subtitle: `Compétence · ${cat} · ${s.level}%`,
          keywords: `${s.name} ${cat} skill competence`,
          action: () => {
            openWindow("activity-monitor");
            setIsOpen(false);
          },
        });
      }
    }

    // Quick commands
    const commands: {
      id: string;
      title: string;
      subtitle: string;
      keywords: string;
      run: () => void;
    }[] = [
      {
        id: "cmd:open-terminal",
        title: "Ouvrir le Terminal",
        subtitle: "Commande rapide",
        keywords: "terminal shell console commande",
        run: () => openWindow("terminal"),
      },
      {
        id: "cmd:contact",
        title: "Écrire un message",
        subtitle: "Ouvre Mail",
        keywords: "contact mail message email",
        run: () => openWindow("mail"),
      },
      {
        id: "link:github",
        title: "github.com/imamsaid",
        subtitle: "Ouvrir dans un onglet",
        keywords: "github code open source",
        run: () => window.open("https://github.com/imamsaid", "_blank"),
      },
      {
        id: "link:afriai",
        title: "afriaisolutions.com",
        subtitle: "AfriAI Solutions — Ouvrir",
        keywords: "afriai solutions conseil ia",
        run: () => window.open("https://afriaisolutions.com", "_blank"),
      },
      {
        id: "link:weerwi",
        title: "weerwi.com",
        subtitle: "Weerwi — Ouvrir",
        keywords: "weerwi health sante",
        run: () => window.open("https://weerwi.com", "_blank"),
      },
    ];
    for (const c of commands) {
      items.push({
        id: c.id,
        kind: c.id.startsWith("link:") ? "link" : "command",
        title: c.title,
        subtitle: c.subtitle,
        keywords: `${c.title} ${c.subtitle} ${c.keywords}`,
        action: () => {
          c.run();
          setIsOpen(false);
        },
      });
    }

    return items;
  }, [openWindow]);

  const results = useMemo(() => {
    const ranked = allItems
      .map((it) => ({ it, s: score(it.keywords, query) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 8)
      .map((x) => x.it);
    return ranked;
  }, [allItems, query]);

  useEffect(() => {
    setCursor(0);
  }, [query]);

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => Math.min(c + 1, Math.max(results.length - 1, 0)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) => Math.max(c - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      results[cursor]?.action();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="spotlight-backdrop"
          className="spotlight-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.12 }}
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            key="spotlight-panel"
            className="spotlight-panel"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.14, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="spotlight-input-row">
              <SpotlightIcon size={18} className="spotlight-input-icon" />
              <input
                ref={inputRef}
                className="spotlight-input"
                placeholder="Spotlight — recherche projets, compétences, apps…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKey}
              />
              <span className="spotlight-hint">Esc</span>
            </div>

            {results.length > 0 && (
              <ul className="spotlight-results">
                {results.map((r, i) => (
                  <li
                    key={r.id}
                    className={`spotlight-result ${i === cursor ? "active" : ""}`}
                    onMouseEnter={() => setCursor(i)}
                    onClick={() => r.action()}
                  >
                    <span className={`spotlight-badge badge-${r.kind}`}>
                      {r.kind === "app" && "App"}
                      {r.kind === "project" && "Projet"}
                      {r.kind === "skill" && "Skill"}
                      {r.kind === "command" && "Cmd"}
                      {r.kind === "link" && "Lien"}
                    </span>
                    <span className="spotlight-result-title">{r.title}</span>
                    {r.subtitle && (
                      <span className="spotlight-result-sub">{r.subtitle}</span>
                    )}
                  </li>
                ))}
              </ul>
            )}

            {query && results.length === 0 && (
              <div className="spotlight-empty">
                Aucun résultat pour « {query} »
              </div>
            )}

            {!query && (
              <div className="spotlight-hint-line">
                Astuce : ⌘ + Espace pour ouvrir / fermer · ↑ ↓ pour naviguer · ↵ pour ouvrir
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
