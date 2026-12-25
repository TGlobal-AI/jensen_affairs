import { Space_Grotesk, Space_Mono } from "next/font/google";
import Site from "@/components/classic/Site";
import { SITE_DESCRIPTION, SITE_NAME, SITE_ORIGIN, X_URL } from "@/lib/site";

// The landing page keeps the fonts of the first themed build.
const display = Space_Grotesk({ variable: "--font-grotesk", subsets: ["latin"] });
const mono = Space_Mono({ variable: "--font-spacemono", subsets: ["latin"], weight: ["400", "700"] });

// Tells search engines what the site is and who runs it.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_ORIGIN}/#website`,
      url: SITE_ORIGIN,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${SITE_ORIGIN}/#org` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_ORIGIN}/#org`,
      name: SITE_NAME,
      url: SITE_ORIGIN,
      sameAs: [X_URL],
    },
  ],
};

export default function Home() {
  return (
    <div className={`${display.variable} ${mono.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Site />
    </div>
  );
}
