import { NextResponse } from "next/server";

const TOKEN = process.env.ADMIN_SESSION_TOKEN || "lssc-admin-session";

export async function POST(req) {
  const { username, password } = await req.json();
  const okUser = process.env.ADMIN_USERNAME || "admin";
  const okPass = process.env.ADMIN_PASSWORD || "admin123";

  if (username === okUser && password === okPass) {
    const res = NextResponse.json({ ok: true });
    res.cookies.set("lssc_admin", TOKEN, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 8, // 8 hours
      secure: process.env.NODE_ENV === "production",
    });
    return res;
  }
  return NextResponse.json({ ok: false, error: "Invalid credentials" }, { status: 401 });
}
