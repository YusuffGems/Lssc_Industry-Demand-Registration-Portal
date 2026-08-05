"use client";
import React from "react";
import { Plus, Trash2 } from "lucide-react";
import { C, inputStyle } from "@/lib/theme";
import { JOB_ROLES, SKILL } from "@/lib/constants";

export default function ManpowerTable({ rows, setRows }) {
  const add = () => setRows([...rows, { role: "", need: "", skill: "", m: "", f: "", sal: "", imm: false }]);
  const upd = (i, k, v) => setRows(rows.map((r, x) => (x === i ? { ...r, [k]: v } : r)));
  const del = (i) => setRows(rows.filter((_, x) => x !== i));
  const total = rows.reduce((a, r) => a + (parseInt(r.need) || 0), 0);
  return (
    <div>
      <div style={{ overflowX: "auto", border: `1px solid ${C.line}`, borderRadius: 12 }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 760 }}>
          <thead>
            <tr style={{ background: C.bg }}>
              {["Job Role", "Required", "Skill", "M", "F", "Salary ₹", "Immediate", ""].map((h) => (
                <th key={h} className="display" style={{ textAlign: "left", padding: "11px 12px", fontSize: 11.5, fontWeight: 700, color: C.muted, whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} style={{ borderTop: `1px solid ${C.line}` }}>
                <td style={{ padding: 8 }}><select value={r.role} onChange={(e) => upd(i, "role", e.target.value)} style={{ ...inputStyle, minWidth: 160, padding: "8px 10px" }}><option value="">Select role</option>{JOB_ROLES.map((j) => <option key={j}>{j}</option>)}</select></td>
                <td style={{ padding: 8 }}><input value={r.need} onChange={(e) => upd(i, "need", e.target.value)} style={{ ...inputStyle, width: 68, padding: "8px 10px" }} /></td>
                <td style={{ padding: 8 }}><select value={r.skill} onChange={(e) => upd(i, "skill", e.target.value)} style={{ ...inputStyle, width: 120, padding: "8px 10px" }}><option value="">—</option>{SKILL.map((s) => <option key={s}>{s}</option>)}</select></td>
                <td style={{ padding: 8 }}><input value={r.m} onChange={(e) => upd(i, "m", e.target.value)} style={{ ...inputStyle, width: 52, padding: "8px 10px" }} /></td>
                <td style={{ padding: 8 }}><input value={r.f} onChange={(e) => upd(i, "f", e.target.value)} style={{ ...inputStyle, width: 52, padding: "8px 10px" }} /></td>
                <td style={{ padding: 8 }}><input value={r.sal} onChange={(e) => upd(i, "sal", e.target.value)} style={{ ...inputStyle, width: 90, padding: "8px 10px" }} /></td>
                <td style={{ padding: 8, textAlign: "center" }}>
                  <button type="button" aria-label="Immediate" onClick={() => upd(i, "imm", !r.imm)} style={{ width: 30, height: 20, borderRadius: 999, border: "none", cursor: "pointer", background: r.imm ? C.primary : C.line, position: "relative" }}>
                    <span style={{ position: "absolute", top: 2, left: r.imm ? 12 : 2, width: 16, height: 16, borderRadius: 999, background: "#fff", transition: ".15s" }} />
                  </button>
                </td>
                <td style={{ padding: 8 }}><button type="button" aria-label="Remove row" onClick={() => del(i)} style={{ border: "none", background: "transparent", cursor: "pointer" }}><Trash2 size={16} color={C.faint} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14, flexWrap: "wrap", gap: 10 }}>
        <button type="button" onClick={add} className="display" style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "9px 14px", borderRadius: 10, border: `1.5px dashed ${C.primary}`, background: C.primarySoft, color: C.primary, fontSize: 13, fontWeight: 700, cursor: "pointer" }}><Plus size={15} />Add job role</button>
        <div style={{ fontSize: 13, color: C.muted }}>Total workers required: <b className="display" style={{ color: C.ink, fontSize: 16 }}>{total}</b></div>
      </div>
    </div>
  );
}
