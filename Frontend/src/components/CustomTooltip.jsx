import { T, fmt } from "../styles/theme";

export default function CustomTooltip({ active, payload, label, formatter }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: T.card, border: `1px solid ${T.border}`,
      borderRadius: 10, padding: "10px 14px", fontSize: 13,
    }}>
      {label && <div style={{ color: T.muted, marginBottom: 6, fontWeight: 600 }}>{label}</div>}
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color || T.text, marginBottom: 2 }}>
          <span style={{ color: T.muted }}>{p.name}: </span>
          <strong>{formatter ? formatter(p.value, p.name) : fmt(p.value)}</strong>
        </div>
      ))}
    </div>
  );
}
