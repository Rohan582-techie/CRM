package com.crm.leadcrm.service;

import com.crm.leadcrm.dto.NoteCreateDto;
import com.crm.leadcrm.dto.NoteDto;
import java.util.List;

public interface NoteService {
    List<NoteDto> getByLeadId(Long userId, Long leadId);
    NoteDto create(Long userId, Long leadId, NoteCreateDto dto);
    void delete(Long userId, Long leadId, Long noteId);
}