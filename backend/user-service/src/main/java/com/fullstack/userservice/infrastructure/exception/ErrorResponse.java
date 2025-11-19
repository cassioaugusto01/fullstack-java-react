package com.fullstack.userservice.infrastructure.exception;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.Map;

/**
 * Error Response DTO
 * 
 * DTO padronizado para respostas de erro.
 * 
 * Clean Code Principles:
 * - Estrutura consistente para todas as respostas de erro
 * - Informações úteis para debugging
 * - Timestamp para rastreamento
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ErrorResponse {

    private LocalDateTime timestamp;
    private int status;
    private String error;
    private String message;
    private Map<String, String> details;
}

