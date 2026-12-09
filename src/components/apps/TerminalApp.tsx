"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  KeyboardEvent,
} from "react";
import { projects, skills, stats } from "@/data/projects";
import { useWindowStore, AppId } from "@/stores/useWindowStore";

type LineKind = "banner" | "input" | "output" | "ok" | "warn" | "error";
interface Line {
  id: number;
  kind: LineKind;
  text: string;
}

const PROMPT = "imam-said@portfolio ~ %";

const BANNER = String.raw`
  ___                           ____       _     _
 |_ _|_ __ ___   __ _ _ __ ___  / ___|  __ _(_) __| |
  | || '_ ` + "`" + ` _ \ / _` + "`" + ` | '_ ` + "`" + ` _ \ \___ \ / _` + "`" + ` | |/ _` + "`" + ` |
  | || | | | | | (_| | | | | | | ___) | (_| | | (_| |
 |___|_| |_| |_|\__,_|_| |_| |_||____/ \__,_|_|\__,_|

 Senior AI/Data Engineer · CTO @ AfriAI Solutions
 Tapez 'help' pour la liste des commandes.
`;

function usageTable(): string {
  const rows: [string, string][] = [
    ["help", "Liste les commandes disponibles"],
    ["whoami", "Affiche l'identité et le rôle"],
    ["about", "Bio courte"],
    ["ls [projects|skills|apps]", "Liste les éléments d'une catégorie"],
    ["cat <project-id>", "Détail d'un projet (ex: cat weerwi)"],
    ["open <app>", "Ouvre une app (finder, mail, safari, ...)"],
    ["skills [category]", "Affiche les compétences"],
    ["stats", "Chiffres clés"],
    ["contact", "Ouvre l'app Mail"],
    ["neofetch", "Résumé système stylé"],
    ["date", "Heure actuelle"],
    ["echo <texte>", "Répète le texte"],
    ["history", "Historique des commandes"],
    ["clear", "Vide le terminal"],
    ["sudo rm -rf /", "⚠️  à tester"],
  ];
  const w = Math.max(...rows.map((r) => r[0].length));
  return rows.map(([cmd, desc]) => `  ${cmd.padEnd(w)}   ${desc}`).join("\n");
}

function levelBar(level: number): string {
  const filled = Math.round(level / 10);
  return `${"█".repeat(filled)}${"░".repeat(10 - filled)} ${level}%`;
}

function formatSkills(category?: string): string {
  const cats = category ? [category] : Object.keys(skills);
  const lines: string[] = [];
  for (const c of cats) {
    const list = skills[c as keyof typeof skills];
    if (!list) {
      lines.push(`  ✗ Catégorie inconnue: ${c}`);
      continue;
    }
    lines.push(`▸ ${c}`);
    for (const s of list) lines.push(`  ${s.name.padEnd(28)} ${levelBar(s.level)}`);
    lines.push("");
  }
  return lines.join("\n").trimEnd();
}

function formatProjects(): string {
  return projects
    .map(
      (p) =>
        `  ${p.emoji}  ${p.id.padEnd(20)}  ${p.name.padEnd(28)} ${p.year}  [${p.category}]`
    )
    .join("\n");
}

function catProject(id: string): string {
  const p = projects.find((x) => x.id === id.toLowerCase());
  if (!p) return `cat: ${id}: aucun projet avec cet id. Essayez 'ls projects'.`;
  const lines = [
    `${p.emoji}  ${p.name}  (${p.year})`,
    "─".repeat(50),
    p.description,
    "",
    `Tags  : ${p.tags.join(", ")}`,
    `Cat.  : ${p.category}`,
  ];
  if (p.url) lines.push(`URL   : ${p.url}`);
  if (p.github) lines.push(`GitHub: ${p.github}`);
  return lines.join("\n");
}

const APP_ALIASES: Record<string, AppId> = {
  finder: "finder",
  projects: "finder",
  projets: "finder",
  terminal: "terminal",
  shell: "terminal",
  about: "about",
  contact: "mail",
  mail: "mail",
  safari: "safari",
  links: "safari",
  liens: "safari",
  "activity-monitor": "activity-monitor",
  activity: "activity-monitor",
  skills: "activity-monitor",
  classroom: "classroom",
  teaching: "classroom",
  notes: "notes",
  blog: "notes",
};

