// Brand tokens for the LSSC portal — single source of truth for colours & shared styles.
export const C = {
  primary: "#005BAC",
  primaryDark: "#00427D",
  primarySoft: "#E8F1FB",
  accent: "#F58220",
  accentSoft: "#FFF1E4",
  ink: "#0F1B2D",
  muted: "#64748B",
  faint: "#94A3B8",
  line: "#E5EAF1",
  bg: "#F5F8FC",
  leather: "#7A4B2B",
};

export const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: 10,
  border: `1px solid ${C.line}`,
  fontSize: 14,
  color: C.ink,
  background: "#fff",
};

export const cardStyle = {
  background: "#fff",
  border: `1px solid ${C.line}`,
  borderRadius: 16,
  boxShadow: "0 1px 2px rgba(15,27,45,.04),0 12px 30px -20px rgba(15,27,45,.25)",
};
