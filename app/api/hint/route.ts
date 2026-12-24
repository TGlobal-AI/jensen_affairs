// Sends one hint email from the site's own address.
// Needs RESEND_API_KEY and HINT_FROM (an address on a domain verified in Resend).
// Optional: HINT_REPLY_TO, and SITE_URL for the links and logos in the email.

import { buildHintEmail } from "@/lib/hintEmail";

const MAX = 300;
const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

const PER_SENDER_PER_HOUR = 3;
const PER_RECIPIENT_PER_DAY = 1;
const SITE_PER_DAY = 80;

// In-memory limits: enough for one small instance, reset on restart.
const bySender = new Map<string, number[]>();
const byRecipient = new Map<string, number[]>();
let siteLog: number[] = [];

function recent(log: number[] | undefined, windowMs: number, now: number) {
  return (log ?? []).filter((t) => now - t < windowMs);
}

// Text that looks like a web address, with or without a scheme: "evil.com/login", "www.x.in", "x dot com".
const LINKISH = /(https?:\/\/|www\.)\S+|\b[a-z0-9-]+(\.|\s*[(\[]dot[)\]]\s*|\s+dot\s+)(com|net|org|io|in|co|me|ly|app|link|xyz|info|biz|site|online|shop|top|ru|cn|uk|us|ai|gg|to|cc|tk|club|live)\b/i;

// Behind a proxy (Render) the real client address is the last entry the proxy appended.
// The first entries come from the client and can be forged.
function clientAddress(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (!forwarded) return "unknown";
  const parts = forwarded.split(",").map((s) => s.trim()).filter(Boolean);
  return parts[parts.length - 1] ?? "unknown";
}

function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const allowed = new Set<string>();
  try {
    if (process.env.SITE_URL) allowed.add(new URL(process.env.SITE_URL).origin);
  } catch {
    /* a malformed SITE_URL just falls back to the Host header */
  }
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (host) {
    allowed.add(`https://${host}`);
    allowed.add(`http://${host}`);
  }
  return allowed.has(origin);
}

function fail(status: number, error: string, message: string) {
  return Response.json({ ok: false, error, message }, { status });
}

export async function POST(request: Request) {
  if (!(request.headers.get("content-type") ?? "").includes("application/json") || !sameOrigin(request)) {
    return fail(403, "forbidden", "Send hints from the site itself.");
  }

  let data: { to?: unknown; text?: unknown; website?: unknown };
  try {
    data = await request.json();
  } catch {
    return fail(400, "bad_request", "That did not look right. Try again.");
  }

  // Honeypot: real visitors never fill this field.
  if (typeof data.website === "string" && data.website !== "") {
    return Response.json({ ok: true });
  }

  const to = typeof data.to === "string" ? data.to.trim().toLowerCase() : "";
  const text =
    typeof data.text === "string"
      ? data.text.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").trim()
      : "";

  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[a-z]{2,}$/.test(to) || to.length > 254) {
    return fail(400, "bad_email", "That email address does not look right.");
  }
  if (!text || text.length > MAX) {
    return fail(400, "bad_text", `Write a hint of up to ${MAX} characters.`);
  }
  if (LINKISH.test(text)) {
    return fail(400, "no_links", "Hints cannot contain links.");
  }

  const key = process.env.RESEND_API_KEY;
  const from = process.env.HINT_FROM;
  if (!key || !from) {
    return fail(503, "not_configured", "Email sending is not switched on yet.");
  }

  const now = Date.now();
  const sender = clientAddress(request);
  const senderLog = recent(bySender.get(sender), HOUR, now);
  const recipientLog = recent(byRecipient.get(to), DAY, now);
  siteLog = recent(siteLog, DAY, now);

  if (senderLog.length >= PER_SENDER_PER_HOUR) {
    return fail(429, "slow_down", "That is enough hints for now. Try again in an hour.");
  }
  if (recipientLog.length >= PER_RECIPIENT_PER_DAY) {
    return fail(429, "already_hinted", "This person already got a hint today. One a day is plenty.");
  }
  if (siteLog.length >= SITE_PER_DAY) {
    return fail(429, "daily_cap", "We have sent all of today's hints. Come back tomorrow.");
  }

  // Reserve the slots before the slow send, so parallel requests cannot all slip under the caps.
  bySender.set(sender, [...senderLog, now]);
  byRecipient.set(to, [...recipientLog, now]);
  siteLog.push(now);
  const release = () => {
    bySender.set(sender, (bySender.get(sender) ?? []).filter((t) => t !== now));
    byRecipient.set(to, (byRecipient.get(to) ?? []).filter((t) => t !== now));
    const i = siteLog.indexOf(now);
    if (i !== -1) siteLog.splice(i, 1);
  };

  // Behind a proxy the request origin is internal, so the public address comes from SITE_URL.
  const site = process.env.SITE_URL ?? "https://jensen-affairs.onrender.com";
  const mail = buildHintEmail(text, site);

  let res: Response;
  try {
    res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        subject: mail.subject,
        text: mail.text,
        html: mail.html,
        ...(process.env.HINT_REPLY_TO ? { reply_to: process.env.HINT_REPLY_TO } : {}),
      }),
    });
  } catch {
    release();
    return fail(502, "send_failed", "The email did not go out. Try again in a minute.");
  }

  if (!res.ok) {
    release();
    console.error("hint email rejected", res.status, await res.text().catch(() => ""));
    return fail(502, "send_failed", "The email did not go out. Try again in a minute.");
  }

  return Response.json({ ok: true });
}
