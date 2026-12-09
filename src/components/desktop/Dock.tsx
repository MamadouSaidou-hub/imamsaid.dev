"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWindowStore, AppId } from "@/stores/useWindowStore";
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

interface DockItem {
  id: AppId;
  label: string;
  icon: React.ReactNode;
}

const ICON_SIZE = 48;

const dockItems: DockItem[] = [
  { id: "finder", label: "Projets", icon: <FinderIcon size={ICON_SIZE} /> },
  { id: "terminal", label: "Terminal", icon: <TerminalIcon size={ICON_SIZE} /> },
  { id: "about", label: "À propos", icon: <ContactsIcon size={ICON_SIZE} /> },
  { id: "mail", label: "Contact", icon: <MailIcon size={ICON_SIZE} /> },
];

const dockItemsRight: DockItem[] = [
  {
    id: "classroom",
    label: "Enseignement",
    icon: <ClassroomIcon size={ICON_SIZE} />,
  },
  {
    id: "activity-monitor",
    label: "Compétences",
    icon: <ActivityMonitorIcon size={ICON_SIZE} />,
  },
  { id: "safari", label: "Liens", icon: <SafariIcon size={ICON_SIZE} /> },
  { id: "notes", label: "Blog", icon: <NotesIcon size={ICON_SIZE} /> },
];

export default function Dock() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [bouncingId, setBouncingId] = useState<string | null>(null);
  const openWindow = useWindowStore((s) => s.openWindow);
  const windows = useWindowStore((s) => s.windows);

  const handleClick = (id: AppId) => {
    setBouncingId(id);
    setTimeout(() => setBouncingId(null), 600);
    openWindow(id);
  };

  const renderIcon = (item: DockItem) => {
    const isOpen = windows[item.id]?.isOpen;
    const isBouncing = bouncingId === item.id;

    return (
      <div
        key={item.id}
        className="relative flex flex-col items-center"
        onMouseEnter={() => setHoveredId(item.id)}
        onMouseLeave={() => setHoveredId(null)}
      >
        <AnimatePresence>
          {hoveredId === item.id && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.12 }}
              className="dock-tooltip"
            >
              {item.label}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          className="dock-icon"
          onClick={() => handleClick(item.id)}
          animate={
            isBouncing
              ? {
                  y: [0, -24, -4, -12, -2, 0],
                  transition: { duration: 0.6 },
                }
              : {}
          }
          whileHover={{ y: -8, scale: 1.3 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          {item.icon}
        </motion.div>

        {isOpen && <div className="dock-dot" />}
      </div>
    );
  };

  return (
    <motion.div
      className="dock-container"
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 25 }}
    >
      {dockItems.map(renderIcon)}
      <div className="dock-separator" />
      {dockItemsRight.map(renderIcon)}
    </motion.div>
  );
}
