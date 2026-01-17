'use client';

import { DollarSign, Target, TrendingUp, AlertTriangle, BarChart3, Calendar, Activity, ExternalLink } from "lucide-react";
import { trpc } from "@/lib/trpc";
import Sidebar from "@/components/layout/Sidebar";

interface Deal {
  id: string;
  name: string;
  value: number;
  stage: string;
  expectedCloseDate: Date;
  aiConfidence: number | null;
  aiReasoning: string | null;
  contact: { companyName: string };
}

export default function DashboardPage() {
  const { data: deals } = trpc.deals.getClosingThisWeek.useQuery();
  const { data: logs } = trpc.activities.getRecentLogs.useQuery();

  const typedDeals = deals as Deal[] | undefined;
  const pipelineValue = typedDeals?.reduce((acc, deal) => acc + deal.value, 0) || 0;
  const dealCount = typedDeals?.length || 0;
  const avgConfidence = typedDeals?.length
    ? Math.round((typedDeals.reduce((acc, deal) => acc + (deal.aiConfidence || 0), 0) / typedDeals.length) * 100)
    : 85;
  const atRiskValue = typedDeals?.reduce((acc, deal) =>
    deal.aiConfidence && deal.aiConfidence < 0.4 ? acc + deal.value : acc, 0) || 0;

  // Chart data
  const weeklyData = [
    { label: "Mon", value: 3 },
    { label: "Tue", value: 5 },
    { label: "Wed", value: 2 },
    { label: "Thu", value: 7 },
    { label: "Fri", value: 4 },
    { label: "Sat", value: 6 },
  ];
  const maxBar = Math.max(...weeklyData.map(d => d.value));

  const pipelineStages = [
    { label: "Discovery", value: 8, total: 20, color: "#60A5FA" },
    { label: "Proposal", value: 12, total: 20, color: "#D4A853" },
    { label: "Negotiation", value: 5, total: 20, color: "#4ADE80" },
    { label: "Closing", value: 3, total: 20, color: "#F87171" },
  ];

  // Circular gauge
  const gaugeSize = 200;
  const strokeWidth = 12;
  const radius = (gaugeSize - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (avgConfidence / 100) * circumference;
  const gaugeColor = avgConfidence >= 70 ? "#4ADE80" : avgConfidence >= 40 ? "#D4A853" : "#F87171";

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#0A0A0A' }}>
      <Sidebar />

      <main className="main-content">
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFF', margin: 0 }}>Dashboard</h1>
          <p style={{ fontSize: 14, color: '#888', marginTop: 4 }}>AI-prioritized deals closing this week</p>
        </div>

        {/* ROW 1: Gauge + Metrics */}
        <div className="grid-4" style={{ marginBottom: 24 }}>
          {/* Circular Gauge */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 32 }}>
            <div style={{ position: 'relative', width: gaugeSize, height: gaugeSize }}>
              <svg width={gaugeSize} height={gaugeSize} style={{ transform: 'rotate(-90deg)' }}>
                <circle cx={gaugeSize / 2} cy={gaugeSize / 2} r={radius} stroke="rgba(255,255,255,0.1)" strokeWidth={strokeWidth} fill="none" />
                <circle
                  cx={gaugeSize / 2} cy={gaugeSize / 2} r={radius}
                  stroke={gaugeColor} strokeWidth={strokeWidth} fill="none"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  style={{ filter: `drop-shadow(0 0 10px ${gaugeColor})`, transition: 'all 1s ease' }}
                />
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 48, fontWeight: 800, color: '#FFF' }}>{avgConfidence}%</span>
                <span style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 2, color: '#D4A853', marginTop: 4 }}>Win Rate</span>
              </div>
            </div>
            <p style={{ fontSize: 12, color: '#888', textAlign: 'center', marginTop: 16, maxWidth: 160 }}>AI forecast confidence for this week</p>
          </div>

          {/* Metric Cards */}
          <div className="metric-card">
            <div className="metric-icon"><DollarSign style={{ width: 20, height: 20 }} /></div>
            <div className="metric-label">Pipeline Value</div>
            <div className="metric-value">${pipelineValue.toLocaleString()}</div>
            <span className="metric-trend positive">↑ +12% vs last week</span>
          </div>

          <div className="metric-card">
            <div className="metric-icon"><Target style={{ width: 20, height: 20 }} /></div>
            <div className="metric-label">Deals to Close</div>
            <div className="metric-value">{dealCount}</div>
            <span className="metric-trend positive">↑ +2 High intent</span>
          </div>

          <div className="metric-card">
            <div className="metric-icon"><AlertTriangle style={{ width: 20, height: 20 }} /></div>
            <div className="metric-label">Revenue at Risk</div>
            <div className="metric-value">${atRiskValue.toLocaleString()}</div>
            <span className="metric-trend negative">↓ Low confidence</span>
          </div>
        </div>

        {/* ROW 2: Charts */}
        <div className="grid-2-1" style={{ marginBottom: 24 }}>
          {/* Bar Chart */}
          <div className="card">
            <div className="section-title">
              <BarChart3 style={{ width: 16, height: 16 }} />
              Deals Closed by Day
            </div>
            <div className="bar-chart">
              {weeklyData.map((item, i) => (
                <div key={i} className="bar-item">
                  <span className="bar-value">{item.value}</span>
                  <div className="bar" style={{ height: `${(item.value / maxBar) * 120}px` }} />
                  <span className="bar-label">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Progress Bars */}
          <div className="card">
            <div className="section-title">Pipeline Stages</div>
            {pipelineStages.map((stage, i) => (
              <div key={i} className="progress-item">
                <div className="progress-header">
                  <span className="progress-label">{stage.label}</span>
                  <span className="progress-value">{stage.value}/{stage.total}</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{
                    width: `${(stage.value / stage.total) * 100}%`,
                    background: stage.color,
                    boxShadow: `0 0 10px ${stage.color}40`
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ROW 3: Table + Activity */}
        <div className="grid-2-1">
          {/* Deals Table */}
          <div className="card" style={{ padding: 0 }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="section-title" style={{ margin: 0 }}>
                <Calendar style={{ width: 16, height: 16 }} />
                Closing This Week
              </div>
              <span className="badge badge-gold">{dealCount} deals</span>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Deal & Company</th>
                  <th>Value</th>
                  <th>Stage</th>
                  <th>AI Signal</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {(deals || []).slice(0, 5).map((deal: Deal) => (
                  <tr key={deal.id}>
                    <td>
                      <div style={{ fontWeight: 500, color: '#FFF' }}>{deal.name}</div>
                      <div style={{ fontSize: 12, color: '#888' }}>{deal.contact.companyName}</div>
                    </td>
                    <td style={{ fontFamily: 'monospace', color: '#FFF' }}>${deal.value.toLocaleString()}</td>
                    <td><span className="badge badge-gold">{deal.stage}</span></td>
                    <td>
                      <span className={`badge ${deal.aiConfidence && deal.aiConfidence > 0.7 ? 'badge-green' :
                        deal.aiConfidence && deal.aiConfidence > 0.4 ? 'badge-blue' : 'badge-red'
                        }`}>
                        {deal.aiConfidence && deal.aiConfidence > 0.7 ? 'High' :
                          deal.aiConfidence && deal.aiConfidence > 0.4 ? 'Medium' : 'Risk'}
                      </span>
                    </td>
                    <td>
                      <ExternalLink style={{ width: 16, height: 16, color: '#666', cursor: 'pointer' }} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Activity Feed */}
          <div className="card">
            <div className="section-title">
              <Activity style={{ width: 16, height: 16 }} />
              Recent Activity
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {(logs || []).slice(0, 4).map((log: { id: string; type: string; deal: { name: string } | null; newValue: string | null }) => (
                <div key={log.id} style={{ display: 'flex', gap: 12, padding: 12, borderRadius: 12, background: 'rgba(255,255,255,0.02)' }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: 'rgba(212, 168, 83, 0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    <TrendingUp style={{ width: 16, height: 16, color: '#D4A853' }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 13, color: '#FFF' }}>
                      Moved <span style={{ color: '#D4A853' }}>{log.deal?.name}</span> to {log.newValue}
                    </div>
                    <div style={{ fontSize: 11, color: '#888', marginTop: 4 }}>Just now</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
