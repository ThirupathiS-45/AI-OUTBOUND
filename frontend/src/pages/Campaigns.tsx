
import { Plus, Send } from 'lucide-react';

export default function Campaigns() {
    return (
        <div className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Campaigns</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Manage your outbound sequences.</p>
                </div>
                <button className="btn btn-primary">
                    <Plus size={18} />
                    New Campaign
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                <CampaignCard title="Tech Startups Q1" status="Active" sent={450} openRate="23%" />
                <CampaignCard title="Enterprise Outreach" status="Paused" sent={120} openRate="18%" />
                <CampaignCard title="Healthcare Modernization" status="Active" sent={890} openRate="31%" />
            </div>
        </div>
    );
}

function CampaignCard({ title, status, sent, openRate }: any) {
    return (
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <h3 style={{ margin: 0 }}>{title}</h3>
                <span style={{
                    padding: '0.2rem 0.6rem', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600,
                    background: status === 'Active' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                    color: status === 'Active' ? '#34d399' : '#fbbf24'
                }}>{status}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
                <div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Sent</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 600 }}>{sent}</div>
                </div>
                <div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Open Rate</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 600 }}>{openRate}</div>
                </div>
            </div>
        </div>
    )
}
