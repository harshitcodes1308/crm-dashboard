'use client';

import { BarChart3, TrendingUp, DollarSign, Target, Calendar } from "lucide-react";
import Sidebar from "@/components/layout/Sidebar";

// Mock analytics data
const monthlyData = [
    { month: 'Jan', revenue: 45000, deals: 12 },
    { month: 'Feb', revenue: 52000, deals: 15 },
    { month: 'Mar', revenue: 48000, deals: 11 },
    { month: 'Apr', revenue: 61000, deals: 18 },
    { month: 'May', revenue: 55000, deals: 14 },
    { month: 'Jun', revenue: 72000, deals: 21 },
];

export default function AnalyticsPage() {
    const maxRevenue = Math.max(...monthlyData.map(d => d.revenue));

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#0A0A0A' }}>
            <Sidebar />

            <main className="main-content">
                {/* Header */}
                <div style={{ marginBottom: 32 }}>
                    <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFF', margin: 0 }}>Analytics</h1>
                    <p style={{ fontSize: 14, color: '#888', marginTop: 4 }}>Performance insights and trends</p>
                </div>

                {/* Stats Cards */}
                <div className="grid-4" style={{ marginBottom: 24 }}>
                    <div className="metric-card">
                        <div className="metric-icon"><DollarSign style={{ width: 20, height: 20 }} /></div>
                        <div className="metric-label">Total Revenue</div>
                        <div className="metric-value">$333,000</div>
                        <span className="metric-trend positive">↑ +18% YTD</span>
                    </div>
                    <div className="metric-card">
                        <div className="metric-icon"><Target style={{ width: 20, height: 20 }} /></div>
                        <div className="metric-label">Deals Closed</div>
                        <div className="metric-value">91</div>
                        <span className="metric-trend positive">↑ +12 this month</span>
                    </div>
                    <div className="metric-card">
                        <div className="metric-icon"><TrendingUp style={{ width: 20, height: 20 }} /></div>
                        <div className="metric-label">Avg. Deal Size</div>
                        <div className="metric-value">$3,659</div>
                        <span className="metric-trend positive">↑ +5%</span>
                    </div>
                    <div className="metric-card">
                        <div className="metric-icon"><Calendar style={{ width: 20, height: 20 }} /></div>
                        <div className="metric-label">Avg. Sales Cycle</div>
                        <div className="metric-value">28 days</div>
                        <span className="metric-trend negative">↓ -3 days</span>
                    </div>
                </div>

                {/* Revenue Chart */}
                <div className="card" style={{ marginBottom: 24 }}>
                    <div className="section-title">
                        <BarChart3 style={{ width: 16, height: 16 }} />
                        Monthly Revenue
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: 200, gap: 16, paddingTop: 20 }}>
                        {monthlyData.map((item, i) => (
                            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                                <span style={{ fontSize: 12, color: '#D4A853', fontWeight: 600 }}>
                                    ${(item.revenue / 1000).toFixed(0)}k
                                </span>
                                <div style={{
                                    width: '100%', maxWidth: 60,
                                    height: `${(item.revenue / maxRevenue) * 150}px`,
                                    background: 'linear-gradient(180deg, #D4A853 0%, #A67B22 100%)',
                                    borderRadius: '8px 8px 0 0',
                                    boxShadow: '0 0 15px rgba(212, 168, 83, 0.3)'
                                }} />
                                <span style={{ fontSize: 12, color: '#888' }}>{item.month}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Two Column Stats */}
                <div className="grid-2">
                    {/* Top Performing Sources */}
                    <div className="card">
                        <div className="section-title">Top Sources</div>
                        {[
                            { name: 'Direct', value: 42, color: '#D4A853' },
                            { name: 'Referral', value: 28, color: '#4ADE80' },
                            { name: 'LinkedIn', value: 18, color: '#60A5FA' },
                            { name: 'Cold Outreach', value: 12, color: '#F87171' },
                        ].map((source, i) => (
                            <div key={i} className="progress-item">
                                <div className="progress-header">
                                    <span className="progress-label">{source.name}</span>
                                    <span className="progress-value">{source.value}%</span>
                                </div>
                                <div className="progress-track">
                                    <div className="progress-fill" style={{
                                        width: `${source.value}%`,
                                        background: source.color,
                                        boxShadow: `0 0 10px ${source.color}40`
                                    }} />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Win Rate by Stage */}
                    <div className="card">
                        <div className="section-title">Stage Conversion</div>
                        {[
                            { stage: 'Discovery → Proposal', rate: 78 },
                            { stage: 'Proposal → Negotiation', rate: 62 },
                            { stage: 'Negotiation → Closing', rate: 85 },
                            { stage: 'Closing → Won', rate: 91 },
                        ].map((item, i) => (
                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: i < 3 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
                                <span style={{ color: '#FFF', fontSize: 14 }}>{item.stage}</span>
                                <span style={{
                                    color: item.rate >= 80 ? '#4ADE80' : item.rate >= 60 ? '#D4A853' : '#F87171',
                                    fontWeight: 600, fontSize: 14
                                }}>{item.rate}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
