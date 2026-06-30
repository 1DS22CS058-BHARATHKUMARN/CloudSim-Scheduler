import { T, S } from "../styles/theme";

export default function StatCard({ icon, label, value, sub, accent, tag }) {
  return (
    <div style={{ ...S.card, borderTop: `3px solid ${accent}`, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 14, right: 14, fontSize: 26, opacity: 0.12 }}>{icon}</div>
      <div style={{ fontSize: 22, marginBottom: 6 }}>{icon}</div>
      <div style={S.label}>{label}</div>
      <div style={{ ...S.val, color: accent }}>{value}</div>
      <div style={{ fontSize: 12, color: T.muted, marginTop: 4 }}>{sub}</div>
      {tag && (
        <div style={{ ...S.tag, marginTop: 10, display: "inline-block" }}>{tag}</div>
      )}
    </div>
  );
}