package com.crm.leadcrm.controller;

import com.crm.leadcrm.dto.CustomerLeadCreateDto;
import com.crm.leadcrm.dto.CustomerLeadDto;
import com.crm.leadcrm.dto.PageResponse;
import com.crm.leadcrm.enums.LeadStatus;
import com.crm.leadcrm.enums.Priority;
import com.crm.leadcrm.service.CustomerLeadService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/leads")
@RequiredArgsConstructor
@Tag(name = "Customer Leads", description = "CRUD and search for customer leads (scoped to authenticated user)")
public class CustomerLeadController {

    private final CustomerLeadService leadService;

    @GetMapping
    @Operation(summary = "List all leads (paginated) for current user")
    public ResponseEntity<PageResponse<CustomerLeadDto>> getAll(
            @RequestHeader("X-User-Id") Long userId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "createdDate") String sort,
            @RequestParam(defaultValue = "desc") String direction) {
        Sort sortObj = direction.equalsIgnoreCase("asc")
                ? Sort.by(sort).ascending()
                : Sort.by(sort).descending();
        Pageable pageable = PageRequest.of(page, size, sortObj);
        return ResponseEntity.ok(leadService.getAll(userId, pageable));
    }

    @GetMapping("/search")
    @Operation(summary = "Search/filter leads with optional criteria")
    public ResponseEntity<PageResponse<CustomerLeadDto>> search(
            @RequestHeader("X-User-Id") Long userId,
            @RequestParam(required = false) String q,
            @RequestParam(required = false) Long leadTypeId,
            @RequestParam(required = false) LeadStatus status,
            @RequestParam(required = false) Priority priority,
            @RequestParam(required = false) String city,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate visitDateFrom,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate visitDateTo,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate followupDateFrom,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate followupDateTo,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "createdDate") String sort,
            @RequestParam(defaultValue = "desc") String direction) {
        Sort sortObj = direction.equalsIgnoreCase("asc")
                ? Sort.by(sort).ascending()
                : Sort.by(sort).descending();
        Pageable pageable = PageRequest.of(page, size, sortObj);
        return ResponseEntity.ok(leadService.search(userId, q, leadTypeId, status, priority, city,
                visitDateFrom, visitDateTo, followupDateFrom, followupDateTo, pageable));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get lead by ID (must belong to current user)")
    public ResponseEntity<CustomerLeadDto> getById(
            @RequestHeader("X-User-Id") Long userId,
            @PathVariable Long id) {
        return ResponseEntity.ok(leadService.getById(userId, id));
    }

    @PostMapping
    @Operation(summary = "Create a new lead for current user")
    public ResponseEntity<CustomerLeadDto> create(
            @RequestHeader("X-User-Id") Long userId,
            @Valid @RequestBody CustomerLeadCreateDto dto) {
        CustomerLeadDto created = leadService.create(userId, dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update a lead (must belong to current user)")
    public ResponseEntity<CustomerLeadDto> update(
            @RequestHeader("X-User-Id") Long userId,
            @PathVariable Long id,
            @Valid @RequestBody CustomerLeadCreateDto dto) {
        return ResponseEntity.ok(leadService.update(userId, id, dto));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a lead (must belong to current user)")
    public ResponseEntity<Void> delete(
            @RequestHeader("X-User-Id") Long userId,
            @PathVariable Long id) {
        leadService.delete(userId, id);
        return ResponseEntity.noContent().build();
    }
}