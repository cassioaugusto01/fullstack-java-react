package com.fullstack.userservice.domain.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * User Request DTO
 * 
 * DTO (Data Transfer Object) usado para receber dados na criação/atualização de usuários.
 * 
 * Clean Code Principles:
 * - Separação de responsabilidades (DTO vs Entity)
 * - Validações com Bean Validation
 * - Nomes descritivos
 * - Documentação clara
 * 
 * Bean Validation annotations garantem que os dados recebidos sejam válidos
 * antes de chegar na camada de serviço.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserRequestDTO {

    @NotBlank(message = "Email is required")
    @Email(message = "Email must be valid")
    @Size(max = 100, message = "Email must not exceed 100 characters")
    private String email;

    @NotBlank(message = "Name is required")
    @Size(min = 2, max = 100, message = "Name must be between 2 and 100 characters")
    private String name;

    @Size(max = 20, message = "Phone must not exceed 20 characters")
    private String phone;
}

