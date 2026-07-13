package com.crm.leadcrm.repository;

import com.crm.leadcrm.entity.LeadType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface LeadTypeRepository extends JpaRepository<LeadType, Long> {

    List<LeadType> findByIsActiveTrue();

    boolean existsByName(String name);

    boolean existsByNameAndIdNot(String name, Long id);
}
