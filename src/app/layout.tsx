import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { BackToTop } from "@/components/BackToTop";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";
import "./globals.css";

const title = `${site.name} | AI, Network Engineering and Cybersecurity`;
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

export const viewport: Viewport = { themeColor: "#09090b" };

// Runs before first paint so a saved light theme does not flash dark and paused animations stay paused.
const themeScript = `try{const d=document.documentElement.dataset;if(localStorage.getItem("theme")==="light")d.theme="light";if(localStorage.getItem("motion")==="off")d.motion="off"}catch{}`;

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: `${site.url}/`,
  email: `mailto:${site.email}`,
  description: site.intro,
  image: `${site.url}/og.png`,
  alumniOf: { "@type": "CollegeOrUniversity", name: "Telkom University" },
  knowsAbout: ["Machine learning", "Intrusion detection", "Network engineering", "Cybersecurity", "Threat modeling"],
  sameAs: [site.linkedin.href, site.github.href],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">
        <a href="#main" className="btn btn-main fixed left-4 top-3 z-[60] -translate-y-24 focus:translate-y-0">Skip to content</a>
        <Navbar />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <BackToTop />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
