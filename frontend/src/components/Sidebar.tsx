
import { LayoutDashboard, Users, Send, Settings, BookOpen } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <div style={{
                    background: 'var(--accent)',
                    padding: '6px',
                    borderRadius: '6px',
                    color: 'white',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                    <Send size={18} fill="white" />
                </div>
                <span style={{
                    color: 'var(--text-primary)',
                    letterSpacing: '-0.02em',
                    fontSize: '1.2rem'
                }}>OutboundAI</span>
            </div>

            <nav>
                <NavLink to="/dashboard" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink to="/leads" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <Users size={20} />
                    <span>Lead Intelligence</span>
                </NavLink>

                <NavLink to="/campaigns" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <Send size={20} />
                    <span>Campaigns</span>
                </NavLink>

                <div style={{ marginTop: '2rem', paddingLeft: '1rem', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    Resources
                </div>

                <div className="nav-item">
                    <BookOpen size={20} />
                    <span>Knowledge Base</span>
                </div>

                <div className="nav-item">
                    <Settings size={20} />
                    <span>Settings</span>
                </div>
            </nav>
        </aside>
    );
}
