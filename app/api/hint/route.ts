// Sends one hint email from the site's own address.
// Needs RESEND_API_KEY and HINT_FROM (an address on a domain verified in Resend).
// Optional: HINT_REPLY_TO, and SITE_URL for the links and logos in the email.

import { buildHintEmail } from "@/lib/hintEmail";
import { countRecent, record } from "@/lib/limits";

const MAX = 300;
const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

const PER_SENDER_PER_HOUR = 3;
const PER_RECIPIENT_PER_DAY = 1;
const SITE_PER_DAY = 80;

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

  const sender = (request.headers.get("cf-connecting-ip") ?? request.headers.get("x-forwarded-for") ?? "unknown")
    .split(",")[0]
    .trim();
  const senderKey = `hint:sender:${sender}`;
  const recipientKey = `hint:recipient:${to}`;
  const siteKey = "hint:site";

  if ((await countRecent(senderKey, HOUR)) >= PER_SENDER_PER_HOUR) {
    return fail(429, "slow_down", "That is enough hints for now. Try again in an hour.");
  }
  if ((await countRecent(recipientKey, DAY)) >= PER_RECIPIENT_PER_DAY) {
    return fail(429, "already_hinted", "This person already got a hint today. One a day is plenty.");
  }
  if ((await countRecent(siteKey, DAY)) >= SITE_PER_DAY) {
    return fail(429, "daily_cap", "We have sent all of today's hints. Come back tomorrow.");
  }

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
    return fail(502, "send_failed", "The email did not go out. Try again in a minute.");
  }

  if (!res.ok) {
    console.error("hint email rejected", res.status, await res.text().catch(() => ""));
    return fail(502, "send_failed", "The email did not go out. Try again in a minute.");
  }

  await Promise.all([record(senderKey, HOUR), record(recipientKey, DAY), record(siteKey, DAY)]);
  return Response.json({ ok: true });
}
