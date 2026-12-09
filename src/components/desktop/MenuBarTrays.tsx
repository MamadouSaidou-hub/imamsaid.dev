"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  WifiIcon,
  BatteryIcon,
  LockIcon,
  BluetoothIcon,
  AirDropIcon,
  MoonIcon,
  SunIcon,
  SpeakerIcon,
  CalendarIcon,
  BoltIcon,
} from "@/components/icons/UIIcons";

/* ----------------------------------------------------------- Shared tray shell */

function Tray({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      className="tray-panel"
      initial={{ opacity: 0, y: -6, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.98 }}
      transition={{ duration: 0.12, ease: "easeOut" }}
      onClick={(e) => e.stopPropagation()}
    >
      {children}
    </motion.div>
  );
}

/* ----------------------------------------------------------- Wi-Fi */

export function WifiTray() {
  const [on, setOn] = useState(true);
  const networks = [
    { name: "AfriAI-Office", strength: 4, locked: true, active: true },
    { name: "Dakar-FreeWifi", strength: 3, locked: false },
    { name: "Orange-Senegal_4G", strength: 2, locked: true },
    { name: "DIT-Student", strength: 2, locked: true },
  ];
  return (
    <Tray>
      <div className="tray-section">
        <div className="tray-header">
          <span className="tray-title">Wi-Fi</span>
          <button
            type="button"
            className={`tray-toggle ${on ? "on" : ""}`}
            onClick={() => setOn((v) => !v)}
            aria-label="Activer / désactiver le Wi-Fi"
          >
            <span className="tray-toggle-knob" />
          </button>
        </div>
      </div>
      {on && (
        <div className="tray-section">
          <div className="tray-caption">Réseaux connus</div>
          {networks.map((n) => (
            <div
              key={n.name}
              className={`tray-row ${n.active ? "tray-row-active" : ""}`}
            >
              <span className="tray-row-main">
                {n.active && <span className="tray-check">✓</span>}
                <WifiIcon size={12} />
                <span>{n.name}</span>
              </span>
              {n.locked && (
                <span className="tray-row-sub" aria-label="protégé">
                  <LockIcon size={12} />
                </span>
              )}
            </div>
          ))}
        </div>
      )}
      <div className="tray-footer">Préférences Wi-Fi…</div>
    </Tray>
  );
}

/* ----------------------------------------------------------- Battery */

export function BatteryTray() {
  return (
    <Tray>
      <div className="tray-section">
        <div className="tray-header">
          <span className="tray-title">Batterie</span>
          <span className="tray-badge">100 %</span>
        </div>
        <div className="tray-caption">Alimentation : Secteur branché</div>
      </div>
      <div className="tray-section">
        <div className="tray-row">
          <span className="tray-row-main">
            <BatteryIcon size={22} />
            <span>État : <b>Normal</b></span>
          </span>
        </div>
        <div className="tray-row">
          <span className="tray-row-main">
            <BoltIcon size={12} />
            <span>Charge rapide activée</span>
          </span>
        </div>
      </div>
      <div className="tray-footer">Préférences Batterie…</div>
    </Tray>
  );
}

/* ----------------------------------------------------------- Control Center */

function Tile({
  label,
  icon,
  active,
  onToggle,
}: {
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  onToggle?: () => void;
}) {
  return (
    <button
      type="button"
      className={`tile ${active ? "tile-active" : ""}`}
      onClick={onToggle}
    >
      <span className="tile-icon">{icon}</span>
      <span className="tile-label">{label}</span>
    </button>
  );
}

export function ControlCenterTray() {
  const [wifi, setWifi] = useState(true);
  const [bluetooth, setBluetooth] = useState(true);
  const [airdrop, setAirdrop] = useState(false);
  const [focus, setFocus] = useState(false);
  const [brightness, setBrightness] = useState(82);
  const [volume, setVolume] = useState(55);

  return (
    <Tray>
      <div className="control-grid">
        <Tile
          label="Wi-Fi"
          icon={<WifiIcon size={14} />}
          active={wifi}
          onToggle={() => setWifi((v) => !v)}
        />
        <Tile
          label="Bluetooth"
          icon={<BluetoothIcon size={14} />}
          active={bluetooth}
          onToggle={() => setBluetooth((v) => !v)}
        />
        <Tile
          label="AirDrop"
          icon={<AirDropIcon size={14} />}
          active={airdrop}
          onToggle={() => setAirdrop((v) => !v)}
        />
        <Tile
          label="Concentration"
          icon={<MoonIcon size={14} />}
          active={focus}
          onToggle={() => setFocus((v) => !v)}
        />
      </div>

      <div className="tray-section">
        <div className="slider-row">
          <span className="slider-icon"><SunIcon size={14} /></span>
          <div className="slider-wrap">
            <div
              className="slider-fill"
              style={{ width: `${brightness}%` }}
            />
            <input
              type="range"
              min={0}
              max={100}
              value={brightness}
              onChange={(e) => setBrightness(+e.target.value)}
              className="slider-input"
              aria-label="Luminosité"
            />
          </div>
        </div>
        <div className="slider-row">
          <span className="slider-icon"><SpeakerIcon size={14} /></span>
          <div className="slider-wrap">
            <div className="slider-fill" style={{ width: `${volume}%` }} />
            <input
              type="range"
              min={0}
              max={100}
              value={volume}
              onChange={(e) => setVolume(+e.target.value)}
              className="slider-input"
              aria-label="Volume"
            />
          </div>
        </div>
      </div>
    </Tray>
  );
}

/* ----------------------------------------------------------- Date / Clock */

export function DateTray() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const today = now.getDate();

  // Build month grid (Mon-first week like fr-FR).
  const firstDow = (new Date(year, month, 1).getDay() + 6) % 7; // 0 = Monday
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDow; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  const monthLabel = now.toLocaleDateString("fr-FR", {
    month: "long",
    year: "numeric",
  });

  return (
    <Tray>
      <div className="calendar">
        <div className="calendar-head">
          <span className="calendar-month">{monthLabel}</span>
        </div>
        <div className="calendar-dow">
          {["L", "M", "M", "J", "V", "S", "D"].map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>
        <div className="calendar-grid">
          {cells.map((d, i) => (
            <span
              key={i}
              className={`calendar-cell ${d === today ? "today" : ""} ${d == null ? "empty" : ""}`}
            >
              {d ?? ""}
            </span>
          ))}
        </div>
      </div>

      <div className="tray-section">
        <div className="tray-caption">Prochain rendez-vous</div>
        <div className="tray-row">
          <span className="tray-row-main">
            <CalendarIcon size={14} />
            <span>Disponible pour une mission — écris-moi !</span>
          </span>
        </div>
      </div>
    </Tray>
  );
}
