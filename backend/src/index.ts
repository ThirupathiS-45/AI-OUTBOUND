
import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

// Data Paths
const leadsPath = path.join(__dirname, 'data/leads.json');
const kbPath = path.join(__dirname, 'data/knowledge_base.json');

// Mock Data Load
const getLeads = () => {
    if (fs.existsSync(leadsPath)) {
        return JSON.parse(fs.readFileSync(leadsPath, 'utf-8'));
    }
    return [];
};
const getKB = () => {
    if (fs.existsSync(kbPath)) {
        return JSON.parse(fs.readFileSync(kbPath, 'utf-8'));
    }
    return {};
};

// API Routes

// 1. Get All Leads
app.get('/api/leads', (req, res) => {
    try {
        const leads = getLeads();
        res.json(leads);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch leads' });
    }
});

// 2. Dashboard Stats
app.get('/api/dashboard-stats', (req, res) => {
    try {
        const leads = getLeads();
        const totalLeads = leads.length;

        const statusCounts = leads.reduce((acc: any, lead: any) => {
            acc[lead.status] = (acc[lead.status] || 0) + 1;
            return acc;
        }, {});

        res.json({
            totalLeads,
            statusCounts,
            activeCampaigns: 2, // Mock
            emailStats: {
                openRate: '24%',
                replyRate: '8%'
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server Error' });
    }
});

// 3. Process Leads (AI Intelligence Layer)
app.post('/api/process-leads', (req, res) => {
    try {
        const leads = getLeads();
        const kb = getKB();

        const processedLeads = leads.map((lead: any) => {
            // AI Logic: Scoring
            let score = 50;
            if (lead.companySize === 'Enterprise') score += 20;
            else if (lead.companySize === 'SMB') score += 10;

            if (lead.jobRole === 'CTO' || lead.jobRole === 'IT Manager') score += 20;
            if (lead.industry === 'IT') score += 10;

            score = Math.min(99, score + Math.floor(Math.random() * 10));

            // AI Logic: Use Case Mapping
            const useCases = kb[lead.industry] || [];
            const matchedUseCase = useCases.length > 0 ? useCases[0] : null;

            return {
                ...lead,
                score,
                matchedUseCase
            };
        });

        res.json(processedLeads);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Processing Error' });
    }
});

// 4. Generate Email (GenAI Content Layer)
app.post('/api/generate-email', (req, res) => {
    try {
        const { lead, tone } = req.body;

        if (!lead || !lead.matchedUseCase) {
            return res.status(400).json({ error: 'Lead with matched use case required' });
        }

        const useCase = lead.matchedUseCase;
        let content = '';

        if (tone === 'Persuasive') {
            content = `Subject: Scaling ${lead.companyName} with ${useCase.title}\n\nHi ${lead.contactName},\n\nI noticed ${lead.companyName} might be facing challenges with ${useCase.painPoints.map((p: string) => p.toLowerCase()).join(', ')}. Our solution, ${useCase.title}, helps companies like yours ${useCase.description.toLowerCase()}.\n\nWould you be open to a quick chat?`;
        } else if (tone === 'Friendly') {
            content = `Subject: Quick question for ${lead.companyName}\n\nHi ${lead.contactName},\n\nHope you're having a great week! I was reading about ${lead.companyName} and thought our ${useCase.title} could be interesting for you, especially regarding ${useCase.painPoints[0]}.\n\nLet's connect!`;
        } else {
            content = `Subject: Proposal: ${useCase.title} for ${lead.companyName}\n\nDear ${lead.contactName},\n\nWe specialize in helping ${lead.industry} companies address ${useCase.painPoints.join(' and ')}. Our ${useCase.title} is designed to ${useCase.description}.\n\nI would appreciate the opportunity to discuss this further.\n\nBest regards,\nAntigravity Sales AI`;
        }

        res.json({ emailContent: content });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Generation Error' });
    }
});

// 5. Send Email Mock
app.post('/api/send-email', (req, res) => {
    res.json({ success: true, message: "Email queued for delivery!" });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
