'use client';

import { useState } from 'react';
import { Plus, Search, MoreVertical, X } from "lucide-react";
import { trpc } from "@/lib/trpc";
import Sidebar from "@/components/layout/Sidebar";

interface Deal {
    id: string;
    name: string;
    value: number;
    stage: string;
    expectedCloseDate: Date;
    aiConfidence: number | null;
    contact: { companyName: string; contactName: string };
}

interface Contact {
    id: string;
    contactName: string;
    companyName: string;
    email: string;
}

// New Deal Modal Component
function NewDealModal({ isOpen, onClose, contacts }: { isOpen: boolean; onClose: () => void; contacts: Contact[] }) {
    const [formData, setFormData] = useState({
        name: '',
        value: '',
        stage: 'Discovery',
        contactId: '',
        expectedCloseDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    });

    const utils = trpc.useUtils();
    const createDeal = trpc.deals.create.useMutation({
        onSuccess: () => {
            utils.deals.getClosingThisWeek.invalidate();
            utils.deals.getAll.invalidate();
            utils.deals.getPipelineSummary.invalidate();
            onClose();
            setFormData({ name: '', value: '', stage: 'Discovery', contactId: '', expectedCloseDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] });
        },
    });

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createDeal.mutate({
            name: formData.name,
            value: parseFloat(formData.value),
            stage: formData.stage as 'Discovery' | 'Proposal' | 'Negotiation' | 'Closing',
            contactId: formData.contactId,
            expectedCloseDate: formData.expectedCloseDate,
        });
    };

    return (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
            <div className="card" style={{ width: '100%', maxWidth: 480, padding: 32 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                    <h2 style={{ fontSize: 20, fontWeight: 600, color: '#FFF', margin: 0 }}>New Deal</h2>
                    <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#888' }}>
                        <X style={{ width: 20, height: 20 }} />
                    </button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: 16 }}>
                        <label style={{ display: 'block', color: '#888', fontSize: 12, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>Deal Name *</label>
                        <input required value={formData.name} onChange={e => setFormData(p => ({ ...p, name: e.target.value }))} style={{ width: '100%', padding: '12px 16px', borderRadius: 10, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#FFF', fontSize: 14, outline: 'none' }} />
                    </div>
                    <div style={{ marginBottom: 16 }}>
                        <label style={{ display: 'block', color: '#888', fontSize: 12, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>Value ($) *</label>
                        <input required type="number" value={formData.value} onChange={e => setFormData(p => ({ ...p, value: e.target.value }))} style={{ width: '100%', padding: '12px 16px', borderRadius: 10, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#FFF', fontSize: 14, outline: 'none' }} />
                    </div>
                    <div style={{ marginBottom: 16 }}>
                        <label style={{ display: 'block', color: '#888', fontSize: 12, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>Contact *</label>
                        <select required value={formData.contactId} onChange={e => setFormData(p => ({ ...p, contactId: e.target.value }))} style={{ width: '100%', padding: '12px 16px', borderRadius: 10, background: '#141414', border: '1px solid rgba(255,255,255,0.1)', color: '#FFF', fontSize: 14, outline: 'none' }}>
                            <option value="">Select contact...</option>
                            {contacts.map(c => (
                                <option key={c.id} value={c.id}>{c.contactName} ({c.companyName})</option>
                            ))}
                        </select>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                        <div>
                            <label style={{ display: 'block', color: '#888', fontSize: 12, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>Stage</label>
                            <select value={formData.stage} onChange={e => setFormData(p => ({ ...p, stage: e.target.value }))} style={{ width: '100%', padding: '12px 16px', borderRadius: 10, background: '#141414', border: '1px solid rgba(255,255,255,0.1)', color: '#FFF', fontSize: 14, outline: 'none' }}>
                                <option value="Discovery">Discovery</option>
                                <option value="Proposal">Proposal</option>
                                <option value="Negotiation">Negotiation</option>
                                <option value="Closing">Closing</option>
                            </select>
                        </div>
                        <div>
                            <label style={{ display: 'block', color: '#888', fontSize: 12, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>Expected Close</label>
                            <input type="date" value={formData.expectedCloseDate} onChange={e => setFormData(p => ({ ...p, expectedCloseDate: e.target.value }))} style={{ width: '100%', padding: '12px 16px', borderRadius: 10, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#FFF', fontSize: 14, outline: 'none' }} />
                        </div>
                    </div>
                    <button type="submit" disabled={createDeal.isPending} style={{ width: '100%', padding: '14px 20px', borderRadius: 10, background: 'linear-gradient(135deg, #D4A853, #A67B22)', border: 'none', color: '#000', fontWeight: 600, cursor: 'pointer', fontSize: 14, opacity: createDeal.isPending ? 0.7 : 1 }}>
                        {createDeal.isPending ? 'Creating...' : 'Create Deal'}
                    </button>
                    {createDeal.error && (
                        <p style={{ color: '#F87171', marginTop: 12, fontSize: 13 }}>{createDeal.error.message}</p>
                    )}
                </form>
            </div>
        </div>
    );
}

export default function DealsPage() {
    const [showNewDealModal, setShowNewDealModal] = useState(false);
    const [filterStage, setFilterStage] = useState('All');

    const { data: deals, isLoading } = trpc.deals.getAll.useQuery();
    const { data: contacts } = trpc.contacts.getForDropdown.useQuery();

    const stages = ['All', 'Discovery', 'Proposal', 'Negotiation', 'Closing'];

    const filteredDeals = filterStage === 'All'
        ? deals
        : deals?.filter((d: Deal) => d.stage === filterStage);

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#0A0A0A' }}>
            <Sidebar />

            <main className="main-content">
                {/* Header */}
                <div style={{ marginBottom: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                        <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFF', margin: 0 }}>Deals</h1>
                        <p style={{ fontSize: 14, color: '#888', marginTop: 4 }}>Manage and track all your deals</p>
                    </div>
                    <button onClick={() => setShowNewDealModal(true)} style={{
                        display: 'flex', alignItems: 'center', gap: 8,
                        padding: '12px 20px', borderRadius: 12,
                        background: 'linear-gradient(135deg, #D4A853, #A67B22)',
                        border: 'none', color: '#000', fontWeight: 600,
                        cursor: 'pointer', fontSize: 14
                    }}>
                        <Plus style={{ width: 18, height: 18 }} />
                        New Deal
                    </button>
                </div>

                {/* Filters */}
                <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
                    <div style={{
                        display: 'flex', alignItems: 'center', gap: 8,
                        padding: '10px 16px', borderRadius: 10,
                        background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                        flex: 1, maxWidth: 300
                    }}>
                        <Search style={{ width: 16, height: 16, color: '#888' }} />
                        <input type="text" placeholder="Search deals..." style={{ background: 'transparent', border: 'none', outline: 'none', color: '#FFF', fontSize: 14, width: '100%' }} />
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                        {stages.map((stage) => (
                            <button key={stage} onClick={() => setFilterStage(stage)} style={{
                                padding: '10px 16px', borderRadius: 10,
                                background: filterStage === stage ? 'rgba(212,168,83,0.15)' : 'rgba(255,255,255,0.05)',
                                border: filterStage === stage ? '1px solid rgba(212,168,83,0.3)' : '1px solid rgba(255,255,255,0.1)',
                                color: filterStage === stage ? '#D4A853' : '#888',
                                fontSize: 13, fontWeight: 500, cursor: 'pointer'
                            }}>
                                {stage}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Deals Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
                    {isLoading ? (
                        <div style={{ color: '#888', padding: 40 }}>Loading deals...</div>
                    ) : (
                        (filteredDeals || []).map((deal: Deal) => (
                            <div key={deal.id} className="card" style={{ padding: 20 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                                    <span className="badge badge-gold">{deal.stage}</span>
                                    <MoreVertical style={{ width: 16, height: 16, color: '#666', cursor: 'pointer' }} />
                                </div>
                                <h3 style={{ fontSize: 18, fontWeight: 600, color: '#FFF', margin: 0 }}>{deal.name}</h3>
                                <p style={{ fontSize: 13, color: '#888', marginTop: 4 }}>{deal.contact.companyName}</p>
                                <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: 24, fontWeight: 700, color: '#FFF', fontFamily: 'monospace' }}>
                                        ${deal.value.toLocaleString()}
                                    </span>
                                    <span className={`badge ${deal.aiConfidence && deal.aiConfidence > 0.7 ? 'badge-green' :
                                        deal.aiConfidence && deal.aiConfidence > 0.4 ? 'badge-blue' : 'badge-red'
                                        }`}>
                                        {deal.aiConfidence ? `${Math.round(deal.aiConfidence * 100)}%` : 'N/A'}
                                    </span>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </main>

            <NewDealModal isOpen={showNewDealModal} onClose={() => setShowNewDealModal(false)} contacts={contacts || []} />
        </div>
    );
}
