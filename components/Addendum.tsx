"use client";

import { useState } from "react";

/* Burner phone, witness stand, escape kit and pricing, following the Stitch desktop frame. */

const INK = "border-2 border-[#0D0D0D]";
const LABEL = "font-mono text-xs font-bold tracking-wider uppercase";

const REPLIES = [
  { label: "Send: “Network issue, in the lift”", text: "“Network issue! I’m in the lift! Hello? Hello?”", tone: "bg-[#002CE2] text-white" },
  { label: "Send: “Kurti trunk show!”", text: "“It’s my aunt’s kurti trunk show! Zero signal!”", tone: "bg-[#FFE600] text-[#0D0D0D]" },
  { label: "Send: “Will call later 🙏”", text: "“In a meeting. Will call later 🙏” (Sent at 11:40 PM.)", tone: "bg-[#C81E1E] text-white" },
];

const TESTIMONY = {
  cat: {
    role: "Witness #01 · Living room cat",
    lines: [
      "“He practiced his ‘stuck in a server room’ voice in the bathroom mirror for 18 minutes while wearing a floral kurti.”",
      "“He tried to bribe me with salmon to delete his Google Calendar. I ate the salmon and leaked the calendar.”",
    ],
  },
  plant: {
    role: "Witness #02 · Windowsill plant",
    lines: [
      "“I have stood on this windowsill for three years. Nobody works late in a freshly ironed kurti and Davidoff.”",
      "“He watered me with sparkling water because he was too panicked to find the tap.”",
    ],
  },
  watchman: {
    role: "Witness #03 · Building watchman",
    lines: [
      "“Sir left at 6:05. Sir told madam he left at 10. I have the register.”",
      "“Two delivery riders came at 8:30. Same order. One was sent to the other address.”",
    ],
  },
} as const;

const KIT = [
  "Spare breathable cotton Kurti",
  "Power bank (both phones die at 9 PM)",
  "Pre-recorded “Hello? You’re breaking up” voice note",
  "Pre-packed suitcase by door",
];

