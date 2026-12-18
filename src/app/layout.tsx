import type { Metadata, Viewport } from "next";
import { Caveat, Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import { person, siteUrl } from "@/data/site";
import "./globals.css";

const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-newsreader", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], weight: ["500"], variable: "--font-caveat", display: "block" });

const title = `${person.name} — ${person.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s · ${person.name}` },
  description: person.description,
  alternates: { canonical: "/" },
  authors: [{ name: person.fullName, url: siteUrl }],
  keywords: ["Mahmoud Essam", "Full-Stack Software Engineer", "Laravel", "Filament", "Next.js", "React", "Node.js", "Cairo", "Egypt"],
  openGraph: { type: "profile", url: "/", title, description: person.description, siteName: person.name, locale: "en_US" },
  twitter: { card: "summary_large_image", title, description: person.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#f6f3ec", colorScheme: "light" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.fullName,
  alternateName: person.name,
  jobTitle: person.role,
  url: siteUrl,
  email: `mailto:${person.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
  sameAs: [person.github, person.linkedin],
  knowsAbout: ["Laravel", "PHP", "Filament", "Node.js", "React", "Next.js", "TypeScript", "MySQL", "MongoDB"],
};

// Skip the intro on repeat visits in the same tab and for reduced motion.
const boot = `try{if(sessionStorage.getItem("fs-intro")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro="off"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${newsreader.variable} ${inter.variable} ${mono.variable} ${caveat.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <noscript>
          <style>{`.intro{display:none}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper-2">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
