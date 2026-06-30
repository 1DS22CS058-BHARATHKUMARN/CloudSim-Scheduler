export const T = {
  bg:       "#0f172a",
  card:     "#1e293b",
  border:   "#334155",
  text:     "#f1f5f9",
  muted:    "#94a3b8",
  accent:   "#818cf8",
  proposed: "#6366f1",
  baseline: "#94a3b8",
  good:     "#22c55e",
  warn:     "#f59e0b",
  bad:      "#ef4444",
};

export const SCHED_COLORS = [
  "#6366f1","#22c55e","#94a3b8","#f59e0b",
  "#ec4899","#06b6d4","#ef4444","#a855f7",
];

export const fmt = (n, dec = 2) =>
  n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1)}M`
  : n >= 1_000   ? `${(n / 1_000).toFixed(1)}K`
  : Number(n).toFixed(dec);

export const S = {
  page:  { minHeight: "100vh", background: T.bg, color: T.text, fontFamily: "'Inter',system-ui,sans-serif" },
  card:  { background: T.card, border: `1px solid ${T.border}`, borderRadius: 16, padding: 24 },
  cardSm:{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 14 },
  label: { fontSize: 11, color: T.muted, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 },
  val:   { fontSize: 26, fontWeight: 800 },
  tag:   { fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 6,
           background: "rgba(99,102,241,0.15)", color: "#818cf8", border: "1px solid rgba(99,102,241,0.3)" },
  grid2: { display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 20 },
  grid3: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 },
  grid4: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 },
  sectionTitle: { fontSize: 16, fontWeight: 700, marginBottom: 18,
                  display: "flex", alignItems: "center", gap: 8 },
};