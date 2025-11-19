package com.fullstack.userservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
// import org.springframework.cloud.netflix.eureka.EnableEurekaClient; // Opcional - descomente se usar Eureka

/**
 * User Service Application
 * 
 * Microserviço responsável pelo gerenciamento de usuários.
 * Demonstra:
 * - Clean Code principles
 * - DTOs para transferência de dados
 * - Validações com Bean Validation
 * - Exception handling global
 * - Repository pattern
 * - Service layer pattern
 * 
 * @EnableEurekaClient - Registra este serviço no Eureka Service Discovery
 */
@SpringBootApplication
// @EnableEurekaClient // Opcional - descomente se usar Eureka
public class UserServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(UserServiceApplication.class, args);
    }
}

