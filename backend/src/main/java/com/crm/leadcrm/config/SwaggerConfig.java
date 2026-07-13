package com.crm.leadcrm.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Swagger / OpenAPI documentation configuration.
 * Access: http://localhost:8080/swagger-ui.html
 */
@Configuration
public class SwaggerConfig {

    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Customer Lead CRM API")
                        .version("1.0.0")
                        .description("REST API for the Customer Lead CRM System — " +
                                "manages leads, lead types, follow-ups, notes, and dashboard analytics.")
                        .contact(new Contact()
                                .name("CRM Admin")
                                .email("admin@example.com")));
    }
}
