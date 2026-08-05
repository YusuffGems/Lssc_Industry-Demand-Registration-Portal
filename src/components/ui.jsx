"use client";
import React from "react";
import { Check } from "lucide-react";
import { Factory } from "lucide-react";
import { C, inputStyle, cardStyle } from "@/lib/theme";

export const Card = ({ children, style, className = "" }) => (
  <div className={className} style={{ ...cardStyle, ...style }}>{children}</div>
);

export const Label = ({ children, req }) => (
  <label className="display" style={{ fontSize: 12.5, fontWeight: 600, color: C.ink, display: "block", marginBottom: 6 }}>
    {children}{req && <span style={{ color: C.accent }}> *</span>}
  </label>
);

export const Text = ({ label, req, placeholder, type = "text", value, onChange }) => (
  <div>
    {label && <Label req={req}>{label}</Label>}
    <input type={type} placeholder={placeholder} value={value || ""} onChange={onChange} style={inputStyle} />
  </div>
);

export const Area = ({ label, req, placeholder, rows = 3, value, onChange }) => (
  <div>
    {label && <Label req={req}>{label}</Label>}
    <textarea rows={rows} placeholder={placeholder} value={value || ""} onChange={onChange} style={{ ...inputStyle, resize: "vertical" }} />
  </div>
);

export const Sel = ({ label, req, options, value, onChange }) => (
  <div>
    {label && <Label req={req}>{label}</Label>}
    <select value={value || ""} onChange={onChange} style={{ ...inputStyle, appearance: "none" }}>
      <option value="">Select…</option>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  </div>
);

export const Chip = ({ active, onClick, children }) => (
  <button type="button" onClick={onClick} style={{
    padding: "8px 14px", borderRadius: 999, fontSize: 13, fontWeight: 600, cursor: "pointer",
    border: `1.5px solid ${active ? C.primary : C.line}`,
    background: active ? C.primarySoft : "#fff", color: active ? C.primary : C.muted,
  }}>{children}</button>
);

export const Toggle = ({ label, active, onClick }) => (
  <button type="button" onClick={onClick} style={{
    display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", borderRadius: 10, cursor: "pointer",
    border: `1.5px solid ${active ? C.primary : C.line}`, background: active ? C.primarySoft : "#fff", textAlign: "left", width: "100%",
  }}>
    <span style={{ width: 18, height: 18, borderRadius: 5, background: active ? C.primary : "#fff", border: `1.5px solid ${active ? C.primary : C.faint}`, display: "grid", placeItems: "center", flexShrink: 0 }}>
      {active && <Check size={12} color="#fff" strokeWidth={3} />}
    </span>
    <span style={{ fontSize: 13.5, fontWeight: 500, color: active ? C.primary : C.ink }}>{label}</span>
  </button>
);

export const Btn = ({ children, onClick, variant = "primary", icon: Icon, style, type = "button" }) => {
  const v = {
    primary: { background: C.primary, color: "#fff", border: `1px solid ${C.primary}` },
    accent: { background: C.accent, color: "#fff", border: `1px solid ${C.accent}` },
    ghost: { background: "#fff", color: C.primary, border: `1px solid ${C.line}` },
  }[variant];
  return (
    <button type={type} onClick={onClick} className="display" style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
      padding: "12px 20px", borderRadius: 12, fontSize: 14.5, fontWeight: 700, cursor: "pointer",
      boxShadow: variant !== "ghost" ? "0 8px 20px -10px rgba(0,91,172,.55)" : "none", ...v, ...style,
    }}>
      {Icon && <Icon size={17} />}{children}
    </button>
  );
};

export const SectionTitle = ({ icon: Icon, title, sub }) => (
  <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 20 }}>
    <span style={{ width: 40, height: 40, borderRadius: 11, background: C.primarySoft, display: "grid", placeItems: "center", flexShrink: 0 }}>
      <Icon size={20} color={C.primary} />
    </span>
    <div>
      <div className="display" style={{ fontSize: 17, fontWeight: 700, color: C.ink }}>{title}</div>
      {sub && <div style={{ fontSize: 13, color: C.muted }}>{sub}</div>}
    </div>
  </div>
);

export const Grid = ({ children, cols = 2 }) => (
  <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols},1fr)`, gap: 16 }} className="form-grid">{children}</div>
);

import Image from "next/image";

export const Logo = ({ light }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 12,
    }}
  >
    <div
      style={{
        width: 50,
        height: 50,
        borderRadius: 12,
        background: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
      }}
    >
      <Image
        src="/images/lssc-logo.png"
        alt="Leather Sector Skill Council"
        width={42}
        height={42}
        priority
        style={{ objectFit: "contain" }}
      />
    </div>

    <div style={{ lineHeight: 1.1 }}>
      <div
        className="display"
        style={{
          fontWeight: 800,
          fontSize: 18,
          color: light ? "#fff" : C.ink,
        }}
      >
        Leather SSC
      </div>

      <div
        style={{
          fontSize: 11,
          letterSpacing: 0.3,
          color: light ? "rgba(255,255,255,.8)" : C.muted,
        }}
      >
        Leather Sector Skill Council
      </div>
    </div>
  </div>
);
