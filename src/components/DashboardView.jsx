"use client";
import React from "react";
import { useRouter } from "next/navigation";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, AreaChart, Area,
} from "recharts";
import {
  Factory, Users, MapPin, Briefcase, Printer, FileSpreadsheet, ChevronRight, LogOut,
} from "lucide-react";
import { C } from "@/lib/theme";
import { stateDemand, skillSplit, genderSplit, future } from "@/lib/constants";
import { Card, Btn, Logo } from "./ui";

const PIE1 = [C.primary, "#3B84C9", "#9CC4E8"];
const PIE2 = [C.accent, "#FDBE8A"];

const kpis = [
  { i: Factory, l: "Total Industries", v: "482", d: "+12", c: C.primary },
  { i: Users, l: "Total Workers Required", v: "38,600", d: "+3,140", c: C.accent },
  { i: MapPin, l: "States Covered", v: "14", d: "2 new", c: "#0F9D6B" },
  { i: Briefcase, l: "Active Job Roles", v: "26", d: "6 high-demand", c: "#7A4B2B" },
];
const topRoles = [
  ["Stitching Operator", "Very High", 6200], ["Cutting Operator", "High", 4100],
  ["Finishing Operator", "High", 3400], ["Lasting Operator", "Medium", 2100],
  ["Line Supervisor", "Medium", 980],
];
const demandColor = { "Very High": "#DC2626", High: C.accent, Medium: "#0F9D6B", Low: C.faint };

export default function DashboardView() {
  const router = useRouter();
  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  };
  return (
    <div style={{ background: C.bg, minHeight: "100vh" }}>
      <header style={{ background: "#fff", borderBottom: `1px solid ${C.line}`, position: "sticky", top: 0, zIndex: 40 }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "12px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Logo />
            <span className="display" style={{ fontSize: 11, fontWeight: 700, color: C.primary, background: C.primarySoft, padding: "4px 10px", borderRadius: 999 }}>ADMIN</span>
          </div>
          <Btn variant="ghost" icon={LogOut} onClick={logout} style={{ padding: "9px 15px" }}>Logout</Btn>
        </div>
      </header>

      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "30px 20px 60px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 12, marginBottom: 22 }}>
          <div>
            <div className="display" style={{ fontSize: 25, fontWeight: 800, color: C.ink }}>Admin Analytics</div>
            <div style={{ fontSize: 13.5, color: C.muted }}>Workforce demand across registered industries</div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <Btn variant="ghost" icon={Printer} style={{ padding: "9px 14px" }} onClick={() => window.print()}>Print</Btn>
            <Btn variant="ghost" icon={FileSpreadsheet} style={{ padding: "9px 14px" }}>Export Excel</Btn>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 18 }} className="kpi-grid">
          {kpis.map((k) => (
            <Card key={k.l} style={{ padding: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <span style={{ width: 40, height: 40, borderRadius: 11, background: `${k.c}18`, display: "grid", placeItems: "center" }}><k.i size={20} color={k.c} /></span>
                <span style={{ fontSize: 11.5, fontWeight: 600, color: "#0F9D6B", background: "#E7F6EF", padding: "3px 8px", borderRadius: 999 }}>{k.d}</span>
              </div>
              <div className="display" style={{ fontSize: 28, fontWeight: 800, color: C.ink, marginTop: 12 }}>{k.v}</div>
              <div style={{ fontSize: 12.5, color: C.muted }}>{k.l}</div>
            </Card>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 16, marginBottom: 16 }} className="chart-grid">
          <Card style={{ padding: 20 }}>
            <div className="display" style={{ fontWeight: 700, color: C.ink, marginBottom: 14 }}>State-wise demand</div>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={stateDemand} margin={{ left: -18 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={C.line} vertical={false} />
                <XAxis dataKey="s" tick={{ fontSize: 11, fill: C.muted }} angle={-12} textAnchor="end" height={50} interval={0} />
                <YAxis tick={{ fontSize: 11, fill: C.muted }} />
                <Tooltip contentStyle={{ borderRadius: 10, border: `1px solid ${C.line}`, fontSize: 12 }} />
                <Bar dataKey="w" fill={C.primary} radius={[6, 6, 0, 0]} name="Workers" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
          <Card style={{ padding: 20 }}>
            <div className="display" style={{ fontWeight: 700, color: C.ink, marginBottom: 14 }}>Skill-level split</div>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={skillSplit} dataKey="v" nameKey="n" innerRadius={52} outerRadius={82} paddingAngle={3}>
                  {skillSplit.map((_, i) => <Cell key={i} fill={PIE1[i]} />)}
                </Pie>
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 10, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 16, marginBottom: 16 }} className="chart-grid-r">
          <Card style={{ padding: 20 }}>
            <div className="display" style={{ fontWeight: 700, color: C.ink, marginBottom: 14 }}>Gender distribution</div>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={genderSplit} dataKey="v" nameKey="n" outerRadius={80}>
                  {genderSplit.map((_, i) => <Cell key={i} fill={PIE2[i]} />)}
                </Pie>
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 10, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </Card>
          <Card style={{ padding: 20 }}>
            <div className="display" style={{ fontWeight: 700, color: C.ink, marginBottom: 14 }}>Future workforce demand · Year 1 vs Year 2</div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={future} margin={{ left: -18 }}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.primary} stopOpacity={.35} /><stop offset="100%" stopColor={C.primary} stopOpacity={0} /></linearGradient>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.accent} stopOpacity={.35} /><stop offset="100%" stopColor={C.accent} stopOpacity={0} /></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={C.line} vertical={false} />
                <XAxis dataKey="m" tick={{ fontSize: 11, fill: C.muted }} />
                <YAxis tick={{ fontSize: 11, fill: C.muted }} />
                <Tooltip contentStyle={{ borderRadius: 10, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Area type="monotone" dataKey="y1" stroke={C.primary} fill="url(#g1)" name="Year 1" strokeWidth={2} />
                <Area type="monotone" dataKey="y2" stroke={C.accent} fill="url(#g2)" name="Year 2" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </div>

        <Card style={{ padding: 20 }}>
          <div className="display" style={{ fontWeight: 700, color: C.ink, marginBottom: 14 }}>High-demand job roles</div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 480 }}>
              <thead><tr style={{ background: C.bg }}>
                {["#", "Job Role", "Demand Level", "Workers Required", ""].map((h) => <th key={h} className="display" style={{ textAlign: "left", padding: "11px 14px", fontSize: 11.5, fontWeight: 700, color: C.muted }}>{h}</th>)}
              </tr></thead>
              <tbody>
                {topRoles.map(([r, d, n], i) => (
                  <tr key={r} style={{ borderTop: `1px solid ${C.line}` }}>
                    <td style={{ padding: "12px 14px", color: C.faint, fontSize: 13 }}>{i + 1}</td>
                    <td style={{ padding: "12px 14px", fontSize: 13.5, fontWeight: 600, color: C.ink }}>{r}</td>
                    <td style={{ padding: "12px 14px" }}><span style={{ fontSize: 11.5, fontWeight: 700, color: demandColor[d], background: `${demandColor[d]}18`, padding: "4px 10px", borderRadius: 999 }}>{d}</span></td>
                    <td style={{ padding: "12px 14px", fontSize: 13.5, color: C.ink }} className="display">{n.toLocaleString()}</td>
                    <td style={{ padding: "12px 14px" }}><ChevronRight size={16} color={C.faint} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
      <style>{`@media(max-width:820px){.kpi-grid{grid-template-columns:repeat(2,1fr)!important}.chart-grid,.chart-grid-r{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
