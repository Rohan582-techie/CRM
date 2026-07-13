package com.crm.leadcrm.dto;

import lombok.*;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NoteDto {
    private Long id;
    private Long customerLeadId;
    private String noteText;
    private String createdBy;
    private LocalDateTime createdDate;
}
