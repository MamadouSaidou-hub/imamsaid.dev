"use client";

import MenuBar from "./MenuBar";
import Dock from "./Dock";
import Window from "./Window";
import Spotlight from "./Spotlight";
import FinderApp from "../apps/FinderApp";
import TerminalApp from "../apps/TerminalApp";
import AboutApp from "../apps/AboutApp";
import MailApp from "../apps/MailApp";
import SafariApp from "../apps/SafariApp";
import ActivityMonitorApp from "../apps/ActivityMonitorApp";
import ClassroomApp from "../apps/ClassroomApp";
import NotesApp from "../apps/NotesApp";

export default function Desktop() {
  return (
    <div className="desktop">
      {/* Wallpaper */}
      <div className="wallpaper" />

      {/* Menu bar */}
      <MenuBar />

      {/* Windows */}
      <div className="windows-area">
        <Window id="finder">
          <FinderApp />
        </Window>
        <Window id="terminal">
          <TerminalApp />
        </Window>
        <Window id="about">
          <AboutApp />
        </Window>
        <Window id="mail">
          <MailApp />
        </Window>
        <Window id="safari">
          <SafariApp />
        </Window>
        <Window id="activity-monitor">
          <ActivityMonitorApp />
        </Window>
        <Window id="classroom">
          <ClassroomApp />
        </Window>
        <Window id="notes">
          <NotesApp />
        </Window>
      </div>

      {/* Dock */}
      <Dock />

      {/* Spotlight overlay — ⌘ + Space */}
      <Spotlight />
    </div>
  );
}
