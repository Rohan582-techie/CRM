package com.crm.leadcrm.controller;

import com.crm.leadcrm.dto.CustomerLeadDto;
import com.crm.leadcrm.service.ReminderService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/reminders")
@RequiredArgsConstructor
@Tag(name = "Reminders", description = "Today's and overdue follow-up reminders")
public class ReminderController {

    private final ReminderService reminderService;

    @GetMapping("/today")
    @Operation(summary = "Get today's follow-ups for current user")
    public ResponseEntity<List<CustomerLeadDto>> getTodaysFollowups(
            @Parameter(hidden = true) @RequestHeader("X-User-Id") Long userId) {
        return ResponseEntity.ok(reminderService.getTodaysFollowups(userId));
    }

    @GetMapping("/overdue")
    @Operation(summary = "Get overdue follow-ups for current user")
    public ResponseEntity<List<CustomerLeadDto>> getOverdueFollowups(
            @Parameter(hidden = true) @RequestHeader("X-User-Id") Long userId) {
        return ResponseEntity.ok(reminderService.getOverdueFollowups(userId));
    }
}