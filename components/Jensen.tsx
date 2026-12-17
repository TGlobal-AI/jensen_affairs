"use client";

export type Mood = "idle" | "smug" | "panic";

type JensenProps = {
  mood?: Mood;
  className?: string;
};

/**
 * Displays the supplied Jensen poster artwork.
 *
 * Place the two image files in:
 *   public/images/be-jensen.png
 *   public/images/dont-be-jensen.png
 */
export default function Jensen({
  mood = "idle",
  className = "",
}: JensenProps) {
  const image =
    mood === "panic"
      ? "/images/dont-be-jensen.png"
      : "/images/be-jensen.png";

  const alt =
    mood === "panic"
      ? "Fictional cartoon character looking nervous and sweating"
      : "Fictional cartoon character looking smug and holding a phone";

  return (
    <img
      src={image}
      alt={alt}
      className={`block h-auto w-full object-contain ${className}`}
      draggable={false}
    />
  );
}
