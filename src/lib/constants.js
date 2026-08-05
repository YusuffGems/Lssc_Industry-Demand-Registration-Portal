// Domain constants + demo analytics data for the LSSC portal.
export const JOB_ROLES = [
  "Cutting Operator", "Stitching Operator", "Lasting Operator", "Finishing Operator",
  "Pre-Assembly Line Operator", "Skiving Operator", "Helper – Parts Making",
  "Helper – Upper Making", "Helper – Bottom Making", "Line Supervisor",
  "Quality Checking", "Others",
];

export const SKILL = ["Fresher", "Semi-skilled", "Skilled"];

export const STEPS = [
  "Company Details", "Manpower Requirement", "Qualification & Training",
  "Salary & Benefits", "Accommodation & Welfare", "Working Conditions", "Declaration",
];

// ---- Demo data for the admin dashboard (replace with live data source) ----
export const stateDemand = [
  { s: "Tamil Nadu", w: 4200 }, { s: "Uttar Pradesh", w: 3100 }, { s: "West Bengal", w: 2400 },
  { s: "Punjab", w: 1500 }, { s: "Karnataka", w: 1200 }, { s: "Maharashtra", w: 980 },
];
export const skillSplit = [{ n: "Skilled", v: 42 }, { n: "Semi-skilled", v: 34 }, { n: "Fresher", v: 24 }];
export const genderSplit = [{ n: "Male", v: 61 }, { n: "Female", v: 39 }];
export const future = [
  { m: "Q1", y1: 1800, y2: 2400 }, { m: "Q2", y1: 2200, y2: 3100 },
  { m: "Q3", y1: 2600, y2: 3600 }, { m: "Q4", y1: 3000, y2: 4200 },
];
