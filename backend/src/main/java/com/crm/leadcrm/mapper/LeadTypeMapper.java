package com.crm.leadcrm.mapper;

import com.crm.leadcrm.dto.LeadTypeDto;
import com.crm.leadcrm.entity.LeadType;

/**
 * Manual mapper for LeadType ↔ LeadTypeDto conversions.
 */
public class LeadTypeMapper {

    private LeadTypeMapper() {}

    public static LeadTypeDto toDto(LeadType entity) {
        if (entity == null) return null;
        return LeadTypeDto.builder()
                .id(entity.getId())
                .name(entity.getName())
                .description(entity.getDescription())
                .isActive(entity.getIsActive())
                .createdDate(entity.getCreatedDate())
                .updatedDate(entity.getUpdatedDate())
                .build();
    }

    public static LeadType toEntity(LeadTypeDto dto) {
        if (dto == null) return null;
        return LeadType.builder()
                .id(dto.getId())
                .name(dto.getName())
                .description(dto.getDescription())
                .isActive(dto.getIsActive() != null ? dto.getIsActive() : true)
                .build();
    }

    public static void updateEntity(LeadType entity, LeadTypeDto dto) {
        entity.setName(dto.getName());
        entity.setDescription(dto.getDescription());
        if (dto.getIsActive() != null) {
            entity.setIsActive(dto.getIsActive());
        }
    }
}
