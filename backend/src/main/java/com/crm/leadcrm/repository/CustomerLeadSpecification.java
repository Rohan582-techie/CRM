package com.crm.leadcrm.repository;

import com.crm.leadcrm.entity.CustomerLead;
import com.crm.leadcrm.enums.LeadStatus;
import com.crm.leadcrm.enums.Priority;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

/**
 * Builds dynamic JPA Specifications for the /api/leads/search endpoint.
 * All parameters are optional — null params are silently skipped.
 */
public class CustomerLeadSpecification {

    private CustomerLeadSpecification() {}

    public static Specification<CustomerLead> buildSearchSpec(
            Long userId,
            String q,
            Long leadTypeId,
            LeadStatus status,
            Priority priority,
            String city,
            LocalDate visitDateFrom,
            LocalDate visitDateTo,
            LocalDate followupDateFrom,
            LocalDate followupDateTo) {

        return (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            // Always scope by userId
            if (userId != null) {
                predicates.add(cb.equal(root.get("userId"), userId));
            }

            // Free-text search on customer_name or mobile
            if (q != null && !q.isBlank()) {
                String pattern = "%" + q.trim().toLowerCase() + "%";
                predicates.add(cb.or(
                        cb.like(cb.lower(root.get("customerName")), pattern),
                        cb.like(root.get("mobile"), "%" + q.trim() + "%")
                ));
            }

            if (leadTypeId != null) {
                predicates.add(cb.equal(root.get("leadType").get("id"), leadTypeId));
            }

            if (status != null) {
                predicates.add(cb.equal(root.get("status"), status));
            }

            if (priority != null) {
                predicates.add(cb.equal(root.get("priority"), priority));
            }

            if (city != null && !city.isBlank()) {
                predicates.add(cb.like(cb.lower(root.get("city")),
                        "%" + city.trim().toLowerCase() + "%"));
            }

            if (visitDateFrom != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("visitDate"), visitDateFrom));
            }
            if (visitDateTo != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("visitDate"), visitDateTo));
            }

            if (followupDateFrom != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("nextFollowupDate"), followupDateFrom));
            }
            if (followupDateTo != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("nextFollowupDate"), followupDateTo));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }
}