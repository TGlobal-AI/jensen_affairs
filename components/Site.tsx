"use client";

import { useState } from "react";
import Link from "next/link";
import Scene from "./Scene";
import { HintSender, RiskCalc } from "./Toys";
import { JijiBaiLogo, TGlobalLogo } from "./Extras";

type Side = "a" | "b";
type SubA = "playbook" | "dashboard" | "calculator";
type SubB = "hints" | "practice" | "quiz";

const playbook = [
  ["RULE 01", "One calendar. Colour-coded.", "Work in blue, love life in red. If two reds touch, cancel one and blame “the Q4 server migration.”"],
  ["RULE 02", "Names are a liability.", "Call everyone “hey you” or “champ”. Zero romance, zero accidental felonies."],
  ["RULE 03", "Rotate your alibis.", "“Working late” expires after three uses a week. By Thursday you’re just staring at Excel in a parked car."],
  ["RULE 04", "Three phones is a lifestyle.", "Label them clearly with masking tape. Never charge them on the same power strip."],
  ["RULE 05", "Schedule the guilt.", "Tuesdays, 4:00 to 4:15pm. Accept the invite, feel awful, then return to stand-up."],
  ["RULE 06", "Sleep is a rumour.", "You’re running a team, two anniversaries, and a burner WhatsApp. Your REM cycle has left."],
] as const;

const milestones = [
  { year: "1993", era: "Early Delusion", title: "THE DENNY'S BOOTH", summary: "Started with one laminated menu, bottomless coffee, and the dangerous delusion that he could manage two overlapping social calendars on a paper napkin.", pr: "I wasn't double-booking. I was parallel-processing dinner hospitality at scale.", cat: "He ordered two Grand Slams at different booths and pretended not to know himself.", sweat: "12%", alibi: "88%", phones: "1" },
  { year: "2006", era: "Early Delusion", title: "THE SECOND PHONE", summary: "Bought a second flip phone strictly for urgent server emergencies. Immediately used it to confirm a second Friday dinner three blocks away.", pr: "Redundancy is the backbone of every mission-critical architecture.", cat: "Both phones rang at 8:14 PM. He blamed the microwave.", sweat: "38%", alibi: "64%", phones: "2" },
  { year: "2013", era: "Jacket Era", title: "BORROWED COTTON KURTI", summary: "Swapped stiff suits for breathable block-printed cotton, claiming it helped him debug servers at 11 PM.", pr: "It's not a disguise. It's high-airflow executive cotton.", cat: "The Kurti deserves a better owner.", sweat: "54%", alibi: "51%", phones: "2" },
  { year: "2018", era: "Jacket Era", title: "THE SHINY JACKET", summary: "Added a leather jacket and a pocket-sized excuse ledger. Both looked suspiciously overworked.", pr: "The jacket is for the commute. The ledger is strategic.", cat: "The suitcase is already at the door.", sweat: "71%", alibi: "43%", phones: "3" },
  { year: "2022", era: "Peak Chaos", title: "THE DOUBLE TABLE", summary: "Booked two candlelit booths forty meters apart. The houseplant had a better view.", pr: "I was running a distributed dining summit.", cat: "Both waiters recognised his excuse.", sweat: "88%", alibi: "19%", phones: "3" },
  { year: "2026", era: "Peak Chaos", title: "THE CAT KNOWS", summary: "The alibis stopped landing. The witnesses began speaking in public.", pr: "This is merely a high-availability relationship.", cat: "He is out of exits.", sweat: "94%", alibi: "6%", phones: "3" },
] as const;

