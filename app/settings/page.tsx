'use client';

import { User, Bell, Shield, Palette, Database } from "lucide-react";
import { useState } from 'react';
import Sidebar from "@/components/layout/Sidebar";

const settingsSections = [
    { id: 'profile', icon: User, label: 'Profile' },
    { id: 'notifications', icon: Bell, label: 'Notifications' },
    { id: 'security', icon: Shield, label: 'Security' },
    { id: 'appearance', icon: Palette, label: 'Appearance' },
    { id: 'integrations', icon: Database, label: 'Integrations' },
];

export default function SettingsPage() {
    const [activeSection, setActiveSection] = useState('profile');

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#0A0A0A' }}>
            <Sidebar />

            <main className="main-content">
                {/* Header */}
                <div style={{ marginBottom: 32 }}>
                    <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFF', margin: 0 }}>Settings</h1>
                    <p style={{ fontSize: 14, color: '#888', marginTop: 4 }}>Manage your account preferences</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 24 }}>
                    {/* Settings Nav */}
                    <div className="card" style={{ padding: 16, height: 'fit-content' }}>
                        {settingsSections.map((section) => (
                            <button
                                key={section.id}
                                onClick={() => setActiveSection(section.id)}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: 12,
                                    width: '100%', padding: '12px 16px', borderRadius: 10,
                                    background: activeSection === section.id ? 'rgba(212,168,83,0.15)' : 'transparent',
                                    border: 'none', color: activeSection === section.id ? '#D4A853' : '#888',
                                    fontSize: 14, fontWeight: 500, cursor: 'pointer',
                                    marginBottom: 4, transition: 'all 0.2s'
                                }}
                            >
                                <section.icon style={{ width: 18, height: 18 }} />
                                {section.label}
                            </button>
                        ))}
                    </div>

                    {/* Settings Content */}
                    <div className="card">
                        {activeSection === 'profile' && (
                            <>
                                <div className="section-title">Profile Settings</div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 32 }}>
                                    <div style={{
                                        width: 80, height: 80, borderRadius: 16,
                                        background: 'linear-gradient(135deg, #D4A853, #A67B22)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: '#000', fontWeight: 700, fontSize: 28
                                    }}>RV</div>
                                    <div>
                                        <div style={{ color: '#FFF', fontSize: 18, fontWeight: 600 }}>Rahul Verma</div>
                                        <div style={{ color: '#888', fontSize: 14 }}>rahul@company.com</div>
                                    </div>
                                </div>
                                {[
                                    { label: 'Full Name', value: 'Rahul Verma' },
                                    { label: 'Email', value: 'rahul@company.com' },
                                    { label: 'Role', value: 'Sales Manager' },
                                    { label: 'Timezone', value: 'Asia/Kolkata (IST)' },
                                ].map((field, i) => (
                                    <div key={i} style={{ marginBottom: 20 }}>
                                        <label style={{ display: 'block', color: '#888', fontSize: 12, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>
                                            {field.label}
                                        </label>
                                        <input
                                            type="text"
                                            defaultValue={field.value}
                                            style={{
                                                width: '100%', padding: '12px 16px', borderRadius: 10,
                                                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                                                color: '#FFF', fontSize: 14, outline: 'none'
                                            }}
                                        />
                                    </div>
                                ))}
                                <button style={{
                                    padding: '12px 24px', borderRadius: 10,
                                    background: 'linear-gradient(135deg, #D4A853, #A67B22)',
                                    border: 'none', color: '#000', fontWeight: 600,
                                    cursor: 'pointer', fontSize: 14, marginTop: 8
                                }}>
                                    Save Changes
                                </button>
                            </>
                        )}

                        {activeSection === 'notifications' && (
                            <>
                                <div className="section-title">Notification Preferences</div>
                                {[
                                    { label: 'Deal stage changes', desc: 'Get notified when deals move stages', enabled: true },
                                    { label: 'New leads', desc: 'Alerts for incoming leads', enabled: true },
                                    { label: 'Weekly reports', desc: 'Receive weekly performance summary', enabled: false },
                                    { label: 'AI insights', desc: 'Smart recommendations from AI', enabled: true },
                                ].map((item, i) => (
                                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                        <div>
                                            <div style={{ color: '#FFF', fontSize: 14, fontWeight: 500 }}>{item.label}</div>
                                            <div style={{ color: '#888', fontSize: 13, marginTop: 2 }}>{item.desc}</div>
                                        </div>
                                        <div style={{
                                            width: 44, height: 24, borderRadius: 12,
                                            background: item.enabled ? '#D4A853' : 'rgba(255,255,255,0.1)',
                                            cursor: 'pointer', position: 'relative', transition: 'all 0.2s'
                                        }}>
                                            <div style={{
                                                width: 20, height: 20, borderRadius: 10,
                                                background: '#FFF', position: 'absolute', top: 2,
                                                left: item.enabled ? 22 : 2, transition: 'all 0.2s'
                                            }} />
                                        </div>
                                    </div>
                                ))}
                            </>
                        )}

                        {activeSection === 'security' && (
                            <>
                                <div className="section-title">Security Settings</div>
                                <p style={{ color: '#888', marginBottom: 24 }}>Manage your account security and authentication.</p>
                                <button style={{
                                    display: 'block', width: '100%', padding: '16px', borderRadius: 10,
                                    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                                    color: '#FFF', fontSize: 14, fontWeight: 500, cursor: 'pointer',
                                    textAlign: 'left', marginBottom: 12
                                }}>
                                    Change Password
                                </button>
                                <button style={{
                                    display: 'block', width: '100%', padding: '16px', borderRadius: 10,
                                    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                                    color: '#FFF', fontSize: 14, fontWeight: 500, cursor: 'pointer',
                                    textAlign: 'left', marginBottom: 12
                                }}>
                                    Enable Two-Factor Authentication
                                </button>
                            </>
                        )}

                        {activeSection === 'appearance' && (
                            <>
                                <div className="section-title">Appearance</div>
                                <p style={{ color: '#888', marginBottom: 24 }}>Customize how the dashboard looks.</p>
                                <div style={{ marginBottom: 20 }}>
                                    <label style={{ display: 'block', color: '#888', fontSize: 12, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 }}>
                                        Theme
                                    </label>
                                    <div style={{ display: 'flex', gap: 12 }}>
                                        <button className="badge badge-gold">Dark (Active)</button>
                                        <button className="badge" style={{ background: 'rgba(255,255,255,0.05)', color: '#888' }}>Light</button>
                                    </div>
                                </div>
                            </>
                        )}

                        {activeSection === 'integrations' && (
                            <>
                                <div className="section-title">Integrations</div>
                                <p style={{ color: '#888', marginBottom: 24 }}>Connect third-party services.</p>
                                {[
                                    { name: 'Slack', connected: true },
                                    { name: 'Google Calendar', connected: true },
                                    { name: 'HubSpot', connected: false },
                                    { name: 'Salesforce', connected: false },
                                ].map((item, i) => (
                                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'rgba(255,255,255,0.03)', borderRadius: 12, marginBottom: 12 }}>
                                        <span style={{ color: '#FFF', fontSize: 14, fontWeight: 500 }}>{item.name}</span>
                                        <span className={`badge ${item.connected ? 'badge-green' : ''}`} style={!item.connected ? { background: 'rgba(255,255,255,0.05)', color: '#888' } : {}}>
                                            {item.connected ? 'Connected' : 'Connect'}
                                        </span>
                                    </div>
                                ))}
                            </>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
