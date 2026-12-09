import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

// Canonical URL resolution, in order of priority:
//   1. NEXT_PUBLIC_SITE_URL   — set when the user has a custom domain
//   2. VERCEL_PROJECT_PRODUCTION_URL — Vercel-injected at build time
//   3. localhost fallback for local dev
const SITE_URL = (() => {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000");
  return raw.replace(/\/$/, "");
})();

const TITLE = "Imam-Said · Senior AI/Data Engineer & CTO @ AfriAI Solutions";
const DESCRIPTION =
  "Portfolio interactif façon macOS / iOS — plateformes SaaS, pipelines data, RAG & LLM pour l'Afrique. CTO d'AfriAI Solutions, basé à Dakar.";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0f1a3d" },
    { media: "(prefers-color-scheme: light)", color: "#0f1a3d" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s — Imam-Said",
  },
  description: DESCRIPTION,
  applicationName: "Portfolio OS",
  authors: [
    { name: "Mamadou Saidou Diallo", url: SITE_URL },
  ],
  creator: "Mamadou Saidou Diallo (Imam-Said)",
  publisher: "AfriAI Solutions",
  keywords: [
    "Imam-Said",
    "Mamadou Saidou Diallo",
    "Senior AI Engineer",
    "Data Engineer",
    "CTO AfriAI Solutions",
    "Dakar",
    "Sénégal",
    "LangChain",
    "RAG",
    "Next.js",
    "FastAPI",
    "Portfolio macOS",
    "Weerwi",
    "Projet Néné",
    "NLP langues africaines",
  ],
  category: "technology",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Imam-Said · Portfolio OS",
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    // Next.js serves /opengraph-image automatically — no manual URL needed.
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: "@imamsaid_dev",
  },
  other: {
    "apple-mobile-web-app-title": "Imam-Said",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mamadou Saidou Diallo",
  alternateName: "Imam-Said",
  jobTitle: "Senior AI/Data Engineer · CTO",
  worksFor: {
    "@type": "Organization",
    name: "AfriAI Solutions",
    url: "https://afriaisolutions.com",
  },
  url: SITE_URL,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dakar",
    addressCountry: "SN",
  },
  sameAs: [
    "https://github.com/imamsaid",
    "https://www.linkedin.com/in/imamsaid-diallo/",
    "https://twitter.com/imamsaid_dev",
    "https://afriaisolutions.com",
  ],
  knowsAbout: [
    "Artificial Intelligence",
    "Data Engineering",
    "Retrieval-Augmented Generation",
    "LangChain",
    "Next.js",
    "FastAPI",
    "Multi-tenant SaaS",
    "NLP for African languages",
  ],
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Dakar Institute of Technology",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "Université Nongo Conakry",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        {children}
        <Script
          id="person-jsonld"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd),
          }}
        />
      </body>
    </html>
  );
}
