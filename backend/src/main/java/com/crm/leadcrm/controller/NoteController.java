package com.crm.leadcrm.controller;

import com.crm.leadcrm.dto.NoteCreateDto;
import com.crm.leadcrm.dto.NoteDto;
import com.crm.leadcrm.service.NoteService;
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
@RequestMapping("/api/leads/{leadId}/notes")
@RequiredArgsConstructor
@Tag(name = "Notes", description = "Free-form notes per lead")
public class NoteController {

    private final NoteService noteService;

    @GetMapping
    @Operation(summary = "Get notes for a lead (newest first)")
    public ResponseEntity<List<NoteDto>> getByLeadId(
            @Parameter(hidden = true) @RequestHeader("X-User-Id") Long userId,
            @PathVariable Long leadId) {
        return ResponseEntity.ok(noteService.getByLeadId(userId, leadId));
    }

    @PostMapping
    @Operation(summary = "Add a note to a lead")
    public ResponseEntity<NoteDto> create(
            @Parameter(hidden = true) @RequestHeader("X-User-Id") Long userId,
            @PathVariable Long leadId,
            @Valid @RequestBody NoteCreateDto dto) {
        NoteDto created = noteService.create(userId, leadId, dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @DeleteMapping("/{noteId}")
    @Operation(summary = "Delete a note")
    public ResponseEntity<Void> delete(
            @Parameter(hidden = true) @RequestHeader("X-User-Id") Long userId,
            @PathVariable Long leadId,
            @PathVariable Long noteId) {
        noteService.delete(userId, leadId, noteId);
        return ResponseEntity.noContent().build();
    }
}