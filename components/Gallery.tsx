"use client";

import { useState } from "react";
import { JijiBaiLogo } from "./Extras";
import type { Mood, Outfit } from "./three/kit";

/* The Kurti Lookbook: four sightings of cartoon Jensen hiding in kurtis. */

export type Cat = "work" | "escape";

export const EXHIBITS: {
  id: string;
  cat: Cat;
  where: string;
  badge: string;
  title: string;
  image: string;
  sweat: number;
  mood: Mood;
  outfit: NonNullable<Outfit>;
  blurb: string;
  excuse: string;
  spec: string;
  roasts: string[];
}[] = [
  {
    id: "01",
    cat: "work",
    where: "Office desk",
    badge: "100% fictional",
    title: "Indigo floral two-phone kurti",
    image: "/images/image_1.png",
    sweat: 74,
    mood: "panic",
    outfit: { body: 0x27306b, trim: 0xc81e1e, flower: 0xff5a4f },
    blurb:
      "Hand-block indigo and crimson cotton. Chosen for “breathable late nights at the office”, used to juggle two ringing phones at 11:42 pm.",
    excuse: "“The office runs hot, so I wear cotton. Both phones are for work. Both of them.”",
    spec: "Hand-block cotton · Sweat index 74% · Two deep side pockets for simultaneous buzzing.",
    roasts: [
      "The kurti is innocent. The man in it told both callers he was “in a tunnel”.",
      "Indigo hides coffee spills, not two overlapping calendar invites.",
      "Even the desk plant muted his notifications.",
    ],
  },
  {
    id: "02",
    cat: "work",
    where: "All-hands meeting",
    badge: "High airflow",
    title: "Mustard big-meeting kurti",
    image: "/images/image_2.png",
    sweat: 89,
    mood: "smug",
    outfit: { body: 0xe8b923, trim: 0x2f4bff, flower: 0x2f4bff },
    blurb:
      "Mustard and cobalt botanical print. Worn to present the quarterly plan while silencing a second phone with his elbow.",
    excuse: "“Mustard improves meeting attention by 14%. The ringing was a live demo.”",
    spec: "Mustard and cobalt floral weave · Sweat index 89% · Tested under conference-room lights.",
    roasts: [
      "He called the hemline “aerodynamic thermal management” during Q&A.",
      "Holding the clicker does not hide the burner phone in your other hand.",
      "The cat backstage already unplugged the projector.",
    ],
  },
  {
    id: "03",
    cat: "escape",
    where: "Two-dinner sprint",
    badge: "Busted at 8:14 pm",
    title: "Double-table cardio kurti",
    image: "/images/image_3.png",
    sweat: 96,
    mood: "panic",
    outfit: { body: 0x167a78, trim: 0xfff1d0, flower: 0xff8a3d },
    blurb:
      "Side-slit cotton built for starter-to-dessert dashes across the street. Both waiters still recognised the print.",
    excuse: "“I wasn’t at two restaurants. I was jogging past a bistro in a similar print.”",
    spec: "High-mobility side-slit cotton · Sweat index 96% · Zero resistance to garlic butter.",
    roasts: [
      "You can’t claim “identical twin” when the kurti has a sauce stain shaped like Goa.",
      "Waiter 1 returned his sunglasses to Waiter 2 before dessert.",
      "Sprinting in a kurti is bold. Sprinting between two dates is a crime.",
    ],
  },
  {
    id: "04",
    cat: "escape",
    where: "Boutique trunk show",
    badge: "Stealth mode",
    title: "Crimson embroidered hideaway",
    image: "/images/image_4.png",
    sweat: 81,
    mood: "idle",
    outfit: { body: 0xa3192b, trim: 0xfff1d0, flower: 0xfff1d0 },
    blurb:
      "Crimson and cream embroidered linen. Used as camouflage behind a kurti rack while two phones buzzed in his tote.",
    excuse: "“I’m behind this rack checking the stitching. For a client gift.”",
    spec: "Crimson and cream embroidered linen · Sweat index 81% · Pairs badly with loud ringtones.",
    roasts: [
      "Hiding behind hangers doesn’t work when your pompadour sticks out four inches.",
      "Two phones buzzing in a canvas tote sounds like angry bees.",
      "The shop asked if he needed a fitting room or a lawyer.",
    ],
  },
];

