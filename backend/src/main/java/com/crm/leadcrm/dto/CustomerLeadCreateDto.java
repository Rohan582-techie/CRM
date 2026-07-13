package com.crm.leadcrm.dto;

import com.crm.leadcrm.enums.LeadStatus;
import com.crm.leadcrm.enums.Priority;
import jakarta.validation.constraints.*;
import lombok.*;
import java.time.LocalDate;

/**
 * Create / Update request DTO for customer leads.
 * Does not include id, createdDate, updatedDate, leadTypeName (those are read-only).
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CustomerLeadCreateDto {

    @NotBlank(message = "Customer name is required")
    @Size(min = 2, max = 150, message = "Customer name must be between 2 and 150 characters")
    private String customerName;

    @NotBlank(message = "Mobile number is required")
    @Pattern(regexp = "^[0-9]{10}$", message = "Mobile must be exactly 10 digits")
    private String mobile;

    @Pattern(regexp = "^$|^[0-9]{10}$", message = "Alternate number must be exactly 10 digits")
    private String alternateNumber;

    @Email(message = "Invalid email format")
    @Size(max = 150, message = "Email must not exceed 150 characters")
    private String email;

    @NotNull(message = "Lead type is required")
    private Long leadTypeId;

    @Size(max = 100, message = "City must not exceed 100 characters")
    private String city;

    @Size(max = 500, message = "Address must not exceed 500 characters")
    private String address;

    @Size(max = 1000, message = "Requirement must not exceed 1000 characters")
    private String requirement;

    @Size(max = 100, message = "Lead source must not exceed 100 characters")
    private String leadSource;

    @Size(max = 100, message = "Assigned executive must not exceed 100 characters")
    private String assignedExecutive;

    private String discussionDetails;

    private LocalDate visitDate;

    private LocalDate nextFollowupDate;

    @NotNull(message = "Status is required")
    private LeadStatus status;

    @NotNull(message = "Priority is required")
    private Priority priority;
}
