// Sends one hint email from the site's own address.
// Needs RESEND_API_KEY and HINT_FROM (an address on a domain verified in Resend).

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

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function fail(status: number, error: string, message: string) {
  return Response.json({ ok: false, error, message }, { status });
}

export async function POST(request: Request) {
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
  if (/(https?:\/\/|www\.)\S+/i.test(text)) {
    return fail(400, "no_links", "Hints cannot contain links.");
  }

  const key = process.env.RESEND_API_KEY;
  const from = process.env.HINT_FROM;
  if (!key || !from) {
    return fail(503, "not_configured", "Email sending is not switched on yet.");
  }

  const now = Date.now();
  const sender = (request.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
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

  const about =
    "This was sent through Jensen Affairs, a parody website by TGlobal and JIJI BAI. " +
    "A visitor chose this message and typed your address. The site does not know who they are, " +
    "does not keep your address, and sends at most one of these a day to any address.";

  const html = `<div style="font-family:Arial,Helvetica,sans-serif;max-width:520px;margin:0 auto;padding:24px;color:#111">
  <p style="font-size:12px;letter-spacing:2px;text-transform:uppercase;margin:0 0 12px">A friendly hint</p>
  <div style="border:3px solid #111;background:#ffe600;padding:20px;font-size:20px;font-weight:bold;line-height:1.4;white-space:pre-wrap">${esc(text)}</div>
  <p style="font-size:13px;line-height:1.5;color:#444;margin:20px 0 0">${about}</p>
  <p style="font-size:13px;margin:8px 0 0"><a href="https://jensen-affairs.onrender.com" style="color:#2f4bff">jensen-affairs.onrender.com</a></p>
</div>`;

  let res: Response;
  try {
    res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        subject: "A friendly hint",
        text: `${text}\n\n--\n${about}\nhttps://jensen-affairs.onrender.com`,
        html,
        ...(process.env.HINT_REPLY_TO ? { reply_to: process.env.HINT_REPLY_TO } : {}),
      }),
    });
  } catch {
    return fail(502, "send_failed", "The email did not go out. Try again in a minute.");
  }

  if (!res.ok) {
    console.error("hint email rejected", res.status, await res.text().catch(() => ""));
    return fail(502, "send_failed", "The email did not go out. Try again in a minute.");
  }

  bySender.set(sender, [...senderLog, now]);
  byRecipient.set(to, [...recipientLog, now]);
  siteLog.push(now);
  return Response.json({ ok: true });
}
