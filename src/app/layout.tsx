import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { InkClick } from "@/components/InkClick";
import { PenCursor } from "@/components/PenCursor";
import { person, siteUrl } from "@/data/site";
import "./globals.css";

// One family for the whole site; hierarchy comes from weight, size and tracking.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-jakarta",
  display: "swap",
});

const title = person.name;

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

export const viewport: Viewport = { themeColor: "#fbf1c1", colorScheme: "light" };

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

// The intro plays on every load; it is skipped only for reduced motion.
const boot = `try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro="off"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable} suppressHydrationWarning>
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
        <InkClick />
        <PenCursor />
      </body>
    </html>
  );
}
