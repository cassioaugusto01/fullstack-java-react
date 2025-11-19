package com.fullstack.productservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
// import org.springframework.cloud.netflix.eureka.EnableEurekaClient; // Opcional - descomente se usar Eureka

/**
 * Product Service Application
 * 
 * Microserviço responsável pelo gerenciamento de produtos.
 * Demonstra os mesmos princípios de Clean Code aplicados no User Service.
 */
@SpringBootApplication
// @EnableEurekaClient // Opcional - descomente se usar Eureka
public class ProductServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(ProductServiceApplication.class, args);
    }
}

