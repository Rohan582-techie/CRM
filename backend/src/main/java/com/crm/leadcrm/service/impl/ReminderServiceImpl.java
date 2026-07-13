package com.crm.leadcrm.service.impl;

import com.crm.leadcrm.dto.CustomerLeadDto;
import com.crm.leadcrm.mapper.CustomerLeadMapper;
import com.crm.leadcrm.repository.CustomerLeadRepository;
import com.crm.leadcrm.service.ReminderService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ReminderServiceImpl implements ReminderService {

    private final CustomerLeadRepository leadRepository;

    @Override
    public List<CustomerLeadDto> getTodaysFollowups(Long userId) {
        return leadRepository
                .findByNextFollowupDateAndUserIdOrderByCustomerNameAsc(LocalDate.now(), userId)
                .stream()
                .map(CustomerLeadMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<CustomerLeadDto> getOverdueFollowups(Long userId) {
        return leadRepository
                .findOverdueFollowups(userId, LocalDate.now())
                .stream()
                .map(CustomerLeadMapper::toDto)
                .collect(Collectors.toList());
    }
}