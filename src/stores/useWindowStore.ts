import { create } from "zustand";

export type AppId =
  | "finder"
  | "terminal"
  | "about"
  | "mail"
  | "safari"
  | "activity-monitor"
  | "classroom"
  | "notes";

export interface WindowState {
  id: AppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
}

interface WindowStore {
  windows: Record<AppId, WindowState>;
  topZIndex: number;
  activeWindow: AppId | null;

  openWindow: (id: AppId) => void;
  closeWindow: (id: AppId) => void;
  minimizeWindow: (id: AppId) => void;
  maximizeWindow: (id: AppId) => void;
  focusWindow: (id: AppId) => void;
  updatePosition: (id: AppId, x: number, y: number) => void;
  updateSize: (id: AppId, width: number, height: number) => void;
}

/** Clamp a window's size + position so it always fits inside the viewport. */
function fitToViewport(w: WindowState): WindowState {
  if (typeof window === "undefined") return w;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  // Reserve 28px top (menu bar) and 80px bottom (dock).
  const maxW = Math.max(320, vw - 20);
  const maxH = Math.max(280, vh - 28 - 80 - 20);
  const width = Math.min(w.size.width, maxW);
  const height = Math.min(w.size.height, maxH);
  const x = Math.max(0, Math.min(w.position.x, vw - width - 10));
  const y = Math.max(28, Math.min(w.position.y, vh - height - 90));
  return { ...w, size: { width, height }, position: { x, y } };
}

const defaultWindows: Record<AppId, WindowState> = {
  finder: {
    id: "finder",
    title: "Projects",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 1,
    position: { x: 120, y: 60 },
    size: { width: 780, height: 500 },
  },
  terminal: {
    id: "terminal",
    title: "Terminal",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 1,
    position: { x: 200, y: 100 },
    size: { width: 640, height: 420 },
  },
  about: {
    id: "about",
    title: "About — Mamadou Saidou Diallo",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 1,
    position: { x: 180, y: 80 },
    size: { width: 700, height: 480 },
  },
  mail: {
    id: "mail",
    title: "Contact",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 1,
    position: { x: 220, y: 90 },
    size: { width: 640, height: 460 },
  },
  safari: {
    id: "safari",
    title: "Safari",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 1,
    position: { x: 160, y: 70 },
    size: { width: 720, height: 500 },
  },
  "activity-monitor": {
    id: "activity-monitor",
    title: "Activity Monitor",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 1,
    position: { x: 240, y: 110 },
    size: { width: 680, height: 460 },
  },
  classroom: {
    id: "classroom",
    title: "Classroom",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 1,
    position: { x: 200, y: 85 },
    size: { width: 660, height: 480 },
  },
  notes: {
    id: "notes",
    title: "Notes",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 1,
    position: { x: 260, y: 95 },
    size: { width: 580, height: 440 },
  },
};

export const useWindowStore = create<WindowStore>((set) => ({
  windows: { ...defaultWindows },
  topZIndex: 1,
  activeWindow: null,

  openWindow: (id) =>
    set((state) => {
      const newZ = state.topZIndex + 1;
      const fitted = fitToViewport({
        ...state.windows[id],
        isOpen: true,
        isMinimized: false,
        zIndex: newZ,
      });
      return {
        windows: { ...state.windows, [id]: fitted },
        topZIndex: newZ,
        activeWindow: id,
      };
    }),

  closeWindow: (id) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: { ...state.windows[id], isOpen: false, isMaximized: false },
      },
      activeWindow: state.activeWindow === id ? null : state.activeWindow,
    })),

  minimizeWindow: (id) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: { ...state.windows[id], isMinimized: true },
      },
      activeWindow: state.activeWindow === id ? null : state.activeWindow,
    })),

  maximizeWindow: (id) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          isMaximized: !state.windows[id].isMaximized,
        },
      },
    })),

  focusWindow: (id) =>
    set((state) => {
      const newZ = state.topZIndex + 1;
      return {
        windows: {
          ...state.windows,
          [id]: { ...state.windows[id], zIndex: newZ },
        },
        topZIndex: newZ,
        activeWindow: id,
      };
    }),

  updatePosition: (id, x, y) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: { ...state.windows[id], position: { x, y } },
      },
    })),

  updateSize: (id, width, height) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: { ...state.windows[id], size: { width, height } },
      },
    })),
}));
