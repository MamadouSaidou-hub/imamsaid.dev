"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWindowStore, AppId } from "@/stores/useWindowStore";
import {
  WifiIcon,
  SignalIcon,
  BatteryIcon,
  ChargingBoltIcon,
} from "@/components/icons/UIIcons";
import {
  FinderIcon,
  TerminalIcon,
  ContactsIcon,
  MailIcon,
  SafariIcon,
  ActivityMonitorIcon,
  ClassroomIcon,
  NotesIcon,
} from "@/components/icons/MacIcons";
import FinderApp from "../apps/FinderApp";
import TerminalApp from "../apps/TerminalApp";
import AboutApp from "../apps/AboutApp";
import MailApp from "../apps/MailApp";
import SafariApp from "../apps/SafariApp";
import ActivityMonitorApp from "../apps/ActivityMonitorApp";
import ClassroomApp from "../apps/ClassroomApp";
import NotesApp from "../apps/NotesApp";

interface IOSApp {
  id: AppId;
  label: string;
  icon: React.ReactNode;
  component: React.ReactNode;
}

const IOS_ICON_SIZE = 60;

const apps: IOSApp[] = [
  {
    id: "finder",
    label: "Projets",
    icon: <FinderIcon size={IOS_ICON_SIZE} />,
    component: <FinderApp />,
  },
  {
    id: "terminal",
    label: "Terminal",
    icon: <TerminalIcon size={IOS_ICON_SIZE} />,
    component: <TerminalApp />,
  },
  {
    id: "about",
    label: "À propos",
    icon: <ContactsIcon size={IOS_ICON_SIZE} />,
    component: <AboutApp />,
  },
  {
    id: "mail",
    label: "Contact",
    icon: <MailIcon size={IOS_ICON_SIZE} />,
    component: <MailApp />,
  },
  {
    id: "safari",
    label: "Liens",
    icon: <SafariIcon size={IOS_ICON_SIZE} />,
    component: <SafariApp />,
  },
  {
    id: "activity-monitor",
    label: "Compétences",
    icon: <ActivityMonitorIcon size={IOS_ICON_SIZE} />,
    component: <ActivityMonitorApp />,
  },
  {
    id: "classroom",
    label: "Enseignement",
    icon: <ClassroomIcon size={IOS_ICON_SIZE} />,
    component: <ClassroomApp />,
  },
  {
    id: "notes",
    label: "Blog",
    icon: <NotesIcon size={IOS_ICON_SIZE} />,
    component: <NotesApp />,
  },
];

export default function IOSHome() {
  const [openApp, setOpenApp] = useState<IOSApp | null>(null);
  const [time, setTime] = useState(
    new Date().toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
    })
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(
        new Date().toLocaleTimeString("fr-FR", {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="ios-screen">
      <div className="ios-wallpaper" />

      <div className="ios-status-bar">
        <span className="ios-status-time">{time}</span>
        <div className="dynamic-island" />
        <div className="ios-status-icons">
          <SignalIcon size={14} />
          <WifiIcon size={14} />
          <ChargingBoltIcon size={10} />
          <BatteryIcon size={24} />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {openApp ? (
          <motion.div
            key="app-view"
            className="ios-app-view"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div className="ios-app-header">
              <button
                className="ios-back-btn"
                onClick={() => setOpenApp(null)}
              >
                ← Accueil
              </button>
              <span className="ios-app-header-title">{openApp.label}</span>
              <div style={{ width: 60 }} />
            </div>
            <div className="ios-app-content">{openApp.component}</div>
          </motion.div>
        ) : (
          <motion.div
            key="home-view"
            className="ios-home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="ios-widget-area">
              <div className="ios-widget">
                <div className="ios-widget-title">Imam-Said</div>
                <div className="ios-widget-subtitle">
                  Senior AI/Data Engineer
                </div>
                <div className="ios-widget-detail">
                  CTO @ AfriAI Solutions · Dakar, Sénégal
                </div>
              </div>
            </div>

            <div className="ios-app-grid">
              {apps.map((app) => (
                <button
                  key={app.id}
                  className="ios-app-icon-wrapper"
                  onClick={() => setOpenApp(app)}
                >
                  <div className="ios-app-icon">{app.icon}</div>
                  <span className="ios-app-label">{app.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="ios-home-indicator" onClick={() => setOpenApp(null)} />
    </div>
  );
}
