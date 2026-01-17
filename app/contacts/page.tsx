'use client';

import { useState } from 'react';
import { Plus, Search, Mail, Phone, Building, X } from "lucide-react";
import { trpc } from "@/lib/trpc";
import Sidebar from "@/components/layout/Sidebar";

interface Contact {
    id: string;
    contactName: string;
    companyName: string;
    email: string;
    phone: string | null;
    lifecycleStage: string;
    deals?: { id: string; name: string; value: number; stage: string }[];
}

// Add Contact Modal
function AddContactModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const [formData, setFormData] = useState({
        contactName: '',
        companyName: '',
        email: '',
        phone: '',
        lifecycleStage: 'Lead',
    });

    const utils = trpc.useUtils();
    const createContact = trpc.contacts.create.useMutation({
        onSuccess: () => {
            utils.contacts.getAll.invalidate();
            utils.contacts.getForDropdown.invalidate();
            onClose();
            setFormData({ contactName: '', companyName: '', email: '', phone: '', lifecycleStage: 'Lead' });
        },
    });

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createContact.mutate({
            contactName: formData.contactName,
            companyName: formData.companyName,
            email: formData.email,
            phone: formData.phone || undefined,
            lifecycleStage: formData.lifecycleStage as 'Lead' | 'Prospect' | 'Customer' | 'Churned',
        });
    };

    return (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
            <div className="card" style={{ width: '100%', maxWidth: 480, padding: 32 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                    <h2 style={{ fontSize: 20, fontWeight: 600, color: '#FFF', margin: 0 }}>Add Contact</h2>
                    <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#888' }}>
                        <X style={{ width: 20, height: 20 }} />
                    </button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: 16 }}>
                        <label style={{ display: 'block', color: '#888', fontSize: 12, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>Contact Name *</label>
                        <input required value={formData.contactName} onChange={e => setFormData(p => ({ ...p, contactName: e.target.value }))} style={{ width: '100%', padding: '12px 16px', borderRadius: 10, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#FFF', fontSize: 14, outline: 'none' }} />
                    </div>
                    <div style={{ marginBottom: 16 }}>
                        <label style={{ display: 'block', color: '#888', fontSize: 12, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>Company Name *</label>
                        <input required value={formData.companyName} onChange={e => setFormData(p => ({ ...p, companyName: e.target.value }))} style={{ width: '100%', padding: '12px 16px', borderRadius: 10, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#FFF', fontSize: 14, outline: 'none' }} />
                    </div>
                    <div style={{ marginBottom: 16 }}>
                        <label style={{ display: 'block', color: '#888', fontSize: 12, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>Email *</label>
                        <input required type="email" value={formData.email} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))} style={{ width: '100%', padding: '12px 16px', borderRadius: 10, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#FFF', fontSize: 14, outline: 'none' }} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                        <div>
                            <label style={{ display: 'block', color: '#888', fontSize: 12, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>Phone</label>
                            <input value={formData.phone} onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))} style={{ width: '100%', padding: '12px 16px', borderRadius: 10, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#FFF', fontSize: 14, outline: 'none' }} />
                        </div>
                        <div>
                            <label style={{ display: 'block', color: '#888', fontSize: 12, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>Lifecycle Stage</label>
                            <select value={formData.lifecycleStage} onChange={e => setFormData(p => ({ ...p, lifecycleStage: e.target.value }))} style={{ width: '100%', padding: '12px 16px', borderRadius: 10, background: '#141414', border: '1px solid rgba(255,255,255,0.1)', color: '#FFF', fontSize: 14, outline: 'none' }}>
                                <option value="Lead">Lead</option>
                                <option value="Prospect">Prospect</option>
                                <option value="Customer">Customer</option>
                                <option value="Churned">Churned</option>
                            </select>
                        </div>
                    </div>
                    <button type="submit" disabled={createContact.isPending} style={{ width: '100%', padding: '14px 20px', borderRadius: 10, background: 'linear-gradient(135deg, #D4A853, #A67B22)', border: 'none', color: '#000', fontWeight: 600, cursor: 'pointer', fontSize: 14, opacity: createContact.isPending ? 0.7 : 1 }}>
                        {createContact.isPending ? 'Creating...' : 'Add Contact'}
                    </button>
                    {createContact.error && (
                        <p style={{ color: '#F87171', marginTop: 12, fontSize: 13 }}>{createContact.error.message}</p>
                    )}
                </form>
            </div>
        </div>
    );
}

export default function ContactsPage() {
    const [showAddContactModal, setShowAddContactModal] = useState(false);
    const { data: contacts, isLoading } = trpc.contacts.getAll.useQuery();

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#0A0A0A' }}>
            <Sidebar />

            <main className="main-content">
                {/* Header */}
                <div style={{ marginBottom: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                        <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFF', margin: 0 }}>Contacts</h1>
                        <p style={{ fontSize: 14, color: '#888', marginTop: 4 }}>Manage your contacts and relationships</p>
                    </div>
                    <button onClick={() => setShowAddContactModal(true)} style={{
                        display: 'flex', alignItems: 'center', gap: 8,
                        padding: '12px 20px', borderRadius: 12,
                        background: 'linear-gradient(135deg, #D4A853, #A67B22)',
                        border: 'none', color: '#000', fontWeight: 600,
                        cursor: 'pointer', fontSize: 14
                    }}>
                        <Plus style={{ width: 18, height: 18 }} />
                        Add Contact
                    </button>
                </div>

                {/* Search */}
                <div style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    padding: '10px 16px', borderRadius: 10,
                    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                    maxWidth: 400, marginBottom: 24
                }}>
                    <Search style={{ width: 16, height: 16, color: '#888' }} />
                    <input type="text" placeholder="Search contacts..." style={{ background: 'transparent', border: 'none', outline: 'none', color: '#FFF', fontSize: 14, width: '100%' }} />
                </div>

                {/* Contacts Table */}
                <div className="card" style={{ padding: 0 }}>
                    {isLoading ? (
                        <div style={{ padding: 40, color: '#888' }}>Loading contacts...</div>
                    ) : (
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Company</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Stage</th>
                                    <th>Deals</th>
                                </tr>
                            </thead>
                            <tbody>
                                {(contacts || []).map((contact: Contact) => (
                                    <tr key={contact.id}>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                                <div style={{
                                                    width: 40, height: 40, borderRadius: 10,
                                                    background: 'linear-gradient(135deg, #D4A853, #A67B22)',
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    color: '#000', fontWeight: 600, fontSize: 14
                                                }}>
                                                    {contact.contactName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                                </div>
                                                <div style={{ fontWeight: 500, color: '#FFF' }}>{contact.contactName}</div>
                                            </div>
                                        </td>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                                <Building style={{ width: 14, height: 14, color: '#D4A853' }} />
                                                <span style={{ color: '#FFF' }}>{contact.companyName}</span>
                                            </div>
                                        </td>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                                <Mail style={{ width: 14, height: 14, color: '#888' }} />
                                                <span style={{ color: '#888' }}>{contact.email}</span>
                                            </div>
                                        </td>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                                <Phone style={{ width: 14, height: 14, color: '#888' }} />
                                                <span style={{ color: '#888' }}>{contact.phone || '-'}</span>
                                            </div>
                                        </td>
                                        <td>
                                            <span className="badge badge-gold">{contact.lifecycleStage}</span>
                                        </td>
                                        <td>
                                            <span className="badge" style={{ background: 'rgba(255,255,255,0.05)', color: '#888' }}>
                                                {contact.deals?.length || 0} deals
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </main>

            <AddContactModal isOpen={showAddContactModal} onClose={() => setShowAddContactModal(false)} />
        </div>
    );
}
