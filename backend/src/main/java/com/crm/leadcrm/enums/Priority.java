package com.crm.leadcrm.enums;

/**
 * Lead priority values — must match the CHECK constraint on
 * customer_lead.priority in the MySQL schema exactly.
 */
public enum Priority {
    HOT,
    WARM,
    COLD,
    NOT_A_CUSTOMER
}
