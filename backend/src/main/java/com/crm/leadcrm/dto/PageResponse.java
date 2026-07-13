package com.crm.leadcrm.dto;

import lombok.*;
import java.util.List;

/**
 * Generic paginated response matching the API contract:
 * { content, totalElements, totalPages, pageNumber, pageSize }
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PageResponse<T> {
    private List<T> content;
    private long totalElements;
    private int totalPages;
    private int pageNumber;
    private int pageSize;
}
