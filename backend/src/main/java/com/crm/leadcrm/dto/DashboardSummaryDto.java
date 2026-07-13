package com.crm.leadcrm.dto;

import lombok.*;
import java.util.List;

/**
 * Aggregated dashboard payload — one API call returns all KPIs + chart data.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardSummaryDto {

    // KPI counts
    private long totalLeads;
    private long todaysFollowups;
    private long overdueFollowups;
    private long hotLeads;
    private long warmLeads;
    private long coldLeads;
    private long closedWon;
    private long closedLost;
    private long newLeadsThisMonth;
    private double winRate; // closedWon / (closedWon + closedLost) * 100

    // Chart data: leads by status
    private List<StatusCount> leadsByStatus;

    // Chart data: leads created over time (last 12 months)
    private List<MonthlyCount> leadsOverTime;

    // Upcoming follow-ups for the calendar widget
    private List<UpcomingFollowUp> upcomingFollowUps;

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class StatusCount {
        private String status;
        private long count;
    }

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class MonthlyCount {
        private String month;  // e.g. "2026-01"
        private long count;
    }

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class UpcomingFollowUp {
        private Long leadId;
        private String customerName;
        private String nextFollowupDate;
        private String assignedExecutive;
        private String status;
        private String priority;
    }
}
