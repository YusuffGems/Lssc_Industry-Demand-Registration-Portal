"use client";
import React from "react";
import { C } from "@/lib/theme";
import { Logo } from "./ui";

const cols = [
  ["Portal", ["Register Requirement", "Admin Login", "Track Status"]],
  ["Support", ["Help Desk", "FAQ", "Download MRF PDF", "Support Email"]],
  ["Legal", ["Privacy Policy", "Terms & Conditions", "Accessibility"]],
];

export default function Footer() {
  return (
    <footer style={{ background: C.ink, color: "#fff" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "40px 20px 24px", display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 24 }} className="foot-grid">
        <div>
          <Logo light />
          <p style={{ color: "rgba(255,255,255,.6)", fontSize: 13, lineHeight: 1.6, marginTop: 14, maxWidth: 260 }}>
            Sourcing, mobilising and planning the skilled workforce that powers India&apos;s leather &amp; footwear industry.
          </p>
        </div>
        {cols.map(([h, links]) => (
          <div key={h}>
            <div className="display" style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>{h}</div>
            {links.map((l) => <div key={l} style={{ fontSize: 13, color: "rgba(255,255,255,.62)", marginBottom: 9, cursor: "pointer" }}>{l}</div>)}
          </div>
        ))}
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,.1)" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "16px 20px", fontSize: 12.5, color: "rgba(255,255,255,.5)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
          <span>© 2026 Leather Sector Skill Council (LSSC). All rights reserved.</span>
          <span>Help Desk · support@lssc.in</span>
        </div>
      </div>
      <style>{`@media(max-width:760px){.foot-grid{grid-template-columns:1fr 1fr!important}}`}</style>
    </footer>
  );
}
