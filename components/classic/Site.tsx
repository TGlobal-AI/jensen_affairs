"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { Calculator, Dashboard, HintMachine, Quiz } from "./Toys";
import { HintCards } from "../Toys";
import { JijiBaiLogo, Partner, TGlobalLogo } from "../Extras";
import { Evidence, FAQ, Footer, Press, Pricing, Toasts } from "./Extras";

export type Mode = "neutral" | "be" | "dont";

export default function Site() {
  const [mode, setMode] = useState<Mode>("neutral");
  const [hover, setHover] = useState<"be" | "dont" | null>(null);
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
          { backgroundColor: "rgba(255,107,181,0)" },
          { backgroundColor: "rgba(255,107,181,0.92)", duration: 0.2 },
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

  // Hovering an option previews it on the stage; clicking locks it in.
  const show = hover ?? mode;
  const status =
    show === "dont"
      ? "sweating through the suit"
      : show === "be"
        ? "unbearably smug"
        : "juggling two phones";

  return (
    <div ref={root} data-mode={mode} className="classic min-h-screen">
      {/* scroll progress */}
      <div
        className="progress fixed top-0 left-0 z-50 h-2 w-full origin-left border-b-2 border-ink bg-accent"
        style={{ transform: "scaleX(0)" }}
        aria-hidden
      />

      {/* Stamp overlay */}
      <div
        ref={stamp}
        className="pointer-events-none fixed inset-0 z-50 hidden items-center justify-center"
        aria-hidden
      >
        <div className="border-[10px] border-ink bg-hi px-8 py-3 font-stamp text-6xl tracking-wide text-ink uppercase shadow-[14px_14px_0_var(--ink)] sm:text-8xl">
          {mode === "dont" ? "Nonsense stopped" : "Full Jensen"}
        </div>
      </div>

      {/* announcement ticker */}
      <div className="overflow-hidden border-b-[3px] border-ink bg-ink py-2 text-hi">
        <div className="marquee flex w-max font-mono text-xs font-bold tracking-widest uppercase">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className="pr-10">
              ★ A TGlobal × JIJI BAI collaboration ★ Parody ★ No affairs were managed in the making
              of this website ★ Jensen is not real ★ The houseplant is
            </span>
          ))}
        </div>
      </div>

      {/* nav */}
      <header className="sticky top-0 z-40 border-b-[3px] border-ink bg-paper">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
          <a href="#home" className="font-stamp text-2xl tracking-wide uppercase">
            Jensen{" "}
            <span className="inline-block -rotate-3 border-[3px] border-ink bg-pink px-1.5">
              Affairs
            </span>
          </a>
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase">
            <Link href="/kurti-gallery" className="nb-press bg-hi px-3 py-2">
              Kurti Gallery
            </Link>
            <button
              onClick={() => choose("be")}
              onPointerEnter={() => setHover("be")}
              onPointerLeave={() => setHover(null)}
              className={`nb-press px-3 py-2 ${mode === "be" ? "bg-azure text-paper" : "bg-paper"}`}
            >
              Be Jensen
            </button>
            <button
              onClick={() => choose("dont")}
              onPointerEnter={() => setHover("dont")}
              onPointerLeave={() => setHover(null)}
              className={`nb-press px-3 py-2 ${mode === "dont" ? "bg-alarm text-paper" : "bg-paper"}`}
            >
              Don&apos;t
            </button>
          </div>
        </div>
      </header>

      {/* hero */}
      <section id="home" className="relative overflow-hidden border-b-[3px] border-ink bg-mist">
        <div className="dots absolute inset-0 opacity-[0.08]" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-12 lg:grid-cols-[1.08fr_0.92fr] lg:py-16">
          <div>
            <p className="hero-in eyebrow -rotate-2">TGlobal × JIJI BAI · a parody collaboration</p>
            <h1 className="mt-6 font-stamp text-[clamp(3.2rem,8.4vw,7.4rem)] leading-[0.9] uppercase">
              {"Your love life is".split(" ").map((w, i) => (
                <span key={i} className="hero-word inline-block pr-[0.22em]">
                  {w}
                </span>
              ))}
              <span className="hero-word inline-block -rotate-2 border-4 border-ink bg-pink px-[0.12em] pt-[0.04em] shadow-[8px_8px_0_var(--ink)]">
                complicated.
              </span>
            </h1>
            <p className="hero-in mt-7 inline-block rotate-1 border-4 border-ink bg-hi px-4 pt-2 pb-1 font-stamp text-4xl uppercase shadow-[8px_8px_0_var(--ink)] sm:text-6xl">
              We make it worse.
            </p>
            <p className="hero-in mt-7 max-w-md text-lg">
              One man. Two terrible options. Choose wisely, or at least choose quickly:{" "}
              <b>he is sweating.</b>
            </p>

            <div className="mt-8 grid max-w-xl gap-5 sm:grid-cols-2">
              <ChoiceCard tone="be" onPick={() => choose("be")} active={mode === "be"} onHover={setHover} />
              <ChoiceCard tone="dont" onPick={() => choose("dont")} active={mode === "dont"} onHover={setHover} />
            </div>

            <p className="hero-in mt-8 flex flex-wrap items-center gap-3 font-mono text-[11px] font-bold tracking-wider uppercase">
              <span>Brought to you by</span>
              <a
                href="https://tglobal.in"
                target="_blank"
                rel="noreferrer"
                className="border-[3px] border-ink bg-azure px-3 py-1.5 text-paper"
              >
                <TGlobalLogo className="text-2xl" />
              </a>
              <span className="font-stamp text-2xl">×</span>
              <a
                href="https://jijibai.com"
                target="_blank"
                rel="noreferrer"
                className="border-[3px] border-ink bg-alarm px-3 py-2"
              >
                <JijiBaiLogo light className="text-2xl" />
              </a>
            </p>
          </div>

          {/* stage */}
          <div className="hero-in relative mx-auto w-full max-w-xl">
            <div
              className={`nb-lg relative aspect-[10/11] overflow-hidden transition-colors duration-300 ${
                show === "dont" ? "bg-alarm" : show === "be" ? "bg-lime" : "bg-peri"
              }`}
            >
              <div className="burst absolute -inset-1/2" aria-hidden />
              <img
                src="/images/image_1.png"
                alt="Jensen juggling two phones at his desk with the cat and houseplant watching"
                className="absolute inset-0 size-full object-cover"
              />
              <p className="absolute inset-x-0 bottom-0 flex justify-between gap-3 border-t-4 border-ink bg-ink px-3 py-2 font-mono text-[11px] font-bold tracking-wider text-hi uppercase">
                <span>Status: {status}</span>
                <span className="hidden shrink-0 sm:inline">He&apos;s watching you</span>
              </p>
            </div>
            <span className="absolute -top-5 -right-3 rotate-12 border-[3px] border-ink bg-lime px-3 py-1 font-stamp text-lg uppercase shadow-[4px_4px_0_var(--ink)] sm:-right-6">
              100% fictional
            </span>
            <span className="absolute -bottom-8 -left-4 grid size-28 place-items-center sm:-left-10">
              <span className="spin-slow absolute inset-0 rounded-full border-[3px] border-ink bg-pink [clip-path:polygon(50%_0%,61%_12%,77%_6%,80%_22%,96%_26%,90%_41%,100%_54%,87%_63%,90%_79%,74%_80%,66%_95%,52%_86%,38%_96%,30%_81%,14%_82%,16%_66%,2%_57%,11%_44%,3%_29%,19%_24%,21%_8%,37%_13%)]" />
              <span className="relative -rotate-12 text-center font-stamp text-sm leading-none uppercase">
                Now with
                <br />
                extra regret
              </span>
            </span>
          </div>
        </div>
      </section>

      <Press />
      <Evidence />

      {/* the gallery page links here */}
      <span id="workspace" className="block scroll-mt-16" aria-hidden />
      <Dashboard />
      <Calculator />
      <Partner side="be" />

      <div className="tape h-6 border-b-[3px] border-ink" />
      <HintCards />
      <HintMachine />
      <Quiz />
      <Partner side="dont" />
      <div className="tape h-6 border-b-[3px] border-ink" />

      <Pricing />
      <FAQ />

      {/* final CTA */}
      <section className="relative overflow-hidden border-b-[3px] border-ink bg-ink px-5 py-28 text-center text-paper">
        <img
          src="/photos/motel.jpg"
          alt=""
          className="absolute inset-0 size-full object-cover opacity-55"
          loading="lazy"
        />
        <div className="relative">
          <h2 className="reveal h2x mt-2">
            So. Which one <em>are</em> you?
          </h2>
          <div className="reveal mt-10 flex flex-wrap justify-center gap-6">
            <button
              onClick={() => choose("be")}
              className="nb-btn wiggle bg-paper px-8 py-4 text-2xl text-navy [--ink:var(--azure)]"
            >
              Be Jensen
            </button>
            <button
              onClick={() => choose("dont")}
              className="nb-btn wiggle bg-alarm px-8 py-4 text-2xl text-paper [--ink:var(--hi)]"
            >
              Don&apos;t be Jensen
            </button>
          </div>
          <p className="reveal mt-7 inline-block bg-ink px-3 py-1 font-mono text-sm">
            There is a correct answer. It is the red one.
          </p>
        </div>
      </section>

      <Footer />
      <Toasts />
    </div>
  );
}

