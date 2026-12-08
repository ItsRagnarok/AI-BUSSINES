import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, authEnabled, verifySessionToken } from "@/lib/auth";

export async function proxy(request: NextRequest) {
  if (!authEnabled()) {
    // Fără APP_PASSWORD aplicația e deschisă. Permis doar local, nu în producție.
    if (process.env.NODE_ENV === "production") {
      return new NextResponse("Configurează APP_PASSWORD și SESSION_SECRET.", { status: 500 });
    }
    return NextResponse.next();
  }
  const ok = await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);
  if (ok) return NextResponse.next();
  if (request.nextUrl.pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Neautentificat" }, { status: 401 });
  }
  const url = request.nextUrl.clone();
  url.pathname = "/login";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!login|api/login|_next/static|_next/image|favicon.ico).*)"],
};
