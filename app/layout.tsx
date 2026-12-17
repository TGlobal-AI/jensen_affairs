import type { Metadata } from "next";
import { Anton, Fraunces, Inter } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const body = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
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