export function MoreAspects() {
  const [reply, setReply] = useState<string | null>(null);
  const [who, setWho] = useState<keyof typeof TESTIMONY>("cat");
  const [line, setLine] = useState(0);
  const [packed, setPacked] = useState([true, false, false, false]);
  const [aborted, setAborted] = useState(false);

  const n = packed.filter(Boolean).length;
  const w = TESTIMONY[who];

  return (
    <section id="more-aspects" className="border-b-2 border-[#0D0D0D] bg-[#EFE9D5] py-12 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-4 lg:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className={`${LABEL} text-[#C81E1E]`}>Classified addendum · More evidence</span>
            <h2 className="mt-1 font-stamp text-[28px] leading-8 uppercase lg:text-5xl lg:leading-[52px]">
              The burner phone, the witnesses &amp; the escape kit.
            </h2>
          </div>
          <span className={`${INK} ${LABEL} bg-[#FFE600] px-2 py-1`}>3 more disasters</span>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {/* Burner phone */}
          <div className="brutal-shadow flex flex-col justify-between gap-6 bg-[#0D0D0D] p-6 text-[#FAF6E9]">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between border-b-2 border-[#FAF6E9] pb-2">
                <span className={`${LABEL} text-[#FFE600]`}>Burner phone #2</span>
                <span className={LABEL}>Live panic</span>
              </div>
              <div className="border-2 border-[#FAF6E9] bg-[#22211E] p-2">
                <span className={`${LABEL} text-[#FFE600]`}>Date B · 8:42 PM</span>
                <p className="mt-1 text-[13px] leading-[18px] font-bold">
                  “Why does your live location say you&apos;re at a rooftop bar downtown? You said the office had a server outage.”
                </p>
              </div>
              <div className="border-2 border-[#FAF6E9] bg-white p-2 text-[#0D0D0D]">
                <span className={`${LABEL} text-[#C81E1E]`}>Jensen&apos;s reply</span>
                <p aria-live="polite" className="mt-1 text-[13px] leading-[18px] font-bold">
                  {reply ? `${reply} — Read 8:43 PM. No reply.` : "Typing furiously with sweaty thumbs..."}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              {REPLIES.map((r) => (
                <button
                  key={r.label}
                  onClick={() => setReply(r.text)}
                  className={`${INK} ${LABEL} ${r.tone} px-2 py-1 text-left transition-transform hover:translate-x-0.5`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          {/* Witness stand */}
          <div className="brutal-shadow flex flex-col justify-between gap-6 bg-white p-6">
            <div className="flex flex-col gap-3">
              <span className={`${LABEL} text-[#002CE2]`}>Sworn affidavit</span>
              <h3 className="font-stamp text-2xl leading-7 uppercase">The witness stand.</h3>
              <div className="grid grid-cols-3 gap-1">
                {(["cat", "plant", "watchman"] as const).map((k) => (
                  <button
                    key={k}
                    aria-pressed={who === k}
                    onClick={() => {
                      setWho(k);
                      setLine(0);
                    }}
                    className={`${INK} ${LABEL} py-1 ${who === k ? "bg-[#0D0D0D] text-[#FAF6E9]" : "bg-[#EFE9D5]"}`}
                  >
                    {k === "cat" ? "Black cat" : k === "plant" ? "Houseplant" : "Watchman"}
                  </button>
                ))}
              </div>
              <div className={`${INK} bg-[#EFE9D5] p-4`}>
                <span className={`${LABEL} text-[#C81E1E]`}>{w.role}</span>
                <p aria-live="polite" className="mt-1 text-[15px] leading-[22px]">
                  {w.lines[line]}
                </p>
              </div>
            </div>
            <button
              onClick={() => setLine((i) => (i + 1) % w.lines.length)}
              className={`brutal-button ${LABEL} bg-[#FFE600] px-4 py-1.5`}
            >
              Cross-examine witness
            </button>
          </div>

          {/* Escape kit */}
          <div className="brutal-shadow flex flex-col justify-between gap-6 bg-white p-6">
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={`${LABEL} text-[#C81E1E]`}>Escape kit</span>
                <span aria-live="polite" className={`${INK} ${LABEL} bg-[#FFE600] px-2 py-0.5`}>
                  {aborted ? "Alibi terminated" : `Escape: ${n * 25}% · Dignity: 0%`}
                </span>
              </div>
              <h3 className="font-stamp text-2xl leading-7 uppercase">Alibi survival kit.</h3>
              <div className="flex flex-col gap-1.5">
                {KIT.map((item, i) => (
                  <label key={item} className="flex cursor-pointer items-center gap-2 text-[13px] leading-[18px]">
                    <input
                      type="checkbox"
                      checked={packed[i]}
                      onChange={() => {
                        setAborted(false);
                        setPacked((p) => p.map((v, j) => (j === i ? !v : v)));
                      }}
                      className="size-4 shrink-0 accent-[#002CE2]"
                    />
                    {item}
                  </label>
                ))}
              </div>
              <p className={`${INK} bg-[#EFE9D5] p-2 text-[13px] leading-[18px]`}>
                {aborted
                  ? "Status: Ride cancelled. Cat locked the front door."
                  : n === 4
                    ? "Status: Fully equipped to sprint past both dinner tables."
                    : "Status: Marginally dressed, wholly unprepared."}
              </p>
            </div>
            <button onClick={() => setAborted(true)} className={`brutal-button ${LABEL} bg-[#C81E1E] px-4 py-1.5 text-white`}>
              Abort evening
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

const PLANS = [
  {
    name: "Jensen Basic",
    price: "Free",
    sub: "you pay later, in therapy",
    perks: ["1 alibi, reused until it crumbles", "Standard-issue Tuesday guilt", "Community support (one judgemental cat)"],
    cta: "Get started",
    side: "a",
    hot: false,
  },
  {
    name: "Most regretted · Jensen Pro",
    price: "Your dignity",
    sub: "billed monthly, non-refundable",
    perks: ["Unlimited “working late”", "Real-time calendar clash panic", "Priority forehead sweating"],
    cta: "Choose Side B instead",
    side: "b",
    hot: true,
  },
  {
    name: "Jensen Enterprise",
    price: "Call a lawyer",
    sub: "a relationship manager who also does your appraisal",
    perks: ["Dedicated excuse manager", "Multi-time-zone chaos", "Pre-packed suitcase by the front door"],
    cta: "Don’t do this",
    side: "b",
    hot: false,
  },
] as const;

export function PricingStitch({ onSide }: { onSide: (side: "a" | "b") => void }) {
  return (
    <section id="pricing" className="scroll-mt-20 py-12 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-4 lg:px-6">
        <span className={`${LABEL} text-[#3D3B35]`}>Pricing · Also a joke</span>
        <h2 className="mt-1 font-stamp text-[28px] leading-8 uppercase lg:text-5xl lg:leading-[52px]">
          Simple, transparent, regrettable.
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {PLANS.map((p) => (
            <article key={p.name} className={`brutal-shadow flex flex-col justify-between gap-6 p-6 ${p.hot ? "bg-[#FFE600]" : "bg-white"}`}>
              <div className="flex flex-col gap-2">
                <span className={LABEL}>{p.name}</span>
                <span className="font-stamp text-5xl leading-[52px] uppercase">{p.price}</span>
                <span className={`text-[13px] leading-[18px] ${p.hot ? "" : "text-[#3D3B35]"}`}>{p.sub}</span>
                <ul className="mt-2 flex flex-col gap-1 text-[13px] leading-[18px]">
                  {p.perks.map((perk) => (
                    <li key={perk}>✗ {perk}</li>
                  ))}
                </ul>
              </div>
              <button onClick={() => onSide(p.side)} className={`brutal-button ${LABEL} bg-[#0D0D0D] px-4 py-2 text-[#FAF6E9]`}>
                {p.cta}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
