package com.fullstack.gateway;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
// import org.springframework.cloud.netflix.eureka.EnableEurekaClient; // Opcional - descomente se usar Eureka

/**
 * API Gateway Application
 * 
 * Este é o ponto de entrada da aplicação API Gateway.
 * O API Gateway atua como um ponto único de entrada para todos os microserviços,
 * fornecendo roteamento, balanceamento de carga e outras funcionalidades cross-cutting.
 * 
 * @EnableEurekaClient - Habilita o cliente Eureka para service discovery
 */
@SpringBootApplication
// @EnableEurekaClient // Opcional - descomente se usar Eureka
public class ApiGatewayApplication {

    public static void main(String[] args) {
        SpringApplication.run(ApiGatewayApplication.class, args);
    }
}

