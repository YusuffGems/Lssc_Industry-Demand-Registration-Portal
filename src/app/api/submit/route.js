import { NextResponse } from "next/server";

function ack() {
  return "LSSC-MRF-2026-" + Math.floor(1000 + Math.random() * 9000);
}

// Serialise the repeating manpower table into a readable single-cell string,
// since Google Forms cannot store nested rows.
function serialiseManpower(rows = []) {
  return rows
    .map((r) => `${r.role || "-"} | need:${r.need || 0} | ${r.skill || "-"} | M:${r.m || 0} F:${r.f || 0} | ₹${r.sal || "-"}${r.imm ? " | IMMEDIATE" : ""}`)
    .join("\n");
}

export async function POST(req) {
  try {
    const data = await req.json();
    const formId = process.env.GOOGLE_FORM_ID;

    // Dev / not-yet-configured mode: accept and log so the UI still works.
    if (!formId) {
      console.log("[LSSC submit] GOOGLE_FORM_ID not set — logging submission:\n", JSON.stringify(data, null, 2));
      return NextResponse.json({ ok: true, ack: ack(), mode: "local" });
    }

    let map = {};
    try {
      map = JSON.parse(process.env.GOOGLE_FORM_ENTRIES || "{}");
    } catch {
      return NextResponse.json({ ok: false, error: "GOOGLE_FORM_ENTRIES is not valid JSON" }, { status: 500 });
    }

    const body = new URLSearchParams();
    for (const [field, entryId] of Object.entries(map)) {
      let value = data[field];
      if (field === "manpower") value = serialiseManpower(data.manpower);
      else if (Array.isArray(value)) value = value.join(", ");
      else if (value == null) value = "";
      body.append(entryId, String(value));
    }

    const url = `https://docs.google.com/forms/d/e/${formId}/formResponse`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });

    // Google returns 200 (or an opaque redirect) on success.
    if (res.status >= 400) {
      return NextResponse.json({ ok: false, error: "Google Form rejected the submission" }, { status: 502 });
    }
    return NextResponse.json({ ok: true, ack: ack(), mode: "google" });
  } catch (e) {
    return NextResponse.json({ ok: false, error: String(e?.message || e) }, { status: 500 });
  }
}
