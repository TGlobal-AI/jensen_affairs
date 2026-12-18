"use client";

import { useEffect, useRef } from "react";
import type { Mood, Outfit, Variant } from "./three/kit";

/** A live 3D scene. three.js is loaded lazily, after the page is interactive. */
export default function Scene({
  variant,
  mood = "idle",
  outfit = null,
  className = "",
}: {
  variant: Variant;
  mood?: Mood;
  outfit?: Outfit;
  className?: string;
}) {
  const host = useRef<HTMLDivElement>(null);
  const moodRef = useRef<Mood>(mood);
  const outfitRef = useRef<Outfit>(outfit);

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);
  useEffect(() => {
    outfitRef.current = outfit;
  }, [outfit]);

  useEffect(() => {
    let dispose = () => {};
    let dead = false;
    import("./three/kit").then((kit) => {
      if (dead || !host.current) return;
      dispose = kit.mount(host.current, variant, () => moodRef.current, () => outfitRef.current);
    });
    return () => {
      dead = true;
      dispose();
    };
  }, [variant]);

  return <div ref={host} className={className} aria-hidden />;
}

/** Tilts its children in 3D toward the pointer. */
export function Tilt({
  children,
  className = "",
  max = 9,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={`tilt ${className}`}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el || e.pointerType === "touch") return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(800px) rotateX(${-y * max}deg) rotateY(${x * max}deg) translateZ(8px)`;
      }}
      onPointerLeave={() => {
        if (ref.current) ref.current.style.transform = "";
      }}
    >
      {children}
    </div>
  );
}
