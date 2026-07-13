package com.crm.leadcrm.service.impl;

import com.crm.leadcrm.dto.NoteCreateDto;
import com.crm.leadcrm.dto.NoteDto;
import com.crm.leadcrm.entity.CustomerLead;
import com.crm.leadcrm.entity.Note;
import com.crm.leadcrm.exception.ResourceNotFoundException;
import com.crm.leadcrm.mapper.NoteMapper;
import com.crm.leadcrm.repository.CustomerLeadRepository;
import com.crm.leadcrm.repository.NoteRepository;
import com.crm.leadcrm.service.NoteService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class NoteServiceImpl implements NoteService {

    private final NoteRepository noteRepository;
    private final CustomerLeadRepository leadRepository;

    @Override
    @Transactional(readOnly = true)
    public List<NoteDto> getByLeadId(Long userId, Long leadId) {
        // Verify lead ownership
        if (!leadRepository.existsByIdAndUserId(leadId, userId)) {
            throw new ResourceNotFoundException("Lead not found with id: " + leadId);
        }
        return noteRepository.findByCustomerLeadIdAndUserId(leadId, userId)
                .stream()
                .map(NoteMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public NoteDto create(Long userId, Long leadId, NoteCreateDto dto) {
        // Verify lead ownership
        CustomerLead lead = leadRepository.findByIdAndUserId(leadId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Lead not found with id: " + leadId));

        Note note = NoteMapper.toEntity(dto, lead);
        note = noteRepository.save(note);
        return NoteMapper.toDto(note);
    }

    @Override
    public void delete(Long userId, Long leadId, Long noteId) {
        // Verify lead ownership first
        if (!leadRepository.existsByIdAndUserId(leadId, userId)) {
            throw new ResourceNotFoundException("Lead not found with id: " + leadId);
        }
        Note note = noteRepository.findByIdAndUserId(noteId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Note not found with id: " + noteId));
        noteRepository.delete(note);
    }
}