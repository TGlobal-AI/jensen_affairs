import type { Metadata, Viewport } from "next";
import { Anton, Lexend, Spline_Sans_Mono } from "next/font/google";
import Analytics from "@/components/Analytics";
import { GA_ID, SITE_DESCRIPTION, SITE_NAME, SITE_ORIGIN, SITE_TAGLINE, X_HANDLE } from "@/lib/site";
import "./globals.css";

const display = Lexend({
  variable: "--font-grotesk",
  subsets: ["latin"],
});

const body = Spline_Sans_Mono({
  variable: "--font-spacemono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const stamp = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

const title = `${SITE_NAME} — ${SITE_TAGLINE}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title,
    description: SITE_DESCRIPTION,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: X_HANDLE,
    creator: X_HANDLE,
    title,
    description: SITE_DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#fff4dc" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${stamp.variable} antialiased`}
    >
      <body>
        {children}
        {GA_ID && <Analytics gaId={GA_ID} />}
      </body>
    </html>
  );
}
