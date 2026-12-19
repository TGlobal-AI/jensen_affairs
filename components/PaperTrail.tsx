"use client";

import { useEffect, useState } from "react";

/* The paper trail: a card statement that confesses, an excuse generator, and a rotating Teams status. */

const INK = "border-2 border-[#0D0D0D]";
const LABEL = "font-mono text-xs font-bold tracking-wider uppercase";

const STATEMENT = [
  { date: "02 DEC", to: "Candlelight Café", note: "Team lunch", amt: 84, cat: "The team was two people. One of them was not on the team." },
  { date: "05 DEC", to: "Bloom & Co. Florist", note: "For mom", amt: 49, cat: "Mom got nothing. Mom is allergic to roses. Mom has asked questions." },
  { date: "09 DEC", to: "Food delivery · 2 orders", note: "Dinner", amt: 62, cat: "Two pastas, two addresses, same minute. He was very hungry, he says." },
  { date: "12 DEC", to: "Jewellery store", note: "Client gift", amt: 1299, cat: "The client is a logistics company. They did not get earrings." },
  { date: "14 DEC", to: "City Hotel · 3 hrs", note: "Offsite", amt: 189, cat: "The offsite was 4 km from the office, on a Sunday, for three hours." },
  { date: "16 DEC", to: "Ride share", note: "Office", amt: 23, cat: "Pickup: rooftop bar downtown. Drop: a street near home, not home." },
] as const;

const PLACES = ["Stuck in traffic", "In the lift, no network", "At the client office across town", "In a war room on the 9th floor", "Parked outside, on a call", "At my cousin's engagement party"];
const PEOPLE = ["with the US client", "with my manager's manager", "with the auditors", "with HR, don't ask", "with the vendor from Berlin", "with the onsite team"];
const PROBLEMS = ["VPN is down.", "the prod server is on fire.", "appraisal forms are due tonight.", "the demo crashed twice.", "Jira has eaten my sprint.", "the Excel won't stop recalculating."];

const STATUSES = [
  { dot: "bg-[#C81E1E]", text: "In a meeting (with whom?)" },
  { dot: "bg-[#C81E1E]", text: "Presenting (an alibi)" },
  { dot: "bg-[#FFE600]", text: "Away (very far away)" },
  { dot: "bg-[#C81E1E]", text: "Do not disturb (seriously)" },
  { dot: "bg-[#2E9E4F]", text: "Available (to the wrong person)" },
  { dot: "bg-[#8A8780]", text: "Out of office (out of excuses)" },
];

const rupees = (n: number) => `$${n.toLocaleString("en-US")}`;
const pick = <T,>(list: readonly T[], not?: T) => {
  const options = list.filter((x) => x !== not);
  return options[Math.floor(Math.random() * options.length)];
};

export function TeamsStatus() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % STATUSES.length), 4000);
    return () => clearInterval(t);
  }, []);
  const s = STATUSES[i];
  return (
    <span className="hidden items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider md:flex">
      <span className={`size-2.5 rounded-full ${s.dot}`} aria-hidden="true" />
      <span className="text-[#FAF6E9]/70">Jensen on Teams:</span>
      <span>{s.text}</span>
    </span>
  );
}

