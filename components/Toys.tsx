"use client";

import { useState } from "react";
import Scene, { Tilt } from "./Scene";

/* ----------------------------------------------------------------- Playbook */

const RULES = [
  {
    t: "One calendar. Colour-coded.",
    d: "Work in blue, love life in red. If two reds touch, cancel one and blame work.",
  },
  {
    t: "Names are a liability.",
    d: "Call everyone “you”. It has never once been the wrong name.",
  },
  {
    t: "Rotate your alibis.",
    d: "“Working late” holds for three uses a week. After that, try actually working late.",
  },
  {
    t: "One phone is a choice. Three is a lifestyle.",
    d: "Label them. Never charge them in the same room.",
  },
  {
    t: "Schedule the guilt.",
    d: "Tuesdays, 4:00 to 4:15pm. Put it in the calendar like any other meeting.",
  },
  {
    t: "Sleep is a rumour.",
    d: "You run a team, a love life and two anniversaries. Something had to go.",
  },
];

const DAY = [
  { at: "06:00", what: "Gym. An actual gym. Save the alibi for later.", kind: "Work" },
  { at: "09:00", what: "Stand-up meeting. Announce you are “swamped this week”.", kind: "Work" },
  { at: "12:30", what: "“Client lunch.” The client has no company and great taste in dessert.", kind: "Affair" },
  { at: "15:00", what: "Quarterly review. Nod. You have not slept since March.", kind: "Work" },
  { at: "18:30", what: "“Working late.” Dinner, table for two, phone face down.", kind: "Affair" },
  { at: "21:00", what: "Home. Look tired. This part requires no acting.", kind: "Love life" },
  { at: "23:30", what: "Answer all three phones in the correct order.", kind: "Affair" },
  { at: "02:00", what: "Lie awake rehearsing tomorrow. Repeat forever.", kind: "Work" },
];

const KIND: Record<string, string> = {
  Work: "bg-azure text-paper",
  Affair: "bg-alarm text-paper",
  "Love life": "bg-hi text-navy",
};

