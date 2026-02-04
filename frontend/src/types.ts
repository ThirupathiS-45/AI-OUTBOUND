
export interface Lead {
    id: string;
    companyName: string;
    industry: string;
    contactName: string;
    contactEmail: string;
    companySize: string;
    jobRole: string;
    status: string;
    region: string;
    score?: number;
    matchedUseCase?: {
        title: string;
        description: string;
        painPoints: string[];
    };
}

export interface DashboardStats {
    totalLeads: number;
    statusCounts: Record<string, number>;
    activeCampaigns: number;
    emailStats: {
        openRate: string;
        replyRate: string;
    };
}
