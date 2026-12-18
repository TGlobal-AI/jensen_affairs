import { buildHintEmail } from "@/lib/hintEmail";

// Shows the hint email in the browser while developing. Not available in production.
export async function GET(request: Request) {
  if (process.env.NODE_ENV === "production") return new Response("Not found", { status: 404 });
  const url = new URL(request.url);
  const text = url.searchParams.get("text") ?? "Two phones is a lot of phone for one honest person. Don't be Jensen.";
  const { html } = buildHintEmail(text.slice(0, 300), process.env.SITE_URL ?? url.origin);
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