export function Playbook() {
  return (
    <section id="be" className="scroll-mt-16 border-b-[3px] border-ink bg-paper py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal max-w-3xl">
          <p className="tag-be">Be Jensen by TGlobal · Step 1 of 3 · The playbook</p>
          <h2 className="h2x mt-3">
            How to <em>manage it all.</em>
          </h2>
          <p className="lede mt-4">
            TGlobal builds software without the friction. This is the opposite: a management
            system made entirely of friction. Being Jensen means running a full-time career, a
            love life, and the affairs in between. Here are the six rules. None of them are good
            advice.
          </p>
        </div>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {RULES.map((r, i) => (
            <li key={r.t} className="reveal">
              <Tilt className="h-full">
                <div className="nb h-full bg-paper p-6">
                  <p className="font-stamp text-6xl leading-none text-azure">0{i + 1}</p>
                  <p className="mt-3 text-xl leading-snug font-bold">{r.t}</p>
                  <p className="mt-2">{r.d}</p>
                </div>
              </Tilt>
            </li>
          ))}
        </ol>
        <div className="reveal mt-16 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h3 className="font-stamp text-4xl leading-none uppercase sm:text-5xl">
              A normal day, fully managed
            </h3>
            <p className="lede mt-4">
              Rules are theory. This is the schedule. Three kinds of entry, one very tired man.
            </p>
            <p className="mt-5 flex flex-wrap gap-2 font-mono text-xs font-bold uppercase">
              {Object.keys(KIND).map((k) => (
                <span key={k} className={`border-2 border-ink px-2 py-1 ${KIND[k]}`}>
                  {k}
                </span>
              ))}
            </p>
            <p className="nb mt-8 inline-block bg-hi px-4 py-3 font-bold">
              Management verdict: this is a second full-time job. Side B is cheaper.
            </p>
          </div>
          <ol className="nb divide-y-[3px] divide-ink bg-paper">
            {DAY.map((d) => (
              <li key={d.at} className="flex items-center gap-4 px-4 py-3">
                <span className="w-16 shrink-0 font-stamp text-2xl">{d.at}</span>
                <span className="flex-1 font-semibold">{d.what}</span>
                <span
                  className={`hidden shrink-0 border-2 border-ink px-2 py-1 font-mono text-[11px] font-bold uppercase sm:block ${KIND[d.kind]}`}
                >
                  {d.kind}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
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
    <section className="relative overflow-hidden border-b-[3px] border-ink bg-mist py-24">
      <Scene variant="phone" className="absolute top-8 right-[6%] hidden size-64 lg:block" />
      <div className="relative mx-auto max-w-6xl px-5">
        <div className="reveal max-w-2xl">
          <p className="tag-be">Be Jensen by TGlobal · Step 2 of 3 · Your dashboard</p>
          <h2 className="mt-3 h2x">
            Everything is <em>under control.</em>
          </h2>
          <p className="lede mt-4">
            This is your week once you are running a job and a love life this complicated. A real-time dashboard for a man with no real time. All figures are made up, like
            most of your alibis.
          </p>
        </div>

        <div className="reveal mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s) => (
            <Tilt key={s.label}>
              <div className={`nb h-full p-5 bg-paper`}>
                <p className="font-mono text-xs font-bold tracking-wider uppercase">{s.label}</p>
                <p className="mt-2 font-stamp text-7xl leading-none text-azure">{s.value}</p>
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
                      calm ? "bg-hi text-navy" : "bg-azure text-paper"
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
                      className={`h-full border-r-[3px] border-ink bg-azure`}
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
    <section className="border-b-[3px] border-ink bg-paper py-24 text-navy">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <div className="reveal">
          <p className="tag-be">Be Jensen by TGlobal · Step 3 of 3 · Risk calculator</p>
          <h2 className="mt-3 h2x">
            The Affair Risk <span className="hl">Calculator</span>
          </h2>
          <p className="lede mt-4">
            Move the sliders, press the button, find out how close you are to getting caught. Three inputs. One algorithm. Zero good news. Our model has never once returned a
            comforting number and we are very proud of it.
          </p>
          <div className="mt-6 flex items-center gap-2">
            <Scene variant="cat" className="size-40 shrink-0" />
            <p className="nb bg-paper px-3 py-2 font-mono text-sm font-bold">
              The cat already ran the numbers.
            </p>
          </div>
        </div>

        <div key={rattle} className={`reveal nb-lg bg-paper p-7 text-navy ${rattle ? "rattle" : ""}`}>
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
            className="mt-4 w-full nb-btn bg-hi py-3.5 text-2xl text-navy"
          >
            Calculate my doom
          </button>

          <div className="mt-7 min-h-32 nb bg-mist p-5 text-center" aria-live="polite">
            {result === null ? (
              <p className="pt-6 text-navy/70">Awaiting bad decisions…</p>
            ) : (
              <>
                <p className="font-stamp text-8xl leading-none text-alarm [text-shadow:4px_4px_0_#111]">{result}%</p>
                <p className="mt-2 text-xl font-bold">{verdict}</p>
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
        <span className="border-2 border-ink bg-hi px-2 font-stamp text-lg">{value}</span>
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

/* --------------------------------------------------------------- Hint cards */

const CARDS = [
  "Friendly heads-up: you are not as subtle as you think. Don't be Jensen.",
  "People are starting to notice. Might be time to stop. Don't be Jensen.",
  "Nobody goes to the gym at 11pm in a suit. Don't be Jensen.",
  "This is your one free hint. Sort it out and come clean. Don't be Jensen.",
];

const SIGNS = [
  "Phone lives face down, on silent, in another room.",
  "Goes to a “gym” with no bag and comes back hungry.",
  "Works late. The office lights are off.",
  "Laughs at a text, then says “it's nothing”.",
  "New aftershave. Same old excuses.",
  "Knows a hotel's WiFi password by heart.",
];

const SPOT = [
  "Tick what you have seen.",
  "Could be nothing. Keep watching.",
  "Jensen-curious. One more and it counts.",
  "That is a Jensen. Send card 1 or 2.",
  "Confirmed Jensen. Card 3, today.",
  "Advanced Jensen. Card 4, immediately.",
  "Full Jensen. Send all four and stand back.",
];

export function HintCards() {
  const [copied, setCopied] = useState<number | null>(null);
  const [seen, setSeen] = useState<number[]>([]);
  const toggle = (i: number) =>
    setSeen((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));

  const copy = async (i: number) => {
    try {
      await navigator.clipboard.writeText(CARDS[i]);
      setCopied(i);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      /* clipboard blocked: the text is on screen to copy by hand */
    }
  };
  const share = (i: number) => {
    if (navigator.share) navigator.share({ text: CARDS[i] }).catch(() => {});
    else copy(i);
  };

  return (
    <section id="dont" className="scroll-mt-16 border-b-[3px] border-ink bg-paper py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal max-w-3xl">
          <p className="tag-dont">Don&apos;t be Jensen by JIJI BAI · Step 1 of 3 · Spot one, send a hint</p>
          <h2 className="h2x mt-3">
            We don&apos;t <em>support</em> Jensen.
          </h2>
          <p className="lede mt-4">
            JIJI BAI makes cotton and linen kurtis for women with better things to do than wait
            up for him. So they took this side. Know someone who is being a Jensen? Check the
            signs, then give them a nudge before it all comes out.
          </p>
        </div>

        <div className="reveal mt-10 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="nb bg-paper p-6">
            <h3 className="font-stamp text-3xl uppercase">First: is it a Jensen?</h3>
            <ul className="mt-4 space-y-2">
              {SIGNS.map((s, i) => (
                <li key={s}>
                  <label className="flex cursor-pointer items-center gap-3 text-lg font-semibold">
                    <input
                      type="checkbox"
                      checked={seen.includes(i)}
                      onChange={() => toggle(i)}
                      className="size-6 shrink-0 accent-[var(--alarm)]"
                    />
                    {s}
                  </label>
                </li>
              ))}
            </ul>
          </div>
          <div
            className={`nb flex flex-col justify-center p-6 text-center ${
              seen.length >= 3 ? "bg-alarm text-paper" : "bg-hi"
            }`}
            aria-live="polite"
          >
            <p className="font-mono text-xs font-bold uppercase">Signs spotted</p>
            <p className="font-stamp text-8xl leading-none">{seen.length}/6</p>
            <p className="mt-2 text-xl font-bold">{SPOT[seen.length]}</p>
          </div>
        </div>

        <h3 className="reveal mt-14 font-stamp text-3xl uppercase">
          Then: pick a card and send it yourself
        </h3>
        <ul className="mt-5 grid gap-5 sm:grid-cols-2">
          {CARDS.map((c, i) => (
            <li key={c} className="reveal nb flex flex-col bg-paper p-6">
              <p className="font-mono text-xs font-bold uppercase">Hint card {i + 1}</p>
              <p className="mt-2 flex-1 text-2xl leading-snug font-bold">{c}</p>
              <div className="mt-5 flex gap-3">
                <button onClick={() => copy(i)} className="nb-btn bg-hi px-5 py-2 text-lg">
                  {copied === i ? "Copied" : "Copy"}
                </button>
                <button onClick={() => share(i)} className="nb-btn bg-alarm px-5 py-2 text-lg text-paper">
                  Share
                </button>
              </div>
            </li>
          ))}
        </ul>
        <p className="reveal mt-6 max-w-2xl font-mono text-sm">
          You send it, from your own phone, under your own name. This site sends nothing, stores
          nothing and names nobody.
        </p>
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
      <img src="/photos/rain.jpg" alt="" className="absolute inset-0 size-full object-cover opacity-30" loading="lazy" />
      <div className="relative mx-auto max-w-6xl px-5">
        <div className="reveal max-w-2xl">
          <p className="tag-dont">Don&apos;t be Jensen by JIJI BAI · Step 2 of 3 · Practice round</p>
          <h2 className="mt-3 h2x">
            Someone has to <em className="!bg-alarm !text-white">tell him.</em>
          </h2>
          <p className="lede mt-4 text-paper">
            Not ready to send a real one? Practise on our cartoon Jensen first. Pick a hint. Watch it land. Enjoy the panic. This is a demo starring a cartoon:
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
              <p className="text-center text-[11px] text-navy/70">Unknown number · today</p>
              {sent.length === 0 && (
                <p className="m-auto text-center text-navy/70">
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

          <div className="reveal relative mx-auto hidden lg:block">
            <div className="on-dark nb relative size-72 overflow-hidden bg-peri">
              <div className="burst absolute -inset-1/2" aria-hidden />
              <Scene variant="mascot" mood={sent.length && !done ? "panic" : "idle"} className="absolute inset-0" />
            </div>
            {done && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 -rotate-6 border-4 border-navy bg-hi px-3 py-1 font-stamp text-2xl whitespace-nowrap text-navy uppercase">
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
    <section className="border-b-[3px] border-ink bg-mist py-24 text-navy">
      <div className="mx-auto max-w-3xl px-5 text-center">
        <p className="reveal tag-dont">Don&apos;t be Jensen by JIJI BAI · Step 3 of 3 · The quiz</p>
        <h2 className="reveal mt-3 h2x">
          How suspicious <em>are</em> you?
        </h2>
        <p className="reveal lede mx-auto mt-4">
          Five quick questions to check you are not turning into Jensen yourself.
        </p>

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
                      className={`block h-3 w-6 border-2 border-ink ${i <= step ? "bg-alarm" : "bg-paper"}`}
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
              <p className="text-xs tracking-[0.3em] text-navy/70 uppercase">Your official rank</p>
              <p className="mt-3 inline-block -rotate-3 border-[6px] border-ink bg-hi px-5 py-1 font-stamp text-5xl uppercase shadow-[8px_8px_0_var(--ink)] sm:text-7xl">
                {rank.name}
              </p>
              <p className="mt-6 text-2xl font-bold">{rank.line}</p>
              <p className="mt-2 text-sm text-navy/70">Suspicion score: {score} / 10</p>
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
