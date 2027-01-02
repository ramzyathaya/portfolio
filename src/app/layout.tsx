import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";
import "./globals.css";

const overpass = localFont({
  src: [
    { path: "../fonts/overpass-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/overpass-latin-600-normal.woff2", weight: "600" },
    { path: "../fonts/overpass-latin-800-normal.woff2", weight: "800" },
    { path: "../fonts/overpass-latin-900-normal.woff2", weight: "900" },
  ],
  variable: "--font-overpass",
});

const title = `${site.name} | Network and machine learning engineering`;
const preview = { url: `${site.url}/og.png`, width: 1200, height: 630, alt: `${site.name}. ${site.headline}` };

export const metadata: Metadata = {
  title,
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: `${site.url}/` },
  icons: { icon: asset("/favicon.svg") },
  openGraph: { type: "website", url: `${site.url}/`, siteName: site.name, title, description: site.description, images: [preview] },
  twitter: { card: "summary_large_image", title, description: site.description, images: [preview.url] },
};

export const viewport: Viewport = { themeColor: "#a9d3f5" };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: `${site.url}/`,
  email: `mailto:${site.email}`,
  description: site.intro,
  image: `${site.url}/og.png`,
  alumniOf: { "@type": "CollegeOrUniversity", name: "Telkom University" },
  knowsAbout: ["Network engineering", "Machine learning", "Intrusion detection", "Cybersecurity", "Threat modeling"],
  sameAs: [site.linkedin, site.github],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={overpass.variable}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
