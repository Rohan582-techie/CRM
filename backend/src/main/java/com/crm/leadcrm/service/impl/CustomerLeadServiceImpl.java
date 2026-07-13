package com.crm.leadcrm.service.impl;

import com.crm.leadcrm.dto.CustomerLeadCreateDto;
import com.crm.leadcrm.dto.CustomerLeadDto;
import com.crm.leadcrm.dto.PageResponse;
import com.crm.leadcrm.entity.CustomerLead;
import com.crm.leadcrm.entity.LeadType;
import com.crm.leadcrm.enums.LeadStatus;
import com.crm.leadcrm.enums.Priority;
import com.crm.leadcrm.exception.ResourceNotFoundException;
import com.crm.leadcrm.mapper.CustomerLeadMapper;
import com.crm.leadcrm.repository.CustomerLeadRepository;
import com.crm.leadcrm.repository.CustomerLeadSpecification;
import com.crm.leadcrm.repository.LeadTypeRepository;
import com.crm.leadcrm.service.CustomerLeadService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class CustomerLeadServiceImpl implements CustomerLeadService {

    private final CustomerLeadRepository leadRepository;
    private final LeadTypeRepository leadTypeRepository;

    @Override
    @Transactional(readOnly = true)
    public PageResponse<CustomerLeadDto> getAll(Long userId, Pageable pageable) {
        Page<CustomerLead> page = leadRepository.findAll(
                (root, query, cb) -> cb.equal(root.get("userId"), userId),
                pageable);
        return toPageResponse(page);
    }

    @Override
    @Transactional(readOnly = true)
    public CustomerLeadDto getById(Long userId, Long id) {
        CustomerLead entity = leadRepository.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Lead not found with id: " + id));
        return CustomerLeadMapper.toDto(entity);
    }

    @Override
    public CustomerLeadDto create(Long userId, CustomerLeadCreateDto dto) {
        LeadType leadType = resolveLeadType(dto.getLeadTypeId());
        CustomerLead entity = CustomerLeadMapper.toEntity(dto, leadType);
        entity.setUserId(userId);
        entity = leadRepository.save(entity);
        return CustomerLeadMapper.toDto(entity);
    }

    @Override
    public CustomerLeadDto update(Long userId, Long id, CustomerLeadCreateDto dto) {
        CustomerLead entity = leadRepository.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Lead not found with id: " + id));
        LeadType leadType = resolveLeadType(dto.getLeadTypeId());
        CustomerLeadMapper.updateEntity(entity, dto, leadType);
        entity = leadRepository.save(entity);
        return CustomerLeadMapper.toDto(entity);
    }

    @Override
    public void delete(Long userId, Long id) {
        CustomerLead entity = leadRepository.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Lead not found with id: " + id));
        leadRepository.delete(entity);
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<CustomerLeadDto> search(Long userId, String q, Long leadTypeId, LeadStatus status,
                                                 Priority priority, String city,
                                                 LocalDate visitDateFrom, LocalDate visitDateTo,
                                                 LocalDate followupDateFrom, LocalDate followupDateTo,
                                                 Pageable pageable) {
        Page<CustomerLead> page = leadRepository.findAll(
                CustomerLeadSpecification.buildSearchSpec(
                        userId, q, leadTypeId, status, priority, city,
                        visitDateFrom, visitDateTo, followupDateFrom, followupDateTo),
                pageable);
        return toPageResponse(page);
    }

    private LeadType resolveLeadType(Long leadTypeId) {
        return leadTypeRepository.findById(leadTypeId)
                .orElseThrow(() -> new ResourceNotFoundException("Lead type not found with id: " + leadTypeId));
    }

    private PageResponse<CustomerLeadDto> toPageResponse(Page<CustomerLead> page) {
        return PageResponse.<CustomerLeadDto>builder()
                .content(page.getContent().stream()
                        .map(CustomerLeadMapper::toDto)
                        .collect(Collectors.toList()))
                .totalElements(page.getTotalElements())
                .totalPages(page.getTotalPages())
                .pageNumber(page.getNumber())
                .pageSize(page.getSize())
                .build();
    }
}