function ChoiceCard({
  tone,
  onPick,
  active,
  onHover,
}: {
  tone: "be" | "dont";
  onPick: () => void;
  active: boolean;
  onHover: (tone: "be" | "dont" | null) => void;
}) {
  const be = tone === "be";
  return (
    <div className="hero-in">
      <button
        onClick={onPick}
        onPointerEnter={() => onHover(tone)}
        onPointerLeave={() => onHover(null)}
        onFocus={() => onHover(tone)}
        onBlur={() => onHover(null)}
        className={`nb-press w-full p-4 text-left ${
          active
            ? be
              ? "bg-azure text-paper"
              : "bg-alarm text-paper"
            : be
              ? "bg-paper hover:bg-azure hover:text-paper"
              : "bg-paper hover:bg-alarm hover:text-paper"
        }`}
      >
        <span className="font-mono text-[11px] font-bold tracking-wider uppercase">
          {be ? "Side A · by TGlobal" : "Side B · by JIJI BAI"}
        </span>
        <span className="mt-1 block font-stamp text-4xl leading-none uppercase">
          {be ? "Be Jensen" : "Don't be Jensen"}
        </span>
        <span className="mt-2 block text-sm font-bold underline underline-offset-4">
          {be ? "Enter the dashboard →" : "Send a hint →"}
        </span>
      </button>
    </div>
  );
}
