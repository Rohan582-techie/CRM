package com.crm.leadcrm.repository;

import com.crm.leadcrm.entity.Note;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface NoteRepository extends JpaRepository<Note, Long> {

    /**
     * Find notes for a lead, verifying the lead belongs to the user.
     */
    @Query("SELECT n FROM Note n WHERE n.customerLead.id = :leadId AND n.customerLead.userId = :userId ORDER BY n.createdDate DESC")
    List<Note> findByCustomerLeadIdAndUserId(@Param("leadId") Long leadId, @Param("userId") Long userId);

    /**
     * Find note by ID and userId (through parent lead) for ownership verification.
     */
    @Query("SELECT n FROM Note n WHERE n.id = :id AND n.customerLead.userId = :userId")
    Optional<Note> findByIdAndUserId(@Param("id") Long id, @Param("userId") Long userId);
}