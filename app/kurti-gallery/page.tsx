import type { Metadata } from "next";
import GalleryPage from "@/components/GalleryPage";

export const metadata: Metadata = {
  title: "Jensen Affairs — The Kurti Gallery",
  description: "Four documented sightings of cartoon Jensen in a kurti. A TGlobal × JIJI BAI parody.",
};

export default function KurtiGalleryRoute() {
  return <GalleryPage />;
}
