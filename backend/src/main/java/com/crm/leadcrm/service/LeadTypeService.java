package com.crm.leadcrm.service;

import com.crm.leadcrm.dto.LeadTypeDto;
import java.util.List;

public interface LeadTypeService {
    List<LeadTypeDto> getAll();
    List<LeadTypeDto> getActive();
    LeadTypeDto getById(Long id);
    LeadTypeDto create(LeadTypeDto dto);
    LeadTypeDto update(Long id, LeadTypeDto dto);
    void delete(Long id);
}
