package com.crm.leadcrm.mapper;

import com.crm.leadcrm.dto.FollowUpCreateDto;
import com.crm.leadcrm.dto.FollowUpDto;
import com.crm.leadcrm.entity.CustomerLead;
import com.crm.leadcrm.entity.FollowUp;

public class FollowUpMapper {

    private FollowUpMapper() {}

    public static FollowUpDto toDto(FollowUp entity) {
        if (entity == null) return null;
        return FollowUpDto.builder()
                .id(entity.getId())
                .customerLeadId(entity.getCustomerLead() != null ? entity.getCustomerLead().getId() : null)
                .followUpDate(entity.getFollowUpDate())
                .notes(entity.getNotes())
                .nextFollowupDate(entity.getNextFollowupDate())
                .statusAtTime(entity.getStatusAtTime())
                .createdBy(entity.getCreatedBy())
                .createdDate(entity.getCreatedDate())
                .build();
    }

    public static FollowUp toEntity(FollowUpCreateDto dto, CustomerLead lead) {
        if (dto == null) return null;
        return FollowUp.builder()
                .customerLead(lead)
                .followUpDate(dto.getFollowUpDate())
                .notes(dto.getNotes())
                .nextFollowupDate(dto.getNextFollowupDate())
                .statusAtTime(dto.getStatusAtTime())
                .createdBy(dto.getCreatedBy())
                .build();
    }
}
