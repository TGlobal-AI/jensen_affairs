// Password gate for the whole site. Set SITE_PASSWORD on the host to switch it on.
// The cookie holds a hash of the password, so changing the password signs everyone out.

export const GATE_COOKIE = "ja_gate";
export const GATE_DAYS = 30;

export async function gateToken(password: string) {
  const bytes = new TextEncoder().encode(`jensen-affairs-gate:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

// Compares without stopping at the first different character.
export function sameText(a: string, b: string) {
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}
