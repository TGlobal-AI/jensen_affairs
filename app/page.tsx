import { Space_Grotesk, Space_Mono } from "next/font/google";
import Site from "@/components/classic/Site";

// The landing page keeps the fonts of the first themed build.
const display = Space_Grotesk({ variable: "--font-grotesk", subsets: ["latin"] });
const mono = Space_Mono({ variable: "--font-spacemono", subsets: ["latin"], weight: ["400", "700"] });

export default function Home() {
  return (
    <div className={`${display.variable} ${mono.variable}`}>
      <Site />
    </div>
  );
}
