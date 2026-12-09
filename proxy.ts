import { NextResponse, type NextRequest } from "next/server";
import { OWNER, SESSION_COOKIE, authEnabled, guestMayCall, verifySessionToken } from "@/lib/auth";

export async function proxy(request: NextRequest) {
  if (!authEnabled()) {
    // Fără APP_PASSWORD aplicația e deschisă. Permis doar local, nu în producție.
    if (process.env.NODE_ENV === "production") {
      return new NextResponse("Configurează APP_PASSWORD și SESSION_SECRET.", { status: 500 });
    }
    return NextResponse.next();
  }
  const user = await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);
  if (user && user !== OWNER && !guestMayCall(request.method, request.nextUrl.pathname)) {
    return NextResponse.json({ error: "Contul de test nu are acces la această acțiune." }, { status: 403 });
  }
  if (user) return NextResponse.next();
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
