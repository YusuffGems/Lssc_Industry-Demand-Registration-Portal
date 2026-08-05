"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
  Building2, ClipboardList, Award, Wallet, BedDouble, HardHat, ShieldCheck,
  ArrowLeft, ArrowRight, Check, Download, Upload, CheckCircle2, Loader2,
} from "lucide-react";
import { C } from "@/lib/theme";
import { STEPS } from "@/lib/constants";
import { Card, Text, Area, Sel, Chip, Toggle, Btn, SectionTitle, Grid, Label } from "./ui";
import ManpowerTable from "./ManpowerTable";

function Progress({ step }) {
  return (
    <div style={{ marginBottom: 26 }}>
      <div style={{ display: "flex", justifyContent: "space-between", overflowX: "auto", gap: 4, paddingBottom: 4 }}>
        {STEPS.map((s, i) => {
          const done = i < step, cur = i === step;
          return (
            <div key={s} style={{ flex: "1 0 auto", minWidth: 88, textAlign: "center" }}>
              <div style={{ display: "flex", alignItems: "center" }}>
                <div style={{ flex: 1, height: 3, background: i === 0 ? "transparent" : done || cur ? C.primary : C.line }} />
                <div className="display" style={{ width: 30, height: 30, borderRadius: 999, display: "grid", placeItems: "center", flexShrink: 0, fontSize: 12.5, fontWeight: 700, background: done ? C.primary : cur ? "#fff" : C.bg, color: done ? "#fff" : cur ? C.primary : C.faint, border: `2px solid ${done || cur ? C.primary : C.line}` }}>
                  {done ? <Check size={15} strokeWidth={3} /> : i + 1}
                </div>
                <div style={{ flex: 1, height: 3, background: i === STEPS.length - 1 ? "transparent" : done ? C.primary : C.line }} />
              </div>
              <div className="display" style={{ fontSize: 10.5, fontWeight: 600, marginTop: 6, color: cur ? C.primary : C.faint }}>{s}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SuccessScreen({ ack, reset }) {
  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: "10px 0" }}>
      <Card style={{ padding: 40, textAlign: "center" }}>
        <div style={{ width: 76, height: 76, borderRadius: 999, background: C.primarySoft, display: "grid", placeItems: "center", margin: "0 auto 20px" }}>
          <CheckCircle2 size={44} color={C.primary} />
        </div>
        <div className="display" style={{ fontSize: 26, fontWeight: 800, color: C.ink }}>Requirement submitted</div>
        <p style={{ color: C.muted, fontSize: 15, margin: "8px 0 22px", lineHeight: 1.55 }}>
          Your manpower requirement has been received by LSSC. A confirmation has been emailed to you, and our mobilisation team will begin sourcing candidates.
        </p>
        <div style={{ display: "inline-flex", gap: 10, alignItems: "center", padding: "12px 18px", background: C.bg, borderRadius: 12, marginBottom: 24 }}>
          <span style={{ fontSize: 12.5, color: C.muted }}>Acknowledgement No.</span>
          <span className="display" style={{ fontSize: 16, fontWeight: 800, color: C.primary, letterSpacing: 1 }}>{ack}</span>
        </div>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Btn variant="ghost" icon={Download}>Download Acknowledgement</Btn>
          <Btn icon={ClipboardList} onClick={reset}>Register Another</Btn>
        </div>
      </Card>
      <div style={{ textAlign: "center", marginTop: 18 }}>
        <Link href="/" style={{ color: C.muted, fontSize: 13.5 }}>← Back to home</Link>
      </div>
    </div>
  );
}

const blank = { benefits: [], quals: [], provides: [], welfare: [], cond: [], acc: "" };

export default function Wizard() {
  const [step, setStep] = useState(0);
  const [f, setF] = useState(blank);
  const [rows, setRows] = useState([{ role: "Stitching Operator", need: "40", skill: "Semi-skilled", m: "10", f: "30", sal: "16000", imm: true }]);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);
  const [err, setErr] = useState("");

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const toggleArr = (k, v) => setF({ ...f, [k]: f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v] });
  const toggleIn = (k, v) => setF({ ...f, [k]: (f[k] || []).includes(v) ? f[k].filter((x) => x !== v) : [...(f[k] || []), v] });

  const submit = async () => {
    setBusy(true); setErr("");
    const payload = {
      company: f.company, unit: f.unit, state: f.state, district: f.district,
      industryType: f.itype, factorySize: f.size, gst: f.gst, registration: f.reg,
      address: f.addr, contact: f.contact, designation: f.desig, mobile: f.mobile,
      email: f.email, website: f.web, manpower: rows, totalRequired: f.tot,
      deploymentDate: f.deploy, employmentNature: f.nature, qualifications: f.quals,
      provides: f.provides, trainingDuration: f.tdur, languages: f.lang,
      certification: f.cert, skillRequirements: f.skills, salaryUnskilled: f.unsk,
      salarySemi: f.semi, salarySkilled: f.sk, benefits: f.benefits,
      accommodation: f.acc, welfare: f.welfare, workingHours: f.hours, shift: f.shift,
      weeklyOff: f.off, leavePolicy: f.leave, conditions: f.cond, welfarePrograms: f.welprog,
      submittedAt: new Date().toISOString(),
    };
    try {
      const res = await fetch("/api/submit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Submission failed");
      setDone(data.ack);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      setErr("Could not submit right now. Please check your connection and try again.");
    } finally {
      setBusy(false);
    }
  };

  const reset = () => { setF(blank); setRows([]); setStep(0); setDone(null); };
  const next = () => (step < 6 ? setStep(step + 1) : submit());
  const back = () => setStep(Math.max(0, step - 1));

  if (done) {
    return <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 20px 60px" }}><SuccessScreen ack={done} reset={reset} /></div>;
  }

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "30px 20px 60px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22, flexWrap: "wrap", gap: 10 }}>
        <div>
          <div className="display" style={{ fontSize: 24, fontWeight: 800, color: C.ink }}>Manpower Requirement</div>
          <div style={{ fontSize: 13.5, color: C.muted }}>Step {step + 1} of 7 · {STEPS[step]}</div>
        </div>
      </div>

      <Progress step={step} />

      <Card style={{ padding: 28 }}>
        {step === 0 && (<>
          <SectionTitle icon={Building2} title="Company details" sub="Tell us about your organisation" />
          <Grid>
            <Text label="Company Name" req placeholder="e.g. Chennai Leather Works Pvt Ltd" value={f.company} onChange={set("company")} />
            <Text label="Plant / Unit Location" placeholder="Unit name" value={f.unit} onChange={set("unit")} />
            <Sel label="State" req options={["Tamil Nadu", "Uttar Pradesh", "West Bengal", "Punjab", "Karnataka", "Maharashtra"]} value={f.state} onChange={set("state")} />
            <Text label="District" placeholder="District" value={f.district} onChange={set("district")} />
            <Sel label="Industry Type" options={["Footwear", "Leather Goods", "Tanning", "Saddlery", "Garments"]} value={f.itype} onChange={set("itype")} />
            <Sel label="Factory Size" options={["Micro (<25)", "Small (25–100)", "Medium (100–500)", "Large (500+)"]} value={f.size} onChange={set("size")} />
            <Text label="GST Number" placeholder="22AAAAA0000A1Z5" value={f.gst} onChange={set("gst")} />
            <Text label="Company Registration No." placeholder="CIN / Udyam" value={f.reg} onChange={set("reg")} />
          </Grid>
          <div style={{ marginTop: 16 }}><Area label="Factory Address" placeholder="Full address with pincode" value={f.addr} onChange={set("addr")} /></div>
          <div style={{ height: 1, background: C.line, margin: "22px 0" }} />
          <Grid>
            <Text label="Contact Person" req placeholder="Full name" value={f.contact} onChange={set("contact")} />
            <Text label="Designation" placeholder="e.g. HR Manager" value={f.desig} onChange={set("desig")} />
            <Text label="Mobile Number" req type="tel" placeholder="10-digit mobile" value={f.mobile} onChange={set("mobile")} />
            <Text label="Email Address" req type="email" placeholder="name@company.com" value={f.email} onChange={set("email")} />
          </Grid>
          <div style={{ marginTop: 16 }}>
            <Grid>
              <Text label="Website" placeholder="https://" value={f.web} onChange={set("web")} />
              <div>
                <Label>Company Logo</Label>
                <label style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", border: `1.5px dashed ${C.line}`, borderRadius: 10, color: C.muted, fontSize: 13, cursor: "pointer" }}>
                  <Upload size={16} color={C.primary} />Upload logo (PNG/JPG)
                  <input type="file" accept="image/*" style={{ display: "none" }} />
                </label>
              </div>
            </Grid>
          </div>
        </>)}

        {step === 1 && (<>
          <SectionTitle icon={ClipboardList} title="Current manpower requirement" sub="Add each job role and how many workers you need" />
          <ManpowerTable rows={rows} setRows={setRows} />
          <div style={{ height: 1, background: C.line, margin: "22px 0" }} />
          <Grid cols={3}>
            <Text label="Expected Deployment Date" type="date" value={f.deploy} onChange={set("deploy")} />
            <Sel label="Nature of Employment" options={["Contractual", "Fixed-Term", "Permanent"]} value={f.nature} onChange={set("nature")} />
            <Text label="Total Workers Required" placeholder="Overall count" value={f.tot} onChange={set("tot")} />
          </Grid>
        </>)}

        {step === 2 && (<>
          <SectionTitle icon={Award} title="Qualification & training" sub="Minimum requirements and what your company provides" />
          <Label>Minimum Qualification</Label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
            {["ITI", "Diploma", "10th", "12th", "Graduate", "Others"].map((q) => <Chip key={q} active={f.quals.includes(q)} onClick={() => toggleArr("quals", q)}>{q}</Chip>)}
          </div>
          <Label>Company Provides</Label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 20 }} className="form-grid">
            {["Induction", "On-the-Job Training", "Apprenticeship"].map((p) => <Toggle key={p} label={p} active={f.provides.includes(p)} onClick={() => toggleArr("provides", p)} />)}
          </div>
          <Grid cols={3}>
            <Text label="Training Duration" placeholder="e.g. 15 days" value={f.tdur} onChange={set("tdur")} />
            <Text label="Languages Required" placeholder="Tamil, Hindi…" value={f.lang} onChange={set("lang")} />
            <Sel label="Certification Required" options={["Yes", "No"]} value={f.cert} onChange={set("cert")} />
          </Grid>
          <div style={{ marginTop: 16 }}><Area label="Specific Skill Requirements" placeholder="Machines, techniques or special skills expected" value={f.skills} onChange={set("skills")} /></div>
        </>)}

        {step === 3 && (<>
          <SectionTitle icon={Wallet} title="Salary & benefits" sub="Monthly salary bands and additional benefits offered" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 22 }} className="form-grid">
            {[["Unskilled", "unsk"], ["Semi-skilled", "semi"], ["Skilled", "sk"]].map(([l, k]) => (
              <Card key={k} style={{ padding: 16, boxShadow: "none" }}>
                <div className="display" style={{ fontSize: 13, fontWeight: 700, color: C.ink, marginBottom: 8 }}>{l}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, border: `1px solid ${C.line}`, borderRadius: 10, padding: "8px 10px" }}>
                  <span style={{ color: C.muted }}>₹</span>
                  <input placeholder="per month" value={f[k] || ""} onChange={set(k)} style={{ border: "none", width: "100%", fontSize: 14, outline: "none" }} />
                </div>
              </Card>
            ))}
          </div>
          <Label>Additional Benefits</Label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["PF", "ESI", "Bonus", "Attendance Incentive", "Production Incentive", "Medical Insurance", "Accident Insurance", "Uniform", "Shoes", "Festival Bonus", "Overtime", "Night Shift Allowance"].map((b) => <Chip key={b} active={f.benefits.includes(b)} onClick={() => toggleArr("benefits", b)}>{b}</Chip>)}
          </div>
        </>)}

        {step === 4 && (<>
          <SectionTitle icon={BedDouble} title="Accommodation & welfare" sub="Facilities available for workers" />
          <Label req>Accommodation</Label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
            {["Free", "Paid", "Not Provided"].map((a) => <Chip key={a} active={f.acc === a} onClick={() => setF({ ...f, acc: a })}>{a}</Chip>)}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 20 }} className="form-grid">
            {["Food Facility", "Transportation", "Railway Fare", "Pickup Facility", "Relocation Assistance", "Canteen"].map((x) => <Toggle key={x} label={x} active={f.welfare.includes(x)} onClick={() => toggleIn("welfare", x)} />)}
          </div>
          <div>
            <Label>Facility Photos</Label>
            <label style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "22px", border: `1.5px dashed ${C.line}`, borderRadius: 12, color: C.muted, fontSize: 13, cursor: "pointer" }}>
              <Upload size={18} color={C.primary} />Drop hostel, canteen &amp; worker-facility images here
              <input type="file" accept="image/*" multiple style={{ display: "none" }} />
            </label>
          </div>
        </>)}

        {step === 5 && (<>
          <SectionTitle icon={HardHat} title="Working conditions" sub="Hours, safety and welfare programmes" />
          <Grid cols={2}>
            <Text label="Working Hours" placeholder="e.g. 8 hrs / day" value={f.hours} onChange={set("hours")} />
            <Sel label="Shift Pattern" options={["Single Shift", "Two Shifts", "Three Shifts", "General"]} value={f.shift} onChange={set("shift")} />
            <Text label="Weekly Off" placeholder="e.g. Sunday" value={f.off} onChange={set("off")} />
            <Text label="Leave Policy" placeholder="CL / SL / EL" value={f.leave} onChange={set("leave")} />
          </Grid>
          <div style={{ marginTop: 18 }}>
            <Label>Workplace Facilities</Label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }} className="form-grid">
              {["PPE Provided", "Safety Equipment", "Air-Conditioned Plant", "Women-Friendly", "Health Centre", "Creche Facility"].map((x) => <Toggle key={x} label={x} active={f.cond.includes(x)} onClick={() => toggleIn("cond", x)} />)}
            </div>
          </div>
          <div style={{ marginTop: 16 }}><Area label="Worker Welfare Programmes" placeholder="Any welfare or engagement programmes" value={f.welprog} onChange={set("welprog")} /></div>
        </>)}

        {step === 6 && (<>
          <SectionTitle icon={ShieldCheck} title="Review & declaration" sub="Confirm the details before submitting" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }} className="form-grid">
            {[["Company", f.company || "—"], ["State", f.state || "—"], ["Contact", f.contact || "—"], ["Mobile", f.mobile || "—"], ["Job roles", `${rows.length} added`], ["Total required", rows.reduce((a, r) => a + (parseInt(r.need) || 0), 0)]].map(([k, v]) => (
              <div key={k} style={{ padding: "12px 14px", background: C.bg, borderRadius: 10 }}>
                <div style={{ fontSize: 11.5, color: C.muted, marginBottom: 3 }}>{k}</div>
                <div className="display" style={{ fontSize: 14.5, fontWeight: 600, color: C.ink }}>{v}</div>
              </div>
            ))}
          </div>
          <Toggle label="I declare that the information provided is true and authorise LSSC to use it for workforce mobilisation and planning." active={f.declare} onClick={() => setF({ ...f, declare: !f.declare })} />
          <div style={{ marginTop: 14, padding: "12px 14px", background: C.accentSoft, borderRadius: 10, display: "flex", gap: 10, alignItems: "center", fontSize: 13, color: C.leather }}>
            <ShieldCheck size={17} color={C.accent} /> A one-time OTP will be sent to your mobile to verify this submission.
          </div>
          {err && <div style={{ marginTop: 12, padding: "10px 14px", background: "#FEECEC", color: "#B42318", borderRadius: 10, fontSize: 13 }}>{err}</div>}
        </>)}

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 28, paddingTop: 20, borderTop: `1px solid ${C.line}` }}>
          {step === 0 ? <Link href="/"><Btn variant="ghost" icon={ArrowLeft}>Cancel</Btn></Link> : <Btn variant="ghost" icon={ArrowLeft} onClick={back}>Previous</Btn>}
          <Btn onClick={next} icon={busy ? Loader2 : step === 6 ? Check : ArrowRight} style={busy ? { opacity: .75, pointerEvents: "none" } : {}}>
            {step === 6 ? (busy ? "Submitting…" : "Submit Requirement") : "Save & Continue"}
          </Btn>
        </div>
      </Card>
      <style>{`@media(max-width:640px){.form-grid{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
