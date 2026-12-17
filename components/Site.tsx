"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Jensen from "./Jensen";
import { Calculator, Dashboard, HintMachine, Quiz } from "./Toys";
import { FAQ, Footer, Press, Pricing, Toasts } from "./Extras";

export type Mode = "neutral" | "be" | "dont";

export default function Site() {
  const [mode, setMode] = useState<Mode>("neutral");
  const root = useRef<HTMLDivElement>(null);
  const stamp = useRef<HTMLDivElement>(null);

  // Entrance + scroll reveals
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".hero-in", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.from(".hero-word", {
        y: 70,
        opacity: 0,
        rotate: 10,
        duration: 0.7,
        stagger: 0.06,
        ease: "back.out(1.7)",
      });

      gsap.fromTo(
        ".progress",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.3,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.from(el, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  // Guilt-trip the tab title when the visitor leaves
  useEffect(() => {
    const original = document.title;
    const onVis = () => {
      document.title = document.hidden
        ? "Come back, we can explain"
        : original;
    };

    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const choose = (next: "be" | "dont") => {
    setMode(next);

    const el = stamp.current;
    if (el) {
      gsap
        .timeline()
        .set(el, { display: "flex" })
        .fromTo(
          el.firstElementChild,
          { scale: 4, opacity: 0, rotate: -30 },
          {
            scale: 1,
            opacity: 1,
            rotate: -9,
            duration: 0.35,
            ease: "power4.in",
          },
        )
        .fromTo(
          el,
          { backgroundColor: "rgba(250,246,238,0)" },
          { backgroundColor: "rgba(250,246,238,0.9)", duration: 0.2 },
          0,
        )
        .to(el, { opacity: 0, duration: 0.35, delay: 0.75 })
        .set(el, { display: "none", opacity: 1 })
        .call(() => {
          document.getElementById(next)?.scrollIntoView({
            behavior: "smooth",
          });
        });
    }
  };

  return (
    <div ref={root} data-mode={mode} className="min-h-screen">
      {/* scroll progress */}
      <div
        className="progress fixed top-0 left-0 z-50 h-1 w-full origin-left bg-accent"
        style={{ transform: "scaleX(0)" }}
        aria-hidden
      />

      {/* Stamp overlay */}
      <div
        ref={stamp}
        className="pointer-events-none fixed inset-0 z-50 hidden items-center justify-center"        aria-hidden
      >
        <div className="border-[10px] border-accent px-8 py-3 font-stamp text-6xl tracking-wide text-accent uppercase sm:text-8xl">
          {mode === "dont" ? "Nonsense stopped" : "Full Jensen"}
        </div>
      </div>

      {/* announcement bar */}
      <p className="bg-navy px-4 py-2 text-center text-[11px] tracking-[0.18em] text-paper/80 uppercase">
        Notice: this is a parody. No affairs were managed in the making of this website.
      </p>

      {/* nav */}
      <header className="sticky top-0 z-40 border-b border-navy/10 bg-paper/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#top" className="font-display text-xl tracking-tight">
            Jensen <span className="text-accent italic">Affairs</span>
            <sup className="ml-0.5 text-[10px] text-navy/50">™</sup>
          </a>
          <div className="flex items-center gap-1 rounded-full border border-navy/15 p-1 text-xs font-semibold tracking-wider uppercase">
            <button
              onClick={() => choose("be")}
              className={`rounded-full px-3 py-1.5 transition ${
                mode === "be" ? "bg-azure text-paper" : "text-navy/70 hover:text-navy"
              }`}
            >
              Be Jensen
            </button>
            <button
              onClick={() => choose("dont")}
              className={`rounded-full px-3 py-1.5 transition ${
                mode === "dont" ? "bg-alarm text-paper" : "text-navy/70 hover:text-navy"
              }`}
            >
              Don&apos;t
            </button>
          </div>
        </div>
      </header>

      {/* hero */}
      <section id="top" className="relative mx-auto max-w-6xl px-5 pt-14 pb-20 text-center sm:pt-20">
        <p className="hero-in text-xs font-semibold tracking-[0.3em] text-accent uppercase">
          Discreet-ish consultancy · Est. last Tuesday
        </p>
        <h1 className="mx-auto mt-5 max-w-4xl font-display text-5xl leading-[1.02] tracking-tight sm:text-7xl">
          {"Your love life is complicated.".split(" ").map((w, i) => (
            <span key={i} className="hero-word inline-block pr-[0.25em]">
              {w}
            </span>
          ))}
          {"We make it worse.".split(" ").map((w, i) => (
            <em key={i} className="hero-word inline-block pr-[0.25em] text-accent">
              {w}
            </em>
          ))}
        </h1>
        <p className="hero-in mx-auto mt-5 max-w-xl text-navy/65">
          One man. Two terrible options. Choose wisely, or at least choose quickly, he is
          sweating.
        </p>

        <div className="mt-12 grid items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
          <ChoiceCard
            tone="be"
            title="Be Jensen"
            line="Because one relationship is apparently not enough."
            onPick={() => choose("be")}
            active={mode === "be"}
          />

          <div className="hero-in relative order-first mx-auto md:order-none">
            <div className="absolute top-1/2 left-1/2 size-64 -translate-x-1/2 -translate-y-[58%] rounded-full bg-alarm sm:size-80" />
            <Jensen
              mood={mode === "dont" ? "panic" : mode === "be" ? "smug" : "idle"}
              className="relative w-56 sm:w-72"
            />
            <span className="absolute -top-2 -right-6 rotate-12 rounded bg-hi px-2 py-1 font-stamp text-sm tracking-wide text-navy uppercase">
              100% fictional
            </span>
          </div>

          <ChoiceCard
            tone="dont"
            title="Don't be Jensen"
            line="Someone needs to stop this nonsense."
            onPick={() => choose("dont")}
            active={mode === "dont"}
          />
        </div>
      </section>

      <Press />

      <Dashboard />
      <Calculator />

      <div className="tape h-5" />
      <HintMachine />
      <Quiz />
      <div className="tape h-5" />

      <Pricing />
      <FAQ />

      {/* final CTA */}
      <section className="bg-navy px-5 py-28 text-center text-paper">
        <h2 className="reveal font-display text-4xl tracking-tight sm:text-6xl">
          So. Which one <em className="text-hi">are</em> you?
        </h2>
        <div className="reveal mt-8 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => choose("be")}
            className="rounded-full bg-paper px-8 py-4 font-stamp text-xl tracking-wide text-navy uppercase wiggle"
          >
            Be Jensen
          </button>
          <button
            onClick={() => choose("dont")}
            className="rounded-full bg-alarm px-8 py-4 font-stamp text-xl tracking-wide text-paper uppercase wiggle"
          >
            Don&apos;t be Jensen
          </button>
        </div>
        <p className="reveal mt-5 text-sm text-paper/55">
          There is a correct answer. It is the red one.
        </p>
      </section>

      <Footer />
      <Toasts />
    </div>
  );
}

function ChoiceCard({
  tone,
  title,
  line,
  onPick,
  active,
}: {
  tone: "be" | "dont";
  title: string;
  line: string;
  onPick: () => void;
  active: boolean;
}) {
  const be = tone === "be";
  return (
    <div className="hero-in">
      <button
        onClick={onPick}
        className={`group w-full rounded-xl border-2 p-7 text-left transition duration-300 hover:-translate-y-2 ${
          be
            ? "border-azure/60 hover:bg-azure hover:text-paper"
            : "border-alarm/60 hover:bg-alarm hover:text-paper"
        } ${active ? (be ? "bg-azure text-paper" : "bg-alarm text-paper") : ""}`}
      >
        <span
          className={`text-[11px] font-semibold tracking-[0.25em] uppercase ${
            active ? "text-paper/70" : be ? "text-azure" : "text-alarm"
          } group-hover:text-paper/70`}
        >
          {be ? "Option A · bad idea" : "Option B · good idea"}
        </span>
        <span className="mt-2 block font-stamp text-5xl leading-none tracking-wide uppercase sm:text-6xl">
          {title}
        </span>
        <span className="mt-3 block font-display text-lg italic opacity-80">{line}</span>
        <span className="mt-5 inline-block text-sm font-semibold underline underline-offset-4">
          {be ? "Enter the dashboard →" : "Send a hint →"}
        </span>
      </button>
    </div>
  );
}
