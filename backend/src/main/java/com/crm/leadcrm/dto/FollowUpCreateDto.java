package com.crm.leadcrm.dto;

import com.crm.leadcrm.enums.LeadStatus;
import jakarta.validation.constraints.*;
import lombok.*;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FollowUpCreateDto {

    @NotNull(message = "Follow-up date is required")
    private LocalDate followUpDate;

    private String notes;

    private LocalDate nextFollowupDate;

    @NotNull(message = "Status is required")
    private LeadStatus statusAtTime;

    @Size(max = 100, message = "Created by must not exceed 100 characters")
    private String createdBy;
}
