package com.crm.leadcrm.service;

import com.crm.leadcrm.dto.CustomerLeadDto;
import java.util.List;

public interface ReminderService {
    List<CustomerLeadDto> getTodaysFollowups(Long userId);
    List<CustomerLeadDto> getOverdueFollowups(Long userId);
}