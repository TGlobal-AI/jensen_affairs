import type { Metadata } from "next";
import { Anton, Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
});

const body = Space_Mono({
  variable: "--font-spacemono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const stamp = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Jensen Affairs — Your love life is complicated. We make it worse.",
  description:
    "A deeply unserious parody. Be Jensen, or don't be Jensen. Jensen is a fictional character.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${stamp.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
