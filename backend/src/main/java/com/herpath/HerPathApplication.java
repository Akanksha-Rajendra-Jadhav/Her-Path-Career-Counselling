package com.herpath;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

// considerNestedRepositories lets Spring Data find the repositories declared inside the Repos class.
@SpringBootApplication
@EnableJpaRepositories(considerNestedRepositories = true)
public class HerPathApplication {
    public static void main(String[] args) { SpringApplication.run(HerPathApplication.class, args); }
}
