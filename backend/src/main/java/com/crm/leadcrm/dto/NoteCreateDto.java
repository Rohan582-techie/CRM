package com.crm.leadcrm.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NoteCreateDto {

    @NotBlank(message = "Note text is required")
    private String noteText;

    @Size(max = 100, message = "Created by must not exceed 100 characters")
    private String createdBy;
}
