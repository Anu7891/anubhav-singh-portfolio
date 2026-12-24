import type { Metadata } from "next";
import { IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import { site } from "@/lib/data";
import "./globals.css";
import "./skins.css";
import { StoreProvider } from "@/components/StoreProvider";

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex",
  display: "swap",
});
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains", display: "swap" });

const url = "https://anubhavsingh-portfolio.vercel.app";
// Title ~52 chars and description ~148 chars — both inside Google's display limits.
const title = "Anubhav Singh — Frontend Developer | React & Next.js";
const description =
  "Frontend developer — React, Next.js & TypeScript. 4+ years at 3Embed building SEO-friendly storefronts: Qykly, Paris Panini, TrulyFree, Ideal.";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: {
    default: title,
    template: "%s · Anubhav Singh",
  },
  description,
  keywords: [
    "Anubhav Singh",
    "Frontend Developer",
    "React developer",
    "Next.js developer",
    "TypeScript",
    "e-commerce",
    "B2B commerce",
    "Redux Toolkit",
    "Tailwind CSS",
    "Surat",
    "3Embed",
  ],
  authors: [{ name: "Anubhav Singh", url }],
  creator: "Anubhav Singh",
  publisher: "Anubhav Singh",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    title,
    description,
    type: "website",
    url,
    siteName: "Anubhav Singh — Portfolio",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url,
  image: `${url}/profile.png`,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Surat",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  worksFor: { "@type": "Organization", name: "3Embed Software Technologies Pvt. Ltd." },
  sameAs: [site.github, site.linkedin],
  knowsAbout: ["React", "Next.js", "TypeScript", "Redux Toolkit", "Tailwind CSS", "SEO", "E-commerce", "B2B commerce"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${plex.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Set the theme and saved accent before paint — default dark, no flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var d=document.documentElement;d.dataset.theme=localStorage.getItem('theme')||'dark';var a=localStorage.getItem('accent'),b=localStorage.getItem('accent2');if(a&&b){d.style.setProperty('--accent',a);d.style.setProperty('--accent-2',b);}}catch(e){document.documentElement.dataset.theme='dark';}})();",
          }}
        />
      </head>
      <body className="font-sans">
        <div className="glow-field" aria-hidden="true" />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-bg"
        >
          Skip to main content
        </a>
        <StoreProvider>{children}</StoreProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
