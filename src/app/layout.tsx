import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";
import "./globals.css";

const title = `${site.name} | AI, Networking and Cybersecurity`;
const preview = { url: `${site.url}/og.png`, width: 1200, height: 630, alt: `${site.name}. ${site.tagline}` };

export const metadata: Metadata = {
  title,
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: `${site.url}/` },
  icons: { icon: asset("/favicon.svg") },
  openGraph: { type: "website", url: `${site.url}/`, siteName: site.name, title, description: site.description, images: [preview] },
  twitter: { card: "summary_large_image", title, description: site.description, images: [preview.url] },
};

export const viewport: Viewport = { themeColor: "#09090b" };

// Runs before first paint so a saved light theme does not flash dark.
const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch{}`;

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: `${site.url}/`,
  email: `mailto:${site.email}`,
  alumniOf: "Telkom University",
  sameAs: [site.linkedin.href, site.github.href],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="antialiased">
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
