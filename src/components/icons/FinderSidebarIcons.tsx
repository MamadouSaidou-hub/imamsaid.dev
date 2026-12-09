// Small tinted SF-Symbols-style icons for the Finder sidebar.
// Each is 16×16 at default size, line-based with a baked-in brand color.

import React from "react";

type Props = { size?: number };

function stroke(color: string, size: number, children: React.ReactNode) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke={color}
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
    >
      {children}
    </svg>
  );
}

/** Folder — "Tous les projets" (Finder blue) */
export function AllProjectsIcon({ size = 16 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2 4a1 1 0 0 1 1-1h3l1.2 1.3H13a1 1 0 0 1 1 1V12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4z"
        fill="#5ac8fa"
      />
      <path
        d="M2 6.5h12V12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6.5z"
        fill="#0a84ff"
      />
    </svg>
  );
}

/** Chip with nodes — "IA / ML" (purple) */
export function AiIcon({ size = 16 }: Props) {
  return stroke(
    "#bf5af2",
    size,
    <>
      <rect x="4" y="4" width="8" height="8" rx="1.2" />
      <rect x="6.2" y="6.2" width="3.6" height="3.6" rx="0.6" fill="#bf5af2" stroke="none" />
      {/* Pins */}
      <path d="M8 2.2V4M8 12v1.8M2.2 8H4M12 8h1.8M5 2.4V4M11 2.4V4M5 12v1.6M11 12v1.6M2.4 5H4M2.4 11H4M12 5h1.6M12 11h1.6" />
    </>
  );
}

/** Globe — "Web Apps" (teal) */
export function WebIcon({ size = 16 }: Props) {
  return stroke(
    "#30d158",
    size,
    <>
      <circle cx="8" cy="8" r="5.5" />
      <path d="M2.5 8h11" />
      <path d="M8 2.5c1.8 1.9 1.8 9.1 0 11" />
      <path d="M8 2.5c-1.8 1.9-1.8 9.1 0 11" />
    </>
  );
}

/** Cylinder (database) — "Data / Big Data" (orange) */
export function DataIcon({ size = 16 }: Props) {
  return stroke(
    "#ff9f0a",
    size,
    <>
      <ellipse cx="8" cy="3.5" rx="4.5" ry="1.5" />
      <path d="M3.5 3.5V8c0 .8 2 1.5 4.5 1.5S12.5 8.8 12.5 8V3.5" />
      <path d="M3.5 8v4.5c0 .8 2 1.5 4.5 1.5s4.5-.7 4.5-1.5V8" />
    </>
  );
}

/** Phone — "Mobile" (pink) */
export function MobileIcon({ size = 16 }: Props) {
  return stroke(
    "#ff375f",
    size,
    <>
      <rect x="4.5" y="1.8" width="7" height="12.4" rx="1.4" />
      <path d="M7.2 12.4h1.6" />
    </>
  );
}

/** Sensor dot — "IoT" (sky blue) */
export function IotIcon({ size = 16 }: Props) {
  return stroke(
    "#64d2ff",
    size,
    <>
      <circle cx="8" cy="8" r="1.4" fill="#64d2ff" stroke="none" />
      <path d="M5.7 10.3a3.2 3.2 0 0 1 0-4.6" />
      <path d="M10.3 5.7a3.2 3.2 0 0 1 0 4.6" />
      <path d="M3.9 12.1a5.8 5.8 0 0 1 0-8.2" />
      <path d="M12.1 3.9a5.8 5.8 0 0 1 0 8.2" />
    </>
  );
}
