"use client";

import { useState, type FormEvent } from "react";

/* --------------------------------------------------------------- Calculator */

export function RiskCalc() {
  const [phones, setPhones] = useState(2);
  const [late, setLate] = useState(4);
  const [lying, setLying] = useState(5);
  const [result, setResult] = useState<number | null>(null);
  const [rattle, setRattle] = useState(0);

  const run = () => {
    // 4% for one phone, no late nights and a flawless liar; 99% at the other end.
    const raw = 4 + (phones - 1) * 12 + late * 4.5 + (10 - lying) * 3.2;
    const risk = Math.max(3, Math.min(99, Math.round(raw)));
    setResult(risk);
    setRattle((n) => n + 1);
  };

  const verdict =
    result === null
      ? ""
      : result < 20
        ? "Practically a saint. Side B is that way."
        : result < 45
          ? "The cat has started watching you."
          : result < 70
            ? "Your mum has “a feeling”."
            : result < 90
              ? "The group chat knows."
              : "The houseplant is drafting a statement.";

  return (
        <div key={rattle} className={`nb-lg bg-paper p-7 text-navy ${rattle ? "rattle" : ""}`}>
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
  "Friendly heads-up: you are not as subtle as you think.",
  "People are starting to notice. Might be time to stop.",
  "Nobody goes to the gym at 11pm in a suit.",
  "This is your one free hint. Sort it out and come clean.",
  "Your “work trips” have a suspicious number of sunsets.",
  "Two phones is a lot of phone for one honest person.",
  "You said “working late”. The office said “who?”",
  "The truth has a way of turning up uninvited. Get ahead of it.",
  "Everyone can see it. Everyone. Even the houseplant.",
  "That is the third “cousin” this month. How big is your family?",
  "Secrets are terrible at staying put.",
  "If you have to delete it, you already know.",
  "Someone who cares about you is tired of pretending not to see.",
  "Honesty is cheaper than whatever this is costing you.",
  "They deserve the truth. So do you.",
  "Last nudge: fix it yourself before it fixes itself.",
];

const SIGN_OFF = " Don't be Jensen.";
const MAX = 300;

export function HintSender() {
  const [picked, setPicked] = useState<number | null>(0);
  const [text, setText] = useState(CARDS[0] + SIGN_OFF);
  const [copied, setCopied] = useState(false);
  const [to, setTo] = useState("");
  const [trap, setTrap] = useState("");
  const [sending, setSending] = useState(false);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);

  const pick = (i: number) => {
    setPicked(i);
    setText(CARDS[i] + SIGN_OFF);
  };

  const msg = text.trim();
  const body = encodeURIComponent(msg);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(msg);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the text is on screen to copy by hand */
    }
  };

  const toOk = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(to.trim());
  const send = async (e: FormEvent) => {
    e.preventDefault();
    if (!msg || !toOk || sending) return;
    setSending(true);
    setNote(null);
    try {
      const res = await fetch("/api/hint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to: to.trim(), text: msg, website: trap }),
      });
      const out = await res.json().catch(() => null);
      if (res.ok && out?.ok) {
        setNote({ ok: true, text: "Sent. They will find it in their inbox." });
        setTo("");
      } else {
        setNote({ ok: false, text: out?.message ?? "The email did not go out. Try again in a minute." });
      }
    } catch {
      setNote({ ok: false, text: "The email did not go out. Check your connection and try again." });
    } finally {
      setSending(false);
    }
  };

  return (
        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <ul className="grid gap-3 sm:grid-cols-2">
            {CARDS.map((c, i) => (
              <li key={c}>
                <button
                  onClick={() => pick(i)}
                  aria-pressed={picked === i}
                  className={`nb-press flex h-full w-full items-start gap-3 p-4 text-left font-bold ${
                    picked === i ? "bg-hi" : "bg-paper"
                  }`}
                >
                  <span className="font-stamp text-2xl leading-none text-alarm">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="leading-snug">{c}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="nb-lg self-start bg-paper p-6 lg:sticky lg:top-24">
            <label htmlFor="hint-text" className="font-stamp text-2xl uppercase">
              Your hint
            </label>
            <p className="mt-1 text-sm">Edit it, or delete it and write your own.</p>
            <textarea
              id="hint-text"
              value={text}
              maxLength={MAX}
              rows={5}
              onChange={(e) => {
                setText(e.target.value);
                setPicked(null);
              }}
              className="mt-3 w-full resize-none border-[3px] border-ink bg-mist p-3 text-lg font-semibold outline-none focus:bg-paper"
            />
            <p className="text-right font-mono text-xs">
              {text.length}/{MAX}
            </p>
            <form onSubmit={send} className="mt-3 grid gap-3">
              <label htmlFor="hint-to" className="font-stamp text-xl uppercase">
                Send it to
              </label>
              <input
                id="hint-to"
                type="email"
                required
                autoComplete="off"
                placeholder="their@email.com"
                value={to}
                onChange={(e) => {
                  setTo(e.target.value);
                  setNote(null);
                }}
                className="-mt-2 w-full border-[3px] border-ink bg-mist p-3 text-lg font-semibold outline-none focus:bg-paper"
              />
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={trap}
                onChange={(e) => setTrap(e.target.value)}
                className="hidden"
              />
              <button
                type="submit"
                disabled={!msg || !toOk || sending}
                className="nb-btn bg-alarm px-5 py-3 text-center text-xl text-paper disabled:cursor-not-allowed disabled:opacity-40"
              >
                {sending ? "Sending…" : "Send the email"}
              </button>
              {note && (
                <p
                  role="status"
                  className={`border-[3px] border-ink p-3 font-bold ${note.ok ? "bg-hi" : "bg-alarm text-paper"}`}
                >
                  {note.text}
                </p>
              )}
            </form>
            <div className={`mt-3 grid gap-3 ${msg ? "" : "pointer-events-none opacity-40"}`}>
              <a href={`sms:?&body=${body}`} className="nb-btn bg-azure px-5 py-3 text-center text-xl text-paper">
                Send by SMS
              </a>
              <button onClick={copy} className="nb-btn bg-hi px-5 py-3 text-xl">
                {copied ? "Copied" : "Copy text"}
              </button>
            </div>
            <p className="mt-4 font-mono text-xs">
              The email goes out from our address, not yours, and says it came through this
              parody site. No links, three hints an hour, one a day per person. We do not keep
              the address. SMS opens your own messages app.
            </p>
          </div>
        </div>
  );
}

