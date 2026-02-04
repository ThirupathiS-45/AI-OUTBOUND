
import { useEffect, useState } from 'react';
import { Users, Mail, BarChart2, TrendingUp } from 'lucide-react';
import type { DashboardStats } from '../types';

export default function Dashboard() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:5000/api/dashboard-stats')
            .then(res => res.json())
            .then(data => {
                setStats(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="p-8">Loading Dashboard...</div>;

    return (
        <div className="animate-slide-up">
            <header style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
                <div>
                    <h1 style={{ fontSize: '2.25rem', marginBottom: '0.5rem', color: 'var(--text-primary)', fontWeight: 800 }}>Dashboard</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Welcome back, here's what's happening today.</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn btn-secondary">Download Report</button>
                    <button className="btn btn-primary">New Campaign</button>
                </div>
            </header>

            {stats && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
                    <StatCard
                        icon={<Users size={24} color="white" />}
                        label="Total Leads"
                        value={stats.totalLeads}
                        trend="+12%"
                        color="var(--accent-gradient)"
                    />
                    <StatCard
                        icon={<TrendingUp size={24} color="white" />}
                        label="Active Campaigns"
                        value={stats.activeCampaigns}
                        trend="+2"
                        color="var(--warning-gradient)"
                    />
                    <StatCard
                        icon={<Mail size={24} color="white" />}
                        label="Open Rate"
                        value={stats.emailStats.openRate}
                        trend="+5%"
                        color="var(--purple-gradient)"
                    />
                    <StatCard
                        icon={<BarChart2 size={24} color="white" />}
                        label="Reply Rate"
                        value={stats.emailStats.replyRate}
                        trend="+1.2%"
                        color="var(--success-gradient)"
                    />
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                        <h2 style={{ margin: 0 }}>Performance Overview</h2>
                        <select style={{ width: 'auto', background: '#f8fafc' }}><option>This Week</option></select>
                    </div>
                    {/* Mock Chart Visualization */}
                    <div style={{ display: 'flex', alignItems: 'flex-end', height: '200px', gap: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                        {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                                <div style={{
                                    width: '40px',
                                    height: `${h}%`,
                                    background: i === 5 ? 'var(--accent-gradient)' : '#e2e8f0',
                                    borderRadius: '8px 8px 0 0',
                                    transition: 'height 1s ease'
                                }} />
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h2 style={{ marginBottom: '1.5rem' }}>Recent Activity</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <ActivityItem text="Campaign 'Tech Startups' launched" time="10m ago" icon="🚀" bg="#e0e7ff" />
                        <ActivityItem text="New lead 'Google' added" time="45m ago" icon="👤" bg="#dcfce7" />
                        <ActivityItem text="Reply from FinCorp CTO" time="2h ago" icon="💬" bg="#ffedd5" />
                        <ActivityItem text="System update completed" time="5h ago" icon="⚙️" bg="#f1f5f9" />
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatCard({ icon, label, value, trend, color }: any) {
    return (
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                <div style={{
                    background: color,
                    padding: '12px', borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
                }}>{icon}</div>
                <span style={{
                    fontSize: '0.75rem', fontWeight: 700,
                    color: '#15803d', background: '#dcfce7',
                    padding: '4px 10px', borderRadius: '20px'
                }}>{trend}</span>
            </div>
            <div>
                <div style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.03em' }}>{value}</div>
                <div style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{label}</div>
            </div>
        </div>
    );
}

function ActivityItem({ text, time, icon, bg }: any) {
    return (
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{
                width: '40px', height: '40px', borderRadius: '10px',
                background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.2rem'
            }}>{icon}</div>
            <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{text}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{time}</div>
            </div>
        </div>
    )
}
