// Theme icons for each project (used in Finder grid + detail header).
// All drawn as 40×40 line-based SVG with a baked-in tint.

import React from "react";

type Props = { size?: number };

function Svg({
  size = 32,
  color,
  children,
}: {
  size?: number;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
    >
      {children}
    </svg>
  );
}

export function HealthIcon({ size = 32 }: Props) {
  return (
    <Svg size={size} color="#ff6aa6">
      <path d="M12 21s-7-5-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6-7 11-7 11z" />
      <path d="M12 10v4M10 12h4" />
    </Svg>
  );
}

export function AiCompanyIcon({ size = 32 }: Props) {
  return (
    <Svg size={size} color="#6366f1">
      <circle cx="12" cy="12" r="2.2" />
      <circle cx="4.5" cy="7.5" r="1.2" />
      <circle cx="19.5" cy="7.5" r="1.2" />
      <circle cx="4.5" cy="16.5" r="1.2" />
      <circle cx="19.5" cy="16.5" r="1.2" />
      <path d="m5.6 7.8 4.4 2.8M18.4 7.8l-4.4 2.8M5.6 16.2l4.4-2.8M18.4 16.2l-4.4-2.8" />
    </Svg>
  );
}

export function AirportIcon({ size = 32 }: Props) {
  return (
    <Svg size={size} color="#0ea5e9">
      <path d="M12 2 9.5 10 3 12l6.5 2 2.5 8 2.5-8 6.5-2-6.5-2L12 2z" />
    </Svg>
  );
}

export function MiningIcon({ size = 32 }: Props) {
  return (
    <Svg size={size} color="#f59e0b">
      <path d="M3 21 14 10" />
      <path d="M9 5l10 10" strokeWidth="2.5" />
      <path d="M12 3 21 6l-3 9" />
    </Svg>
  );
}

export function EducationIcon({ size = 32 }: Props) {
  return (
    <Svg size={size} color="#3b82f6">
      <path d="M2 9 12 4l10 5-10 5L2 9z" />
      <path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" />
    </Svg>
  );
}

export function HomeIcon({ size = 32 }: Props) {
  return (
    <Svg size={size} color="#22c55e">
      <path d="M3 11 12 3l9 8" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-6h4v6" />
    </Svg>
  );
}

export function ShieldIcon({ size = 32 }: Props) {
  return (
    <Svg size={size} color="#64748b">
      <path d="M12 3 4 6v6c0 4.5 3.5 7.5 8 9 4.5-1.5 8-4.5 8-9V6l-8-3z" />
      <path d="m9 12 2 2 4-4" />
    </Svg>
  );
}

export function FactoryIcon({ size = 32 }: Props) {
  return (
    <Svg size={size} color="#a855f7">
      <path d="M3 21V11l5 3V11l5 3V11l5 3V7h3v14H3z" />
      <path d="M7 18h1M11 18h1M15 18h1" />
    </Svg>
  );
}

export function SpeechIcon({ size = 32 }: Props) {
  return (
    <Svg size={size} color="#f43f5e">
      <path d="M4 14V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-6l-4 4v-4H6a2 2 0 0 1-2-2z" />
      <path d="M8 10h8M8 12h5" />
    </Svg>
  );
}

export function CrmIcon({ size = 32 }: Props) {
  return (
    <Svg size={size} color="#06b6d4">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <circle cx="12" cy="10" r="2.5" />
      <path d="M7 17c1-2.5 3-4 5-4s4 1.5 5 4" />
      <path d="M4 8h2M4 12h2M4 16h2" />
    </Svg>
  );
}

export function DocumentsIcon({ size = 32 }: Props) {
  return (
    <Svg size={size} color="#10b981">
      <rect x="6" y="3" width="12" height="16" rx="1.5" />
      <path d="M9 7h6M9 10h6M9 13h4" />
      <path d="M4 7v12a2 2 0 0 0 2 2h10" />
    </Svg>
  );
}

export function CartIcon({ size = 32 }: Props) {
  return (
    <Svg size={size} color="#f97316">
      <path d="M3 4h2l1.5 11a2 2 0 0 0 2 1.7h8a2 2 0 0 0 2-1.6L20 8H6" />
      <circle cx="9" cy="20" r="1.3" />
      <circle cx="17" cy="20" r="1.3" />
    </Svg>
  );
}

export function PeopleIcon({ size = 32 }: Props) {
  return (
    <Svg size={size} color="#8b5cf6">
      <circle cx="9" cy="8" r="3" />
      <path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6" />
      <circle cx="17" cy="9.5" r="2.4" />
      <path d="M17.5 20c0-2.5 1.5-4.5 4-4.5" />
    </Svg>
  );
}

export function BotIcon({ size = 32 }: Props) {
  return (
    <Svg size={size} color="#14b8a6">
      <rect x="4" y="7" width="16" height="12" rx="2.5" />
      <path d="M12 7V4M10 4h4" />
      <circle cx="9" cy="13" r="1" fill="#14b8a6" stroke="none" />
      <circle cx="15" cy="13" r="1" fill="#14b8a6" stroke="none" />
      <path d="M9 16h6" />
    </Svg>
  );
}

