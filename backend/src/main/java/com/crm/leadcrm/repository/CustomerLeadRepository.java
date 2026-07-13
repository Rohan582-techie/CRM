package com.crm.leadcrm.repository;

import com.crm.leadcrm.entity.CustomerLead;
import com.crm.leadcrm.enums.LeadStatus;
import com.crm.leadcrm.enums.Priority;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface CustomerLeadRepository extends JpaRepository<CustomerLead, Long>,
        JpaSpecificationExecutor<CustomerLead> {

    Page<CustomerLead> findAllByUserId(Long userId, Pageable pageable);

    Optional<CustomerLead> findByIdAndUserId(Long id, Long userId);

    boolean existsByIdAndUserId(Long id, Long userId);

    long countByUserId(Long userId);

    long countByStatusAndUserId(LeadStatus status, Long userId);

    long countByPriorityAndUserId(Priority priority, Long userId);

    long countByLeadTypeId(Long leadTypeId);

    long countByNextFollowupDateAndUserId(LocalDate date, Long userId);

    long countByNextFollowupDateBeforeAndUserId(LocalDate date, Long userId);

    long countByUserIdAndStatus(Long userId, LeadStatus status);

    long countByUserIdAndPriority(Long userId, Priority priority);

    long countByUserIdAndLeadTypeId(Long userId, Long leadTypeId);

    long countByUserIdAndNextFollowupDate(Long userId, LocalDate date);

    long countByUserIdAndNextFollowupDateBefore(Long userId, LocalDate date);

    /**
     * Leads by status grouped — for donut/bar chart.
     */
    @Query("SELECT cl.status AS status, COUNT(cl) AS cnt FROM CustomerLead cl WHERE cl.userId = :userId GROUP BY cl.status")
    List<Object[]> countGroupedByStatus(@Param("userId") Long userId);

    /**
     * Leads created per month over the last 12 months — for line/area chart.
     */
    @Query(value = "SELECT DATE_FORMAT(created_date, '%Y-%m') AS month, COUNT(*) AS cnt " +
            "FROM customer_lead WHERE user_id = :userId AND created_date >= :startDate " +
            "GROUP BY DATE_FORMAT(created_date, '%Y-%m') ORDER BY month", nativeQuery = true)
    List<Object[]> countLeadsByMonth(@Param("userId") Long userId, @Param("startDate") LocalDate startDate);

    /**
     * Count of new leads created this month.
     */
    @Query("SELECT COUNT(cl) FROM CustomerLead cl WHERE cl.userId = :userId AND cl.createdDate >= :startOfMonth")
    long countNewLeadsThisMonth(@Param("userId") Long userId, @Param("startOfMonth") java.time.LocalDateTime startOfMonth);

    /**
     * Upcoming follow-ups (today + next 7 days) for the dashboard calendar widget.
     */
    List<CustomerLead> findByUserIdAndNextFollowupDateBetweenOrderByNextFollowupDateAsc(
            Long userId, LocalDate from, LocalDate to);

    /**
     * Today's follow-ups.
     */
    List<CustomerLead> findByUserIdAndNextFollowupDateOrderByCustomerNameAsc(Long userId, LocalDate date);

    List<CustomerLead> findByNextFollowupDateAndUserIdOrderByCustomerNameAsc(LocalDate date, Long userId);

    /**
     * Overdue follow-ups (next_followup_date < today, not closed).
     * Called by ReminderServiceImpl with (userId, date) argument order.
     */
    @Query("SELECT cl FROM CustomerLead cl WHERE cl.userId = :userId AND cl.nextFollowupDate < :today " +
            "AND cl.status NOT IN ('CLOSED_WON', 'CLOSED_LOST', 'NOT_INTERESTED') " +
            "ORDER BY cl.nextFollowupDate ASC")
    List<CustomerLead> findOverdueFollowups(@Param("userId") Long userId, @Param("today") LocalDate today);
}