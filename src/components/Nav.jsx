"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Home, ClipboardList, ShieldCheck, ArrowRight } from "lucide-react";
import { C } from "@/lib/theme";
import { Logo, Btn } from "./ui";

const items = [
  ["/", "Home", Home],
  ["/register", "Register", ClipboardList],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 40, background: "rgba(255,255,255,.82)", backdropFilter: "blur(12px)", borderBottom: `1px solid ${C.line}` }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/"><Logo /></Link>
        <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
          <nav className="md-nav" style={{ display: "none", gap: 4 }}>
            {items.map(([href, label, I]) => (
              <Link key={href} href={href} className="display" style={{
                display: "flex", alignItems: "center", gap: 7, padding: "9px 14px", borderRadius: 10, fontSize: 13.5, fontWeight: 600,
                background: path === href ? C.primarySoft : "transparent", color: path === href ? C.primary : C.muted,
              }}><I size={15} />{label}</Link>
            ))}
            <Link href="/admin/login" className="display" style={{ display: "flex", alignItems: "center", gap: 7, padding: "9px 14px", borderRadius: 10, fontSize: 13.5, fontWeight: 600, color: C.muted }}>
              <ShieldCheck size={15} />Admin
            </Link>
          </nav>
          <button aria-label="Menu" onClick={() => setOpen((o) => !o)} className="mobile-menu" style={{ display: "grid", placeItems: "center", width: 40, height: 40, borderRadius: 10, border: `1px solid ${C.line}`, background: "#fff", cursor: "pointer" }}>
            {open ? <X size={18} color={C.ink} /> : <Menu size={18} color={C.ink} />}
          </button>
          <Link href="/register" className="desktop-cta"><Btn icon={ArrowRight} style={{ padding: "10px 16px" }}>Register Now</Btn></Link>
        </div>
      </div>
      {open && (
        <div style={{ borderTop: `1px solid ${C.line}`, background: "#fff", padding: 12 }}>
          {[...items, ["/admin/login", "Admin Login", ShieldCheck]].map(([href, label, I]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px", borderRadius: 10, color: path === href ? C.primary : C.ink, background: path === href ? C.primarySoft : "transparent", fontSize: 15, fontWeight: 600 }}>
              <I size={17} />{label}
            </Link>
          ))}
        </div>
      )}
      <style>{`@media(min-width:860px){.md-nav{display:flex!important}.mobile-menu{display:none!important}}@media(max-width:859px){.desktop-cta{display:none}}`}</style>
    </header>
  );
}
