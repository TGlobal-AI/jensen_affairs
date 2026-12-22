// Checks the site password and sets the gate cookie.

import { GATE_COOKIE, GATE_DAYS, gateToken, sameText } from "@/lib/gate";

const WINDOW = 10 * 60 * 1000;
const TRIES = 8;

// In-memory limit on wrong guesses: enough for one small instance, reset on restart.
const tries = new Map<string, number[]>();

function fail(status: number, error: string, message: string) {
  return Response.json({ ok: false, error, message }, { status });
}

export async function POST(request: Request) {
  const password = process.env.SITE_PASSWORD;
  if (!password) {
    return fail(503, "not_configured", "The site is not open yet.");
  }

  const who = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const now = Date.now();
  const log = (tries.get(who) ?? []).filter((t) => now - t < WINDOW);
  if (log.length >= TRIES) {
    return fail(429, "too_many", "Too many tries. Wait ten minutes.");
  }

  let given = "";
  try {
    const data: { password?: unknown } = await request.json();
    if (typeof data.password === "string") given = data.password;
  } catch {
    return fail(400, "bad_request", "That did not look right. Try again.");
  }

  if (!given || given.length > 200 || !sameText(given, password)) {
    log.push(now);
    tries.set(who, log);
    return fail(401, "wrong", "Wrong password.");
  }

  tries.delete(who);
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return Response.json(
    { ok: true },
    {
      headers: {
        "Set-Cookie": `${GATE_COOKIE}=${await gateToken(password)}; Path=/; Max-Age=${
          GATE_DAYS * 24 * 60 * 60
        }; HttpOnly; SameSite=Lax${secure}`,
      },
    },
  );
}
