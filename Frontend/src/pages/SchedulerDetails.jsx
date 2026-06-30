

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, PieChart, Pie, RadarChart,
  Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from "recharts";
import { RAW } from "../data/scheduler";
import { T, S, SCHED_COLORS, fmt } from "../styles/theme";
import CustomTooltip from "../components/CustomTooltip";

export default function SchedulerDetail({ schedulerId }) {
  const s     = RAW.schedulers.find((x) => x.id === schedulerId) || RAW.schedulers[0];
  const fifo  = RAW.schedulers.find((x) => x.isBaseline);
  const idx   = RAW.schedulers.indexOf(s);
  const color = SCHED_COLORS[idx];

  const vmData = RAW.vms.map((vm, i) => ({
    name: `VM${vm.id}`, fullName: `VM${vm.id} (${vm.type})`,
    tasks: s.vmBindings[i], backlog: Math.round(s.backlogSec[i]),
    color: vm.color, mips: vm.mips,
  }));

  const pieData = vmData.filter((d) => d.tasks > 0);

  const maxBacklog = Math.max(...RAW.schedulers.flatMap((x) => x.backlogSec));

  // Radar only for ASB (has weights)
  const radarData = s.weights
    ? Object.entries(s.weights).map(([k, v]) => ({
        subject: k, value: Math.round(v * 100), fullMark: 50,
      }))
    : null;

  return (
    <div style={{ padding: 28, overflowY: "auto", flex: 1 }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 8 }}>
          <div style={{
            width: 42, height: 42, borderRadius: 12,
            background: s.isProposed
              ? "linear-gradient(135deg,#6366f1,#8b5cf6)"
              : `linear-gradient(135deg,${color},${color}aa)`,
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20,
          }}>
            {s.isProposed ? "⚡" : s.isBaseline ? "📌" : "🔹"}
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: T.text }}>{s.name}</h1>
            <p style={{ margin: 0, fontSize: 13, color: T.muted }}>
              {s.isProposed ? "Proposed Scheduler — AI-Enhanced" : s.isBaseline ? "Baseline Reference Scheduler" : "Comparison Scheduler"}
            </p>
          </div>
          {s.isProposed && <span style={{ ...S.tag, marginLeft: "auto" }}>★ Proposed</span>}
          {s.isBaseline && (
            <span style={{ ...S.tag, marginLeft: "auto", background: "rgba(148,163,184,0.1)", color: T.muted }}>
              Baseline
            </span>
          )}
        </div>
      </div>

      {/* KPI Row */}
      <div style={{ ...S.grid4, marginBottom: 24 }}>
        {[
          { label: "Makespan",   value: `${fmt(s.makespan)}s`,         accent: T.text },
          { label: "Total Cost", value: `$${fmt(s.totalCost)}`,        accent: T.warn },
          { label: "vs FIFO",
            value: s.isBaseline ? "—" : `${s.improvPercent > 0 ? "▲" : "▼"} ${Math.abs(s.improvPercent).toFixed(1)}%`,
            accent: s.isBaseline ? T.muted : s.improvPercent > 0 ? T.good : T.bad },
          { label: "Load σ",     value: fmt(s.loadStdDev, 1),          accent: s.loadStdDev < 60 ? T.good : s.loadStdDev < 150 ? T.warn : T.bad },
        ].map(({ label, value, accent }) => (
          <div key={label} style={{ ...S.cardSm, textAlign: "center" }}>
            <div style={S.label}>{label}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: accent }}>{value}</div>
          </div>
        ))}
      </div>

      {/* VM Task Distribution + Pie */}
      <div style={{ ...S.grid2, marginBottom: 24 }}>
        {/* Bar */}
        <div style={S.card}>
          <div style={S.sectionTitle}>
            <span>🖥️</span> VM Task Distribution
            <span style={{ ...S.tag, marginLeft: "auto" }}>
              Fair share: 200/VM
            </span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={vmData} margin={{ top: 4, right: 8, left: 8, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
              <XAxis dataKey="name" tick={{ fill: T.muted, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: T.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="tasks" name="Tasks" radius={[6, 6, 0, 0]}>
                {vmData.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", gap: 10, marginTop: 10, flexWrap: "wrap" }}>
            <div style={{ ...S.cardSm, textAlign: "center" }}>
              <div style={S.label}>Balanced</div>
              <div style={{ fontWeight: 700, color: s.loadBalanced ? T.good : T.bad }}>
                {s.loadBalanced ? "✓ Yes" : "✗ No"}
              </div>
            </div>
            <div style={{ ...S.cardSm, textAlign: "center" }}>
              <div style={S.label}>Std Dev</div>
              <div style={{ fontWeight: 700, color: s.loadStdDev < 60 ? T.good : T.bad }}>
                σ = {fmt(s.loadStdDev, 1)}
              </div>
            </div>
          </div>
        </div>

        {/* Donut */}
        <div style={S.card}>
          <div style={S.sectionTitle}><span>🍩</span> Task Share per VM</div>
          <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
            <ResponsiveContainer width={180} height={180}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={48} outerRadius={78}
                  dataKey="tasks" paddingAngle={3}>
                  {pieData.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
                <Tooltip content={<CustomTooltip formatter={(v) => `${v} tasks`} />} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1 }}>
              {pieData.map((d) => (
                <div key={d.name} style={{ display: "flex", justifyContent: "space-between",
                  alignItems: "center", marginBottom: 8, fontSize: 13 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 9, height: 9, borderRadius: "50%", background: d.color }} />
                    <span style={{ color: T.muted }}>{d.fullName}</span>
                  </div>
                  <span style={{ fontWeight: 700, color: T.text }}>
                    {d.tasks} <span style={{ color: T.muted, fontSize: 11 }}>({((d.tasks / 1000) * 100).toFixed(1)}%)</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Backlog per VM */}
      <div style={{ ...S.card, marginBottom: 24 }}>
        <div style={S.sectionTitle}><span>📦</span> VM Backlog (seconds)</div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={vmData} margin={{ top: 4, right: 8, left: 8, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
            <XAxis dataKey="name" tick={{ fill: T.muted, fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: T.muted, fontSize: 11 }} axisLine={false} tickLine={false}
              tickFormatter={(v) => `${fmt(v, 0)}s`} />
            <Tooltip content={<CustomTooltip formatter={(v) => `${fmt(v)}s`} />} />
            <Bar dataKey="backlog" name="Backlog (s)" radius={[6, 6, 0, 0]}>
              {vmData.map((d, i) => {
                const intensity = d.backlog / maxBacklog;
                return <Cell key={i} fill={d.color} opacity={0.4 + intensity * 0.6} />;
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Radar — only for ASB */}
      {radarData && (
        <div style={{ ...S.card, marginBottom: 24 }}>
          <div style={S.sectionTitle}><span>🎯</span> Dynamic Weight Distribution</div>
          <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
            <ResponsiveContainer width={240} height={220}>
              <RadarChart data={radarData}>
                <PolarGrid stroke={T.border} />
                <PolarAngleAxis dataKey="subject" tick={{ fill: T.muted, fontSize: 11 }} />
                <PolarRadiusAxis angle={90} domain={[0, 50]} tick={{ fill: T.muted, fontSize: 9 }} />
                <Radar dataKey="value" stroke={T.proposed} fill={T.proposed} fillOpacity={0.25}
                  dot={{ fill: T.proposed, r: 3 }} />
                <Tooltip content={<CustomTooltip formatter={(v) => `${v}%`} />} />
              </RadarChart>
            </ResponsiveContainer>
            <div style={{ flex: 1, minWidth: 160 }}>
              {radarData.map(({ subject, value }) => (
                <div key={subject} style={{ marginBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontSize: 13, color: T.text }}>{subject}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: T.accent }}>{value}%</span>
                  </div>
                  <div style={{ height: 5, background: T.border, borderRadius: 99, overflow: "hidden" }}>
                    <div style={{
                      height: "100%", borderRadius: 99, width: `${(value / 50) * 100}%`,
                      background: `linear-gradient(90deg,${T.proposed},#c084fc)`,
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VM Config Table */}
      <div style={S.card}>
        <div style={S.sectionTitle}><span>🔧</span> VM Configuration Reference</div>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr>
              {["VM", "Type", "MIPS", "Cost/sec", "Tasks Assigned", "Backlog (s)"].map((h) => (
                <th key={h} style={{
                  textAlign: "left", padding: "8px 12px", color: T.muted,
                  fontWeight: 600, borderBottom: `1px solid ${T.border}`,
                  fontSize: 11, textTransform: "uppercase",
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {RAW.vms.map((vm, i) => (
              <tr key={vm.id} style={{ borderBottom: `1px solid ${T.border}` }}>
                <td style={{ padding: "10px 12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 9, height: 9, borderRadius: "50%", background: vm.color }} />
                    VM {vm.id}
                  </div>
                </td>
                <td style={{ padding: "10px 12px" }}>
                  <span style={{
                    padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600,
                    background: vm.type === "Large" ? "rgba(245,158,11,0.15)"
                      : vm.type === "Medium" ? "rgba(6,182,212,0.15)" : "rgba(99,102,241,0.15)",
                    color: vm.type === "Large" ? T.warn : vm.type === "Medium" ? "#06b6d4" : T.accent,
                  }}>{vm.type}</span>
                </td>
                <td style={{ padding: "10px 12px", fontWeight: 600, color: T.text }}>{vm.mips.toLocaleString()}</td>
                <td style={{ padding: "10px 12px", color: T.text }}>${vm.cost.toFixed(2)}</td>
                <td style={{ padding: "10px 12px", fontWeight: 700,
                  color: Math.abs(s.vmBindings[i] - 200) < 40 ? T.good : T.warn }}>
                  {s.vmBindings[i]}
                </td>
                <td style={{ padding: "10px 12px", color: T.text }}>{fmt(s.backlogSec[i], 0)}s</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}