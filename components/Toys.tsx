"use client";

import { useState } from "react";
import Jensen from "./Jensen";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold tracking-[0.3em] text-accent uppercase">{children}</p>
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
    <section id="be" className="scroll-mt-16 bg-mist py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal max-w-2xl">
          <Eyebrow>Be Jensen · Affair Management Suite™</Eyebrow>
          <h2 className="mt-3 font-display text-4xl tracking-tight sm:text-6xl">
            Everything is <em className="text-azure">under control.</em>
          </h2>
          <p className="mt-4 text-navy/65">
            A real-time dashboard for a man with no real time. All figures are made up, like
            most of what he says.
          </p>
        </div>

        <div className="reveal mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="lift rounded-lg border border-navy/15 bg-paper p-5">
              <p className="text-xs tracking-wider text-navy/50 uppercase">{s.label}</p>
              <p className="mt-2 font-stamp text-6xl text-azure">{s.value}</p>
              <p className="mt-1 text-sm text-navy/60 italic">{s.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div className="reveal rounded-lg border border-navy/15 bg-paper p-5">
            <div className="flex items-baseline justify-between">
              <p className="font-display text-xl">This month</p>
              <p className="text-xs text-alarm uppercase">0 free evenings</p>
            </div>
            <div className="mt-4 grid grid-cols-7 gap-1.5">
              {Array.from({ length: 28 }, (_, i) => {
                const calm = i === 16;
                return (
                  <div
                    key={i}
                    className={`flex aspect-square flex-col justify-between rounded-md p-1 text-[9px] leading-tight sm:text-[10px] ${
                      calm ? "bg-sky text-navy" : "bg-alarm/90 text-paper"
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

          <div className="reveal rounded-lg border border-navy/15 bg-paper p-5">
            <p className="font-display text-xl">Alibi wear &amp; tear</p>
            <ul className="mt-4 space-y-4">
              {ALIBIS.map((a) => (
                <li key={a.name}>
                  <div className="flex justify-between text-sm">
                    <span>{a.name}</span>
                    <span className="text-navy/50 italic">{a.note}</span>
                  </div>
                  <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-navy/10">
                    <div
                      className={`h-full rounded-full ${a.pct > 80 ? "bg-alarm" : "bg-azure"}`}
                      style={{ width: `${a.pct}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-lg bg-hi px-3 py-2 text-sm font-semibold text-navy">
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
  const [phones, setPhones] = useState(2);
  const [late, setLate] = useState(4);
  const [lying, setLying] = useState(5);
  const [result, setResult] = useState<number | null>(null);
  const [rattle, setRattle] = useState(0);

  const run = () => {
    const risk = Math.min(99, Math.round(72 + phones * 4 + late * 1.2 + (10 - lying) * 0.9));
    setResult(risk);
    setRattle((n) => n + 1);
  };

  const verdict =
    result === null
      ? ""
      : result < 85
        ? "The cat already knows."
        : result < 93
          ? "Your mum has “a feeling”."
          : "The houseplant is drafting a statement.";

  return (
    <section className="bg-sky py-24 text-navy">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <div className="reveal">
          <p className="text-xs font-semibold tracking-[0.3em] text-alarm uppercase">
            Scientifically meaningless
          </p>
          <h2 className="mt-3 font-display text-4xl tracking-tight sm:text-6xl">
            The Affair Risk <span className="hl">Calculator</span>
          </h2>
          <p className="mt-4 max-w-md text-navy/70">
            Three inputs. One algorithm. Zero good news. Our model has never once returned a
            comforting number and we are very proud of it.
          </p>
        </div>

        <div key={rattle} className={`reveal rounded-xl border border-navy/15 bg-paper p-7 text-navy ${rattle ? "rattle" : ""}`}>
          <Slider label="Phones owned" value={phones} min={1} max={5} onChange={setPhones} />
          <Slider
            label="Times you said “working late” this week"
            value={late}
            min={0}
            max={10}
            onChange={setLate}
          />
          <Slider
            label="How well you lie (be honest)"
            value={lying}
            min={0}
            max={10}
            onChange={setLying}
          />
          <button
            onClick={run}
            className="mt-4 w-full rounded-full bg-hi py-3.5 font-stamp text-xl tracking-wide text-navy uppercase transition hover:brightness-95"
          >
            Calculate my doom
          </button>

          <div className="mt-6 min-h-28 rounded-lg border border-navy/15 p-5 text-center" aria-live="polite">
            {result === null ? (
              <p className="pt-6 text-navy/40">Awaiting bad decisions…</p>
            ) : (
              <>
                <p className="font-stamp text-7xl leading-none text-alarm">{result}%</p>
                <p className="mt-2 font-display text-xl italic">{verdict}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <label className="mb-5 block">
      <span className="flex justify-between text-sm">
        <span>{label}</span>
        <span className="font-stamp text-lg text-azure">{value}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2"
      />
    </label>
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
    <section id="dont" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.3em] text-alarm uppercase">
            Don&apos;t be Jensen · The Hint Machine
          </p>
          <h2 className="mt-3 font-display text-4xl tracking-tight sm:text-6xl">
            Someone has to <em className="text-alarm">tell him.</em>
          </h2>
          <p className="mt-4 text-navy/65">
            Pick a hint. Watch it land. Enjoy the panic. This is a demo starring a cartoon:
            nothing is sent to anyone, anywhere.
          </p>
        </div>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1fr_auto_auto]">
          <ul className="reveal space-y-3">
            {HINTS.map((h, i) => {
              const used = sent.includes(i);
              return (
                <li key={h.hint}>
                  <button
                    onClick={() => send(i)}
                    disabled={used}
                    className={`flex w-full items-center justify-between gap-4 rounded-lg border-2 px-5 py-4 text-left transition ${
                      used
                        ? "border-navy/10 text-navy/35 line-through"
                        : "border-alarm/50 hover:-translate-y-0.5 hover:bg-alarm hover:text-paper"
                    }`}
                  >
                    <span className="font-display text-lg">{h.hint}</span>
                    <span className="shrink-0 text-xs font-semibold tracking-wider uppercase">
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
                  className="text-sm text-navy/50 underline underline-offset-4 hover:text-navy"
                >
                  Reset the chaos
                </button>
              </li>
            )}
          </ul>

          {/* cartoon phone */}
          <div className="reveal mx-auto w-72 rounded-[2.5rem] border-[6px] border-navy/20 bg-mist p-3">
            <div className="mx-auto mb-3 h-5 w-24 rounded-full bg-navy" />
            <div className="flex h-96 flex-col gap-2 overflow-y-auto rounded-xl bg-sky p-3 text-sm text-navy">
              <p className="text-center text-[11px] text-navy/45">Unknown number · today</p>
              {sent.length === 0 && (
                <p className="m-auto text-center text-navy/40">
                  Jensen&apos;s phone is quiet.
                  <br />
                  Too quiet.
                </p>
              )}
              {sent.map((i) => (
                <div key={i} className="flex flex-col gap-2">
                  <p className="bubble-in max-w-[85%] self-start rounded-lg rounded-bl-sm bg-paper px-3 py-2 text-navy">
                    {HINTS[i].hint}
                  </p>
                  <p
                    className="bubble-in max-w-[85%] self-end rounded-lg rounded-br-sm bg-alarm px-3 py-2 font-medium"
                    style={{ animationDelay: "0.7s" }}
                  >
                    {HINTS[i].reply}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal relative mx-auto hidden lg:block">
            <div className="absolute top-1/2 left-1/2 size-52 -translate-x-1/2 -translate-y-[58%] rounded-full bg-alarm/90" />
            <Jensen mood={sent.length ? "panic" : "idle"} className="relative w-48" />
            {done && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-6 border-4 border-azure px-3 py-1 font-stamp text-2xl whitespace-nowrap text-azure uppercase">
                Reformed
              </span>
            )}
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
    <section className="bg-mist py-24 text-navy">
      <div className="mx-auto max-w-3xl px-5 text-center">
        <p className="reveal text-xs font-semibold tracking-[0.3em] uppercase">
          A dramatic five-question quiz
        </p>
        <h2 className="reveal mt-3 font-display text-4xl tracking-tight sm:text-6xl">
          How suspicious <em>are</em> you?
        </h2>

        <div className="reveal mt-10 rounded-xl border border-navy/15 bg-paper p-7 text-left text-navy sm:p-10">
          {step < QUESTIONS.length ? (
            <>
              <div className="flex items-center justify-between text-xs tracking-wider text-navy/50 uppercase">
                <span>
                  Question {step + 1} of {QUESTIONS.length}
                </span>
                <span className="flex gap-1.5">
                  {QUESTIONS.map((_, i) => (
                    <i
                      key={i}
                      className={`block h-1.5 w-6 rounded-full ${i <= step ? "bg-accent" : "bg-navy/15"}`}
                    />
                  ))}
                </span>
              </div>
              <p className="mt-5 font-display text-3xl">{QUESTIONS[step].q}</p>
              <div className="mt-6 grid gap-3">
                {QUESTIONS[step].a.map((label, i) => (
                  <button
                    key={label}
                    onClick={() => setAnswers((a) => [...a, i])}
                    className="rounded-lg border-2 border-navy/20 px-5 py-4 text-left transition hover:border-navy hover:bg-navy hover:text-paper"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center" aria-live="polite">
              <p className="text-xs tracking-[0.3em] text-navy/50 uppercase">Your official rank</p>
              <p className="mt-3 inline-block -rotate-3 border-[6px] border-azure px-5 py-1 font-stamp text-5xl text-azure uppercase sm:text-7xl">
                {rank.name}
              </p>
              <p className="mt-5 font-display text-2xl italic">{rank.line}</p>
              <p className="mt-2 text-sm text-navy/50">Suspicion score: {score} / 10</p>
              <button
                onClick={() => setAnswers([])}
                className="mt-6 rounded-full bg-navy px-6 py-3 font-semibold text-paper"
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
