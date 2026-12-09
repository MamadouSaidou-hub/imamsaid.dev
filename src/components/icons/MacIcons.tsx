// Apple-style app icons as self-contained SVG tiles.
// Each icon renders the full rounded-square background + artwork,
// so no extra gradient wrapper is needed in the Dock / iOS grid.

import React from "react";

type IconProps = {
  size?: number;
};

const RADIUS_RATIO = 0.225; // ~22% — iOS squircle feel

function Tile({
  size = 60,
  gradientId,
  stops,
  children,
}: {
  size?: number;
  gradientId: string;
  stops: { offset: string; color: string }[];
  children: React.ReactNode;
}) {
  const r = size * RADIUS_RATIO;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          {stops.map((s, i) => (
            <stop key={i} offset={s.offset} stopColor={s.color} />
          ))}
        </linearGradient>
      </defs>
      <rect
        width="60"
        height="60"
        rx={(r * 60) / size}
        ry={(r * 60) / size}
        fill={`url(#${gradientId})`}
      />
      {children}
    </svg>
  );
}

export function FinderIcon({ size = 60 }: IconProps) {
  return (
    <Tile
      size={size}
      gradientId="finder-bg"
      stops={[
        { offset: "0%", color: "#8ecbff" },
        { offset: "100%", color: "#2b8ef5" },
      ]}
    >
      {/* Finder two-tone smiley face */}
      <g transform="translate(14 12)">
        {/* Left half (dark blue) */}
        <path
          d="M8 2 C4 2 2 5 2 9 L2 25 C2 29 4 32 8 32 L16 32 L16 2 Z"
          fill="#1f4e8c"
        />
        {/* Right half (white) */}
        <path
          d="M24 2 C28 2 30 5 30 9 L30 25 C30 29 28 32 24 32 L16 32 L16 2 Z"
          fill="#ffffff"
        />
        {/* Eyes */}
        <rect x="9" y="10" width="2.2" height="7" rx="1.1" fill="#ffffff" />
        <rect x="20.8" y="10" width="2.2" height="7" rx="1.1" fill="#1f4e8c" />
        {/* Smile */}
        <path
          d="M8 22 Q16 28 24 22"
          stroke="#1f4e8c"
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
        />
      </g>
    </Tile>
  );
}

export function TerminalIcon({ size = 60 }: IconProps) {
  return (
    <Tile
      size={size}
      gradientId="terminal-bg"
      stops={[
        { offset: "0%", color: "#2a2a2a" },
        { offset: "100%", color: "#0a0a0a" },
      ]}
    >
      {/* Inner screen */}
      <rect x="8" y="12" width="44" height="36" rx="3" fill="#0d0d0d" />
      {/* Prompt */}
      <text
        x="14"
        y="34"
        fontFamily="ui-monospace, SF Mono, Menlo, monospace"
        fontSize="14"
        fontWeight="600"
        fill="#4ade80"
      >
        &gt;_
      </text>
    </Tile>
  );
}

export function MailIcon({ size = 60 }: IconProps) {
  return (
    <Tile
      size={size}
      gradientId="mail-bg"
      stops={[
        { offset: "0%", color: "#5bc0ff" },
        { offset: "100%", color: "#0a84ff" },
      ]}
    >
      {/* Envelope body */}
      <rect x="10" y="18" width="40" height="26" rx="3" fill="#ffffff" />
      {/* Flap */}
      <path
        d="M10 20 L30 36 L50 20"
        stroke="#0a84ff"
        strokeWidth="2"
        fill="none"
        strokeLinejoin="round"
      />
    </Tile>
  );
}

export function SafariIcon({ size = 60 }: IconProps) {
  return (
    <Tile
      size={size}
      gradientId="safari-bg"
      stops={[
        { offset: "0%", color: "#e8f3ff" },
        { offset: "100%", color: "#9dc8f5" },
      ]}
    >
      {/* Outer compass ring */}
      <circle cx="30" cy="30" r="20" fill="#1a74e2" />
      <circle cx="30" cy="30" r="17" fill="#ffffff" />
      {/* Compass needle */}
      <polygon
        points="30,15 33,30 30,45 27,30"
        fill="#ff3b30"
        transform="rotate(45 30 30)"
      />
      <polygon
        points="30,30 33,30 30,45 27,30"
        fill="#dddddd"
        transform="rotate(45 30 30)"
      />
      {/* Center dot */}
      <circle cx="30" cy="30" r="1.6" fill="#1a74e2" />
    </Tile>
  );
}

