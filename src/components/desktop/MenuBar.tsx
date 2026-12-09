"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useWindowStore, AppId } from "@/stores/useWindowStore";
import {
  WifiIcon,
  BatteryIcon,
  SpotlightIcon,
  ControlCenterIcon,
} from "@/components/icons/UIIcons";
import AboutMacModal from "./AboutMacModal";
import {
  WifiTray,
  BatteryTray,
  ControlCenterTray,
  DateTray,
} from "./MenuBarTrays";

type MenuId = "apple" | "file" | "edit" | "view" | "go" | "help";
type TrayId = "wifi" | "battery" | "control" | "date";

interface MenuItem {
  label: string;
  shortcut?: string;
  onSelect?: () => void;
  separator?: boolean;
  disabled?: boolean;
}

export default function MenuBar() {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [openTray, setOpenTray] = useState<TrayId | null>(null);
  const [aboutMacOpen, setAboutMacOpen] = useState(false);
  const activeWindow = useWindowStore((s) => s.activeWindow);
  const windows = useWindowStore((s) => s.windows);
  const openWindow = useWindowStore((s) => s.openWindow);
  const closeWindow = useWindowStore((s) => s.closeWindow);
  const minimizeWindow = useWindowStore((s) => s.minimizeWindow);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("fr-FR", {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
      setDate(
        now.toLocaleDateString("fr-FR", {
          weekday: "short",
          day: "numeric",
          month: "short",
        })
      );
    };
    update();
    const interval = setInterval(update, 30000);
    return () => clearInterval(interval);
  }, []);

  // Close menus/trays on outside click or Esc.
  useEffect(() => {
    if (!openMenu && !openTray) return;
    const onClick = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setOpenMenu(null);
        setOpenTray(null);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setOpenTray(null);
      }
    };
    window.addEventListener("mousedown", onClick);
    window.addEventListener("keydown", onEsc);
    return () => {
      window.removeEventListener("mousedown", onClick);
      window.removeEventListener("keydown", onEsc);
    };
  }, [openMenu, openTray]);

  const openSpotlight = () => {
    window.dispatchEvent(
      new KeyboardEvent("keydown", {
        code: "Space",
        key: " ",
        metaKey: true,
        ctrlKey: true,
        bubbles: true,
      })
    );
  };

  const lockSession = () => {
    window.dispatchEvent(new CustomEvent("portfolio:lock"));
  };

  const openApp = (id: AppId) => openWindow(id);

  const activeTitle = activeWindow
    ? windows[activeWindow]?.title.split("—")[0].trim()
    : "Finder";

  const menus = useMemo<Record<MenuId, { label: string; items: MenuItem[] }>>(
    () => ({
      apple: {
        label: "",
        items: [
          {
            label: "À propos de ce Mac",
            onSelect: () => setAboutMacOpen(true),
          },
          { label: "", separator: true },
          {
            label: "Préférences Système…",
            disabled: true,
          },
          {
            label: "App Store…",
            disabled: true,
          },
          { label: "", separator: true },
          {
            label: "Spotlight",
            shortcut: "⌘ ␣",
            onSelect: openSpotlight,
          },
          { label: "", separator: true },
          {
            label: "Verrouiller l'écran",
            shortcut: "⌃⌘Q",
            onSelect: lockSession,
          },
          {
            label: "Déconnexion de Imam-Said…",
            onSelect: lockSession,
          },
        ],
      },
      file: {
        label: "Fichier",
        items: [
          {
            label: "Nouveau message",
            shortcut: "⌘N",
            onSelect: () => openApp("mail"),
          },
          {
            label: "Nouvelle fenêtre Finder",
            shortcut: "⌘⇧N",
            onSelect: () => openApp("finder"),
          },
          { label: "", separator: true },
          {
            label: "Fermer la fenêtre",
            shortcut: "⌘W",
            disabled: !activeWindow,
            onSelect: () => activeWindow && closeWindow(activeWindow),
          },
          {
            label: "Réduire",
            shortcut: "⌘M",
            disabled: !activeWindow,
            onSelect: () => activeWindow && minimizeWindow(activeWindow),
          },
        ],
      },
      edit: {
        label: "Édition",
        items: [
          { label: "Annuler", shortcut: "⌘Z", disabled: true },
          { label: "Rétablir", shortcut: "⌘⇧Z", disabled: true },
          { label: "", separator: true },
          { label: "Couper", shortcut: "⌘X", disabled: true },
          { label: "Copier", shortcut: "⌘C", disabled: true },
          { label: "Coller", shortcut: "⌘V", disabled: true },
          { label: "", separator: true },
          {
            label: "Rechercher…",
            shortcut: "⌘F",
            onSelect: openSpotlight,
          },
        ],
      },
      view: {
        label: "Présentation",
        items: [
          {
            label: "Afficher Spotlight",
            shortcut: "⌘ ␣",
            onSelect: openSpotlight,
          },
          {
            label: "Centre de contrôle",
            disabled: true,
          },
          { label: "", separator: true },
          { label: "Plein écran", shortcut: "⌃⌘F", disabled: true },
        ],
      },
      go: {
        label: "Aller",
        items: [
          { label: "Projets", shortcut: "⌘1", onSelect: () => openApp("finder") },
          { label: "Terminal", shortcut: "⌘2", onSelect: () => openApp("terminal") },
          { label: "À propos", shortcut: "⌘3", onSelect: () => openApp("about") },
          { label: "Contact", shortcut: "⌘4", onSelect: () => openApp("mail") },
          { label: "Liens", shortcut: "⌘5", onSelect: () => openApp("safari") },
          {
            label: "Compétences",
            shortcut: "⌘6",
            onSelect: () => openApp("activity-monitor"),
          },
          {
            label: "Enseignement",
            shortcut: "⌘7",
            onSelect: () => openApp("classroom"),
          },
          { label: "Blog", shortcut: "⌘8", onSelect: () => openApp("notes") },
        ],
      },
      help: {
        label: "Aide",
        items: [
          {
            label: "Ouvrir Spotlight",
            shortcut: "⌘ ␣",
            onSelect: openSpotlight,
          },
          {
            label: "Me contacter par mail",
            onSelect: () => openApp("mail"),
          },
          { label: "", separator: true },
          {
            label: "GitHub",
            onSelect: () =>
              window.open("https://github.com/imamsaid", "_blank"),
          },
          {
            label: "LinkedIn",
            onSelect: () =>
              window.open(
                "https://www.linkedin.com/in/imamsaid-diallo/",
                "_blank"
              ),
          },
          {
            label: "AfriAI Solutions",
            onSelect: () =>
              window.open("https://afriaisolutions.com", "_blank"),
          },
        ],
      },
    }),
    [activeWindow, closeWindow, minimizeWindow, openWindow] // eslint-disable-line react-hooks/exhaustive-deps
  );

  // Global keyboard shortcuts.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey;
      if (!mod) return;

      // ⌃⌘Q → lock
      if (e.ctrlKey && e.metaKey && e.key.toLowerCase() === "q") {
        e.preventDefault();
        lockSession();
        return;
      }
      // ⌘W close active
      if (mod && e.key.toLowerCase() === "w" && activeWindow) {
        e.preventDefault();
        closeWindow(activeWindow);
        return;
      }
      // ⌘M minimize active
      if (mod && e.key.toLowerCase() === "m" && activeWindow) {
        e.preventDefault();
        minimizeWindow(activeWindow);
        return;
      }
      // ⌘1..8 → go
      if (mod && /^[1-8]$/.test(e.key)) {
        e.preventDefault();
        const map: Record<string, AppId> = {
          "1": "finder",
          "2": "terminal",
          "3": "about",
          "4": "mail",
          "5": "safari",
          "6": "activity-monitor",
          "7": "classroom",
          "8": "notes",
        };
        openApp(map[e.key]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeWindow, closeWindow, minimizeWindow, openWindow]); // eslint-disable-line react-hooks/exhaustive-deps

  const renderDropdown = (id: MenuId) => {
    const m = menus[id];
    return (
      <AnimatePresence>
        {openMenu === id && (
          <motion.div
            className="menu-dropdown"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.1 }}
          >
            {m.items.map((it, i) =>
              it.separator ? (
                <div key={i} className="menu-sep" />
              ) : (
                <button
                  key={i}
                  type="button"
                  className={`menu-dropdown-item ${it.disabled ? "disabled" : ""}`}
                  disabled={it.disabled}
                  onClick={() => {
                    if (!it.disabled && it.onSelect) it.onSelect();
                    setOpenMenu(null);
                  }}
                >
                  <span>{it.label}</span>
                  {it.shortcut && (
                    <span className="menu-dropdown-shortcut">{it.shortcut}</span>
                  )}
                </button>
              )
            )}
          </motion.div>
        )}
      </AnimatePresence>
    );
  };

  const buttonClass = (id: MenuId) =>
    `menu-bar-btn ${openMenu === id ? "active" : ""}`;

  const toggle = (id: MenuId) => {
    setOpenTray(null);
    setOpenMenu((cur) => (cur === id ? null : id));
  };

  // Hover-to-switch when a menu is already open.
  const hover = (id: MenuId) => {
    if (openMenu && openMenu !== id) setOpenMenu(id);
  };

  const toggleTray = (id: TrayId) => {
    setOpenMenu(null);
    setOpenTray((cur) => (cur === id ? null : id));
  };
  const hoverTray = (id: TrayId) => {
    if (openTray && openTray !== id) setOpenTray(id);
  };

  return (
    <>
      <div className="menu-bar" ref={containerRef}>
        <div className="menu-bar-left">
          <div className="menu-bar-item-wrapper">
            <button
              type="button"
              className={buttonClass("apple")}
              onClick={() => toggle("apple")}
              onMouseEnter={() => hover("apple")}
              aria-label="Menu Pomme"
            >
              <svg
                width="14"
                height="17"
                viewBox="0 0 14 17"
                fill="currentColor"
                className="text-white opacity-90"
              >
                <path d="M13.1 12.5c-.3.7-.6 1.3-1.1 1.9-.6.8-1.1 1.4-1.6 1.7-.6.4-1.3.7-2 .7-.5 0-1.1-.1-1.8-.4-.7-.3-1.3-.4-1.8-.4s-1.1.1-1.8.4c-.7.3-1.2.4-1.6.4C.6 16.9 0 16.5 0 16.5c-.5-.5-1-1.2-1.5-2C-2.1 13.4-2.5 12.3-2.5 11.3c0-1.2.3-2.2.9-2.9.5-.6 1-1.1 1.7-1.4.6-.3 1.3-.5 2-.5.5 0 1.2.2 2 .5.8.3 1.3.5 1.5.5.2 0 .7-.2 1.7-.6.9-.3 1.6-.5 2.2-.4 1.6.1 2.9.8 3.6 2.1-1.5.9-2.2 2.1-2.1 3.7 0 1.2.4 2.2 1.3 3 .4.4.8.7 1.3.9l-.4 1.3zM9.5.4c0 .9-.3 1.8-1 2.6-.8.9-1.8 1.5-2.8 1.4 0-.1 0-.2 0-.4 0-.9.4-1.8 1-2.5.3-.4.8-.7 1.3-1C8.5.2 9 .1 9.5 0c0 .1 0 .3 0 .4z" transform="translate(2.5 0)" />
              </svg>
            </button>
            {renderDropdown("apple")}
          </div>

          <span className="menu-bar-app-name">{activeTitle}</span>

          {(["file", "edit", "view", "go", "help"] as MenuId[]).map((id) => (
            <div key={id} className="menu-bar-item-wrapper">
              <button
                type="button"
                className={buttonClass(id)}
                onClick={() => toggle(id)}
                onMouseEnter={() => hover(id)}
              >
                {menus[id].label}
              </button>
              {renderDropdown(id)}
            </div>
          ))}
        </div>

        <div className="menu-bar-right">
          <div className="menu-bar-item-wrapper tray-wrapper">
            <button
              type="button"
              className={`menu-bar-tray-btn ${openTray === "battery" ? "active" : ""}`}
              onClick={() => toggleTray("battery")}
              onMouseEnter={() => hoverTray("battery")}
              aria-label="Batterie"
            >
              <BatteryIcon size={22} />
            </button>
            <AnimatePresence>
              {openTray === "battery" && <BatteryTray />}
            </AnimatePresence>
          </div>

          <div className="menu-bar-item-wrapper tray-wrapper">
            <button
              type="button"
              className={`menu-bar-tray-btn ${openTray === "wifi" ? "active" : ""}`}
              onClick={() => toggleTray("wifi")}
              onMouseEnter={() => hoverTray("wifi")}
              aria-label="Wi-Fi"
            >
              <WifiIcon size={14} />
            </button>
            <AnimatePresence>
              {openTray === "wifi" && <WifiTray />}
            </AnimatePresence>
          </div>

          <button
            type="button"
            className="menu-bar-spotlight"
            aria-label="Spotlight"
            title="Spotlight — ⌘ + Espace"
            onClick={openSpotlight}
          >
            <SpotlightIcon size={14} />
          </button>

          <div className="menu-bar-item-wrapper tray-wrapper">
            <button
              type="button"
              className={`menu-bar-tray-btn ${openTray === "control" ? "active" : ""}`}
              onClick={() => toggleTray("control")}
              onMouseEnter={() => hoverTray("control")}
              aria-label="Centre de contrôle"
            >
              <ControlCenterIcon size={14} />
            </button>
            <AnimatePresence>
              {openTray === "control" && <ControlCenterTray />}
            </AnimatePresence>
          </div>

          <div className="menu-bar-item-wrapper tray-wrapper">
            <button
              type="button"
              className={`menu-bar-clock-btn ${openTray === "date" ? "active" : ""}`}
              onClick={() => toggleTray("date")}
              onMouseEnter={() => hoverTray("date")}
              aria-label="Horloge et calendrier"
            >
              <span className="menu-bar-date">{date}</span>
              <span className="menu-bar-time">{time}</span>
            </button>
            <AnimatePresence>
              {openTray === "date" && <DateTray />}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {aboutMacOpen && (
          <AboutMacModal onClose={() => setAboutMacOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