export const FILTERS: { key: "all" | Cat; label: string }[] = [
  { key: "all", label: "All exhibits" },
  { key: "work", label: "Office & meetings" },
  { key: "escape", label: "Dinner & escape" },
];

export const CLAIMS = [
  {
    tag: "Fabric excuse",
    claim: "“It’s for the airflow.”",
    truth: "He only wears breathable cotton when he is sprinting four streets between two reservations.",
  },
  {
    tag: "Pocket capacity",
    claim: "“Deep pockets for my ID badge.”",
    truth: "Left pocket: Phone A. Right pocket: Phone B. Both on silent, both vibrating.",
  },
  {
    tag: "Boutique alibi",
    claim: "“Picking up a gift.”",
    truth: "He bought three identical kurtis so he can change in a cab and nobody notices.",
  },
];

export function KurtiGallery() {
  const [filter, setFilter] = useState<"all" | Cat>("all");
  const [active, setActive] = useState("01");
  const [hover, setHover] = useState<string | null>(null);
  const [roastAt, setRoastAt] = useState<Record<string, number>>({});
  const [roasted, setRoasted] = useState(0);

  const shown = EXHIBITS.filter((e) => filter === "all" || e.cat === filter);
  const onStage = EXHIBITS.find((e) => e.id === (hover ?? active))!;
  const roast = (id: string) => {
    setRoasted((n) => n + 1);
    setRoastAt((r) => ({ ...r, [id]: ((r[id] ?? 0) + 1) % 3 }));
  };

  return (
    <section id="kurti" className="scroll-mt-16 border-b-[3px] border-ink bg-mist py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="tag-dont">Don&apos;t be Jensen by JIJI BAI · The kurti lookbook</p>
            <h2 className="h2x mt-3">
              Jensen&apos;s alibi <em>wardrobe.</em>
            </h2>
            <p className="lede mt-4">
              Four sightings of our cartoon Jensen in JIJI BAI-style kurtis, each one worn to
              juggle two calendars, dodge a question or hide behind a rack. Pick one to put him in
              it.
            </p>
          </div>
          <div className="nb w-full bg-paper p-5 sm:w-64">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-xs font-bold text-alarm uppercase">Wardrobe audit</span>
              <span className="border-[3px] border-ink bg-hi px-2 py-0.5 font-mono text-xs font-bold uppercase">
                4 exhibits
              </span>
            </div>
            <div className="mt-3 flex items-baseline justify-between border-t-[3px] border-ink pt-2">
              <span className="font-mono text-xs font-bold uppercase">Fits roasted</span>
              <span className="font-stamp text-5xl text-alarm tabular-nums" aria-live="polite">
                {roasted}
              </span>
            </div>
          </div>
        </div>

        <div role="tablist" aria-label="Filter the exhibits" className="reveal mt-10 flex flex-wrap gap-3">
          {FILTERS.map((f) => {
            const n = f.key === "all" ? EXHIBITS.length : EXHIBITS.filter((e) => e.cat === f.key).length;
            const on = filter === f.key;
            return (
              <button
                key={f.key}
                role="tab"
                aria-selected={on}
                onClick={() => {
                  setFilter(f.key);
                  const first = EXHIBITS.find((e) => f.key === "all" || e.cat === f.key)!;
                  if (f.key !== "all" && EXHIBITS.find((e) => e.id === active)!.cat !== f.key) setActive(first.id);
                }}
                className={`nb-press px-4 py-2 font-mono text-sm font-bold uppercase ${
                  on ? "bg-azure text-paper" : "bg-paper"
                }`}
              >
                {f.label} ({n})
              </button>
            );
          })}
        </div>

        <div className="reveal mt-8 grid gap-6 lg:grid-cols-[1fr_1.05fr]">
          <ul className="grid content-start gap-4 sm:grid-cols-2" onMouseLeave={() => setHover(null)}>
            {shown.map((e) => {
              const on = active === e.id;
              return (
                <li key={e.id}>
                  <article className={`nb flex h-full flex-col ${on ? "bg-hi" : "bg-paper"}`}>
                    <button
                      onClick={() => setActive(e.id)}
                      onMouseEnter={() => setHover(e.id)}
                      onFocus={() => setHover(e.id)}
                      onBlur={() => setHover(null)}
                      aria-pressed={on}
                      className="flex flex-1 flex-col p-4 text-left"
                    >
                      <span className="flex items-center justify-between gap-2 font-mono text-[11px] font-bold uppercase">
                        <span>
                          Exhibit {e.id} · {e.where}
                        </span>
                        <Swatch o={e.outfit} />
                      </span>
                      <img
                        src={e.image}
                        alt={e.title}
                        loading="lazy"
                        className="mt-3 aspect-square w-full border-[3px] border-ink object-cover"
                      />
                      <span className="mt-3 block font-stamp text-2xl leading-tight uppercase">{e.title}</span>
                      <span className="mt-2 block text-sm leading-snug font-semibold">{e.blurb}</span>
                      <span className="mt-3 inline-block self-start border-[3px] border-ink bg-paper px-2 py-0.5 font-mono text-xs font-bold uppercase">
                        Sweat: {e.sweat}%
                      </span>
                    </button>
                    <div className="border-t-[3px] border-ink p-4">
                      <p className="font-mono text-[11px] font-bold text-alarm uppercase">Cat verdict</p>
                      <p className="mt-1 text-sm font-semibold" aria-live="polite">
                        “{e.roasts[roastAt[e.id] ?? 0]}”
                      </p>
                      <button onClick={() => roast(e.id)} className="nb-btn mt-3 bg-alarm px-3 py-1.5 text-base text-paper">
                        Roast this fit
                      </button>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>

          <div className="nb-lg self-start overflow-hidden bg-paper lg:sticky lg:top-24">
            <div className="flex items-center justify-between border-b-[3px] border-ink bg-ink px-4 py-2 font-mono text-xs font-bold text-paper uppercase">
              <span>
                Exhibit {onStage.id} · {onStage.where}
              </span>
              <span className="bg-hi px-2 py-0.5 text-ink">{onStage.badge}</span>
            </div>
            <div className="dots relative h-[340px] bg-peri">
              <img
                src={onStage.image}
                alt={onStage.title}
                className="absolute inset-0 size-full object-contain"
              />
              <span className="absolute bottom-3 left-3 border-[3px] border-ink bg-hi px-2 py-1 font-mono text-[11px] font-bold uppercase">
                Now wearing: {onStage.title}
              </span>
            </div>
            <div className="border-t-[3px] border-ink p-5">
              <p className="font-mono text-[11px] font-bold text-azure uppercase">His official alibi</p>
              <p className="mt-1 text-lg font-bold">{onStage.excuse}</p>
              <p className="mt-3 border-t-[3px] border-ink pt-3 font-mono text-[11px] font-bold text-alarm uppercase">
                Fabric &amp; sweat spec
              </p>
              <p className="mt-1 text-sm font-semibold">{onStage.spec}</p>
              <a
                href="https://jijibai.com"
                target="_blank"
                rel="noreferrer"
                className="nb-btn mt-4 flex items-center justify-center gap-2 bg-paper px-4 py-2.5 text-lg"
              >
                Shop real kurtis at <JijiBaiLogo className="text-lg" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <p className="reveal font-mono text-xs font-bold text-alarm uppercase">JIJI BAI field notes</p>
          <h3 className="reveal mt-2 font-stamp text-4xl uppercase sm:text-5xl">What he claims vs. reality</h3>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {CLAIMS.map((c) => (
              <div key={c.tag} className="reveal nb bg-paper p-5">
                <p className="font-mono text-[11px] font-bold text-azure uppercase">{c.tag}</p>
                <p className="mt-2 text-xl font-bold">{c.claim}</p>
                <p className="mt-2 text-sm font-semibold">
                  <b>Reality:</b> {c.truth}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Swatch({ o }: { o: NonNullable<Outfit> }) {
  const hex = (n: number) => `#${n.toString(16).padStart(6, "0")}`;
  return (
    <span className="flex shrink-0 border-2 border-ink" aria-hidden>
      {[o.body, o.trim, o.flower].map((c, i) => (
        <span key={i} className="size-3.5" style={{ background: hex(c) }} />
      ))}
    </span>
  );
}
