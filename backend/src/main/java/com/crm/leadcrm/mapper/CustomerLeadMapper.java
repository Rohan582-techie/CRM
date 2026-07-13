package com.crm.leadcrm.mapper;

import com.crm.leadcrm.dto.CustomerLeadCreateDto;
import com.crm.leadcrm.dto.CustomerLeadDto;
import com.crm.leadcrm.entity.CustomerLead;
import com.crm.leadcrm.entity.LeadType;

/**
 * Manual mapper for CustomerLead ↔ DTO conversions.
 */
public class CustomerLeadMapper {

    private CustomerLeadMapper() {}

    public static CustomerLeadDto toDto(CustomerLead entity) {
        if (entity == null) return null;
        return CustomerLeadDto.builder()
                .id(entity.getId())
                .customerName(entity.getCustomerName())
                .mobile(entity.getMobile())
                .alternateNumber(entity.getAlternateNumber())
                .email(entity.getEmail())
                .leadTypeId(entity.getLeadType() != null ? entity.getLeadType().getId() : null)
                .leadTypeName(entity.getLeadType() != null ? entity.getLeadType().getName() : null)
                .city(entity.getCity())
                .address(entity.getAddress())
                .requirement(entity.getRequirement())
                .leadSource(entity.getLeadSource())
                .assignedExecutive(entity.getAssignedExecutive())
                .discussionDetails(entity.getDiscussionDetails())
                .visitDate(entity.getVisitDate())
                .nextFollowupDate(entity.getNextFollowupDate())
                .status(entity.getStatus())
                .priority(entity.getPriority())
                .createdDate(entity.getCreatedDate())
                .updatedDate(entity.getUpdatedDate())
                .build();
    }

    public static CustomerLead toEntity(CustomerLeadCreateDto dto, LeadType leadType) {
        if (dto == null) return null;
        return CustomerLead.builder()
                .customerName(dto.getCustomerName())
                .mobile(dto.getMobile())
                .alternateNumber(dto.getAlternateNumber())
                .email(dto.getEmail())
                .leadType(leadType)
                .city(dto.getCity())
                .address(dto.getAddress())
                .requirement(dto.getRequirement())
                .leadSource(dto.getLeadSource())
                .assignedExecutive(dto.getAssignedExecutive())
                .discussionDetails(dto.getDiscussionDetails())
                .visitDate(dto.getVisitDate())
                .nextFollowupDate(dto.getNextFollowupDate())
                .status(dto.getStatus())
                .priority(dto.getPriority())
                .build();
    }

    public static void updateEntity(CustomerLead entity, CustomerLeadCreateDto dto, LeadType leadType) {
        entity.setCustomerName(dto.getCustomerName());
        entity.setMobile(dto.getMobile());
        entity.setAlternateNumber(dto.getAlternateNumber());
        entity.setEmail(dto.getEmail());
        entity.setLeadType(leadType);
        entity.setCity(dto.getCity());
        entity.setAddress(dto.getAddress());
        entity.setRequirement(dto.getRequirement());
        entity.setLeadSource(dto.getLeadSource());
        entity.setAssignedExecutive(dto.getAssignedExecutive());
        entity.setDiscussionDetails(dto.getDiscussionDetails());
        entity.setVisitDate(dto.getVisitDate());
        entity.setNextFollowupDate(dto.getNextFollowupDate());
        entity.setStatus(dto.getStatus());
        entity.setPriority(dto.getPriority());
    }
}
