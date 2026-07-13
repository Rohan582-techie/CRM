package com.crm.leadcrm.repository;

import com.crm.leadcrm.entity.FollowUp;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface FollowUpRepository extends JpaRepository<FollowUp, Long> {

    /**
     * Find follow-ups for a lead, verifying the lead belongs to the user.
     */
    @Query("SELECT f FROM FollowUp f WHERE f.customerLead.id = :leadId AND f.customerLead.userId = :userId ORDER BY f.createdDate DESC")
    List<FollowUp> findByCustomerLeadIdAndUserId(@Param("leadId") Long leadId, @Param("userId") Long userId);

    /**
     * Find follow-up by ID and userId (through parent lead) for ownership verification.
     */
    @Query("SELECT f FROM FollowUp f WHERE f.id = :id AND f.customerLead.userId = :userId")
    Optional<FollowUp> findByIdAndUserId(@Param("id") Long id, @Param("userId") Long userId);
}