function UpiStatement() {
  const [open, setOpen] = useState<number | null>(null);
  const total = STATEMENT.reduce((sum, t) => sum + t.amt, 0);
  return (
    <div className="brutal-shadow flex flex-col bg-white lg:col-span-7">
      <div className="flex items-center justify-between border-b-2 border-[#0D0D0D] bg-[#EFE9D5] px-4 py-3">
        <span className={LABEL}>Card statement · Dec · ****4421</span>
        <span className={`${INK} ${LABEL} bg-[#FFE600] px-2 py-0.5`}>Tap a line</span>
      </div>
      <ul className="divide-y-2 divide-[#0D0D0D]">
        {STATEMENT.map((t, i) => (
          <li key={t.date + t.to}>
            <button
              onClick={() => setOpen(open === i ? null : i)}
              aria-expanded={open === i}
              className={`grid w-full grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-3 text-left ${open === i ? "bg-[#FFE4E2]" : "hover:bg-[#FAF6E9]"}`}
            >
              <span className="font-mono text-xs font-bold text-[#3D3B35]">{t.date}</span>
              <span>
                <b className="block text-sm">{t.to}</b>
                <span className="font-mono text-xs text-[#3D3B35]">Note: “{t.note}”</span>
              </span>
              <b className="font-mono text-sm text-[#C81E1E]">−{rupees(t.amt)}</b>
            </button>
            {open === i && (
              <p className="border-t-2 border-dashed border-[#0D0D0D] bg-[#0D0D0D] px-4 py-3 text-sm font-bold text-[#FAF6E9]">
                <span className={`${LABEL} mr-2 text-[#FFE600]`}>Cat&apos;s report</span>
                {t.cat}
              </p>
            )}
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between border-t-2 border-[#0D0D0D] px-4 py-3">
        <span className={LABEL}>Total “team lunches”</span>
        <b className="font-stamp text-2xl text-[#C81E1E]">−{rupees(total)}</b>
      </div>
    </div>
  );
}

function ExcuseGenerator() {
  const [place, setPlace] = useState(PLACES[0]);
  const [person, setPerson] = useState(PEOPLE[0]);
  const [problem, setProblem] = useState(PROBLEMS[0]);
  const [count, setCount] = useState(0);
  const [copied, setCopied] = useState(false);
  const [used, setUsed] = useState<string[]>(["In the lift, no network.", "At my cousin's engagement party with HR, don't ask."]);

  const excuse = `${place} ${person}, and ${problem} Don't wait for dinner.`;
  const shuffle = () => {
    setUsed((u) => [`${place} ${person}, and ${problem}`, ...u].slice(0, 3));
    setPlace((p) => pick(PLACES, p));
    setPerson((p) => pick(PEOPLE, p));
    setProblem((p) => pick(PROBLEMS, p));
    setCount((n) => n + 1);
    setCopied(false);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(excuse);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the excuse is on screen to copy by hand */
    }
  };
  const believed = Math.max(2, 61 - count * 7);

  return (
    <div className="brutal-shadow flex flex-col justify-between gap-5 bg-[#002CE2] p-6 text-white lg:col-span-5">
      <div className="flex flex-col gap-3">
        <span className={`${LABEL} text-[#FFE600]`}>Excuse generator · Office edition</span>
        <h3 className="font-stamp text-3xl uppercase">One tap. One alibi.</h3>
        <div className={`${INK} bg-white p-4 text-[#0D0D0D]`}>
          <span className={`${LABEL} text-[#C81E1E]`}>Message to home · 9:47 PM</span>
          <p aria-live="polite" className="mt-2 text-lg font-bold leading-snug">“{excuse}”</p>
        </div>
        <p className="font-mono text-xs font-bold uppercase">
          Chance she believes it: <span className="bg-[#FFE600] px-1 text-[#0D0D0D]">{believed}%</span>
          {count > 3 && <span className="ml-2 text-[#FFE600]">She has heard this one.</span>}
        </p>
        <div className="border-2 border-dashed border-white/60 p-3">
          <span className={`${LABEL} text-[#FFE600]`}>Already used this week</span>
          <ul className="mt-2 flex flex-col gap-1 text-sm text-white/80">
            {used.map((u, i) => (
              <li key={`${i}-${u}`} className="line-through decoration-[#C81E1E] decoration-2">{u}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        <button onClick={shuffle} className={`brutal-button ${LABEL} bg-[#FFE600] px-3 py-2 text-[#0D0D0D]`}>New excuse</button>
        <button onClick={copy} className={`brutal-button ${LABEL} bg-white px-3 py-2 text-[#0D0D0D]`}>{copied ? "Copied" : "Copy"}</button>
        <a
          href={`https://wa.me/?text=${encodeURIComponent(`${excuse}\n\n(Generated by Jensen Affairs. Don't be Jensen.)`)}`}
          target="_blank"
          rel="noreferrer"
          className={`brutal-button ${LABEL} bg-[#C81E1E] px-3 py-2 text-center text-white`}
        >
          Share on WhatsApp
        </a>
      </div>
    </div>
  );
}

export function PaperTrail() {
  return (
    <section id="paper-trail" className="scroll-mt-20 border-b-2 border-[#0D0D0D] py-12 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-4 lg:px-6">
        <span className={`${LABEL} text-[#C81E1E]`}>Exhibit E · The paper trail</span>
        <h2 className="mt-1 font-stamp text-[28px] leading-8 uppercase lg:text-5xl lg:leading-[52px]">His bank statement is a diary.</h2>
        <p className="mt-3 max-w-2xl text-[#3D3B35]">
          Jensen pays for everything by phone and writes a note on every payment. He thinks the notes are an alibi. They are a confession.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <UpiStatement />
          <ExcuseGenerator />
        </div>
      </div>
    </section>
  );
}
