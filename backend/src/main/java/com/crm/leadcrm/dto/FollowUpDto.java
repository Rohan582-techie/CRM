package com.crm.leadcrm.dto;

import com.crm.leadcrm.enums.LeadStatus;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FollowUpDto {

    private Long id;
    private Long customerLeadId;
    private LocalDate followUpDate;
    private String notes;
    private LocalDate nextFollowupDate;
    private LeadStatus statusAtTime;
    private String createdBy;
    private LocalDateTime createdDate;
}
