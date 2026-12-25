"use client";

import { useState } from "react";
import { Tilt } from "../Scene";
import { RiskCalc } from "../Toys";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow">{children}</p>
  );
}

/* ---------------------------------------------------------------- Dashboard */

const STATS = [
  { label: "Alibis in circulation", value: "14", note: "3 contradict each other" },
  { label: "Anniversaries forgotten", value: "All", note: "including his own birthday" },
  { label: "Average sleep", value: "2 hrs", note: "in a parked car" },
  { label: "Phones owned", value: "3", note: "one is just for the cat" },
];

const ALIBIS = [
  { name: "“Working late”", pct: 96, note: "critically overused" },
  { name: "“Stuck in traffic”", pct: 71, note: "at 3am, apparently" },
  { name: "“Gym”", pct: 44, note: "no membership found" },
  { name: "“Helping a friend move”", pct: 88, note: "friend has moved 11 times" },
];

const CAL = ["Dinner (A)", "Dinner (B)", "“Gym”", "Work late", "Anniversary?", "Apologise", "Dinner (A+B)"];

export function Dashboard() {
  return (
    <section id="be" className="relative scroll-mt-16 overflow-hidden border-b-[3px] border-ink bg-hi py-24">
      <div className="relative mx-auto max-w-6xl px-5">
        <div className="reveal max-w-2xl">
          <Eyebrow>Be Jensen by TGlobal · Affair Management Suite™</Eyebrow>
          <h2 className="mt-3 h2x">
            Everything is <em className="!bg-pink">under control.</em>
          </h2>
          <p className="mt-4 text-navy/85">
            A real-time dashboard for a man with no real time. All figures are made up, like
            most of what he says.
          </p>
        </div>

        <div className="reveal mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Tilt key={s.label}>
              <div className={`nb h-full p-5 ${["bg-paper", "bg-pink", "bg-lime", "bg-peri"][i]}`}>
                <p className="font-mono text-xs font-bold tracking-wider uppercase">{s.label}</p>
                <p className="mt-2 font-stamp text-7xl leading-none">{s.value}</p>
                <p className="mt-2 text-sm font-semibold">{s.note}</p>
              </div>
            </Tilt>
          ))}
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div className="reveal nb bg-paper p-5">
            <div className="flex items-baseline justify-between">
              <p className="font-stamp text-2xl uppercase">This month</p>
              <p className="bg-alarm px-2 py-0.5 font-mono text-xs font-bold text-paper uppercase">0 free evenings</p>
            </div>
            <div className="mt-4 grid grid-cols-7 gap-1.5">
              {Array.from({ length: 28 }, (_, i) => {
                const calm = i === 16;
                return (
                  <div
                    key={i}
                    className={`flex aspect-square flex-col justify-between border-2 border-ink p-1 text-[9px] leading-tight font-semibold sm:text-[10px] ${
                      calm ? "bg-lime text-navy" : i % 3 === 0 ? "bg-pink text-navy" : "bg-alarm text-paper"
                    }`}
                  >
                    <span className="font-bold">{i + 1}</span>
                    <span className="hidden sm:block">
                      {calm ? "Sleep (cancelled)" : CAL[(i * 3) % CAL.length]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="reveal nb bg-paper p-5">
            <p className="font-stamp text-2xl uppercase">Alibi wear &amp; tear</p>
            <ul className="mt-4 space-y-4">
              {ALIBIS.map((a) => (
                <li key={a.name}>
                  <div className="flex justify-between text-sm">
                    <span>{a.name}</span>
                    <span className="font-mono text-xs">{a.note}</span>
                  </div>
                  <div className="mt-1.5 h-5 border-[3px] border-ink bg-paper">
                    <div
                      className={`h-full border-r-[3px] border-ink ${a.pct > 80 ? "bg-alarm" : "bg-azure"}`}
                      style={{ width: `${a.pct}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-[3px] border-ink bg-hi px-3 py-2 text-sm font-bold text-navy">
              ⚠ System advice: have you considered simply not doing this?
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Calculator */

export function Calculator() {
  return (
    <section id="calculator" className="scroll-mt-16 border-b-[3px] border-ink bg-pink py-24 text-navy">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <div className="reveal">
          <p className="eyebrow">
            Scientifically meaningless
          </p>
          <h2 className="mt-3 h2x">
            The Affair Risk <span className="hl">Calculator</span>
          </h2>
          <p className="mt-4 max-w-md text-navy/85">
            Three inputs. One algorithm. Honest answers get an honest number, from a calm 4% all
            the way up to 99%.
          </p>
          <div className="mt-6 flex items-center gap-2">
            <p className="nb -rotate-2 bg-paper px-3 py-2 font-mono text-xs font-bold uppercase">
              The cat already ran the numbers.
            </p>
          </div>
        </div>

        <div className="reveal">
          <RiskCalc />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Hint machine */

const HINTS = [
  { hint: "The houseplant has seen everything.", reply: "who is this" },
  { hint: "People know. The cat told them.", reply: "…which cat" },
  { hint: "Your “gym” has no membership in your name.", reply: "new phone who dis" },
  { hint: "Stop it. You are ruining a lot of lives, and also dinner.", reply: "I can explain" },
  { hint: "Final hint. The next one comes with a slideshow.", reply: "ok ok OK. I'll stop." },
];

export function HintMachine() {
  const [sent, setSent] = useState<number[]>([]);
  const send = (i: number) => setSent((s) => (s.includes(i) ? s : [...s, i]));
  const done = sent.length === HINTS.length;

  return (
    <section className="relative overflow-hidden border-b-[3px] border-ink bg-navy py-24 text-paper">
      <img src="/photos/rain.jpg" alt="" className="absolute inset-0 size-full object-cover opacity-60" loading="lazy" />
      <div className="relative mx-auto max-w-6xl px-5">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">
            Don&apos;t be Jensen by JIJI BAI · Practice round
          </p>
          <h2 className="mt-3 h2x">
            Someone has to <em className="!bg-alarm !text-white">tell him.</em>
          </h2>
          <p className="mt-4 text-paper">
            Not ready to send a real one? Practise here. Pick a hint, watch it land, enjoy the
            panic. This round goes to a cartoon phone and nowhere else.
          </p>
        </div>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <ul className="reveal space-y-3">
            {HINTS.map((h, i) => {
              const used = sent.includes(i);
              return (
                <li key={h.hint}>
                  <button
                    onClick={() => send(i)}
                    disabled={used}
                    className={`on-dark flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-navy ${
                      used
                        ? "border-[3px] border-paper/30 bg-transparent text-paper/50 line-through"
                        : "nb-press bg-paper hover:bg-alarm hover:text-paper"
                    }`}
                  >
                    <span className="text-lg font-bold">{h.hint}</span>
                    <span className="shrink-0 font-mono text-xs font-bold uppercase">
                      {used ? "Delivered" : "Send →"}
                    </span>
                  </button>
                </li>
              );
            })}
            {sent.length > 0 && (
              <li>
                <button
                  onClick={() => setSent([])}
                  className="font-mono text-sm text-paper underline underline-offset-4 hover:text-hi"
                >
                  Reset the chaos
                </button>
              </li>
            )}
          </ul>

          {/* cartoon phone */}
          <div className="reveal on-dark mx-auto w-72 -rotate-2 rounded-[2.2rem] border-[5px] border-navy bg-mist p-3 shadow-[10px_10px_0_var(--ink)]">
            <div className="mx-auto mb-3 h-5 w-24 rounded-full bg-navy" />
            <div className="flex h-96 flex-col gap-2 overflow-y-auto rounded-b-[1.4rem] border-[3px] border-navy bg-sky p-3 text-sm text-navy">
              <p className="text-center text-[11px] text-navy/60">Unknown number · today</p>
              {sent.length === 0 && (
                <p className="m-auto text-center text-navy/60">
                  Jensen&apos;s phone is quiet.
                  <br />
                  Too quiet.
                </p>
              )}
              {sent.map((i) => (
                <div key={i} className="flex flex-col gap-2">
                  <p className="bubble-in max-w-[85%] self-start border-2 border-navy bg-paper px-3 py-2 font-semibold text-navy">
                    {HINTS[i].hint}
                  </p>
                  <p
                    className="bubble-in max-w-[85%] self-end border-2 border-navy bg-hi px-3 py-2 font-bold"
                    style={{ animationDelay: "0.7s" }}
                  >
                    {HINTS[i].reply}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------- Quiz */

const QUESTIONS = [
  {
    q: "Your phone buzzes at dinner. You…",
    a: ["Answer it like a normal person", "Flip it face down", "Throw it into the soup"],
  },
  {
    q: "Someone asks, “Who was that?”",
    a: ["Tell the truth", "“My cousin.”", "“My cousin's lawyer's dentist.”"],
  },
  {
    q: "How is your phone locked?",
    a: ["It isn't", "A passcode", "Retina scan and a blood sample"],
  },
  {
    q: "Times you “worked late” this month:",
    a: ["Zero", "A few", "My office reported me missing"],
  },
  {
    q: "Do you clear your browser history?",
    a: ["Never", "Sometimes", "Yes, and my neighbours' too"],
  },
];

const RANKS = [
  { max: 2, name: "Saint", line: "Suspiciously unsuspicious. We're watching you." },
  { max: 5, name: "Mildly shifty", line: "You have a second email address and we both know it." },
  { max: 8, name: "Deputy Jensen", line: "The houseplant has started taking notes." },
  { max: 10, name: "Full Jensen", line: "Please put the phones down. All of them." },
];

export function Quiz() {
  const [answers, setAnswers] = useState<number[]>([]);
  const step = answers.length;
  const score = answers.reduce((a, b) => a + b, 0);
  const rank = RANKS.find((r) => score <= r.max) ?? RANKS[RANKS.length - 1];

  return (
    <section id="quiz" className="scroll-mt-16 border-b-[3px] border-ink bg-lime py-24 text-navy">
      <div className="mx-auto max-w-3xl px-5 text-center">
        <p className="reveal eyebrow">
          A dramatic five-question quiz
        </p>
        <h2 className="reveal mt-3 h2x">
          How suspicious <em>are</em> you?
        </h2>

        <div className="reveal nb-lg mt-10 bg-paper p-7 text-left text-navy sm:p-10">
          {step < QUESTIONS.length ? (
            <>
              <div className="flex items-center justify-between font-mono text-xs font-bold uppercase">
                <span>
                  Question {step + 1} of {QUESTIONS.length}
                </span>
                <span className="flex gap-1.5">
                  {QUESTIONS.map((_, i) => (
                    <i
                      key={i}
                      className={`block h-3 w-6 border-2 border-ink ${i <= step ? "bg-pink" : "bg-paper"}`}
                    />
                  ))}
                </span>
              </div>
              <p className="mt-5 font-stamp text-4xl uppercase">{QUESTIONS[step].q}</p>
              <div className="mt-6 grid gap-3">
                {QUESTIONS[step].a.map((label, i) => (
                  <button
                    key={label}
                    onClick={() => setAnswers((a) => [...a, i])}
                    className=" nb-press bg-paper px-5 py-4 text-left text-lg font-bold hover:bg-hi"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center" aria-live="polite">
              <p className="text-xs tracking-[0.3em] text-navy/60 uppercase">Your official rank</p>
              <p className="mt-3 inline-block -rotate-3 border-[6px] border-ink bg-pink px-5 py-1 font-stamp text-5xl uppercase shadow-[8px_8px_0_var(--ink)] sm:text-7xl">
                {rank.name}
              </p>
              <p className="mt-6 text-2xl font-bold">{rank.line}</p>
              <p className="mt-2 text-sm text-navy/60">Suspicion score: {score} / 10</p>
              <button
                onClick={() => setAnswers([])}
                className="nb-btn mt-6 bg-hi px-6 py-3 text-xl"
              >
                Retake (and lie better)
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
