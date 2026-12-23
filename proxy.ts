import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ADMIN_SESSION_COOKIE } from "@/lib/constants";

/**
 * Optimistic redirect only: presence of the admin cookie, not its validity. Real verification
 * (DB-backed session lookup) happens in requireAdmin(), called from the admin layouts and every
 * Server Action that changes data.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // The login page checks the session itself: a cookie can mean "signed in" or "password done, code
  // still needed", and only the database knows which.
  if (pathname === "/admin/login") return NextResponse.next();

  if (!request.cookies.has(ADMIN_SESSION_COOKIE)) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
