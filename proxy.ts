import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { GATE_COOKIE, gateToken, sameText } from "@/lib/gate";

// Every page and API route sits behind the password gate.
// In production the site stays locked until SITE_PASSWORD is set.
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (pathname === "/unlock" || pathname === "/api/unlock") return NextResponse.next();

  const password = process.env.SITE_PASSWORD;
  if (!password && process.env.NODE_ENV !== "production") return NextResponse.next();

  if (password) {
    const cookie = request.cookies.get(GATE_COOKIE)?.value ?? "";
    if (cookie && sameText(cookie, await gateToken(password))) return NextResponse.next();
  }

  if (pathname.startsWith("/api/")) {
    return NextResponse.json(
      { ok: false, error: "locked", message: "Enter the site password first." },
      { status: 401 },
    );
  }

  const url = request.nextUrl.clone();
  url.pathname = "/unlock";
  url.search = pathname === "/" ? "" : `?next=${encodeURIComponent(pathname + search)}`;
  return NextResponse.redirect(url);
}

export const config = {
  // The logos under /brand stay public because the hint email loads them.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|brand/).*)"],
};