export default function Site() {
  const [side, setSide] = useState<Side>("a");
  const [subA, setSubA] = useState<SubA>("playbook");
  const [subB, setSubB] = useState<SubB>("hints");
  const [quiz, setQuiz] = useState("");
  const [timeline, setTimeline] = useState(0);
  const [perspective, setPerspective] = useState<"pr" | "cat">("pr");
  const [outfit, setOutfit] = useState("kurti");
  const [witness, setWitness] = useState("cat");
  const [practice, setPractice] = useState("Jensen's phone is quiet. Too quiet.");

  const selectSide = (next: Side) => {
    setSide(next);
    document.getElementById("workspace")?.scrollIntoView({ behavior: "smooth" });
  };

  const m = milestones[timeline];
  const outfitQuote =
    outfit === "kurti"
      ? "I'm not late for dinner, I'm at my aunt's linen Kurti trunk show and there's zero signal."
      : outfit === "leather"
        ? "The jacket is executive camouflage for a roof where no one was supposed to see me."
        : "The Kurti is for airflow. The leather is for 'I refuse to explain myself.'";

  return (
    <div className="min-h-screen bg-[#FAF6E9] text-[#0D0D0D] font-body">
      <div className="overflow-hidden border-b-2 border-[#0D0D0D] bg-[#0D0D0D] py-2 text-[#FAF6E9]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 lg:px-6">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#FFE600]">★ A TGLOBAL × JIJI BAI COLLABORATION · PARODY ★</span>
          <span className="hidden font-mono text-[11px] font-bold uppercase tracking-wider md:block">NO AFFAIRS WERE MANAGED · JENSEN IS FICTIONAL · HIS SWEAT IS NOT</span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b-2 border-[#0D0D0D] bg-[#FAF6E9]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 py-3 lg:px-6">
          <a href="#top" className="border-2 border-[#0D0D0D] bg-[#FFE600] px-2 py-1 font-stamp text-xl uppercase sm:text-2xl">Jensen Affairs</a>
          <nav className="hidden items-center gap-6 font-mono text-sm font-bold uppercase lg:flex">
            <a href="#workspace" className="hover:underline">Side A / B</a>
            <a href="#evidence" className="hover:underline">Case File</a>
            <Link href="/kurti-gallery" className="hover:underline">Kurti Gallery</Link>
            <a href="#timeline" className="hover:underline">Timeline</a>
            <a href="#pricing" className="hover:underline">Pricing</a>
          </nav>
          <div className="flex gap-2">
            <button onClick={() => selectSide("a")} className="brutal-button bg-[#002CE2] px-3 py-2 font-mono text-xs font-bold uppercase text-white">Be Jensen</button>
            <button onClick={() => selectSide("b")} className="brutal-button bg-[#C81E1E] px-3 py-2 font-mono text-xs font-bold uppercase text-white">Don&apos;t</button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto max-w-[1200px] px-4 py-10 lg:px-6 lg:py-12">
          <div className="grid items-start gap-6 lg:grid-cols-12 lg:grid-rows-[auto_auto] lg:gap-x-8 lg:gap-y-6">
            <div className="flex flex-col gap-6 lg:col-span-7 lg:row-start-1">
              <span className="self-start border-2 border-[#0D0D0D] bg-[#0D0D0D] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-white">TGLOBAL × JIJI BAI · A PARODY COLLABORATION</span>
              <h1 className="font-stamp text-[36px] leading-[0.95] uppercase sm:text-[58px] lg:text-[64px]">
                <span className="block">YOUR LOVE LIFE IS</span>
                <span className="mt-1 inline-block border-2 border-[#0D0D0D] bg-[#FFE600] px-2 shadow-[4px_4px_0_#0D0D0D]">COMPLICATED.</span>
                <span className="mt-2 block text-[28px] sm:text-[36px] lg:text-[48px]">WE MAKE IT WORSE.</span>
              </h1>
              <p className="max-w-xl text-[15px] leading-6 text-[#3D3B35] sm:text-lg">
                Jensen runs a big job, two secret calendars, and zero morals. Pick a side: learn his terrible, sleep-deprived playbook—or help expose the next guy pulling this.
              </p>
            </div>
            <div className="lg:col-span-5 lg:row-span-2 lg:row-start-1">
              <div className="brutal-shadow overflow-hidden bg-white">
                <div className="flex items-center justify-between border-b-2 border-[#0D0D0D] bg-[#EFE9D5] px-3 py-2 font-mono text-xs font-bold uppercase">
                  <span>EXHIBIT 00 · LIVE FEED</span><span className="border-2 border-[#0D0D0D] bg-[#FFE600] px-2 py-1">100% FICTIONAL</span>
                </div>
                <div className="relative aspect-square w-full border-b-2 border-[#0D0D0D] bg-[#DFE0FF]">
                  <img
                    src="/images/image_1.png"
                    alt="Jensen juggling two phones at his desk with the cat and houseplant watching"
                    className="absolute inset-0 size-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between bg-[#0D0D0D] px-3 py-2 font-mono text-[10px] font-bold uppercase text-white sm:text-xs">
                  <span className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-[#C81E1E]" aria-hidden="true" />STATUS: JUGGLING TWO PHONES</span><span className="text-[#FFE600]">THE CAT KNOWS</span>
                </div>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:row-start-2">
                <button onClick={() => selectSide("a")} className="brutal-shadow-sm flex min-h-36 flex-col justify-between bg-white p-5 text-left">
                  <div><span className="font-mono text-xs font-bold uppercase text-[#002CE2]">SIDE A · BY TGLOBAL</span><b className="mt-1 block font-stamp text-2xl uppercase">BE JENSEN</b><span className="mt-2 block text-sm text-[#3D3B35]">Master the art of sweating through three phones and forgetting your own birthday.</span></div>
                  <span className="mt-3 font-mono text-xs font-bold uppercase text-[#002CE2]">Learn the playbook →</span>
                </button>
                <button onClick={() => selectSide("b")} className="brutal-shadow-sm flex min-h-36 flex-col justify-between bg-white p-5 text-left">
                  <div><span className="font-mono text-xs font-bold uppercase text-[#C81E1E]">SIDE B · BY JIJI BAI</span><b className="mt-1 block font-stamp text-2xl uppercase">DON&apos;T BE JENSEN</b><span className="mt-2 block text-sm text-[#3D3B35]">We don&apos;t support him. Copy a brutal hint card and ruin his evening first.</span></div>
                  <span className="mt-3 font-mono text-xs font-bold uppercase text-[#C81E1E]">Send a hint →</span>
                </button>
            </div>
          </div>
        </section>

        <section className="border-y-2 border-[#0D0D0D] bg-[#0D0D0D] py-5 text-white">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-4 lg:px-6">
            <span className="font-mono text-xs font-bold uppercase text-[#FFE600]">AS NOT FEATURED IN</span>
            <span className="font-stamp text-lg uppercase">“Deeply irresponsible.” <b className="ml-2 bg-[#FFE600] px-2 py-1 text-xs text-[#0D0D0D]">His lawyer</b></span>
            <span className="hidden font-stamp text-lg uppercase md:block">“The cat saw everything.”</span>
          </div>
        </section>

        <section id="workspace" className="mx-auto max-w-[1200px] scroll-mt-20 px-4 py-12 lg:px-6 lg:py-16">
          <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div><span className="font-mono text-xs font-bold uppercase text-[#3D3B35]">ONE JENSEN · TWO SIDES</span><h2 className="mt-1 font-stamp text-4xl uppercase lg:text-5xl">PICK YOUR SIDE OF THE STORY</h2></div>
            <div className="brutal-shadow-sm grid w-full grid-cols-2 gap-1 bg-white p-1 md:w-auto">
              <button onClick={() => setSide("a")} className={`px-4 py-3 font-mono text-sm font-bold uppercase ${side === "a" ? "bg-[#002CE2] text-white" : "bg-white"}`}>Side A · Be Jensen</button>
              <button onClick={() => setSide("b")} className={`px-4 py-3 font-mono text-sm font-bold uppercase ${side === "b" ? "bg-[#C81E1E] text-white" : "bg-white"}`}>Side B · Don&apos;t Be Jensen</button>
            </div>
          </div>

          {side === "a" ? (
            <div className="flex flex-col gap-6">
              <div className="brutal-shadow flex flex-col justify-between gap-4 bg-[#002CE2] p-6 text-white md:flex-row md:items-center">
                <div><span className="font-mono text-xs font-bold uppercase text-[#FFE600]">SIDE A · BY TGLOBAL · WEAPONISED FRICTION</span><h3 className="mt-2 font-stamp text-3xl uppercase">HOW TO MANAGE IT ALL (BADLY)</h3></div>
                <div className="grid grid-cols-3 gap-2">
                  {(["playbook", "dashboard", "calculator"] as SubA[]).map((item, i) => (
                    <button key={item} onClick={() => setSubA(item)} className={`border-2 border-[#0D0D0D] px-3 py-2 font-mono text-xs font-bold uppercase ${subA === item ? "bg-[#FFE600] text-[#0D0D0D]" : "bg-white text-[#0D0D0D]"}`}>{i + 1}. {item === "calculator" ? "Risk" : item}</button>
                  ))}
                </div>
              </div>
              {subA === "playbook" && (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {playbook.map(([label, title, text]) => (
                    <article key={label} className="brutal-shadow-sm flex min-h-44 flex-col bg-white p-5"><span className="font-mono text-xs font-bold text-[#002CE2]">{label}</span><h4 className="mt-2 text-lg font-bold">{title}</h4><p className="mt-2 text-sm text-[#3D3B35]">{text}</p></article>
                  ))}
                </div>
              )}
              {subA === "dashboard" && (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {[["ALIBIS", "14", "3 contradict"], ["ANNIVERSARIES", "ALL", "including his own"], ["AVERAGE SLEEP", "2 HRS", "mostly in a parked car"], ["PHONES", "3", "one is for the cat"]].map(([a,b,c]) => (
                    <div key={a} className="brutal-shadow-sm bg-white p-5"><span className="font-mono text-xs font-bold uppercase text-[#3D3B35]">{a}</span><b className="mt-2 block font-stamp text-5xl">{b}</b><span className="mt-1 block text-sm">{c}</span></div>
                  ))}
                </div>
              )}
              {subA === "calculator" && (
                <div className="grid gap-6 md:grid-cols-[1fr_1.2fr] md:items-center">
                  <div className="flex items-center gap-3">
                    <Scene variant="cat" className="size-40 shrink-0" />
                    <p className="brutal-shadow-sm bg-white px-3 py-2 font-mono text-sm font-bold">Three sliders, one algorithm. Honest answers get an honest number, from 4% to 99%. The cat already ran it.</p>
                  </div>
                  <RiskCalc />
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              <div className="brutal-shadow flex flex-col justify-between gap-4 bg-[#C81E1E] p-6 text-white md:flex-row md:items-center">
                <div><span className="font-mono text-xs font-bold uppercase text-[#FFE600]">SIDE B · BY JIJI BAI · STOP THE NEXT JENSEN</span><h3 className="mt-2 font-stamp text-3xl uppercase">WE DON'T SUPPORT JENSEN.</h3></div>
                <div className="grid grid-cols-3 gap-2">
                  {(["hints", "practice", "quiz"] as SubB[]).map((item) => (
                    <button key={item} onClick={() => setSubB(item)} className={`border-2 border-[#0D0D0D] px-3 py-2 font-mono text-xs font-bold uppercase ${subB === item ? "bg-[#FFE600] text-[#0D0D0D]" : "bg-white text-[#0D0D0D]"}`}>{item}</button>
                  ))}
                </div>
              </div>
              {subB === "hints" && (
                <div>
                  <h4 className="mb-4 font-stamp text-2xl uppercase">Pick one of 16 hints, or write your own</h4>
                  <HintSender />
                </div>
              )}
              {subB === "practice" && (
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex flex-col gap-3">
                    {["The houseplant has seen everything.", "People know. The cat told them.", "Final hint. The next one comes with a slideshow."].map((text) => <button key={text} onClick={() => setPractice(`Delivered: “${text}” — He is sweating.`)} className="brutal-button bg-white p-4 text-left font-bold">{text} <span className="float-right text-[#C81E1E]">SEND →</span></button>)}
                  </div>
                  <div className="brutal-shadow bg-[#0D0D0D] p-6 text-white"><span className="font-mono text-xs font-bold uppercase text-[#FFE600]">UNKNOWN NUMBER · TODAY</span><p className="mt-4 text-xl font-bold">{practice}</p></div>
                </div>
              )}
              {subB === "quiz" && (
                <div className="brutal-shadow bg-white p-6">
                  <h4 className="font-stamp text-3xl uppercase">YOUR PHONE BUZZES AT DINNER. YOU…</h4>
                  <div className="mt-5 grid gap-3 md:grid-cols-3">
                    {[
                      ["Answer it like a normal person", "Not Jensen. Enjoy your dinner and your sleep."],
                      ["Flip it face down", "Mildly suspicious. Check how many phones are in your pocket."],
                      ["Throw it into the soup", "Full Jensen detected. The cat is already calling a lawyer."],
                    ].map(([label, result]) => <button key={label} onClick={() => setQuiz(result)} className="brutal-button bg-[#EFE9D5] p-5 text-left font-bold">{label}</button>)}
                  </div>
                  {quiz && <p className="mt-5 font-mono text-sm font-bold uppercase text-[#C81E1E]">{quiz}</p>}
                </div>
              )}
            </div>
          )}
        </section>

        <section id="evidence" className="border-y-2 border-[#0D0D0D] bg-[#EFE9D5] py-12 lg:py-16">
          <div className="mx-auto grid max-w-[1200px] gap-8 px-4 lg:grid-cols-12 lg:items-center lg:px-6">
            <div className="lg:col-span-5">
              <div className="brutal-shadow overflow-hidden bg-white">
                <img
                  src="/images/evidence-double-booked.png"
                  alt="Jensen in a floral kurti sprinting between two dinner tables"
                  className="aspect-[4/3] w-full border-b-2 border-[#0D0D0D] object-cover"
                  loading="lazy"
                />
                <div className="flex justify-between gap-3 p-4 font-mono text-xs font-bold uppercase">
                  <span>EXHIBIT B · DOUBLE BOOKED</span>
                  <span className="text-[#C81E1E]">VERIFIED BY CAT</span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-bold uppercase text-[#C81E1E]">CASE FILE #0001 · ENTIRELY STAGED</span>
              <h2 className="mt-2 font-stamp text-4xl uppercase sm:text-5xl">THE EVIDENCE SO FAR.</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[#3D3B35]">
                Every alibi leaves a paper trail. Here is what the houseplant photographed last Tuesday while Jensen pretended to be “in a tunnel.”
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  ["EXHIBIT A", "Two rooms. One “conference”.", "text-[#002CE2]"],
                  ["EXHIBIT B", "Table for two. Booked twice. Same night.", "text-[#C81E1E]"],
                  ["EXHIBIT C", "The view from “working late” (rooftop bar).", "text-[#002CE2]"],
                  ["EXHIBIT D", "Vacancy: yes. Dignity: no.", "text-[#C81E1E]"],
                ].map(([label, text, tone]) => (
                  <article key={label} className="min-h-28 border-2 border-[#0D0D0D] bg-white p-4">
                    <span className={`font-mono text-xs font-bold uppercase ${tone}`}>{label}</span>
                    <p className="mt-2 font-bold">{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="timeline" className="border-b-2 border-[#0D0D0D] bg-[#EAE4D0] py-12 lg:py-16">
          <div className="mx-auto max-w-[1200px] px-4 lg:px-6">
            <span className="font-mono text-xs font-bold uppercase text-[#002CE2]">SUBJECT DOSSIER #001 · CHRONOLOGY OF BAD DECISIONS</span><h2 className="mt-1 font-stamp text-4xl uppercase lg:text-5xl">THE JENSEN BIO TIMELINE.</h2>
            <div className="brutal-shadow mt-6 grid grid-cols-3 gap-2 bg-white p-3 md:grid-cols-6">
              {milestones.map((item, i) => <button key={item.year} onClick={() => { setTimeline(i); setPerspective("pr"); }} className={`border-2 border-[#0D0D0D] px-2 py-3 font-mono text-xs font-bold ${timeline === i ? "bg-[#FFE600]" : "bg-[#F5F0DF]"}`}>{item.year}</button>)}
            </div>
            <div className="mt-6 grid gap-6 lg:grid-cols-12">
              <article className="brutal-shadow flex flex-col bg-white p-6 lg:col-span-8"><div className="flex items-center gap-4 border-b-2 border-[#0D0D0D] pb-4"><b className="border-2 border-[#0D0D0D] bg-[#FFE600] px-3 py-2 font-stamp text-4xl">{m.year}</b><div><span className="font-mono text-xs font-bold uppercase text-[#002CE2]">{m.era}</span><h3 className="font-stamp text-3xl uppercase">{m.title}</h3></div></div><p className="mt-5 text-lg">{m.summary}</p><div className="mt-5 grid grid-cols-2 gap-2"><button onClick={() => setPerspective("pr")} className={`border-2 border-[#0D0D0D] py-2 font-mono text-xs font-bold uppercase ${perspective === "pr" ? "bg-[#002CE2] text-white" : "bg-white"}`}>Jensen&apos;s PR Spin</button><button onClick={() => setPerspective("cat")} className={`border-2 border-[#0D0D0D] py-2 font-mono text-xs font-bold uppercase ${perspective === "cat" ? "bg-[#0D0D0D] text-white" : "bg-white"}`}>Cat&apos;s Report</button></div><div className={`mt-3 border-2 border-[#0D0D0D] p-4 ${perspective === "pr" ? "bg-[#DFE0FF]" : "bg-[#FFE4E2]"}`}><b className="font-mono text-xs uppercase">{perspective === "pr" ? "OFFICIAL STATEMENT · SIDE A" : "WITNESS REPORT · SIDE B"}</b><p className="mt-2 font-bold">“{perspective === "pr" ? m.pr : m.cat}”</p></div></article>
              <aside className="brutal-shadow bg-white p-5 lg:col-span-4"><span className="font-mono text-xs font-bold uppercase">ERA TELEMETRY</span><div className="mt-4 grid grid-cols-2 gap-3">{[["PHONES", m.phones], ["SWEAT", m.sweat], ["ALIBI", m.alibi], ["LEATHER", timeline > 2 ? "100%" : "0%"]].map(([label,value]) => <div key={label} className="border-2 border-[#0D0D0D] bg-[#EFE9D5] p-3"><span className="block font-mono text-[10px] font-bold uppercase">{label}</span><b className="font-stamp text-3xl">{value}</b></div>)}</div></aside>
            </div>
          </div>
        </section>

        <section className="border-b-2 border-[#0D0D0D] py-12 lg:py-16">
          <div className="mx-auto grid max-w-[1200px] gap-6 px-4 lg:grid-cols-12 lg:px-6">
            <div className="brutal-shadow bg-white p-6 lg:col-span-5"><span className="font-mono text-xs font-bold uppercase text-[#C81E1E]">WARDROBE ALIBI LAB</span><h2 className="mt-2 font-stamp text-3xl uppercase">KURTI &amp; LEATHER EXCUSE GENERATOR.</h2><div className="mt-5 grid grid-cols-3 gap-2">{["kurti","leather","both"].map((item) => <button key={item} onClick={() => setOutfit(item)} className={`border-2 border-[#0D0D0D] py-2 font-mono text-xs font-bold uppercase ${outfit === item ? "bg-[#002CE2] text-white" : "bg-[#EFE9D5]"}`}>{item}</button>)}</div><div className="mt-4 border-2 border-[#0D0D0D] bg-[#FFE600] p-4"><p className="font-bold">{outfitQuote}</p></div></div>
            <div className="brutal-shadow bg-white p-6 lg:col-span-7"><span className="font-mono text-xs font-bold uppercase text-[#002CE2]">FORENSIC COMPARISON</span><h2 className="mt-2 font-stamp text-3xl uppercase">BOARD MEETING VS. DATE NIGHT.</h2><div className="mt-5 overflow-x-auto"><table className="w-full border-collapse text-left text-sm"><thead><tr className="border-b-2 border-[#0D0D0D] bg-[#EFE9D5]"><th className="p-3">CLUE</th><th className="p-3 text-[#002CE2]">CLAIMED</th><th className="p-3 text-[#C81E1E]">REALITY</th></tr></thead><tbody>{[["WARDROBE","Executive meeting attire","Cotton Kurti + panic sweat"],["VENUE","Server room audit","Two candlelit booths"],["PHONES","A test device","Both phones flashing"]].map((row) => <tr key={row[0]} className="border-b-2 border-[#0D0D0D]"><td className="p-3 font-mono text-xs font-bold">{row[0]}</td><td className="p-3">{row[1]}</td><td className="p-3">{row[2]}</td></tr>)}</tbody></table></div></div>
          </div>
        </section>

        <section className="border-b-2 border-[#0D0D0D] bg-[#EFE9D5] py-12 lg:py-16">
          <div className="mx-auto max-w-[1200px] px-4 lg:px-6"><span className="font-mono text-xs font-bold uppercase text-[#C81E1E]">CLASSIFIED ADDENDUM · MORE EVIDENCE</span><h2 className="mt-1 font-stamp text-4xl uppercase">THE WITNESSES &amp; THE ESCAPE KIT.</h2><div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="brutal-shadow flex flex-col justify-between bg-[#0D0D0D] p-5 text-white"><span className="font-mono text-xs font-bold text-[#FFE600]">BURNER PHONE #2</span><p className="mt-4 font-bold">“Why does your Uber pin say you’re sprinting in a floral Kurti?”</p><button onClick={() => setPractice("Sent: “Tunnel!” — She sees you across the street.")} className="brutal-button mt-5 bg-[#002CE2] px-3 py-2 font-mono text-xs font-bold uppercase text-white">Reply: “Tunnel!”</button></div>
            <div className="brutal-shadow bg-white p-5"><span className="font-mono text-xs font-bold uppercase text-[#002CE2]">THE WITNESS STAND</span><div className="mt-4 grid grid-cols-2 gap-2"><button onClick={() => setWitness("cat")} className={`border-2 border-[#0D0D0D] py-2 font-mono text-xs font-bold uppercase ${witness === "cat" ? "bg-[#0D0D0D] text-white" : "bg-[#EFE9D5]"}`}>Black Cat</button><button onClick={() => setWitness("plant")} className={`border-2 border-[#0D0D0D] py-2 font-mono text-xs font-bold uppercase ${witness === "plant" ? "bg-[#0D0D0D] text-white" : "bg-[#EFE9D5]"}`}>Houseplant</button></div><p className="mt-4 border-2 border-[#0D0D0D] bg-[#EFE9D5] p-3 text-sm">{witness === "cat" ? "“He practiced his server-room voice for 18 minutes in a floral Kurti.”" : "“I saw the second phone. I am not legally obligated to protect him.”"}</p></div>
            <div className="brutal-shadow bg-white p-5"><span className="font-mono text-xs font-bold uppercase text-[#C81E1E]">ESCAPE KIT · 25%</span><ul className="mt-4 space-y-2 text-sm"><li>✓ Spare cotton Kurti</li><li>□ Burner SIM</li><li>□ Pre-packed suitcase</li></ul><button onClick={() => setPractice("ALIBI TERMINATED")} className="brutal-button mt-5 w-full bg-[#C81E1E] px-3 py-2 font-mono text-xs font-bold uppercase text-white">Abort evening</button></div>
          </div></div>
        </section>

        <section id="pricing" className="py-12 lg:py-16">
          <div className="mx-auto max-w-[1200px] px-4 lg:px-6"><span className="font-mono text-xs font-bold uppercase text-[#3D3B35]">PRICING · ALSO A JOKE</span><h2 className="mt-1 font-stamp text-4xl uppercase lg:text-5xl">SIMPLE &amp; REGRETTABLE.</h2><div className="mt-6 grid gap-5 md:grid-cols-3">{[
            ["JENSEN BASIC","FREE","1 alibi, reused until it crumbles","bg-white"],
            ["JENSEN PRO","YOUR DIGNITY","Unlimited working-late excuses","bg-[#FFE600]"],
            ["JENSEN ENTERPRISE","CALL A LAWYER","Dedicated excuse manager","bg-white"],
          ].map(([name,price,perk,bg]) => <article key={name} className={`brutal-shadow flex min-h-64 flex-col justify-between p-6 ${bg}`}><div><span className="font-mono text-xs font-bold uppercase">{name}</span><b className="mt-3 block font-stamp text-4xl uppercase">{price}</b><p className="mt-4 text-sm">✗ {perk}</p></div><button className="brutal-button mt-6 bg-[#0D0D0D] px-4 py-3 font-mono text-xs font-bold uppercase text-white">Get started</button></article>)}</div></div>
        </section>

        <section className="border-y-2 border-[#0D0D0D] bg-white py-12 lg:py-16">
          <div className="mx-auto grid max-w-[1200px] gap-6 px-4 md:grid-cols-2 lg:px-6"><div><h2 className="font-stamp text-4xl uppercase">FREQUENTLY ASKED.</h2><p className="mt-3 text-[#3D3B35]">Rarely answered. Completely staged.</p></div><div className="brutal-shadow-sm space-y-2 bg-[#FAF6E9] p-4"><details open className="border-b-2 border-[#0D0D0D] pb-3"><summary className="cursor-pointer font-bold">What is this site?</summary><p className="mt-2 text-sm">Satire by TGlobal × JIJI BAI. Nobody here endorses being Jensen.</p></details><details className="py-2"><summary className="cursor-pointer font-bold">Does it message people?</summary><p className="mt-2 text-sm">Only when you press send. The email goes out from our address and says it came from this parody site: no links, one a day per person, and we do not keep the address. SMS opens your own messages app.</p></details></div></div>
        </section>

        <section className="border-t-2 border-[#0D0D0D] bg-[#0D0D0D] py-10 text-[#FAF6E9] lg:py-12">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between lg:px-6">
            <div>
              <h2 className="font-stamp text-[28px] leading-8 uppercase lg:text-5xl lg:leading-[52px]">So. Which one are you?</h2>
              <p className="mt-1 text-[15px] text-[#FFE600]">There is a correct answer. It is the red one.</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-4">
              <button onClick={() => selectSide("a")} className="brutal-button bg-[#002CE2] px-6 py-2 font-mono text-sm font-bold text-white uppercase">Be Jensen</button>
              <button onClick={() => selectSide("b")} className="brutal-button bg-[#C81E1E] px-6 py-2 font-mono text-sm font-bold text-white uppercase">Don&apos;t be Jensen</button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-[#0D0D0D] bg-[#FFE600] px-4 py-10 text-center"><p className="font-stamp text-5xl uppercase lg:text-7xl">JENSEN AFFAIRS</p><p className="mt-3 text-sm">A TGlobal × JIJI BAI parody collaboration. Satire only. Please don't be him.</p><div className="mx-auto mt-6 flex max-w-md gap-3"><a href="https://tglobal.in" target="_blank" rel="noreferrer" aria-label="tglobal.in" className="brutal-button flex flex-1 items-center justify-center bg-[#002CE2] px-4 py-3 text-white"><TGlobalLogo className="text-2xl" /></a><a href="https://jijibai.com" target="_blank" rel="noreferrer" aria-label="jijibai.com" className="brutal-button flex flex-1 items-center justify-center bg-[#C81E1E] px-4 py-3"><JijiBaiLogo light className="text-2xl" /></a></div></footer>
    </div>
  );
}
