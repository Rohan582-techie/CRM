package com.crm.leadcrm.service;

import com.crm.leadcrm.dto.DashboardSummaryDto;

public interface DashboardService {
    DashboardSummaryDto getSummary(Long userId);
}