export default function TerminalApp() {
  const [lines, setLines] = useState<Line[]>([
    { id: 0, kind: "banner", text: BANNER.trimStart() },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const nextId = useRef(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const openWindow = useWindowStore((s) => s.openWindow);

  const push = useCallback((kind: LineKind, text: string) => {
    setLines((prev) => [...prev, { id: nextId.current++, kind, text }]);
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const run = useCallback(
    (raw: string) => {
      const cmdLine = raw.trim();
      push("input", `${PROMPT} ${cmdLine}`);
      if (!cmdLine) return;

      const [cmd, ...args] = cmdLine.split(/\s+/);
      const arg = args.join(" ");

      switch (cmd.toLowerCase()) {
        case "help":
        case "?":
          push("output", usageTable());
          break;
        case "whoami":
          push(
            "output",
            "mamadou-saidou-diallo (imam-said) — Senior AI/Data Engineer · CTO @ AfriAI Solutions · Dakar, Sénégal"
          );
          break;
        case "about":
          push(
            "output",
            [
              "Passionné d'IA et d'ingénierie data appliquées aux défis africains.",
              "Je conçois des plateformes SaaS multi-tenants, des pipelines big data",
              "et des systèmes IA/ML au Sénégal, en Guinée et à Djibouti.",
              "Co-fondateur de Projet Néné (NLP langues africaines), AI Community Guinea.",
            ].join("\n")
          );
          break;
        case "ls": {
          const what = (args[0] ?? "projects").toLowerCase();
          if (what === "projects" || what === "projets") {
            push("output", formatProjects());
          } else if (what === "skills" || what === "competences") {
            push("output", formatSkills());
          } else if (what === "apps") {
            push("output", Object.keys(APP_ALIASES).sort().join("  "));
          } else {
            push("error", `ls: ${what}: catégorie inconnue (projects|skills|apps).`);
          }
          break;
        }
        case "cat":
          if (!arg) push("error", "Usage: cat <project-id>  (ex: cat weerwi)");
          else push("output", catProject(arg));
          break;
        case "open": {
          const target = (args[0] ?? "").toLowerCase();
          const appId = APP_ALIASES[target];
          if (!appId) {
            push(
              "error",
              `open: ${target}: app inconnue. Essayez: ${Object.keys(APP_ALIASES).sort().join(", ")}`
            );
          } else {
            openWindow(appId);
            push("ok", `✓ Ouverture de ${appId}…`);
          }
          break;
        }
        case "skills":
          push("output", formatSkills(args[0]?.toLowerCase()));
          break;
        case "stats":
          push(
            "output",
            [
              `📊 Projets livrés : ${stats.projects}`,
              `🎓 Formés         : ${stats.trained}`,
              `🌍 Pays           : ${stats.countries}`,
              `🏆 IndabaX        : ${stats.topIndaba}`,
              `🏅 GalsenAI       : ${stats.galsenAI}`,
            ].join("\n")
          );
          break;
        case "contact":
          openWindow("mail");
          push("ok", "✓ Mail ouvert — j'attends votre message.");
          break;
        case "neofetch":
          push(
            "output",
            [
              "        .:.         imam-said@portfolio",
              "       ::::::       -----------------",
              "      ::::::::      OS       : macOS Sequoia Portfolio",
              "     ::::::::::     Host     : AfriAI Solutions",
              "    :::: :::: ::    Kernel   : Next.js 16 · React 19",
              "   ::::    ::::::   Uptime   : 6+ years AI/Data",
              "   ::        ::::   Shell    : Imam-Said Shell",
              "   ::        ::::   CPU      : Python + TypeScript",
              "    ::::    :::::   GPU      : LangChain + RAG",
              "     ::::::::::     Memory   : 500+ learners",
              "      ::::::::      Disk     : 15+ projects, 5 pays",
              "       ::::::",
            ].join("\n")
          );
          break;
        case "date":
          push("output", new Date().toString());
          break;
        case "echo":
          push("output", arg);
          break;
        case "history":
          push("output", history.map((h, i) => `  ${i + 1}  ${h}`).join("\n") || "(vide)");
          break;
        case "clear":
          clear();
          break;
        case "sudo": {
          if (arg === "rm -rf /") {
            push("warn", "⚠️  Nice try. Ce portfolio est un simulateur — rien à détruire ici.");
            push("output", "Mais si tu veux vraiment casser quelque chose, envoie-moi un CDI difficile 😉");
          } else {
            push("error", `sudo: ${arg || "(rien)"}: not permitted.`);
          }
          break;
        }
        case "exit":
        case "logout":
          push("ok", "👋  À bientôt !");
          break;
        default:
          push(
            "error",
            `zsh: command not found: ${cmd}   —   tapez 'help' pour voir la liste.`
          );
      }
    },
    [push, openWindow, history, clear]
  );

  const submit = () => {
    const value = input;
    setInput("");
    if (value.trim()) {
      setHistory((h) => [...h, value.trim()]);
    }
    setHistoryIdx(-1);
    run(value);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submit();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const idx = historyIdx === -1 ? history.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(idx);
      setInput(history[idx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx === -1) return;
      const idx = historyIdx + 1;
      if (idx >= history.length) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        setHistoryIdx(idx);
        setInput(history[idx]);
      }
    } else if (e.key === "l" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      clear();
    }
  };

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [lines]);

  const focusInput = () => inputRef.current?.focus();

  const rendered = useMemo(
    () =>
      lines.map((l) => (
        <div key={l.id} className={`terminal-line terminal-${l.kind}`}>
          {l.text}
        </div>
      )),
    [lines]
  );

  return (
    <div
      className="terminal-container"
      ref={containerRef}
      onClick={focusInput}
    >
      <div className="terminal-content">
        {rendered}
        <div className="terminal-prompt-row">
          <span className="terminal-prompt">{PROMPT}</span>
          <input
            ref={inputRef}
            className="terminal-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            autoFocus
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            aria-label="Terminal input"
          />
          <span className="terminal-cursor">█</span>
        </div>
      </div>
    </div>
  );
}
