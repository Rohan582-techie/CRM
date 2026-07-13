package com.crm.leadcrm.controller;

import com.crm.leadcrm.dto.FollowUpCreateDto;
import com.crm.leadcrm.dto.FollowUpDto;
import com.crm.leadcrm.service.FollowUpService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leads/{leadId}/follow-ups")
@RequiredArgsConstructor
@Tag(name = "Follow-ups", description = "Follow-up history per lead")
public class FollowUpController {

    private final FollowUpService followUpService;

    @GetMapping
    @Operation(summary = "Get follow-up history for a lead (newest first)")
    public ResponseEntity<List<FollowUpDto>> getByLeadId(
            @Parameter(hidden = true) @RequestHeader("X-User-Id") Long userId,
            @PathVariable Long leadId) {
        return ResponseEntity.ok(followUpService.getByLeadId(userId, leadId));
    }

    @PostMapping
    @Operation(summary = "Add a follow-up entry to a lead")
    public ResponseEntity<FollowUpDto> create(
            @Parameter(hidden = true) @RequestHeader("X-User-Id") Long userId,
            @PathVariable Long leadId,
            @Valid @RequestBody FollowUpCreateDto dto) {
        FollowUpDto created = followUpService.create(userId, leadId, dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }
}