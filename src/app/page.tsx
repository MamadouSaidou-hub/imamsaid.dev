"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useIsMobile } from "@/hooks/useIsMobile";
import BootScreen from "@/components/shared/BootScreen";
import LoginScreen from "@/components/shared/LoginScreen";
import Desktop from "@/components/desktop/Desktop";
import IOSHome from "@/components/mobile/IOSHome";

type Stage = "boot" | "login" | "session";

export default function Home() {
  const [stage, setStage] = useState<Stage>("boot");
  const isMobile = useIsMobile();

  const handleBootComplete = useCallback(() => setStage("login"), []);
  const handleUnlock = useCallback(() => setStage("session"), []);

  // Listen for menu-bar "lock" events from inside the session.
  useEffect(() => {
    const onLock = () => setStage("login");
    window.addEventListener("portfolio:lock", onLock);
    return () => window.removeEventListener("portfolio:lock", onLock);
  }, []);

  return (
    <main className="os-container">
      <AnimatePresence mode="wait">
        {stage === "boot" && (
          <BootScreen key="boot" onComplete={handleBootComplete} />
        )}
        {stage === "login" && (
          <LoginScreen key="login" onUnlock={handleUnlock} />
        )}
        {stage === "session" &&
          (isMobile ? <IOSHome key="ios" /> : <Desktop key="desktop" />)}
      </AnimatePresence>
    </main>
  );
}
