"use client";
import { useState } from "react";
import { TrendingUp, TrendingDown, Building, Users, Clock, Percent, Home, Sparkles } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const weekData = {
  revenue: "৳84.3 lakh",
  mtd: "৳3.2 crore",
  deals: 7,
  leads: 43,
  conversionRate: "16.3%",
  avgCloseTime: "18 days",
  topAgent: "Rashed Hossain (৳34.2L, 3 deals)",
  highlights: "+12.4% revenue week-on-week, conversion rate dipped 1.2%, average close time 2 days above target",
};

const revenueData = [
  { week: "Wk19", revenue: 51 },
  { week: "Wk20", revenue: 58 },
  { week: "Wk21", revenue: 62 },
  { week: "Wk22", revenue: 55 },
  { week: "Wk23", revenue: 71 },
  { week: "Wk24", revenue: 75 },
  { week: "Wk25", revenue: 84 },
];

const projects = [
  { name: "Bashundhara Tower A", pct: 78, status: "active", value: "৳2.4Cr" },
  { name: "Gulshan Heights Phase 2", pct: 45, status: "pending", value: "৳1.8Cr" },
  { name: "Dhanmondi Residency", pct: 92, status: "review", value: "৳3.1Cr" },
  { name: "Mirpur Commercial Hub", pct: 20, status: "active", value: "৳4.5Cr" },
  { name: "Uttara Lake View", pct: 100, status: "done", value: "৳1.2Cr" },
];

const team = [
  { name: "Rashed Hossain", role: "Senior Agent", initials: "RH", deals: 3, leads: 14, rev: "৳34.2L" },
  { name: "Nadia Islam", role: "Sales Lead", initials: "NI", deals: 2, leads: 11, rev: "৳28.7L" },
  { name: "Tariq Mahmud", role: "Junior Agent", initials: "TM", deals: 1, leads: 9, rev: "৳13.4L" },
  { name: "Sumaiya Begum", role: "Property Manager", initials: "SB", deals: 1, leads: 9, rev: "৳8.0L" },
];

const statusColors: Record<string, string> = {
  active: "bg-blue-100 text-blue-700",
  pending: "bg-yellow-100 text-yellow-700",
  review: "bg-purple-100 text-purple-700",
  done: "bg-green-100 text-green-700",
};

const progressColors: Record<string, string> = {
  active: "bg-blue-500",
  pending: "bg-yellow-400",
  review: "bg-purple-500",
  done: "bg-green-500",
};

export default function OpsBoard() {
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  async function generateSummary() {
    setLoading(true);
    setSummary("");
    try {
      const res = await fetch("/api/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ weekData }),
      });
      const data = await res.json();
      setSummary(data.summary);
    } catch {
      setSummary("Failed to generate summary. Please try again.");
    }
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-gray-950 text-gray-100 p-6 font-sans">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-sm">OB</div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight">OpsBoard</h1>
            <p className="text-xs text-gray-400">Meridian Properties Group · Week 25, 2026</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          Live
        </div>
      </div>

      {/* KPI Cards */}
      <p className="text-xs uppercase tracking-widest text-gray-500 mb-3">Revenue Overview</p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
        {[
          { label: "Week Revenue", value: "৳84.3L", delta: "+12.4%", up: true, icon: <Building size={13} /> },
          { label: "Month-to-Date", value: "৳3.2Cr", delta: "+8.1% vs target", up: true, icon: <TrendingUp size={13} /> },
          { label: "Deals Closed", value: "7", delta: "+2 vs last week", up: true, icon: <Home size={13} /> },
          { label: "Avg Close Time", value: "18d", delta: "+2d vs target", up: false, warn: true, icon: <Clock size={13} /> },
          { label: "Active Leads", value: "43", delta: "+5 this week", up: true, icon: <Users size={13} /> },
          { label: "Conversion Rate", value: "16.3%", delta: "-1.2% vs last week", up: false, icon: <Percent size={13} /> },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-gray-900 rounded-xl p-4">
            <div className="flex items-center gap-1.5 text-gray-400 text-xs mb-2">{kpi.icon}{kpi.label}</div>
            <div className="text-2xl font-bold tracking-tight text-white mb-1">{kpi.value}</div>
            <div className={`text-xs flex items-center gap-1 ${kpi.warn ? "text-yellow-400" : kpi.up ? "text-green-400" : "text-red-400"}`}>
              {kpi.warn ? null : kpi.up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
              {kpi.delta}
            </div>
          </div>
        ))}
      </div>

      {/* Projects + Chart */}
      <p className="text-xs uppercase tracking-widest text-gray-500 mb-3">Projects & Pipeline</p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
        <div className="bg-gray-900 rounded-xl p-5">
          <h2 className="text-sm font-medium mb-4">Active Projects</h2>
          <div className="space-y-4">
            {projects.map((p) => (
              <div key={p.name}>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-sm font-medium">{p.name}</span>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[p.status]}`}>{p.status}</span>
                    <span className="text-xs text-gray-400">{p.value}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${progressColors[p.status]}`} style={{ width: `${p.pct}%` }} />
                  </div>
                  <span className="text-xs text-gray-400 w-8 text-right">{p.pct}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-900 rounded-xl p-5">
          <h2 className="text-sm font-medium mb-4">Weekly Revenue Trend</h2>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={revenueData}>
              <XAxis dataKey="week" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}L`} />
              <Tooltip contentStyle={{ background: "#111827", border: "none", borderRadius: 8, fontSize: 12 }} formatter={(v) => [`${v}L৳`, "Revenue"]} />
              <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} dot={{ fill: "#3b82f6", r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Team KPIs */}
      <p className="text-xs uppercase tracking-widest text-gray-500 mb-3">Team KPIs</p>
      <div className="bg-gray-900 rounded-xl p-5 mb-8">
        <div className="space-y-4">
          {team.map((m, i) => (
            <div key={m.name} className={`flex items-center gap-3 ${i < team.length - 1 ? "pb-4 border-b border-gray-800" : ""}`}>
              <div className="w-9 h-9 rounded-full bg-blue-900 text-blue-300 flex items-center justify-center text-xs font-semibold flex-shrink-0">{m.initials}</div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{m.name}</div>
                <div className="text-xs text-gray-400">{m.role}</div>
              </div>
              <div className="flex gap-6 text-right">
                <div><div className="text-sm font-semibold">{m.deals}</div><div className="text-xs text-gray-500">Deals</div></div>
                <div><div className="text-sm font-semibold">{m.leads}</div><div className="text-xs text-gray-500">Leads</div></div>
                <div><div className="text-sm font-semibold text-blue-400">{m.rev}</div><div className="text-xs text-gray-500">Revenue</div></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Summary */}
      <p className="text-xs uppercase tracking-widest text-gray-500 mb-3">AI Weekly Summary</p>
      <div className="bg-gray-900 rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-medium">Executive Digest</h2>
            <p className="text-xs text-gray-400 mt-0.5">AI-generated from this week's operational data</p>
          </div>
          <button
            onClick={generateSummary}
            disabled={loading}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:text-gray-400 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            <Sparkles size={14} />
            {loading ? "Generating..." : summary ? "Regenerate" : "Generate Summary"}
          </button>
        </div>

        {loading && (
          <div className="flex gap-1.5 mt-2">
            {[0, 1, 2].map((i) => (
              <span key={i} className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </div>
        )}

        {summary && !loading && (
          <div className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">{summary}</div>
        )}

        {!summary && !loading && (
          <p className="text-sm text-gray-500 italic">Press "Generate Summary" to get an AI-written executive digest.</p>
        )}
      </div>
    </main>
  );
}