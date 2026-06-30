import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, RadarChart, Radar,
  PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from "recharts";
import { RAW } from "../data/scheduler";
import { T, S, SCHED_COLORS, fmt } from "../styles/theme";
import StatCard from "../components/StatCard";
import CustomTooltip from "../components/CustomTooltip";

export default function Dashboard({ setActivePage }) {
  const asb  = RAW.schedulers[0];
  const fifo = RAW.schedulers[2];

  const makespanData = RAW.schedulers.map((s, i) => ({
    name: s.shortName, value: s.makespan,
    color: s.isProposed ? T.proposed : s.isBaseline ? T.baseline : SCHED_COLORS[i],
  }));

  const costData = RAW.schedulers.map((s, i) => ({
    name: s.shortName, value: s.totalCost,
    color: s.isProposed ? T.proposed : s.isBaseline ? T.baseline : SCHED_COLORS[i],
  }));

  const improvData = RAW.schedulers
    .filter((s) => !s.isBaseline)
    .map((s) => ({ name: s.shortName, value: s.improvPercent, color: s.improvPercent > 0 ? T.good : T.bad }))
    .sort((a, b) => b.value - a.value);

  const radarData = Object.entries(asb.weights).map(([k, v]) => ({
    subject: k, value: Math.round(v * 100), fullMark: 50,
  }));

  return (
    <div style={{ padding: 28, overflowY: "auto", flex: 1 }}>
      {/* Page Title */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{
          margin: 0, fontSize: 22, fontWeight: 800,
          background: "linear-gradient(90deg,#818cf8,#c084fc)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>
          Cost-Aware Cloud Task Scheduling
        </h1>
        <p style={{ margin: "4px 0 0", color: T.muted, fontSize: 13 }}>
          AI-Enhanced Priority Scheduling in CloudSim Plus · Overview Dashboard
        </p>
      </div>

      {/* KPI Cards */}
      <div style={{ ...S.grid4, marginBottom: 24 }}>
        <StatCard icon="🏆" label="Best Makespan"   value={`${fmt(asb.makespan)}s`}
          sub={`FIFO: ${fmt(fifo.makespan)}s`} accent={T.good}     tag="ASB wins ✓" />
        <StatCard icon="📉" label="Cost Saved"       value={`${fmt(asb.improvPercent)}%`}
          sub={`$${fmt(asb.totalCost)} vs $${fmt(fifo.totalCost)}`} accent={T.proposed} tag="vs FIFO" />
        <StatCard icon="⚖️" label="Load Std Dev"     value={`σ ${fmt(asb.loadStdDev, 1)}`}
          sub="tasks across VMs"              accent={T.warn}      tag="Balanced ✓" />
        <StatCard icon="🤖" label="LSTM Windows"     value="1,000"
          sub="AI throughput predictions"     accent="#06b6d4"     tag=" model" />
      </div>

      {/* Makespan + Cost */}
      <div style={{ ...S.grid2, marginBottom: 24 }}>
        <BarCard title="📊 Makespan (s)" tag="Lower is better" data={makespanData} yFmt={(v) => `${fmt(v, 0)}s`} tipFmt={(v) => `${fmt(v)}s`} />
        <BarCard title="💰 Total Cost ($)" tag="Lower is better" data={costData}    yFmt={(v) => `$${fmt(v, 0)}`} tipFmt={(v) => `$${fmt(v)}`} />
      </div>

      {/* Improvement + Radar */}
      <div style={{ ...S.grid2, marginBottom: 24 }}>
        {/* Improvement horizontal bar */}
        <div style={S.card}>
          <div style={{ ...S.sectionTitle }}>
            <span>📈</span> Improvement vs FIFO (%)
            <span style={{ ...S.tag, marginLeft: "auto" }}>Higher is better</span>
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={improvData} layout="vertical" margin={{ top: 4, right: 40, left: 60, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={T.border} horizontal={false} />
              <XAxis type="number" tick={{ fill: T.muted, fontSize: 11 }} axisLine={false} tickLine={false}
                tickFormatter={(v) => `${v}%`} domain={["dataMin - 20", "dataMax + 10"]} />
              <YAxis type="category" dataKey="name" tick={{ fill: T.muted, fontSize: 12 }}
                axisLine={false} tickLine={false} width={38} />
              <Tooltip content={<CustomTooltip formatter={(v) => `${fmt(v, 2)}%`} />} />
              <Bar dataKey="value" radius={[0, 6, 6, 0]} name="Improvement (%)">
                {improvData.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Radar */}
        <div style={S.card}>
          <div style={S.sectionTitle}><span>🎯</span> ASB Weight Distribution</div>
          <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
            <ResponsiveContainer width={220} height={200}>
              <RadarChart data={radarData}>
                <PolarGrid stroke={T.border} />
                <PolarAngleAxis dataKey="subject" tick={{ fill: T.muted, fontSize: 11 }} />
                <PolarRadiusAxis angle={90} domain={[0, 50]} tick={{ fill: T.muted, fontSize: 9 }} />
                <Radar dataKey="value" stroke={T.proposed} fill={T.proposed} fillOpacity={0.25}
                  dot={{ fill: T.proposed, r: 3 }} />
                <Tooltip content={<CustomTooltip formatter={(v) => `${v}%`} />} />
              </RadarChart>
            </ResponsiveContainer>
            <div style={{ flex: 1, minWidth: 150 }}>
              {radarData.map(({ subject, value }) => (
                <div key={subject} style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                    <span style={{ fontSize: 12, color: T.text }}>{subject}</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: T.accent }}>{value}%</span>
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
      </div>

      {/* Quick Jump to Schedulers */}
      <div style={S.card}>
        <div style={S.sectionTitle}><span>🔗</span> Quick Jump — Scheduler Detail Pages</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {RAW.schedulers.map((s, i) => (
            <button key={s.id} onClick={() => setActivePage(s.id)}
              style={{
                padding: "8px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600,
                cursor: "pointer", border: `1px solid ${SCHED_COLORS[i]}`,
                background: s.isProposed ? "rgba(99,102,241,0.15)" : "transparent",
                color: s.isProposed ? T.accent : T.muted,
                transition: "all 0.15s",
              }}>
              {s.isProposed ? "⚡" : s.isBaseline ? "📌" : "🔹"} {s.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// Reusable bar card
function BarCard({ title, tag, data, yFmt, tipFmt }) {
  return (
    <div style={S.card}>
      <div style={S.sectionTitle}>
        <span>{title}</span>
        <span style={{ ...S.tag, marginLeft: "auto" }}>{tag}</span>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} margin={{ top: 4, right: 8, left: 8, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
          <XAxis dataKey="name" tick={{ fill: T.muted, fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: T.muted, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={yFmt} interval={0}/>
          <Tooltip content={<CustomTooltip formatter={tipFmt} />} />
          <Bar dataKey="value" radius={[6, 6, 0, 0]} name="Value">
            {data.map((d, i) => <Cell key={i} fill={d.color} opacity={d.color === T.proposed ? 1 : 0.65} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}