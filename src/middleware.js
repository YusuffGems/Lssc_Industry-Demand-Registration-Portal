import { NextResponse } from "next/server";

const TOKEN = process.env.ADMIN_SESSION_TOKEN || "lssc-admin-session";

export function middleware(req) {
  const cookie = req.cookies.get("lssc_admin")?.value;
  if (cookie && cookie === TOKEN) {
    return NextResponse.next();
  }
  const url = req.nextUrl.clone();
  url.pathname = "/admin/login";
  return NextResponse.redirect(url);
}

// Only the dashboard is gated; the login page and public pages stay open.
export const config = {
  matcher: ["/admin/dashboard/:path*"],
};
