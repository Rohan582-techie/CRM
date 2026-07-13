export interface StatusCount {
  status: string;
  count: number;
}

export interface MonthlyCount {
  month: string;
  count: number;
}

export interface UpcomingFollowUp {
  leadId: number;
  customerName: string;
  nextFollowupDate: string;
  assignedExecutive: string;
  status: string;
  priority: string;
}

export interface DashboardSummary {
  totalLeads: number;
  todaysFollowups: number;
  overdueFollowups: number;
  hotLeads: number;
  warmLeads: number;
  coldLeads: number;
  closedWon: number;
  closedLost: number;
  newLeadsThisMonth: number;
  winRate: number;
  leadsByStatus: StatusCount[];
  leadsOverTime: MonthlyCount[];
  upcomingFollowUps: UpcomingFollowUp[];
}
