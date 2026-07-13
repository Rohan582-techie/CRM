package com.crm.leadcrm.service.impl;

import com.crm.leadcrm.dto.DashboardSummaryDto;
import com.crm.leadcrm.entity.CustomerLead;
import com.crm.leadcrm.enums.LeadStatus;
import com.crm.leadcrm.enums.Priority;
import com.crm.leadcrm.repository.CustomerLeadRepository;
import com.crm.leadcrm.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.YearMonth;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DashboardServiceImpl implements DashboardService {

    private final CustomerLeadRepository leadRepository;

    @Override
    public DashboardSummaryDto getSummary(Long userId) {
        LocalDate today = LocalDate.now();
        LocalDateTime startOfMonth = YearMonth.now().atDay(1).atStartOfDay();
        LocalDate twelveMonthsAgo = today.minusMonths(12);

        long totalLeads = leadRepository.countByUserId(userId);
        long todaysFollowups = leadRepository.countByNextFollowupDateAndUserId(today, userId);
        long overdueFollowups = leadRepository.countByNextFollowupDateBeforeAndUserId(today, userId);
        long hotLeads = leadRepository.countByPriorityAndUserId(Priority.HOT, userId);
        long warmLeads = leadRepository.countByPriorityAndUserId(Priority.WARM, userId);
        long coldLeads = leadRepository.countByPriorityAndUserId(Priority.COLD, userId);
        long closedWon = leadRepository.countByStatusAndUserId(LeadStatus.CLOSED_WON, userId);
        long closedLost = leadRepository.countByStatusAndUserId(LeadStatus.CLOSED_LOST, userId);
        long newLeadsThisMonth = leadRepository.countNewLeadsThisMonth(userId, startOfMonth);

        double winRate = (closedWon + closedLost) > 0
                ? Math.round((double) closedWon / (closedWon + closedLost) * 10000.0) / 100.0
                : 0.0;

        // Leads by status — for donut/bar chart
        List<DashboardSummaryDto.StatusCount> leadsByStatus = leadRepository.countGroupedByStatus(userId)
                .stream()
                .map(row -> DashboardSummaryDto.StatusCount.builder()
                        .status(row[0].toString())
                        .count(((Number) row[1]).longValue())
                        .build())
                .collect(Collectors.toList());

        // Leads over time — last 12 months
        List<DashboardSummaryDto.MonthlyCount> leadsOverTime = leadRepository
                .countLeadsByMonth(userId, twelveMonthsAgo)
                .stream()
                .map(row -> DashboardSummaryDto.MonthlyCount.builder()
                        .month((String) row[0])
                        .count(((Number) row[1]).longValue())
                        .build())
                .collect(Collectors.toList());

        // Upcoming follow-ups (today + next 7 days)
        List<CustomerLead> upcoming = leadRepository
                .findByUserIdAndNextFollowupDateBetweenOrderByNextFollowupDateAsc(userId, today, today.plusDays(7));
        List<DashboardSummaryDto.UpcomingFollowUp> upcomingFollowUps = upcoming.stream()
                .map(cl -> DashboardSummaryDto.UpcomingFollowUp.builder()
                        .leadId(cl.getId())
                        .customerName(cl.getCustomerName())
                        .nextFollowupDate(cl.getNextFollowupDate() != null
                                ? cl.getNextFollowupDate().toString() : null)
                        .assignedExecutive(cl.getAssignedExecutive())
                        .status(cl.getStatus().name())
                        .priority(cl.getPriority().name())
                        .build())
                .collect(Collectors.toList());

        return DashboardSummaryDto.builder()
                .totalLeads(totalLeads)
                .todaysFollowups(todaysFollowups)
                .overdueFollowups(overdueFollowups)
                .hotLeads(hotLeads)
                .warmLeads(warmLeads)
                .coldLeads(coldLeads)
                .closedWon(closedWon)
                .closedLost(closedLost)
                .newLeadsThisMonth(newLeadsThisMonth)
                .winRate(winRate)
                .leadsByStatus(leadsByStatus)
                .leadsOverTime(leadsOverTime)
                .upcomingFollowUps(upcomingFollowUps)
                .build();
    }
}