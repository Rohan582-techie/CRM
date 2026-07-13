package com.crm.leadcrm.entity;

import com.crm.leadcrm.enums.LeadStatus;
import com.crm.leadcrm.enums.Priority;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * Maps to the 'customer_lead' table.
 * Core entity — all lead information, status, priority, and follow-up tracking.
 */
@Entity
@Table(name = "customer_lead")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CustomerLead {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "customer_name", nullable = false, length = 150)
    private String customerName;

    @Column(name = "mobile", nullable = false, length = 10)
    private String mobile;

    @Column(name = "alternate_number", length = 10)
    private String alternateNumber;

    @Column(name = "email", length = 150)
    private String email;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "lead_type_id", nullable = false)
    private LeadType leadType;

    @Column(name = "city", length = 100)
    private String city;

    @Column(name = "address", length = 500)
    private String address;

    @Column(name = "requirement", length = 1000)
    private String requirement;

    @Column(name = "lead_source", length = 100)
    private String leadSource;

    @Column(name = "assigned_executive", length = 100)
    private String assignedExecutive;

    @Column(name = "discussion_details", columnDefinition = "TEXT")
    private String discussionDetails;

    @Column(name = "visit_date")
    private LocalDate visitDate;

    @Column(name = "next_followup_date")
    private LocalDate nextFollowupDate;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 30)
    private LeadStatus status;

    @Enumerated(EnumType.STRING)
    @Column(name = "priority", nullable = false, length = 30)
    private Priority priority;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "created_date", nullable = false, updatable = false)
    private LocalDateTime createdDate;

    @Column(name = "updated_date", nullable = false)
    private LocalDateTime updatedDate;

    @PrePersist
    protected void onCreate() {
        LocalDateTime now = LocalDateTime.now();
        if (createdDate == null) createdDate = now;
        if (updatedDate == null) updatedDate = now;
        if (status == null) status = LeadStatus.NEW;
        if (priority == null) priority = Priority.WARM;
    }

    @PreUpdate
    protected void onUpdate() {
        updatedDate = LocalDateTime.now();
    }
}
