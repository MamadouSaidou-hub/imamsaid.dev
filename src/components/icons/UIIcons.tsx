// SF-Symbols-inspired line icons for in-app UI.
// All use currentColor, so callers control color via CSS.

import React from "react";

type Props = { size?: number; className?: string };

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export function SendIcon({ size = 16, className }: Props) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M3 11.5 21 3l-8 18-2.5-7.5L3 11.5z" />
    </svg>
  );
}

export function CheckCircleIcon({ size = 16, className }: Props) {
  return (
    <svg {...base(size)} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 3 3 5-6" />
    </svg>
  );
}

export function GlobeIcon({ size = 16, className }: Props) {
  return (
    <svg {...base(size)} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.8 3 2.8 15 0 18" />
      <path d="M12 3c-2.8 3-2.8 15 0 18" />
    </svg>
  );
}

export function ExternalLinkIcon({ size = 16, className }: Props) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M14 4h6v6" />
      <path d="M20 4 10 14" />
      <path d="M20 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h4" />
    </svg>
  );
}

export function SearchIcon({ size = 16, className }: Props) {
  return (
    <svg {...base(size)} className={className}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4-4" />
    </svg>
  );
}

export function FileTextIcon({ size = 16, className }: Props) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h7" />
      <path d="M9 17h5" />
    </svg>
  );
}

export function MapPinIcon({ size = 16, className }: Props) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M12 21s-7-6.5-7-12a7 7 0 1 1 14 0c0 5.5-7 12-7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}

export function BriefcaseIcon({ size = 16, className }: Props) {
  return (
    <svg {...base(size)} className={className}>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M3 13h18" />
    </svg>
  );
}

export function GraduationCapIcon({ size = 16, className }: Props) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M2 10 12 5l10 5-10 5L2 10z" />
      <path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" />
    </svg>
  );
}

export function AwardIcon({ size = 16, className }: Props) {
  return (
    <svg {...base(size)} className={className}>
      <circle cx="12" cy="9" r="6" />
      <path d="m8.2 14-1.7 7 5.5-3 5.5 3-1.7-7" />
    </svg>
  );
}

export function UsersIcon({ size = 16, className }: Props) {
  return (
    <svg {...base(size)} className={className}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M18 20c0-2.5 1.5-4 4-4" />
    </svg>
  );
}

export function BookOpenIcon({ size = 16, className }: Props) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M2 5c3 0 7 1 10 3 3-2 7-3 10-3v13c-3 0-7 1-10 3-3-2-7-3-10-3V5z" />
      <path d="M12 8v13" />
    </svg>
  );
}

export function BuildingIcon({ size = 16, className }: Props) {
  return (
    <svg {...base(size)} className={className}>
      <rect x="4" y="3" width="16" height="18" rx="1" />
      <path d="M8 7h2M8 11h2M8 15h2M14 7h2M14 11h2M14 15h2" />
      <path d="M10 21v-3h4v3" />
    </svg>
  );
}

export function FolderIcon({
  size = 36,
  className,
}: Props) {
  // Mac-style blue folder (filled).
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 32"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="folder-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4ba7f2" />
          <stop offset="100%" stopColor="#1f74d1" />
        </linearGradient>
        <linearGradient id="folder-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8fcbff" />
          <stop offset="100%" stopColor="#3f94ec" />
        </linearGradient>
      </defs>
      {/* Back tab */}
      <path
        d="M3 6 C3 4.3 4.3 3 6 3 L15 3 L18 6 L34 6 C35.7 6 37 7.3 37 9 L37 24 C37 25.7 35.7 27 34 27 L6 27 C4.3 27 3 25.7 3 24 Z"
        fill="url(#folder-back)"
      />
      {/* Front pocket */}
      <path
        d="M3 11 L37 11 L37 25 C37 26.7 35.7 28 34 28 L6 28 C4.3 28 3 26.7 3 25 Z"
        fill="url(#folder-front)"
      />
    </svg>
  );
}

/* ====================================================================
   Status-bar icons — macOS menu bar + iOS 18 status bar
   ==================================================================== */

export function WifiIcon({ size = 14, className }: Props) {
  // Three arcs + dot.
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      className={className}
    >
      <path d="M1 4.5c4-3.3 10-3.3 14 0" />
      <path d="M3 7c2.6-2.1 7.4-2.1 10 0" />
      <path d="M5.3 9.5c1.6-1.2 3.8-1.2 5.4 0" />
      <circle cx="8" cy="11" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function BatteryIcon({ size = 20, className }: Props) {
  return (
    <svg
      width={size}
      height={(size * 10) / 24}
      viewBox="0 0 24 10"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
      className={className}
    >
      <rect x="0.5" y="0.5" width="20" height="9" rx="2" />
      <rect x="21.5" y="3" width="1.5" height="4" rx="0.6" fill="currentColor" />
      <rect x="2" y="2" width="12" height="6" rx="1" fill="currentColor" />
    </svg>
  );
}

export function ChargingBoltIcon({ size = 12, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="currentColor"
      className={className}
    >
      <path d="M7 1 2 7h3l-1 4 5-6H6z" />
    </svg>
  );
}

export function SignalIcon({ size = 14, className }: Props) {
  // Four ascending bars (iOS cellular signal).
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 12"
      fill="currentColor"
      className={className}
    >
      <rect x="0" y="8" width="2.5" height="4" rx="0.6" />
      <rect x="4" y="6" width="2.5" height="6" rx="0.6" />
      <rect x="8" y="3.5" width="2.5" height="8.5" rx="0.6" />
      <rect x="12" y="0.5" width="2.5" height="11.5" rx="0.6" />
    </svg>
  );
}

export function SpotlightIcon({ size = 14, className }: Props) {
  // Spotlight = magnifier with offset handle, thinner than search.
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      className={className}
    >
      <circle cx="6.5" cy="6.5" r="4.5" />
      <path d="m14 14-3.8-3.8" />
    </svg>
  );
}

export function ControlCenterIcon({ size = 14, className }: Props) {
  // Two stacked rounded bars like macOS Control Center glyph.
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
    >
      <rect x="2" y="3" width="12" height="4.5" rx="1.5" opacity="0.9" />
      <rect x="2" y="8.5" width="12" height="4.5" rx="1.5" opacity="0.6" />
    </svg>
  );
}

/* ====================================================================
   Mail toolbar
   ==================================================================== */

export function PencilSquareIcon({ size = 14, className }: Props) {
  // "New Message" — pencil over a square (SF Symbols: square.and.pencil).
  return (
    <svg {...base(size)} className={className}>
      <path d="M4 7a1 1 0 0 1 1-1h7" />
      <path d="M4 7v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7" />
      <path d="m14 4 6 6-8 8-6 1 1-6 7-9z" />
    </svg>
  );
}

export function TrashIcon({ size = 14, className }: Props) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M4 7h16" />
      <path d="M9 7V4h6v3" />
      <path d="M6 7v13a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7" />
    </svg>
  );
}

export function ReplyIcon({ size = 14, className }: Props) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M10 5 3 12l7 7" />
      <path d="M3 12h11a7 7 0 0 1 7 7v0" />
    </svg>
  );
}
