package com.crm.leadcrm.enums;

/**
 * Lead status values — must match the CHECK constraint on
 * customer_lead.status in the MySQL schema exactly.
 */
public enum LeadStatus {
    NEW,
    CONTACTED,
    INTERESTED,
    FOLLOW_UP,
    VISIT_SCHEDULED,
    NEGOTIATION,
    CLOSED_WON,
    CLOSED_LOST,
    NOT_INTERESTED
}
