package com.crm.leadcrm.service;

import com.crm.leadcrm.dto.FollowUpCreateDto;
import com.crm.leadcrm.dto.FollowUpDto;
import java.util.List;

public interface FollowUpService {
    List<FollowUpDto> getByLeadId(Long userId, Long leadId);
    FollowUpDto create(Long userId, Long leadId, FollowUpCreateDto dto);
}