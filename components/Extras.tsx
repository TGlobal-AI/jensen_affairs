"use client";

import { useEffect, useState } from "react";
import Scene, { Tilt } from "./Scene";

/* -------------------------------------------------------------------- Press */

const PRESS = [
  { outlet: "The Daily Regret", quote: "Deeply irresponsible." },
  { outlet: "Houseplant Weekly", quote: "We saw everything." },
  { outlet: "Suspicious Times", quote: "We asked them to stop emailing us." },
  { outlet: "Mum's Group Chat", quote: "Is this what you do all day?" },
  { outlet: "The Cat", quote: "No comment. (It knows.)" },
  { outlet: "Lawyers Monthly", quote: "A promising source of future work." },
];

export function Press() {
  const row = [...PRESS, ...PRESS];
  return (
    <section className="border-b-[3px] border-ink bg-ink py-6 text-paper" aria-label="Fake press quotes">
      <p className="mb-4 text-center font-mono text-[11px] font-bold tracking-[0.3em] text-hi uppercase">
        As not featured in
      </p>
      <div className="overflow-hidden">
        <div className="marquee flex w-max gap-12 pr-12">
          {row.map((p, i) => (
            <figure key={i} className="flex shrink-0 items-baseline gap-3 whitespace-nowrap">
              <blockquote className="font-stamp text-3xl uppercase">“{p.quote}”</blockquote>
              <figcaption className="bg-hi px-2 py-0.5 font-mono text-xs font-bold text-navy uppercase">
                {p.outlet}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Brand logos */

// TGlobal's own mark and wordmark, as drawn on tglobal.in. Sized by font-size.
export function TGlobalLogo({ className = "" }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="TGlobal"
      className={`inline-flex items-end gap-[0.14em] leading-none font-semibold tracking-[-0.04em] normal-case ${className}`}
    >
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className="size-[1em]">
        <path d="M7.67969 0C7.85641 5.28913e-06 8 0.143585 8 0.320312V6.80371C8.14783 7.05535 8.31099 7.29724 8.48535 7.47852C8.66843 7.66878 8.91202 7.84328 9.16699 8H14.8789C15.1339 7.84327 15.3775 7.66878 15.5605 7.47852C15.7169 7.31599 15.8643 7.10485 16 6.88184V0.320312C16 0.143581 16.1436 0 16.3203 0H39.6797C39.8564 5.28913e-06 40 0.143585 40 0.320312V7.67969C40 7.85642 39.8564 7.99999 39.6797 8H16.8486C16.684 8.10626 16.5313 8.21542 16.4092 8.32715C16.2613 8.46245 16.1248 8.62834 16 8.80664V31.0596C16.1038 31.2149 16.2114 31.3602 16.3252 31.4785C16.5083 31.6688 16.7519 31.8433 17.0068 32H31.6797C31.8564 32 32 32.1436 32 32.3203V39.6797C32 39.8564 31.8564 40 31.6797 40H16.3203C16.1436 40 16 39.8564 16 39.6797V32.9824C15.8459 32.7386 15.6718 32.5058 15.4766 32.3271C15.3545 32.2154 15.2017 32.1062 15.0371 32H8.32031C8.14358 32 8 31.8564 8 31.6797V8.74121C7.8879 8.58778 7.76643 8.44586 7.63672 8.32715C7.51447 8.21531 7.36112 8.10635 7.19629 8H0.320312C0.143581 8 0 7.85642 0 7.67969V0.320312C0 0.143581 0.143581 0 0.320312 0H7.67969ZM39.6797 16C39.8564 16 40 16.1436 40 16.3203V23.6797C40 23.8564 39.8564 24 39.6797 24H32.3203C32.1436 24 32 23.8564 32 23.6797V16.3203C32 16.1436 32.1436 16 32.3203 16H39.6797Z" fill="currentColor" />
      </svg>
      <span aria-hidden="true">tglobal</span>
    </span>
  );
}

// JIJI BAI's own wordmark (black on transparent). `light` turns it white for dark backgrounds.
export function JijiBaiLogo({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/jijibai.png"
      alt="JIJI BAI"
      width={301}
      height={52}
      className={`inline-block h-[0.8em] w-auto ${light ? "invert" : ""} ${className}`}
    />
  );
}

/* ------------------------------------------------------------- How it works */

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-16 border-b-[3px] border-ink bg-paper py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal nb flex flex-wrap items-center justify-center gap-x-6 gap-y-2 bg-ink px-6 py-5 text-paper">
          <TGlobalLogo className="text-4xl text-paper sm:text-6xl" />
          <span className="font-stamp text-4xl text-hi sm:text-6xl">×</span>
          <JijiBaiLogo light className="text-4xl sm:text-6xl" />
          <span className="w-full text-center font-mono text-xs font-bold tracking-widest uppercase">
            A collaboration nobody approved
          </span>
        </div>
        <p className="reveal eyebrow mt-12">How it works</p>
        <h2 className="reveal h2x mt-4">
          One Jensen. <em>Two sides.</em>
        </h2>
        <p className="reveal lede mt-4">
          Jensen is a made-up man who runs a big job and far too many relationships. This site
          is a joke with two halves: TGlobal takes his side, JIJI BAI takes the other. Pick the
          one you came for.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <a href="#be" className="reveal nb-press block bg-paper p-7">
            <span className="tag-be">Side A · Be Jensen · by TGlobal</span>
            <span className="mt-4 block font-stamp text-4xl uppercase">Learn to manage it all</span>
            <span className="mt-2 block text-lg">
              How to become Jensen: juggling work, a love life and your affairs.
            </span>
            <ul className="mt-4 space-y-1 text-lg font-bold">
              <li>1. The playbook: six rules and a full day&apos;s schedule</li>
              <li>2. Your dashboard: alibis, clashes, no sleep</li>
              <li>3. The risk calculator: how close to caught</li>
            </ul>
            <span className="mt-4 block border-t-[3px] border-ink pt-3 text-base">
              <b>TGlobal</b> is an AI-native software company. They build things properly. This
              is not one of those things.
            </span>
            <span className="mt-4 block font-bold text-azure underline underline-offset-4">
              Go to Be Jensen ↓
            </span>
          </a>
          <a href="#dont" className="reveal nb-press block bg-paper p-7">
            <span className="tag-dont">Side B · Don&apos;t be Jensen · by JIJI BAI</span>
            <span className="mt-4 block font-stamp text-4xl uppercase">Stop the next Jensen</span>
            <span className="mt-2 block text-lg">
              We don&apos;t support Jensen. Know one? Hint that it is about to come out.
            </span>
            <ul className="mt-4 space-y-1 text-lg font-bold">
              <li>1. Spot a Jensen, then send a hint by email or SMS</li>
              <li>2. Practice round: try it on cartoon Jensen</li>
              <li>3. The quiz: check you are not him</li>
            </ul>
            <span className="mt-4 block border-t-[3px] border-ink pt-3 text-base">
              <b>JIJI BAI</b> makes printed cotton and linen kurti sets, co-ord sets and short
              kurtis. They have a 5-day exchange. Not on Jensens.
            </span>
            <span className="mt-4 block font-bold text-alarm underline underline-offset-4">
              Go to Don&apos;t be Jensen ↓
            </span>
          </a>
        </div>
        <p className="reveal mt-6 font-mono text-sm">
          A hint email goes out from our address only when you press send, and it says it came from this parody site.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Partner banner */

export function Partner({ side }: { side: "be" | "dont" }) {
  const be = side === "be";
  return (
    <section className={`border-b-[3px] border-ink px-5 py-10 text-paper ${be ? "bg-azure" : "bg-alarm"}`}>
      <div className="reveal mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-bold tracking-widest uppercase">
            {be ? "Side A was brought to you by" : "Side B was brought to you by"}
          </p>
          {be ? (
            <p className="mt-3">
              <TGlobalLogo className="text-5xl sm:text-6xl" />
            </p>
          ) : (
            <p className="mt-3">
              <JijiBaiLogo light className="text-5xl sm:text-6xl" />
            </p>
          )}
          <p className="mt-3 text-lg font-semibold">
            {be
              ? "Software, without the friction. If you want something managed properly, ask them about software, not this."
              : "Printed cotton and linen kurti sets, co-ord sets and short kurtis. Dress well for the day you stop putting up with a Jensen."}
          </p>
        </div>
        <a
          href={be ? "https://tglobal.in" : "https://jijibai.com"}
          target="_blank"
          rel="noreferrer"
          className="nb-btn bg-paper px-7 py-4 text-2xl text-navy"
        >
          {be ? "Visit tglobal.in" : "Visit jijibai.com"}
        </a>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Evidence */

const EXHIBITS = [
  { src: "/photos/doors.jpg", tag: "Exhibit A", note: "Two rooms. One “conference”.", rot: -5, pos: "object-center" },
  { src: "/photos/wine.jpg", tag: "Exhibit B", note: "Table for two. Booked twice. Same night.", rot: 3, pos: "object-center" },
  { src: "/photos/rain.jpg", tag: "Exhibit C", note: "The view from “working late”.", rot: -2, pos: "object-center" },
  { src: "/photos/motel.jpg", tag: "Exhibit D", note: "Vacancy: yes. Dignity: no.", rot: 6, pos: "object-bottom" },
];

export function Evidence() {
  return (
    <section className="relative overflow-hidden border-b-[3px] border-ink bg-paper py-24">
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Case file #0001 · entirely staged</p>
            <h2 className="h2x mt-4">
              The evidence <em>so far.</em>
            </h2>
          </div>
          <p className="nb max-w-xs bg-hi p-3 font-mono text-sm font-bold">
            Stock photos. Nobody in them did anything wrong, which is more than we can say for
            Jensen.
          </p>
        </div>
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {EXHIBITS.map((x, i) => (
            <figure
              key={x.tag}
              className={`reveal polaroid relative ${i % 2 ? "lg:mt-12" : ""}`}
              style={{ rotate: `${x.rot}deg` }}
            >
              <span className="sticky-tape" aria-hidden />
              <img
                src={x.src}
                alt=""
                loading="lazy"
                className={`aspect-square w-full border-[3px] border-ink object-cover ${x.pos}`}
              />
              <figcaption className="px-1 py-4">
                <span className="bg-ink px-2 py-0.5 font-mono text-[11px] font-bold text-hi uppercase">
                  {x.tag}
                </span>
                <span className="mt-2 block text-lg leading-snug font-bold">{x.note}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Pricing */

const TIERS = [
  {
    name: "Jensen Basic",
    price: "Free",
    sub: "you pay later, emotionally",
    perks: ["1 alibi, reused forever", "Standard-issue guilt", "Community support (the cat)"],
  },
  {
    name: "Jensen Pro",
    price: "Your dignity",
    sub: "billed monthly",
    perks: ["Unlimited “working late”", "Calendar clash alarms", "Priority sweating"],
    featured: true,
  },
  {
    name: "Jensen Enterprise",
    price: "Call a lawyer",
    sub: "custom heartbreak at scale",
    perks: ["Dedicated excuse manager", "Global time-zone chaos", "Complimentary suitcase by the door"],
  },
];

export function Pricing() {
  const [nope, setNope] = useState<string | null>(null);
  return (
    <section className="relative overflow-hidden border-b-[3px] border-ink bg-mist py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal text-center">
          <p className="eyebrow">Pricing · also a joke</p>
          <h2 className="mt-3 h2x">
            Simple, transparent, <em>regrettable.</em>
          </h2>
          <Scene variant="ring" className="mx-auto mt-2 size-36" />
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TIERS.map((t) => (
            <Tilt key={t.name} className={t.featured ? "md:-mt-5" : ""}>
            <div
              className={`nb-lg relative flex h-full flex-col p-7 ${t.featured ? "bg-hi" : "bg-paper"}`}
            >
              {t.featured && (
                <span className="absolute -top-4 right-5 rotate-6 border-[3px] border-ink bg-alarm px-2 py-0.5 font-stamp text-base text-paper uppercase">
                  Most regretted
                </span>
              )}
              <p className="font-mono text-sm font-bold uppercase">{t.name}</p>
              <p className="mt-3 font-stamp text-5xl leading-none uppercase">{t.price}</p>
              <p className="mt-2 text-sm font-semibold">{t.sub}</p>
              <ul className="mt-6 flex-1 space-y-2.5 text-navy">
                {t.perks.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="font-bold">✗</span>
                    {p}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => setNope(t.name)}
                className="nb-btn mt-7 bg-ink py-3 text-xl text-paper hover:bg-alarm"
              >
                {nope === t.name ? "Please reconsider your life." : "Get started"}
              </button>
            </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------- FAQ */

const FAQS = [
  [
    "What is this site?",
    "A joke with two sides. Be Jensen: how to manage work, a love life and your affairs. Don't be Jensen: we don't support him, so you can send a Jensen you know a hint.",
  ],
  ["Is this legal?", "Is anything? (Yes. It is a joke website about a cartoon man.)"],
  ["Is Jensen a real person?", "No. Jensen is a made-up character and is not based on anyone. He is a 3D model with a moustache and poor judgement."],
  ["Can I get a refund?", "You can't even get forgiveness."],
  ["Does the Hint Machine really message people?", "No. The practice round messages a cartoon phone. The hint cards open your own email or SMS app with the text filled in, and you press send."],
  ["Will this fix my relationship?", "Our legal team has asked us to laugh for exactly four seconds and then say no."],
  ["How do I cancel?", "Close the tab. Then call your mother. She worries."],
];

export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-16 border-b-[3px] border-ink bg-paper py-24 text-navy">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="reveal h2x">
            Frequently asked, <span className="hl">rarely answered</span>
          </h2>
          <div className="reveal mt-8 flex items-end gap-2">
            <Scene variant="plant" className="size-52 shrink-0" />
            <p className="nb mb-8 bg-hi px-3 py-2 font-mono text-sm font-bold">
              The houseplant. It has seen everything.
            </p>
          </div>
        </div>
        <div className="reveal space-y-4">
          {FAQS.map(([q, a]) => (
            <details key={q} className={`group nb bg-paper`}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-xl font-bold">
                {q}
                <span className="grid size-9 shrink-0 place-items-center border-[3px] border-ink bg-hi font-mono text-2xl leading-none font-bold transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="border-t-[3px] border-ink p-5 text-lg">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- Footer */

export function Footer() {
  return (
    <footer className="bg-hi px-5 py-12 text-center text-sm text-navy">
      <p className="font-stamp text-[clamp(3rem,13vw,11rem)] leading-none uppercase">Jensen Affairs</p>
      <p className="mt-2 font-stamp text-2xl uppercase">
        A{" "}
        <a href="https://tglobal.in" target="_blank" rel="noreferrer" className="underline underline-offset-4">
          TGlobal
        </a>{" "}
        ×{" "}
        <a href="https://jijibai.com" target="_blank" rel="noreferrer" className="underline underline-offset-4">
          JIJI BAI
        </a>{" "}
        collaboration
      </p>
      <p className="mx-auto mt-4 max-w-xl font-semibold">
        This is satire. Jensen is a fictional cartoon character and any resemblance to real
        persons, living or sweating, is coincidental. Hint emails go out only when a
        visitor sends one. This site gives no real advice. Please don&apos;t be him.
      </p>
      <p className="mt-4 font-mono text-[11px] uppercase">
        Photos via Pexels: Steven Van Elk, AS Photography, Milada Vigerova, Julian Dahl
      </p>
    </footer>
  );
}

/* ------------------------------------------------------------------- Toasts */

const NOTES = [
  "“Plumber 2” is typing…",
  "Your alibi has expired.",
  "Mum wants to talk.",
  "Reminder: you have two anniversaries today.",
  "The houseplant has left the group.",
  "Low battery on phone 3 of 3.",
  "“Definitely Just A Colleague” sent a 🌹",
];

export function Toasts() {
  const [muted, setMuted] = useState(false);
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null);

  useEffect(() => {
    if (muted) return;
    let n = 0;
    let hide: ReturnType<typeof setTimeout>;
    const show = () => {
      setToast({ id: n, text: NOTES[n % NOTES.length] });
      n += 1;
      hide = setTimeout(() => setToast(null), 4500);
    };
    const first = setTimeout(show, 5000);
    const loop = setInterval(show, 9000);
    return () => {
      clearTimeout(first);
      clearTimeout(hide);
      clearInterval(loop);
    };
  }, [muted]);

  if (muted || !toast) return null;
  return (
    <div
      key={toast.id}
      className="toast-in nb fixed right-4 bottom-4 z-40 flex max-w-xs items-start gap-3 bg-paper p-4 text-navy"
      role="status"
    >
      <span className="mt-0.5 text-xl">📱</span>
      <div className="text-sm">
        <p className="font-bold">{toast.text}</p>
        <button
          onClick={() => setMuted(true)}
          className="mt-1 text-xs text-navy/70 underline underline-offset-2"
        >
          Mute Jensen&apos;s phone
        </button>
      </div>
    </div>
  );
}
