"use client";

import { useRef, useCallback } from "react";
import { Rnd } from "react-rnd";
import { motion, AnimatePresence } from "framer-motion";
import { useWindowStore, AppId } from "@/stores/useWindowStore";

interface WindowProps {
  id: AppId;
  children: React.ReactNode;
}

export default function Window({ id, children }: WindowProps) {
  const win = useWindowStore((s) => s.windows[id]);
  const focusWindow = useWindowStore((s) => s.focusWindow);
  const closeWindow = useWindowStore((s) => s.closeWindow);
  const minimizeWindow = useWindowStore((s) => s.minimizeWindow);
  const maximizeWindow = useWindowStore((s) => s.maximizeWindow);
  const updatePosition = useWindowStore((s) => s.updatePosition);
  const updateSize = useWindowStore((s) => s.updateSize);
  const rndRef = useRef<Rnd>(null);

  const handleFocus = useCallback(() => {
    focusWindow(id);
  }, [focusWindow, id]);

  if (!win || !win.isOpen) return null;

  const position = win.isMaximized
    ? { x: 0, y: 28 }
    : win.position;

  const size = win.isMaximized
    ? { width: "100vw", height: "calc(100vh - 28px - 72px)" }
    : win.size;

  // Target of the "genie" minimize animation — the dock baseline, centered.
  const dockX =
    (typeof window !== "undefined" ? window.innerWidth / 2 : 600) -
    position.x -
    (typeof win.size.width === "number" ? win.size.width : 0) / 2;
  const dockY =
    (typeof window !== "undefined" ? window.innerHeight : 800) -
    position.y -
    40;

  const minimizedStyle = {
    opacity: 0,
    scale: 0.08,
    y: dockY,
    x: dockX,
    filter: "blur(4px)",
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={
          win.isMinimized
            ? minimizedStyle
            : { opacity: 1, scale: 1, x: 0, y: 0, filter: "blur(0px)" }
        }
        exit={{ opacity: 0, scale: 0.92 }}
        transition={{
          duration: win.isMinimized ? 0.45 : 0.22,
          ease: win.isMinimized ? [0.4, 0, 0.2, 1] : "easeOut",
        }}
        style={{
          position: "absolute",
          zIndex: win.zIndex,
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: win.isMinimized ? "none" : "none",
        }}
      >
        <Rnd
          ref={rndRef}
          position={position}
          size={size}
          minWidth={400}
          minHeight={300}
          bounds="parent"
          dragHandleClassName="window-drag-handle"
          disableDragging={win.isMaximized}
          enableResizing={!win.isMaximized}
          onDragStart={handleFocus}
          onDragStop={(_e, d) => {
            updatePosition(id, d.x, d.y);
          }}
          onResizeStop={(_e, _dir, ref, _delta, pos) => {
            updateSize(
              id,
              parseInt(ref.style.width),
              parseInt(ref.style.height)
            );
            updatePosition(id, pos.x, pos.y);
          }}
          style={{ pointerEvents: "auto" }}
        >
          <div
            className="window"
            onMouseDown={handleFocus}
            style={{ width: "100%", height: "100%" }}
          >
            {/* Title bar */}
            <div className="window-toolbar window-drag-handle">
              <div className="traffic-lights">
                <button
                  className="traffic-light traffic-light-close"
                  onClick={(e) => {
                    e.stopPropagation();
                    closeWindow(id);
                  }}
                  aria-label="Close"
                />
                <button
                  className="traffic-light traffic-light-minimize"
                  onClick={(e) => {
                    e.stopPropagation();
                    minimizeWindow(id);
                  }}
                  aria-label="Minimize"
                />
                <button
                  className="traffic-light traffic-light-maximize"
                  onClick={(e) => {
                    e.stopPropagation();
                    maximizeWindow(id);
                  }}
                  aria-label="Maximize"
                />
              </div>
              <span className="window-title">{win.title}</span>
              <div style={{ width: 52 }} />
            </div>

            {/* Content */}
            <div className="window-content">{children}</div>
          </div>
        </Rnd>
      </motion.div>
    </AnimatePresence>
  );
}
