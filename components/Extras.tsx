"use client";

import { useEffect, useState } from "react";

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
    <section className="border-y border-navy/10 bg-mist py-6" aria-label="Fake press quotes">
      <p className="mb-4 text-center text-[11px] tracking-[0.35em] text-navy/40 uppercase">
        As not featured in
      </p>
      <div className="overflow-hidden">
        <div className="marquee flex w-max gap-12 pr-12">
          {row.map((p, i) => (
            <figure key={i} className="flex shrink-0 items-baseline gap-3 whitespace-nowrap">
              <blockquote className="font-display text-xl italic">“{p.quote}”</blockquote>
              <figcaption className="font-stamp text-sm tracking-wider text-accent uppercase">
                {p.outlet}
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
    <section className="bg-mist py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal text-center">
          <p className="text-xs font-semibold tracking-[0.3em] text-accent uppercase">Pricing</p>
          <h2 className="mt-3 font-display text-4xl tracking-tight sm:text-6xl">
            Simple, transparent, <em className="text-accent">regrettable.</em>
          </h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TIERS.map((t) => (
            <div
              key={t.name}
              className={`reveal relative flex flex-col rounded-xl border-2 p-7 ${
                t.featured ? "border-accent bg-paper" : "border-navy/15 bg-paper"
              }`}
            >
              {t.featured && (
                <span className="absolute -top-3 right-6 rotate-3 bg-hi px-2 py-0.5 font-stamp text-sm tracking-wide text-navy uppercase">
                  Most regretted
                </span>
              )}
              <p className="font-stamp text-2xl tracking-wide uppercase">{t.name}</p>
              <p className="mt-4 font-display text-4xl text-accent">{t.price}</p>
              <p className="text-sm text-navy/50 italic">{t.sub}</p>
              <ul className="mt-6 flex-1 space-y-2.5 text-navy/80">
                {t.perks.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="text-accent">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => setNope(t.name)}
                className="mt-7 rounded-full border-2 border-accent py-3 font-semibold transition hover:bg-accent hover:text-paper"
              >
                {nope === t.name ? "Please reconsider your life." : "Get started"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------- FAQ */

const FAQS = [
  ["Is this legal?", "Is anything? (Yes. It is a joke website about a cartoon man.)"],
  ["Is Jensen a real person?", "No. Jensen is a drawing with a moustache and poor judgement."],
  ["Can I get a refund?", "You can't even get forgiveness."],
  ["Does the Hint Machine really message people?", "No. It messages a cartoon phone owned by a cartoon. We checked."],
  ["Will this fix my relationship?", "Our legal team has asked us to laugh for exactly four seconds and then say no."],
  ["How do I cancel?", "Close the tab. Then call your mother. She worries."],
];

export function FAQ() {
  return (
    <section className="bg-sky py-24 text-navy">
      <div className="mx-auto max-w-3xl px-5">
        <h2 className="reveal text-center font-display text-4xl tracking-tight sm:text-6xl">
          Frequently asked, <span className="hl">rarely answered</span>
        </h2>
        <div className="reveal mt-10 divide-y-2 divide-navy border-y-2 border-navy">
          {FAQS.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-2xl">
                {q}
                <span className="font-stamp text-3xl transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-lg text-navy/75">{a}</p>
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
    <footer className="border-t border-paper/10 bg-navy px-5 py-10 text-center text-sm text-paper/55">
      <p className="font-display text-2xl text-paper">
        Jensen <span className="text-hi italic">Affairs</span>
      </p>
      <p className="mx-auto mt-3 max-w-xl">
        This is satire. Jensen is a fictional cartoon character and any resemblance to real
        persons, living or sweating, is coincidental. Nothing on this site sends messages or
        gives real advice. Please don&apos;t be him.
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
      className="toast-in fixed right-4 bottom-4 z-40 flex max-w-xs items-start gap-3 rounded-lg border border-navy/15 bg-paper p-4 text-navy shadow-2xl"
      role="status"
    >
      <span className="mt-0.5 text-xl">📱</span>
      <div className="text-sm">
        <p className="font-semibold">{toast.text}</p>
        <button
          onClick={() => setMuted(true)}
          className="mt-1 text-xs text-navy/50 underline underline-offset-2"
        >
          Mute Jensen&apos;s phone
        </button>
      </div>
    </div>
  );
}
