"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { JijiBaiLogo, TGlobalLogo } from "./Extras";
import { CLAIMS, EXHIBITS, FILTERS, type Cat } from "./Gallery";

/* The Kurti Gallery as its own page, following the Stitch gallery frames. */

const INK = "border-2 border-[#0D0D0D]";
const SWEAT_TONE = (n: number) => (n >= 85 ? "bg-[#FFE4E2] text-[#690005]" : "bg-[#DFE0FF] text-[#001A97]");

export default function GalleryPage() {
  const [filter, setFilter] = useState<"all" | Cat>("all");
  const [roastAt, setRoastAt] = useState<Record<string, number>>({});
  const [roasted, setRoasted] = useState(0);
  const [open, setOpen] = useState<string | null>(null);

  const shown = EXHIBITS.filter((e) => filter === "all" || e.cat === filter);
  const inspected = EXHIBITS.find((e) => e.id === open) ?? null;
  const roast = (id: string) => {
    setRoasted((n) => n + 1);
    setRoastAt((r) => ({ ...r, [id]: ((r[id] ?? 0) + 1) % 3 }));
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="min-h-screen bg-[#FAF6E9] font-body text-[#0D0D0D]">
      <div className="overflow-hidden border-b-2 border-[#0D0D0D] bg-[#0D0D0D] py-2 text-[#FAF6E9]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 lg:px-6">
          <span className="font-mono text-[11px] font-bold tracking-wider text-[#FFE600] uppercase">
            ★ A TGLOBAL × JIJI BAI COLLABORATION · PARODY ★
          </span>
          <span className="hidden font-mono text-[11px] font-bold tracking-wider uppercase md:block">
            THE KURTI LOOKBOOK · HIGH-AIRFLOW ALIBIS · THE CAT SAW EVERYTHING
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b-2 border-[#0D0D0D] bg-[#FAF6E9]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 py-3 lg:px-6">
          <Link href="/" className={`${INK} bg-[#FFE600] px-2 py-1 font-stamp text-xl uppercase sm:text-2xl`}>
            Jensen Affairs
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-6 font-mono text-sm font-bold uppercase lg:flex">
            <Link href="/#workspace" className="hover:underline">Side A / B</Link>
            <Link href="/#evidence" className="hover:underline">Case File</Link>
            <a href="#gallery-grid" aria-current="page" className="text-[#002CE2] underline decoration-2 underline-offset-4">
              Kurti Gallery
            </a>
            <a href="#cat-audit" className="hover:underline">Cat Audit</a>
          </nav>
          <div className="flex gap-2">
            <Link href="/#workspace" className="brutal-button bg-[#002CE2] px-3 py-2 font-mono text-xs font-bold text-white uppercase">
              Be Jensen
            </Link>
            <Link href="/#workspace" className="brutal-button bg-[#C81E1E] px-3 py-2 font-mono text-xs font-bold text-white uppercase">
              Don&apos;t
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-[1200px] border-b-2 border-[#0D0D0D] px-4 py-10 lg:px-6 lg:py-12">
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="flex flex-col gap-4 lg:col-span-8">
              <span className={`${INK} self-start bg-[#0D0D0D] px-2 py-1 font-mono text-xs font-bold text-[#FFE600] uppercase`}>
                JIJI BAI × TGLOBAL · THE KURTI LOOKBOOK
              </span>
              <h1 className="font-stamp text-[32px] leading-none uppercase sm:text-[48px] lg:text-[64px]">
                <span className="block">Jensen&apos;s alibi</span>
                <span className={`${INK} mt-1 inline-block bg-[#FFE600] px-2`}>wardrobe.</span>
              </h1>
              <p className="max-w-prose text-[15px] leading-6 text-[#3D3B35] sm:text-lg sm:leading-7">
                Four documented sightings of our cartoon anti-hero in breathable cotton kurtis, each worn to sprint
                between two calendars, dodge a meeting question, or hide behind a boutique rack.
              </p>
            </div>
            <div className="lg:col-span-4">
              <div className="brutal-shadow flex flex-col gap-2 bg-white p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#C81E1E] uppercase">Wardrobe audit</span>
                  <span className={`${INK} bg-[#FFE600] px-2 py-1 font-mono text-xs font-bold uppercase`}>4 exhibits</span>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-t-2 border-[#0D0D0D] pt-2">
                  <span className="font-mono text-xs font-bold text-[#3D3B35] uppercase">Fits roasted</span>
                  <span id="total-roasts" aria-live="polite" className="font-stamp text-4xl text-[#C81E1E] tabular-nums">
                    {roasted}
                  </span>
                </div>
                <p className="text-[13px] leading-[18px] text-[#3D3B35]">
                  Open any exhibit to inspect his excuse, or roast the outfit. The cat is keeping score.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="gallery-grid" className="mx-auto max-w-[1200px] scroll-mt-20 px-4 py-10 lg:px-6 lg:py-12">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div role="tablist" aria-label="Filter kurti exhibits" className="brutal-shadow-sm grid w-full grid-cols-3 gap-1 bg-white p-1 sm:inline-flex sm:w-auto sm:flex-wrap sm:gap-2">
              {FILTERS.map((f) => {
                const n = f.key === "all" ? EXHIBITS.length : EXHIBITS.filter((e) => e.cat === f.key).length;
                const on = filter === f.key;
                const mobileLabel = f.key === "all" ? "All" : f.key === "work" ? "Stage" : "Escape";
                return (
                  <button
                    key={f.key}
                    role="tab"
                    aria-selected={on}
                    onClick={() => setFilter(f.key)}
                    className={`w-full border-2 px-1 py-2 text-center font-mono text-[10px] font-bold uppercase sm:w-auto sm:px-4 sm:text-xs ${
                      on ? "border-[#0D0D0D] bg-[#002CE2] text-white" : "border-transparent bg-white hover:bg-[#EAE4D0]"
                    }`}
                  >
                    <span className="sm:hidden">{mobileLabel} ({n})</span>
                    <span className="hidden sm:inline">{f.label} ({n})</span>
                  </button>
                );
              })}
            </div>
            <span aria-live="polite" className="w-full text-center font-mono text-xs font-bold text-[#3D3B35] uppercase sm:w-auto">
              Showing {shown.length} of {EXHIBITS.length} documented kurti sightings
            </span>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {shown.map((e) => (
              <article key={e.id} className="brutal-shadow flex flex-col justify-between overflow-hidden bg-white">
                <div>
                  <div className="flex items-center justify-between gap-2 border-b-2 border-[#0D0D0D] bg-[#EFE9D5] px-4 py-2">
                    <span className="font-mono text-xs font-bold uppercase">
                      Exhibit {e.id} · {e.where}
                    </span>
                    <span className={`${INK} shrink-0 bg-[#FFE600] px-2 py-1 font-mono text-xs font-bold uppercase`}>{e.badge}</span>
                  </div>
                  <img
                    src={e.image}
                    alt={`Cartoon Jensen wearing ${e.title}`}
                    loading="lazy"
                    className="block aspect-square w-full border-b-2 border-[#0D0D0D] object-cover"
                  />
                  <div className="flex flex-col gap-4 p-6">
                    <div className="flex items-start justify-between gap-4">
                      <h2 className="font-stamp text-2xl leading-7 uppercase">{e.title}</h2>
                      <span className={`${INK} shrink-0 px-2 py-1 font-mono text-xs font-bold uppercase ${SWEAT_TONE(e.sweat)}`}>
                        Sweat: {e.sweat}%
                      </span>
                    </div>
                    <p className="text-[15px] leading-[22px] text-[#3D3B35]">{e.blurb}</p>
                    <div className={`${INK} flex flex-col gap-1 bg-[#F5F0DF] p-2`}>
                      <span className="font-mono text-xs font-bold text-[#C81E1E] uppercase">Cat verdict</span>
                      <p aria-live="polite" className="text-[13px] leading-[18px]">
                        “{e.roasts[roastAt[e.id] ?? 0]}”
                      </p>
                    </div>
                  </div>
                </div>
                <footer className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#0D0D0D] bg-[#F5F0DF] px-6 py-4">
                  <button onClick={() => setOpen(e.id)} className="brutal-button bg-[#002CE2] px-4 py-1.5 font-mono text-xs font-bold text-white uppercase">
                    Inspect alibi
                  </button>
                  <button onClick={() => roast(e.id)} className="brutal-button bg-[#C81E1E] px-4 py-1.5 font-mono text-xs font-bold text-white uppercase">
                    Roast this fit
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </section>

        <section id="cat-audit" className="scroll-mt-20 border-y-2 border-[#0D0D0D] bg-[#EFE9D5] py-10 lg:py-12">
          <div className="mx-auto max-w-[1200px] px-4 lg:px-6">
            <span className="font-mono text-xs font-bold text-[#C81E1E] uppercase">JIJI BAI field notes</span>
            <h2 className="mt-1 font-stamp text-[28px] leading-8 uppercase lg:text-5xl lg:leading-[52px]">What he claims vs. reality</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {CLAIMS.map((c, i) => (
                <div key={c.tag} className="brutal-shadow-sm flex flex-col gap-2 bg-white p-6">
                  <span className={`font-mono text-xs font-bold uppercase ${["text-[#002CE2]", "text-[#C81E1E]", "text-[#0D0D0D]"][i % 3]}`}>
                    {c.tag}
                  </span>
                  <h3 className="text-xl leading-7 font-bold">{c.claim}</h3>
                  <p className="text-[15px] leading-[22px] text-[#3D3B35]">Reality: {c.truth}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#0D0D0D] py-10 text-[#FAF6E9] lg:py-12">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between lg:px-6">
            <div>
              <h2 className="font-stamp text-[28px] leading-8 uppercase lg:text-5xl lg:leading-[52px]">
                Seen a man in a floral kurti sprinting?
              </h2>
              <p className="mt-1 text-[15px] text-[#FFE600]">
                Head back to the main dossier and send him a hint card before dessert arrives.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-4">
              <Link href="/" className="brutal-button bg-[#FFE600] px-6 py-2 font-mono text-sm font-bold text-[#0D0D0D] uppercase">
                Back to dossier
              </Link>
              <Link href="/#workspace" className="brutal-button bg-[#C81E1E] px-6 py-2 font-mono text-sm font-bold text-white uppercase">
                Send a hint
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-[#0D0D0D] bg-[#FFE600] py-10 lg:py-12">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between lg:px-6">
          <div>
            <p className="font-stamp text-[28px] leading-8 uppercase lg:text-5xl lg:leading-[52px]">Jensen Affairs</p>
            <p className="font-mono text-xs font-bold uppercase">A TGlobal × JIJI BAI collaboration</p>
            <p className="mt-2 max-w-prose text-[13px] leading-[18px]">
              This is satire. Jensen is fictional and any resemblance to real persons, living or sweating, is
              coincidental. Please don&apos;t be him.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-4">
            <a href="https://x.com/JensenAffairs" target="_blank" rel="noreferrer" aria-label="Follow @JensenAffairs on X" className="brutal-button flex items-center gap-2 bg-[#0D0D0D] px-4 py-2 font-mono text-xs font-bold text-white uppercase">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              @JensenAffairs
            </a>
            <a href="https://tglobal.in" target="_blank" rel="noreferrer" aria-label="Visit tglobal.in" className="brutal-button flex items-center bg-[#002CE2] px-4 py-2 text-white">
              <TGlobalLogo className="text-2xl" />
            </a>
            <a href="https://jijibai.com" target="_blank" rel="noreferrer" aria-label="Visit jijibai.com" className="brutal-button flex items-center bg-[#C81E1E] px-4 py-2">
              <JijiBaiLogo light className="text-2xl" />
            </a>
          </div>
        </div>
      </footer>

      {inspected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="alibi-title"
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#0D0D0D]/80 p-4 sm:p-8"
        >
          <div onClick={(ev) => ev.stopPropagation()} className="brutal-shadow w-full max-w-2xl overflow-hidden bg-white">
            <div className="flex items-center justify-between border-b-2 border-[#0D0D0D] bg-[#FFE600] px-6 py-3">
              <span className="font-mono text-xs font-bold uppercase">
                Exhibit {inspected.id} · {inspected.where}
              </span>
              <button autoFocus onClick={() => setOpen(null)} aria-label="Close" className="brutal-button size-10 bg-white font-stamp text-xl">
                ×
              </button>
            </div>
            <div className="grid items-start gap-6 p-6 sm:grid-cols-12">
              <img
                src={inspected.image}
                alt={`Cartoon Jensen wearing ${inspected.title}`}
                className={`${INK} block aspect-square w-full object-cover sm:col-span-5`}
              />
              <div className="flex flex-col gap-4 sm:col-span-7">
                <h3 id="alibi-title" className="font-stamp text-2xl leading-7 uppercase">{inspected.title}</h3>
                <div>
                  <span className="font-mono text-xs font-bold text-[#002CE2] uppercase">His official alibi</span>
                  <p className="mt-1 text-[15px] leading-[22px]">{inspected.excuse}</p>
                </div>
                <div className="border-t-2 border-[#0D0D0D] pt-2">
                  <span className="font-mono text-xs font-bold text-[#C81E1E] uppercase">Fabric &amp; sweat spec</span>
                  <p className="mt-1 text-[13px] leading-[18px] text-[#3D3B35]">{inspected.spec}</p>
                </div>
                <p aria-live="polite" className={`${INK} bg-[#F5F0DF] p-2 text-[13px] leading-[18px]`}>
                  “{inspected.roasts[roastAt[inspected.id] ?? 0]}”
                </p>
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => roast(inspected.id)} className="brutal-button bg-[#C81E1E] px-4 py-1.5 font-mono text-xs font-bold text-white uppercase">
                    Roast this fit
                  </button>
                  <button onClick={() => setOpen(null)} className="brutal-button bg-white px-4 py-1.5 font-mono text-xs font-bold uppercase">
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