export function AmbulanceIcon({ size = 32 }: Props) {
  return (
    <Svg size={size} color="#ef4444">
      <rect x="2" y="8" width="13" height="9" rx="1.5" />
      <path d="M15 11h3l3 3v3h-6" />
      <circle cx="7" cy="18.5" r="1.5" />
      <circle cx="17" cy="18.5" r="1.5" />
      <path d="M7 13h4M9 11v4" />
    </Svg>
  );
}

export function MoneyIcon({ size = 32 }: Props) {
  return (
    <Svg size={size} color="#eab308">
      <rect x="2.5" y="6" width="19" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M5 9v6M19 9v6" />
    </Svg>
  );
}

/* --- Classroom course icons --------------------------------------------- */

export function BrainIcon({ size = 32 }: Props) {
  return (
    <Svg size={size} color="#bf5af2">
      <path d="M9 4a3 3 0 0 0-3 3v1a3 3 0 0 0-2 5 3 3 0 0 0 2 5v1a3 3 0 0 0 3 3h1V4H9z" />
      <path d="M15 4a3 3 0 0 1 3 3v1a3 3 0 0 1 2 5 3 3 0 0 1-2 5v1a3 3 0 0 1-3 3h-1V4h1z" />
      <path d="M10 9h4M10 15h4M12 4v16" />
    </Svg>
  );
}

export function GearIcon({ size = 32 }: Props) {
  return (
    <Svg size={size} color="#f59e0b">
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1" />
    </Svg>
  );
}

export function ChartIcon({ size = 32 }: Props) {
  return (
    <Svg size={size} color="#f97316">
      <path d="M3 3v18h18" />
      <path d="M7 15V9M12 15v-8M17 15v-5" strokeWidth="2.2" />
    </Svg>
  );
}

export function CodeIcon({ size = 32 }: Props) {
  return (
    <Svg size={size} color="#22c55e">
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 5l-4 14" />
    </Svg>
  );
}

/* --- About achievements ------------------------------------------------- */

export function TrophyIcon({ size = 18 }: Props) {
  return (
    <Svg size={size} color="#f59e0b">
      <path d="M7 4h10v4a5 5 0 0 1-10 0V4z" />
      <path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" />
      <path d="M9 14h6l-1 5h-4l-1-5zM8 20h8" />
    </Svg>
  );
}

export function MedalIcon({ size = 18 }: Props) {
  return (
    <Svg size={size} color="#f43f5e">
      <path d="M8 4h8l-2.5 6h-3L8 4z" />
      <circle cx="12" cy="15" r="5" />
      <path d="M10 15h4M12 13v4" />
    </Svg>
  );
}

export function GraduationIcon({ size = 18 }: Props) {
  return (
    <Svg size={size} color="#3b82f6">
      <path d="M2 10 12 5l10 5-10 5L2 10z" />
      <path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" />
    </Svg>
  );
}

export function EarthIcon({ size = 18 }: Props) {
  return (
    <Svg size={size} color="#22c55e">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18" />
    </Svg>
  );
}

/* --- Country / flag replacement ---------------------------------------- */

export function SenegalMarkIcon({ size = 14 }: Props) {
  // Small rounded flag chip — green / yellow / red vertical bars with a star.
  return (
    <svg
      width={size * 1.5}
      height={size}
      viewBox="0 0 24 16"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="8" height="16" fill="#00853f" />
      <rect x="8" width="8" height="16" fill="#fdef42" />
      <rect x="16" width="8" height="16" fill="#e31b23" />
      <path
        d="M12 6.3 12.7 8h1.6l-1.3 1 .5 1.7-1.5-1.1-1.5 1.1.5-1.7-1.3-1h1.6L12 6.3z"
        fill="#00853f"
      />
    </svg>
  );
}

/* --- Project id → icon resolver --------------------------------------- */

export function iconForProject(id: string, size = 32): React.ReactNode {
  switch (id) {
    case "weerwi":
      return <HealthIcon size={size} />;
    case "afriai":
      return <AiCompanyIcon size={size} />;
    case "bagtrack":
      return <AirportIcon size={size} />;
    case "cadastre-minier":
      return <MiningIcon size={size} />;
    case "educonnect":
      return <EducationIcon size={size} />;
    case "lokeur":
      return <HomeIcon size={size} />;
    case "sirius-courtage":
      return <ShieldIcon size={size} />;
    case "scotchflow":
      return <FactoryIcon size={size} />;
    case "projet-nene":
      return <SpeechIcon size={size} />;
    case "sirius-crm":
      return <CrmIcon size={size} />;
    case "marches-publics":
      return <DocumentsIcon size={size} />;
    case "saal":
      return <CartIcon size={size} />;
    case "afrirh":
      return <PeopleIcon size={size} />;
    case "ai-assistant":
      return <BotIcon size={size} />;
    case "kira":
      return <AmbulanceIcon size={size} />;
    case "remuneration":
      return <MoneyIcon size={size} />;
    default:
      return <DocumentsIcon size={size} />;
  }
}

/* --- Classroom course id → icon --------------------------------------- */

export function iconForCourse(id: number, size = 28): React.ReactNode {
  switch (id) {
    case 1:
      return <BrainIcon size={size} />;
    case 2:
      return <GearIcon size={size} />;
    case 3:
      return <BotIcon size={size} />;
    case 4:
      return <ChartIcon size={size} />;
    case 5:
      return <CodeIcon size={size} />;
    default:
      return <BotIcon size={size} />;
  }
}
