"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { track } from "@/lib/track";

const CHOICE_KEY = "ja_tracking";
type Choice = "yes" | "no";

// Google Analytics with a consent banner. The Google script loads only after "OK",
// so a visitor who declines or ignores the banner sets no Google cookies.
export default function Analytics({ gaId }: { gaId: string }) {
  const [choice, setChoice] = useState<Choice | "unset" | null>(null);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(CHOICE_KEY);
    } catch {
      /* storage blocked: ask again next visit */
    }
    setChoice(saved === "yes" || saved === "no" ? saved : "unset");
  }, []);

  // Clicks that leave the page count as events without touching each button's code.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      const href = link?.getAttribute("href") ?? "";
      if (href.startsWith("sms:")) track("hint_sms_opened");
      else if (href.includes("tglobal.in")) track("partner_click", { partner: "tglobal" });
      else if (href.includes("jijibai.com")) track("partner_click", { partner: "jijibai" });
      else if (href.includes("x.com/JensenAffairs")) track("social_click", { network: "x" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const decide = (value: Choice) => {
    try {
      localStorage.setItem(CHOICE_KEY, value);
    } catch {
      /* storage blocked: the choice lasts for this page only */
    }
    setChoice(value);
  };

  return (
    <>
      {choice === "yes" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga-setup" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${gaId}');`}
          </Script>
        </>
      )}
      {choice === "unset" && (
        <div
          role="dialog"
          aria-label="Visitor tracking"
          className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-xl border-[3px] border-[#111] bg-[#fffdf6] p-4 text-[#111] shadow-[6px_6px_0_#111]"
        >
          <p className="text-sm font-semibold leading-snug">
            May we count your visit? We use Google Analytics to see which pages get read. It sets
            cookies. No is a fine answer; the site works the same.
          </p>
          <div className="mt-3 flex gap-3">
            <button
              type="button"
              onClick={() => decide("yes")}
              className="border-2 border-[#111] bg-[#ffe600] px-4 py-2 text-sm font-bold uppercase"
            >
              OK, count me
            </button>
            <button
              type="button"
              onClick={() => decide("no")}
              className="border-2 border-[#111] bg-white px-4 py-2 text-sm font-bold uppercase"
            >
              No thanks
            </button>
          </div>
        </div>
      )}
    </>
  );
}
