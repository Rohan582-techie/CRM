package com.crm.leadcrm.service.impl;

import com.crm.leadcrm.dto.LeadTypeDto;
import com.crm.leadcrm.entity.LeadType;
import com.crm.leadcrm.exception.ConflictException;
import com.crm.leadcrm.exception.ResourceNotFoundException;
import com.crm.leadcrm.mapper.LeadTypeMapper;
import com.crm.leadcrm.repository.CustomerLeadRepository;
import com.crm.leadcrm.repository.LeadTypeRepository;
import com.crm.leadcrm.service.LeadTypeService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class LeadTypeServiceImpl implements LeadTypeService {

    private final LeadTypeRepository leadTypeRepository;
    private final CustomerLeadRepository customerLeadRepository;

    @Override
    @Transactional(readOnly = true)
    public List<LeadTypeDto> getAll() {
        return leadTypeRepository.findAll().stream()
                .map(LeadTypeMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<LeadTypeDto> getActive() {
        return leadTypeRepository.findByIsActiveTrue().stream()
                .map(LeadTypeMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public LeadTypeDto getById(Long id) {
        LeadType entity = leadTypeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead type not found with id: " + id));
        return LeadTypeMapper.toDto(entity);
    }

    @Override
    public LeadTypeDto create(LeadTypeDto dto) {
        if (leadTypeRepository.existsByName(dto.getName())) {
            throw new ConflictException("A lead type with name '" + dto.getName() + "' already exists");
        }
        LeadType entity = LeadTypeMapper.toEntity(dto);
        entity = leadTypeRepository.save(entity);
        return LeadTypeMapper.toDto(entity);
    }

    @Override
    public LeadTypeDto update(Long id, LeadTypeDto dto) {
        LeadType entity = leadTypeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead type not found with id: " + id));

        if (leadTypeRepository.existsByNameAndIdNot(dto.getName(), id)) {
            throw new ConflictException("A lead type with name '" + dto.getName() + "' already exists");
        }

        LeadTypeMapper.updateEntity(entity, dto);
        entity = leadTypeRepository.save(entity);
        return LeadTypeMapper.toDto(entity);
    }

    @Override
    public void delete(Long id) {
        LeadType entity = leadTypeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead type not found with id: " + id));

        long inUseCount = customerLeadRepository.countByLeadTypeId(id);
        if (inUseCount > 0) {
            throw new ConflictException(
                    "Cannot delete lead type '" + entity.getName() +
                    "' — it is currently used by " + inUseCount + " lead(s)");
        }

        leadTypeRepository.delete(entity);
    }
}
