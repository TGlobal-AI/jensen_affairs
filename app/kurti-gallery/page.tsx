import type { Metadata } from "next";
import GalleryPage from "@/components/GalleryPage";
import { SHARE_IMAGE, SITE_NAME, X_HANDLE } from "@/lib/site";

const title = `The Kurti Gallery — ${SITE_NAME}`;
const description =
  "Four documented sightings of cartoon Jensen in a cotton kurti, each with its alibi. A TGlobal × JIJI BAI parody.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/kurti-gallery" },
  openGraph: { type: "website", siteName: SITE_NAME, title, description, url: "/kurti-gallery", images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", site: X_HANDLE, title, description, images: [SHARE_IMAGE] },
};

export default function KurtiGalleryRoute() {
  return <GalleryPage />;
}
