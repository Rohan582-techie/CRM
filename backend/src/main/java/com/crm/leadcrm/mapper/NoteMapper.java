package com.crm.leadcrm.mapper;

import com.crm.leadcrm.dto.NoteCreateDto;
import com.crm.leadcrm.dto.NoteDto;
import com.crm.leadcrm.entity.CustomerLead;
import com.crm.leadcrm.entity.Note;

public class NoteMapper {

    private NoteMapper() {}

    public static NoteDto toDto(Note entity) {
        if (entity == null) return null;
        return NoteDto.builder()
                .id(entity.getId())
                .customerLeadId(entity.getCustomerLead() != null ? entity.getCustomerLead().getId() : null)
                .noteText(entity.getNoteText())
                .createdBy(entity.getCreatedBy())
                .createdDate(entity.getCreatedDate())
                .build();
    }

    public static Note toEntity(NoteCreateDto dto, CustomerLead lead) {
        if (dto == null) return null;
        return Note.builder()
                .customerLead(lead)
                .noteText(dto.getNoteText())
                .createdBy(dto.getCreatedBy())
                .build();
    }
}
