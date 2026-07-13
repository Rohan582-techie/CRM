package com.crm.leadcrm.service.impl;

import com.crm.leadcrm.dto.FollowUpCreateDto;
import com.crm.leadcrm.dto.FollowUpDto;
import com.crm.leadcrm.entity.CustomerLead;
import com.crm.leadcrm.entity.FollowUp;
import com.crm.leadcrm.exception.ResourceNotFoundException;
import com.crm.leadcrm.mapper.FollowUpMapper;
import com.crm.leadcrm.repository.CustomerLeadRepository;
import com.crm.leadcrm.repository.FollowUpRepository;
import com.crm.leadcrm.service.FollowUpService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class FollowUpServiceImpl implements FollowUpService {

    private final FollowUpRepository followUpRepository;
    private final CustomerLeadRepository leadRepository;

    @Override
    @Transactional(readOnly = true)
    public List<FollowUpDto> getByLeadId(Long userId, Long leadId) {
        // Verify lead ownership
        if (!leadRepository.existsByIdAndUserId(leadId, userId)) {
            throw new ResourceNotFoundException("Lead not found with id: " + leadId);
        }
        return followUpRepository.findByCustomerLeadIdAndUserId(leadId, userId)
                .stream()
                .map(FollowUpMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public FollowUpDto create(Long userId, Long leadId, FollowUpCreateDto dto) {
        // Verify lead ownership
        CustomerLead lead = leadRepository.findByIdAndUserId(leadId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Lead not found with id: " + leadId));

        FollowUp followUp = FollowUpMapper.toEntity(dto, lead);
        followUp = followUpRepository.save(followUp);

        // Update parent lead's next_followup_date and status to reflect the new follow-up
        if (dto.getNextFollowupDate() != null) {
            lead.setNextFollowupDate(dto.getNextFollowupDate());
        }
        lead.setStatus(dto.getStatusAtTime());
        leadRepository.save(lead);

        return FollowUpMapper.toDto(followUp);
    }
}