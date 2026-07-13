package com.crm.leadcrm.controller;

import com.crm.leadcrm.dto.LeadTypeDto;
import com.crm.leadcrm.service.LeadTypeService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/lead-types")
@RequiredArgsConstructor
@Tag(name = "Lead Types", description = "CRUD for lead type categories")
public class LeadTypeController {

    private final LeadTypeService leadTypeService;

    @GetMapping
    @Operation(summary = "List all lead types")
    public ResponseEntity<List<LeadTypeDto>> getAll() {
        return ResponseEntity.ok(leadTypeService.getAll());
    }

    @GetMapping("/active")
    @Operation(summary = "List active lead types only")
    public ResponseEntity<List<LeadTypeDto>> getActive() {
        return ResponseEntity.ok(leadTypeService.getActive());
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get lead type by ID")
    public ResponseEntity<LeadTypeDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(leadTypeService.getById(id));
    }

    @PostMapping
    @Operation(summary = "Create a new lead type")
    public ResponseEntity<LeadTypeDto> create(@Valid @RequestBody LeadTypeDto dto) {
        LeadTypeDto created = leadTypeService.create(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update a lead type")
    public ResponseEntity<LeadTypeDto> update(@PathVariable Long id,
                                               @Valid @RequestBody LeadTypeDto dto) {
        return ResponseEntity.ok(leadTypeService.update(id, dto));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a lead type (fails if in use)")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        leadTypeService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
