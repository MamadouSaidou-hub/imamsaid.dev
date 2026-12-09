// Dynamic 1200×630 Open Graph image — rendered on demand by Next.js.
// Used by LinkedIn, X, Facebook, iMessage previews.

import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt =
  "Imam-Said · Senior AI/Data Engineer · CTO @ AfriAI Solutions";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#ffffff",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
          backgroundColor: "#0f1a3d",
          backgroundImage: [
            "radial-gradient(60% 40% at 15% 15%, rgba(255,159,10,0.45) 0%, transparent 65%)",
            "radial-gradient(70% 45% at 85% 20%, rgba(191,90,242,0.55) 0%, transparent 70%)",
            "radial-gradient(85% 55% at 60% 100%, rgba(10,132,255,0.7) 0%, transparent 75%)",
            "linear-gradient(170deg, #1b1340 0%, #221a4d 40%, #1a2e5c 80%, #0b1a3d 100%)",
          ].join(","),
        }}
      >
        {/* Top row — brand pill */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 999,
              background: "#30d158",
              boxShadow: "0 0 24px rgba(48,209,88,0.6)",
            }}
          />
          <div
            style={{
              fontSize: 22,
              fontWeight: 500,
              letterSpacing: "0.02em",
              color: "rgba(255,255,255,0.78)",
            }}
          >
            Portfolio OS · Dakar, Sénégal
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: "-0.03em",
            }}
          >
            Imam-Said
          </div>
          <div
            style={{
              fontSize: 40,
              fontWeight: 500,
              color: "rgba(255,255,255,0.85)",
              lineHeight: 1.15,
              maxWidth: 1000,
            }}
          >
            Senior AI/Data Engineer · CTO @ AfriAI Solutions
          </div>
          <div
            style={{
              fontSize: 26,
              color: "rgba(255,255,255,0.65)",
              lineHeight: 1.4,
              maxWidth: 980,
            }}
          >
            Plateformes SaaS · pipelines big data · RAG & LLM pour l&apos;Afrique
          </div>
        </div>

        {/* Bottom row — dock of emoji "apps" */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 12,
              padding: "12px 20px",
              background: "rgba(255,255,255,0.1)",
              borderRadius: 24,
              border: "1px solid rgba(255,255,255,0.25)",
              fontSize: 22,
              fontWeight: 500,
              color: "rgba(255,255,255,0.9)",
              letterSpacing: "0.01em",
            }}
          >
            <span>Projets</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span>Terminal</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span>Compétences</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span>Contact</span>
          </div>

          <div
            style={{
              fontSize: 22,
              fontWeight: 500,
              color: "rgba(255,255,255,0.75)",
              textAlign: "right",
            }}
          >
            afriaisolutions.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
