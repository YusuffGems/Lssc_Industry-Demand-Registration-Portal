"use client";
import React from "react";
import Link from "next/link";
import {
  Sparkles, ClipboardList, Download, Factory, Users, MapPin, Briefcase,
  Award, TrendingUp, ShieldCheck, ArrowRight,
} from "lucide-react";
import { C } from "@/lib/theme";
import { Card, Btn } from "./ui";

const stats = [
  { i: Factory, n: "482", l: "Industries Registered" },
  { i: Users, n: "38,600", l: "Workers Required" },
  { i: MapPin, n: "14", l: "States Covered" },
  { i: Briefcase, n: "26", l: "Job Roles" },
  { i: Award, n: "91%", l: "Placement Success" },
];
const feats = [
  { i: ClipboardList, t: "Guided 7-step form", d: "A wizard that replaces the paper MRF — fill it in minutes on any device." },
  { i: TrendingUp, t: "Future demand planning", d: "Capture Year 1 & Year 2 requirements and emerging job roles." },
  { i: ShieldCheck, t: "Verified & tracked", d: "OTP verification and email confirmation on every submission." },
];

export default function Landing() {
  return (
    <div>
      <section style={{ background: `linear-gradient(160deg,${C.primaryDark} 0%,${C.primary} 55%,#0A6FCB 100%)`, color: "#fff", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, opacity: .09, backgroundImage: "radial-gradient(circle at 1px 1px,#fff 1px,transparent 0)", backgroundSize: "26px 26px" }} />
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "62px 20px 74px", position: "relative", display: "grid", gridTemplateColumns: "1.05fr .95fr", gap: 40, alignItems: "center" }} className="hero-grid">
          <div>
            <span className="display" style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "6px 13px", borderRadius: 999, background: "rgba(255,255,255,.14)", fontSize: 12.5, fontWeight: 600, marginBottom: 20 }}>
              <Sparkles size={14} color={C.accent} /> Official workforce sourcing platform
            </span>
            <h1 className="display" style={{ fontSize: 42, lineHeight: 1.08, fontWeight: 800, margin: 0, letterSpacing: -0.5 }}>
              Industry Demand<br />Registration Portal
            </h1>
            <div className="stitch" style={{ height: 3, width: 120, borderRadius: 3, margin: "18px 0 20px" }} />
            <p style={{ fontSize: 16, lineHeight: 1.6, color: "rgba(255,255,255,.86)", maxWidth: 500, margin: 0 }}>
              Register your manpower requirements with the Leather Sector Skill Council for skilled workforce sourcing, mobilisation, and future workforce planning.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
              <Link href="/register"><Btn variant="accent" icon={ClipboardList}>Register Manpower Requirement</Btn></Link>
              <Btn variant="ghost" icon={Download} style={{ background: "rgba(255,255,255,.1)", color: "#fff", border: "1px solid rgba(255,255,255,.28)" }}>Download MRF PDF</Btn>
            </div>
          </div>
          <div style={{ display: "grid" }}>
            <Card style={{ padding: 20, transform: "rotate(-1.2deg)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <span className="display" style={{ fontWeight: 700, color: C.ink, fontSize: 14 }}>Live Manpower Demand</span>
                <span style={{ fontSize: 11, fontWeight: 600, color: C.accent, background: C.accentSoft, padding: "4px 9px", borderRadius: 999 }}>This month</span>
              </div>
              {[["Stitching Operator", 620, 86], ["Cutting Operator", 410, 62], ["Finishing Operator", 340, 48], ["Line Supervisor", 120, 30]].map(([r, n, w]) => (
                <div key={r} style={{ marginBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, marginBottom: 5 }}>
                    <span style={{ color: C.ink, fontWeight: 500 }}>{r}</span><span style={{ color: C.muted }}>{n} needed</span>
                  </div>
                  <div style={{ height: 8, borderRadius: 8, background: C.bg }}>
                    <div style={{ width: `${w}%`, height: "100%", borderRadius: 8, background: `linear-gradient(90deg,${C.primary},#3B84C9)` }} />
                  </div>
                </div>
              ))}
            </Card>
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "0 20px", transform: "translateY(-38px)" }}>
        <Card style={{ padding: 8, display: "grid", gridTemplateColumns: "repeat(5,1fr)" }} className="stat-grid">
          {stats.map((s, i) => (
            <div key={s.l} style={{ padding: "18px 16px", borderRight: i < 4 ? `1px solid ${C.line}` : "none", textAlign: "center" }} className="stat-cell">
              <s.i size={20} color={C.accent} style={{ margin: "0 auto 8px" }} />
              <div className="display" style={{ fontSize: 26, fontWeight: 800, color: C.ink }}>{s.n}</div>
              <div style={{ fontSize: 12, color: C.muted }}>{s.l}</div>
            </div>
          ))}
        </Card>
      </section>

      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "20px 20px 30px" }}>
        <div style={{ textAlign: "center", maxWidth: 620, margin: "0 auto 28px" }}>
          <div className="display" style={{ fontSize: 28, fontWeight: 800, color: C.ink }}>A better way to raise a requirement</div>
          <p style={{ color: C.muted, fontSize: 15 }}>Everything the old Manpower Requirement Form captured — faster, clearer, and always up to date.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }} className="feat-grid">
          {feats.map((f) => (
            <Card key={f.t} style={{ padding: 22 }}>
              <span style={{ width: 44, height: 44, borderRadius: 12, background: C.primarySoft, display: "grid", placeItems: "center", marginBottom: 14 }}><f.i size={22} color={C.primary} /></span>
              <div className="display" style={{ fontSize: 16.5, fontWeight: 700, color: C.ink, marginBottom: 6 }}>{f.t}</div>
              <p style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.55, margin: 0 }}>{f.d}</p>
            </Card>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "10px 20px 50px" }}>
        <Card style={{ padding: 34, background: `linear-gradient(120deg,${C.leather},#5C3820)`, border: "none", color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 18 }}>
          <div>
            <div className="display" style={{ fontSize: 22, fontWeight: 800 }}>Ready to source your workforce?</div>
            <p style={{ color: "rgba(255,255,255,.82)", margin: "6px 0 0", fontSize: 14.5 }}>It takes about 8 minutes to complete.</p>
          </div>
          <Link href="/register"><Btn variant="accent" icon={ArrowRight}>Start Registration</Btn></Link>
        </Card>
      </section>
      <style>{`@media(max-width:820px){.hero-grid{grid-template-columns:1fr!important}.stat-grid{grid-template-columns:repeat(2,1fr)!important}.stat-cell{border-right:none!important;border-bottom:1px solid ${C.line}}.feat-grid{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
