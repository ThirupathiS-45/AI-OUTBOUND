
import { useEffect, useState } from 'react';
import type { Lead } from '../types';
import { Sparkles, Mail } from 'lucide-react';

export default function LeadManager() {
    const [leads, setLeads] = useState<Lead[]>([]);
    const [processing, setProcessing] = useState(false);
    const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
    const [generatedEmail, setGeneratedEmail] = useState('');
    const [emailTone, setEmailTone] = useState('Professional');
    const [generating, setGenerating] = useState(false);

    useEffect(() => {
        fetchLeads();
    }, []);

    const fetchLeads = () => {
        fetch('http://localhost:5000/api/leads')
            .then(res => res.json())
            .then(setLeads);
    };

    const runAIProcessing = () => {
        setProcessing(true);
        fetch('http://localhost:5000/api/process-leads', { method: 'POST' })
            .then(res => res.json())
            .then(data => {
                setLeads(data);
                setProcessing(false);
            });
    };

    const generateEmail = (lead: Lead) => {
        if (!lead.matchedUseCase) {
            alert("Please run AI Processing first to match use cases.");
            return;
        }
        setSelectedLead(lead);
        setGeneratedEmail('');
    };

    const handleGenerate = () => {
        if (!selectedLead) return;
        setGenerating(true);
        fetch('http://localhost:5000/api/generate-email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ lead: selectedLead, tone: emailTone })
        })
            .then(res => res.json())
            .then(data => {
                setGeneratedEmail(data.emailContent);
                setGenerating(false);
            });
    };

    return (
        <div className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Lead Intelligence</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>AI-powered scoring and segmentation.</p>
                </div>
                <button className="btn btn-primary" onClick={runAIProcessing} disabled={processing}>
                    <Sparkles size={18} />
                    {processing ? 'Processing AI Models...' : 'Run AI Analysis'}
                </button>
            </div>

            <div className="glass-panel" style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg-primary)' }}>
                            <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Company</th>
                            <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Industry</th>
                            <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Contact</th>
                            <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>AI Score</th>
                            <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Matched Use Case</th>
                            <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Status</th>
                            <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {leads.map(lead => (
                            <tr key={lead.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '1.25rem 1.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div className="avatar" style={{ background: `hsl(${Math.random() * 360}, 70%, 50%)` }}>
                                            {lead.companyName.substring(0, 2).toUpperCase()}
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: '700' }}>{lead.companyName}</div>
                                            <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>{lead.companySize}</div>
                                        </div>
                                    </div>
                                </td>
                                <td style={{ padding: '1.25rem 1.5rem' }}>
                                    <span className={`tag ${lead.industry.replace(/\s/g, '')}`}>{lead.industry}</span>
                                </td>
                                <td style={{ padding: '1.25rem 1.5rem' }}>
                                    <div style={{ fontWeight: 500 }}>{lead.contactName}</div>
                                    <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>{lead.jobRole}</div>
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    {lead.score ? (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <div style={{
                                                width: '3rem', height: '0.4rem', background: '#e2e8f0', borderRadius: '4px', overflow: 'hidden'
                                            }}>
                                                <div style={{
                                                    width: `${lead.score}%`, height: '100%',
                                                    background: lead.score > 70 ? 'var(--success)' : 'var(--warning)'
                                                }} />
                                            </div>
                                            <span style={{ fontWeight: 600 }}>{lead.score}</span>
                                        </div>
                                    ) : <span style={{ opacity: 0.5 }}>Pending</span>}
                                </td>
                                <td style={{ padding: '1rem', maxWidth: '200px' }}>
                                    {lead.matchedUseCase ? (
                                        <span style={{ fontSize: '0.9rem' }}>{lead.matchedUseCase.title}</span>
                                    ) : <span style={{ opacity: 0.5 }}>-</span>}
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    <span className={`status-dot status-${lead.status.toLowerCase()}`}></span>
                                    {lead.status}
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    <button className="btn btn-secondary" style={{ padding: '0.4rem' }} onClick={() => generateEmail(lead)}>
                                        <Mail size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {selectedLead && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100
                }}>
                    <div className="glass-panel" style={{ width: '600px', padding: '2rem', background: '#1e293b' }}>
                        <h2 style={{ marginBottom: '1rem' }}>Generate Email for {selectedLead.companyName}</h2>
                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Tone</label>
                            <select value={emailTone} onChange={e => setEmailTone(e.target.value)} style={{ width: '100%' }}>
                                <option>Professional</option>
                                <option>Friendly</option>
                                <option>Persuasive</option>
                            </select>
                        </div>

                        <div style={{ marginBottom: '1rem' }}>
                            <button className="btn btn-primary" onClick={handleGenerate} disabled={generating}>
                                {generating ? 'GenAI Processing...' : 'Generate with AI'}
                            </button>
                        </div>

                        {generatedEmail && (
                            <div style={{ background: '#0f172a', padding: '1rem', borderRadius: '8px', whiteSpace: 'pre-wrap', border: '1px solid var(--border)' }}>
                                {generatedEmail}
                            </div>
                        )}

                        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                            <button className="btn btn-secondary" onClick={() => setSelectedLead(null)}>Close</button>
                            {generatedEmail && <button className="btn btn-primary">Send to Automation</button>}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
