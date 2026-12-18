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

/* ------------------------------------------------------------- How it works */

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-16 border-b-[3px] border-ink bg-paper py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal nb flex flex-wrap items-center justify-center gap-x-6 gap-y-2 bg-ink px-6 py-5 text-paper">
          <span className="font-stamp text-4xl text-[#8ea0ff] uppercase sm:text-6xl">TGlobal</span>
          <span className="font-stamp text-4xl text-hi sm:text-6xl">×</span>
          <span className="font-stamp text-4xl text-[#ff8a80] uppercase sm:text-6xl">JIJI BAI</span>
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
          The site itself never sends a message to anyone. Hint cards go out only if you send them.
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
          <p className="mt-1 font-stamp text-5xl leading-none uppercase sm:text-6xl">
            {be ? "TGlobal" : "JIJI BAI"}
          </p>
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
        persons, living or sweating, is coincidental. This site sends no messages and
        gives no real advice. Please don&apos;t be him.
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
