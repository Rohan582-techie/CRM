package com.crm.leadcrm.dto;

import com.crm.leadcrm.enums.LeadStatus;
import com.crm.leadcrm.enums.Priority;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * Read DTO for customer lead — includes the denormalized leadTypeName
 * so the frontend doesn't need a second lookup.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CustomerLeadDto {

    private Long id;
    private String customerName;
    private String mobile;
    private String alternateNumber;
    private String email;
    private Long leadTypeId;
    private String leadTypeName;
    private String city;
    private String address;
    private String requirement;
    private String leadSource;
    private String assignedExecutive;
    private String discussionDetails;
    private LocalDate visitDate;
    private LocalDate nextFollowupDate;
    private LeadStatus status;
    private Priority priority;
    private LocalDateTime createdDate;
    private LocalDateTime updatedDate;
}
