import { T } from "../styles/theme";
import { RAW } from "../data/scheduler";

export default function Sidebar({ activePage, setActivePage }) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    ...RAW.schedulers.map((s) => ({
      id: s.id,
      label: s.name,
      icon: s.isProposed ? "⚡" : s.isBaseline ? "📌" : "🔹",
    })),
  ];

  return (
    <div style={{
      width: 230, minHeight: "100vh", background: "#0a1628",
      borderRight: `1px solid ${T.border}`, padding: "24px 0",
      display: "flex", flexDirection: "column", flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ padding: "0 20px 24px", borderBottom: `1px solid ${T.border}` }}>
        <div style={{
          width: 38, height: 38, borderRadius: 10,
          background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 18, marginBottom: 10,
        }}>⚡</div>
        <div style={{ fontSize: 13, fontWeight: 700, color: T.text, lineHeight: 1.4 }}>
          Cloud Scheduler
        </div>
        <div style={{ fontSize: 11, color: T.muted }}>ASB-Dynamic v4</div>
      </div>

      {/* Nav */}
      <nav style={{ padding: "16px 10px", flex: 1, overflowY: "auto" }}>
        {navItems.map((item) => {
          const active = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              style={{
                width: "100%", display: "flex", alignItems: "center",
                gap: 10, padding: "9px 12px", borderRadius: 8, marginBottom: 2,
                background: active ? "rgba(99,102,241,0.18)" : "transparent",
                border: active ? "1px solid rgba(99,102,241,0.35)" : "1px solid transparent",
                color: active ? T.accent : T.muted,
                fontSize: 13, fontWeight: active ? 600 : 400,
                cursor: "pointer", textAlign: "left", transition: "all 0.15s",
              }}
            >
              <span>{item.icon}</span>
              <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div style={{ padding: "14px 20px", borderTop: `1px solid ${T.border}`, fontSize: 11, color: T.muted }}>
        1,000 tasks · 5 VMs · 8 schedulers
      </div>
    </div>
  );
}