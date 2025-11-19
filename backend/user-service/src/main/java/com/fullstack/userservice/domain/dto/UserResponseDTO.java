package com.fullstack.userservice.domain.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * User Response DTO
 * 
 * DTO usado para retornar dados do usuário nas respostas da API.
 * 
 * Clean Code Principles:
 * - Separação entre Request e Response DTOs
 * - Expõe apenas os dados necessários
 * - Não expõe detalhes internos da entidade
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserResponseDTO {

    private Long id;
    private String email;
    private String name;
    private String phone;
    private Boolean active;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}