export function NotesIcon({ size = 60 }: IconProps) {
  return (
    <Tile
      size={size}
      gradientId="notes-bg"
      stops={[
        { offset: "0%", color: "#fff6c9" },
        { offset: "100%", color: "#ffd84d" },
      ]}
    >
      {/* Paper sheet */}
      <rect x="10" y="10" width="40" height="40" rx="3" fill="#ffffff" />
      {/* Top banner */}
      <rect x="10" y="10" width="40" height="8" rx="3" fill="#ffd84d" />
      {/* Lines */}
      {[22, 28, 34, 40, 46].map((y) => (
        <line
          key={y}
          x1="15"
          x2="45"
          y1={y}
          y2={y}
          stroke="#e4b800"
          strokeWidth="0.8"
        />
      ))}
    </Tile>
  );
}

export function ActivityMonitorIcon({ size = 60 }: IconProps) {
  return (
    <Tile
      size={size}
      gradientId="activity-bg"
      stops={[
        { offset: "0%", color: "#1a1a1a" },
        { offset: "100%", color: "#000000" },
      ]}
    >
      {/* Screen */}
      <rect x="8" y="12" width="44" height="36" rx="3" fill="#0a0a0a" />
      {/* Grid lines */}
      <line x1="8" y1="24" x2="52" y2="24" stroke="#1f3a1f" strokeWidth="0.5" />
      <line x1="8" y1="36" x2="52" y2="36" stroke="#1f3a1f" strokeWidth="0.5" />
      {/* Graph line */}
      <polyline
        points="10,38 16,32 22,36 28,22 34,28 40,18 46,26 50,20"
        fill="none"
        stroke="#30d158"
        strokeWidth="1.8"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </Tile>
  );
}

export function ContactsIcon({ size = 60 }: IconProps) {
  return (
    <Tile
      size={size}
      gradientId="contacts-bg"
      stops={[
        { offset: "0%", color: "#ffffff" },
        { offset: "100%", color: "#e2e2e7" },
      ]}
    >
      {/* Book cover accent */}
      <rect x="8" y="10" width="4" height="40" rx="1" fill="#c7c7cc" />
      {/* Silhouette */}
      <circle cx="33" cy="24" r="7" fill="#8e8e93" />
      <path
        d="M20 46 C20 37 26 32 33 32 C40 32 46 37 46 46 Z"
        fill="#8e8e93"
      />
    </Tile>
  );
}

export function ClassroomIcon({ size = 60 }: IconProps) {
  return (
    <Tile
      size={size}
      gradientId="classroom-bg"
      stops={[
        { offset: "0%", color: "#bf5af2" },
        { offset: "100%", color: "#7a2dc4" },
      ]}
    >
      {/* Open book — two pages */}
      <path
        d="M10 18 C18 16 26 18 30 22 L30 46 C26 42 18 40 10 42 Z"
        fill="#ff9f0a"
      />
      <path
        d="M50 18 C42 16 34 18 30 22 L30 46 C34 42 42 40 50 42 Z"
        fill="#ffffff"
      />
      {/* Spine */}
      <line
        x1="30"
        y1="22"
        x2="30"
        y2="46"
        stroke="#7a2dc4"
        strokeWidth="1"
      />
      {/* Page lines */}
      <line x1="14" y1="26" x2="26" y2="25" stroke="#c76e00" strokeWidth="0.8" />
      <line x1="14" y1="30" x2="26" y2="29" stroke="#c76e00" strokeWidth="0.8" />
      <line x1="34" y1="25" x2="46" y2="26" stroke="#c7c7cc" strokeWidth="0.8" />
      <line x1="34" y1="29" x2="46" y2="30" stroke="#c7c7cc" strokeWidth="0.8" />
    </Tile>
  );
}
