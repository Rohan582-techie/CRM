package com.crm.leadcrm.service;

import com.crm.leadcrm.dto.CustomerLeadCreateDto;
import com.crm.leadcrm.dto.CustomerLeadDto;
import com.crm.leadcrm.dto.PageResponse;
import com.crm.leadcrm.enums.LeadStatus;
import com.crm.leadcrm.enums.Priority;
import org.springframework.data.domain.Pageable;

import java.time.LocalDate;

public interface CustomerLeadService {
    PageResponse<CustomerLeadDto> getAll(Long userId, Pageable pageable);
    CustomerLeadDto getById(Long userId, Long id);
    CustomerLeadDto create(Long userId, CustomerLeadCreateDto dto);
    CustomerLeadDto update(Long userId, Long id, CustomerLeadCreateDto dto);
    void delete(Long userId, Long id);
    PageResponse<CustomerLeadDto> search(Long userId, String q, Long leadTypeId, LeadStatus status,
                                          Priority priority, String city,
                                          LocalDate visitDateFrom, LocalDate visitDateTo,
                                          LocalDate followupDateFrom, LocalDate followupDateTo,
                                          Pageable pageable);
}