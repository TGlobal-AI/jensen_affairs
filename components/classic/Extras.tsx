"use client";

import { useEffect, useState } from "react";
import { Tilt } from "../Scene";
import { JijiBaiLogo, TGlobalLogo } from "../Extras";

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

/* ----------------------------------------------------------------- Evidence */

const EXHIBITS = [
  { src: "/photos/doors.jpg", tag: "Exhibit A", note: "Two rooms. One “conference”.", rot: -5, pos: "object-center" },
  { src: "/photos/wine.jpg", tag: "Exhibit B", note: "Table for two. Booked twice. Same night.", rot: 3, pos: "object-center" },
  { src: "/photos/rain.jpg", tag: "Exhibit C", note: "The view from “working late”.", rot: -2, pos: "object-center" },
  { src: "/photos/motel.jpg", tag: "Exhibit D", note: "Vacancy: yes. Dignity: no.", rot: 6, pos: "object-bottom" },
];

export function Evidence() {
  return (
    <section id="evidence" className="relative scroll-mt-16 overflow-hidden border-b-[3px] border-ink bg-paper py-24">
      <div className="dots absolute inset-0 opacity-[0.07]" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Case file #0001 · entirely staged</p>
            <h2 className="h2x mt-4">
              The evidence <em className="!bg-alarm !text-white">so far.</em>
            </h2>
          </div>
          <p className="nb max-w-xs rotate-2 bg-hi p-3 font-mono text-xs font-bold uppercase">
            Stock photos. Nobody in them did anything wrong, which is more than we can say for
            Jensen.
          </p>
        </div>
        <figure className="reveal nb-lg mx-auto mt-14 max-w-3xl overflow-hidden bg-paper">
          <img
            src="/images/evidence-double-booked.png"
            alt="Jensen in a floral kurti sprinting between two dinner tables"
            className="aspect-[4/3] w-full border-b-4 border-ink object-cover"
            loading="lazy"
          />
          <figcaption className="flex justify-between gap-3 p-4 font-mono text-xs font-bold uppercase">
            <span>Exhibit 00 · Double booked</span>
            <span className="text-alarm">Verified by cat</span>
          </figcaption>
        </figure>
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
    <section id="pricing" className="relative scroll-mt-16 overflow-hidden border-b-[3px] border-ink bg-peri py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal text-center">
          <p className="eyebrow">Pricing</p>
          <h2 className="mt-3 h2x">
            Simple, transparent, <em>regrettable.</em>
          </h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TIERS.map((t) => (
            <Tilt key={t.name} className={t.featured ? "md:-mt-5 md:rotate-1" : ""}>
            <div
              className={`nb-lg relative flex h-full flex-col p-7 ${t.featured ? "bg-hi" : "bg-paper"}`}
            >
              {t.featured && (
                <span className="absolute -top-4 right-5 rotate-6 border-[3px] border-ink bg-pink px-2 py-0.5 font-stamp text-base text-navy uppercase">
                  Most regretted
                </span>
              )}
              <p className="font-mono text-sm font-bold uppercase">{t.name}</p>
              <p className="mt-3 font-stamp text-5xl leading-none uppercase">{t.price}</p>
              <p className="mt-2 text-sm font-semibold">{t.sub}</p>
              <ul className="mt-6 flex-1 space-y-2.5 text-navy/85">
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
  ["Is this legal?", "Is anything? (Yes. It is a joke website about a cartoon man.)"],
  ["Is Jensen a real person?", "No. Jensen is a cartoon with poor judgement."],
  ["Can I get a refund?", "You can't even get forgiveness."],
  ["Does this site really message people?", "The hint cards do: pick one, type an address, and we send one polite email from our side. The practice round only messages a cartoon phone."],
  ["Who is behind this?", "TGlobal took Side A and JIJI BAI took Side B. It is a parody collaboration."],
  ["Will this fix my relationship?", "Our legal team has asked us to laugh for exactly four seconds and then say no."],
  ["How do I cancel?", "Close the tab. Then call your mother. She worries."],
];

export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-16 border-b-[3px] border-ink bg-mist py-24 text-navy">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="reveal h2x">
            Frequently asked, <span className="hl">rarely answered</span>
          </h2>
          <div className="reveal mt-8 flex items-end gap-2">
            <p className="nb mb-8 rotate-2 bg-lime px-3 py-2 font-mono text-xs font-bold uppercase">
              The houseplant. It has seen everything.
            </p>
          </div>
        </div>
        <div className="reveal space-y-4">
          {FAQS.map(([q, a], i) => (
            <details key={q} className={`group nb bg-paper open:bg-hi ${i % 2 ? "lg:ml-6" : ""}`}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-xl font-bold">
                {q}
                <span className="grid size-9 shrink-0 place-items-center border-[3px] border-ink bg-pink font-mono text-2xl leading-none font-bold transition group-open:rotate-45">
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
      <p className="mt-3 font-mono text-xs font-bold tracking-widest uppercase">A parody collaboration</p>
      <p className="mt-3 flex flex-wrap items-center justify-center gap-4">
        <a
          href="https://tglobal.in"
          target="_blank"
          rel="noreferrer"
          className="nb-press bg-azure px-4 py-2 text-paper"
        >
          <TGlobalLogo className="text-3xl" />
        </a>
        <span className="font-stamp text-3xl">×</span>
        <a
          href="https://jijibai.com"
          target="_blank"
          rel="noreferrer"
          className="nb-press bg-alarm px-4 py-3"
        >
          <JijiBaiLogo light className="text-3xl" />
        </a>
      </p>
      <p className="mt-5">
        <a
          href="https://x.com/JensenAffairs"
          target="_blank"
          rel="noreferrer"
          className="nb-press inline-flex items-center gap-2 bg-ink px-4 py-2 font-mono text-xs font-bold tracking-wider text-paper uppercase"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          Follow @JensenAffairs
        </a>
      </p>
      <p className="mx-auto mt-5 max-w-xl font-semibold">
        This is satire. Jensen is a fictional cartoon character and any resemblance to real
        persons, living or sweating, is coincidental. Hint emails go out only when a visitor
        sends one. This site gives no real advice. Please don&apos;t be him.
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
          className="mt-1 text-xs text-navy/60 underline underline-offset-2"
        >
          Mute Jensen&apos;s phone
        </button>
      </div>
    </div>
  );
}
