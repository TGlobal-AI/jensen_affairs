"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

/* One header for the landing page and the Kurti Gallery, so both pages show
   the same options. Section links jump straight to that part of the landing
   page instead of making the visitor scroll for it. */

type Side = "be" | "dont";

const SECTIONS = [
  { id: "evidence", label: "Case File" },
  { id: "calculator", label: "Calculator" },
  { id: "dont", label: "Send a Hint" },
  { id: "quiz", label: "Quiz" },
  { id: "pricing", label: "Pricing" },
  { id: "faq", label: "FAQ" },
];

// Sections watched while scrolling, to mark where the visitor is.
const WATCHED = ["home", "be", ...SECTIONS.map((s) => s.id)];

const BUTTON = "brutal-button site-mono px-3 py-2 text-xs font-bold text-white uppercase";

export default function SiteHeader({
  page,
  onChoose,
  onHover,
}: {
  page: "home" | "gallery";
  onChoose?: (side: Side) => void;
  onHover?: (side: Side | null) => void;
}) {
  const home = page === "home";
  const [active, setActive] = useState<string | null>(null);
  const strip = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!home) return;
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      // A thin band just above the middle of the screen decides the section.
      { rootMargin: "-45% 0px -55% 0px" },
    );
    for (const id of WATCHED) {
      const el = document.getElementById(id);
      if (el) watcher.observe(el);
    }
    return () => watcher.disconnect();
  }, [home]);

  // Keep the marked option in view in the sideways-scrolling row.
  useEffect(() => {
    const row = strip.current;
    if (!row || !home) return;
    const chip = row.querySelector<HTMLElement>("[aria-current]");
    row.scrollTo({ left: chip ? chip.offsetLeft - 16 : 0, behavior: "smooth" });
  }, [active, home]);

  const links = (inline: boolean) => {
    const look = (on: boolean) =>
      inline
        ? on
          ? "text-[#002CE2] underline decoration-2 underline-offset-4"
          : "hover:underline"
        : `border-2 border-[#0D0D0D] px-2.5 py-1 whitespace-nowrap ${on ? "bg-[#FFE600]" : "bg-white"}`;

    return (
      <>
        {SECTIONS.map((s) =>
          home ? (
            <a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? "location" : undefined} className={look(active === s.id)}>
              {s.label}
            </a>
          ) : (
            <Link key={s.id} href={`/#${s.id}`} className={look(false)}>
              {s.label}
            </Link>
          ),
        )}
        {home ? (
          <Link href="/kurti-gallery" className={look(false)}>
            Kurti Gallery
          </Link>
        ) : (
          <a href="#gallery-grid" aria-current="page" className={look(true)}>
            Kurti Gallery
          </a>
        )}
      </>
    );
  };

  const side = (which: Side) => {
    const label = which === "be" ? "Be Jensen" : "Don't";
    const tone = which === "be" ? "bg-[#002CE2]" : "bg-[#C81E1E]";
    return home && onChoose ? (
      <button
        type="button"
        onClick={() => onChoose(which)}
        onPointerEnter={() => onHover?.(which)}
        onPointerLeave={() => onHover?.(null)}
        className={`${BUTTON} ${tone}`}
      >
        {label}
      </button>
    ) : (
      <Link href={`/#${which}`} className={`${BUTTON} ${tone}`}>
        {label}
      </Link>
    );
  };

  const logo = "border-2 border-[#0D0D0D] bg-[#FFE600] px-2 py-1 font-stamp text-xl uppercase sm:text-2xl";

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#0D0D0D] bg-[#FAF6E9] text-[#0D0D0D]">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 py-3 lg:px-6">
        {home ? (
          <a href="#home" className={logo}>
            Jensen Affairs
          </a>
        ) : (
          <Link href="/" className={logo}>
            Jensen Affairs
          </Link>
        )}
        <nav aria-label="Primary" className="site-mono hidden items-center gap-5 text-sm font-bold uppercase xl:flex">
          {links(true)}
        </nav>
        <div className="flex gap-2">
          {side("be")}
          {side("dont")}
        </div>
      </div>

      {/* Narrower screens: the same options as a row that scrolls sideways. */}
      <nav ref={strip} aria-label="Sections" className="no-scrollbar relative overflow-x-auto border-t-2 border-[#0D0D0D] xl:hidden">
        <div className="site-mono mx-auto flex w-max gap-2 px-4 py-2 text-[11px] font-bold uppercase lg:px-6">
          {links(false)}
        </div>
      </nav>
    </header>
  );
}
