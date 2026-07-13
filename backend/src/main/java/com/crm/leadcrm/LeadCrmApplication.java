package com.crm.leadcrm;

import com.crm.leadcrm.entity.User;
import com.crm.leadcrm.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication(exclude = {org.springframework.boot.autoconfigure.flyway.FlywayAutoConfiguration.class})
public class LeadCrmApplication {

    public static void main(String[] args) {
        SpringApplication.run(LeadCrmApplication.class, args);
    }

    @Bean
    CommandLineRunner init(UserRepository userRepository) {
        return args -> {
            if (userRepository.findByUsernameAndPassword("admin", "admin123").isEmpty()) {
                User user = new User();
                user.setUsername("admin");
                user.setPassword("admin123");
                user.setFullName("Admin User");
                userRepository.save(user);
                System.out.println("Created test user: admin / admin123");
            }
        };
    }
}