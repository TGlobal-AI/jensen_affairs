"use client";

import { useState } from "react";

export default function UnlockForm() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!password || busy) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        // Only follow a path on this site.
        const next = new URLSearchParams(window.location.search).get("next") ?? "/";
        window.location.assign(/^\/(?![/\\])/.test(next) ? next : "/");
        return;
      }
      const data = await res.json().catch(() => null);
      setError(data?.message ?? "Something went wrong. Try again.");
    } catch {
      setError("Something went wrong. Try again.");
    }
    setBusy(false);
  }

  return (
    <form onSubmit={submit} className="brutal-shadow mt-8 border-2 border-[#0D0D0D] bg-white p-5">
      <label htmlFor="gate-password" className="font-mono text-[11px] font-bold uppercase tracking-widest">
        Password
      </label>
      <input
        id="gate-password"
        type="password"
        autoComplete="current-password"
        autoFocus
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="mt-2 w-full border-2 border-[#0D0D0D] bg-[#FAF6E9] px-3 py-3 text-lg outline-none focus:bg-white"
      />
      <p id="gate-error" role="alert" className="mt-2 min-h-5 font-mono text-xs font-bold text-[#C81E1E]">
        {error}
      </p>
      <button
        type="submit"
        disabled={!password || busy}
        className="brutal-button mt-2 w-full border-2 border-[#0D0D0D] bg-[#C81E1E] px-4 py-3 font-mono text-sm font-bold uppercase tracking-widest text-white disabled:opacity-50"
      >
        {busy ? "Checking…" : "Let me in →"}
      </button>
    </form>
  );
}
