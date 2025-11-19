package com.fullstack.userservice.infrastructure.controller;

import com.fullstack.userservice.domain.dto.UserRequestDTO;
import com.fullstack.userservice.domain.dto.UserResponseDTO;
import com.fullstack.userservice.domain.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * User Controller
 * 
 * Controller REST que expõe os endpoints da API de usuários.
 * 
 * Clean Code Principles:
 * - Controller apenas orquestra chamadas (thin controller)
 * - Validação de entrada com @Valid
 * - Códigos HTTP apropriados
 * - Logging adequado
 * - Nomes de endpoints RESTful
 * 
 * RESTful API Design:
 * - GET /users - lista todos
 * - GET /users/{id} - busca por ID
 * - POST /users - cria novo
 * - PUT /users/{id} - atualiza existente
 * - DELETE /users/{id} - remove (soft delete)
 */
@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
@Slf4j
public class UserController {

    private final UserService userService;

    /**
     * Cria um novo usuário
     * 
     * @param userRequestDTO dados do usuário
     * @return ResponseEntity<UserResponseDTO>
     */
    @PostMapping
    public ResponseEntity<UserResponseDTO> createUser(@Valid @RequestBody UserRequestDTO userRequestDTO) {
        log.info("POST /users - Creating user");
        UserResponseDTO createdUser = userService.createUser(userRequestDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdUser);
    }

    /**
     * Busca usuário por ID
     * 
     * @param id ID do usuário
     * @return ResponseEntity<UserResponseDTO>
     */
    @GetMapping("/{id}")
    public ResponseEntity<UserResponseDTO> getUserById(@PathVariable Long id) {
        log.debug("GET /users/{} - Fetching user", id);
        UserResponseDTO user = userService.getUserById(id);
        return ResponseEntity.ok(user);
    }

    /**
     * Lista todos os usuários
     * 
     * @return ResponseEntity<List<UserResponseDTO>>
     */
    @GetMapping
    public ResponseEntity<List<UserResponseDTO>> getAllUsers() {
        log.debug("GET /users - Fetching all users");
        List<UserResponseDTO> users = userService.getAllUsers();
        return ResponseEntity.ok(users);
    }

    /**
     * Atualiza um usuário
     * 
     * @param id ID do usuário
     * @param userRequestDTO dados atualizados
     * @return ResponseEntity<UserResponseDTO>
     */
    @PutMapping("/{id}")
    public ResponseEntity<UserResponseDTO> updateUser(
            @PathVariable Long id,
            @Valid @RequestBody UserRequestDTO userRequestDTO) {
        log.info("PUT /users/{} - Updating user", id);
        UserResponseDTO updatedUser = userService.updateUser(id, userRequestDTO);
        return ResponseEntity.ok(updatedUser);
    }

    /**
     * Remove um usuário (soft delete)
     * 
     * @param id ID do usuário
     * @return ResponseEntity<Void>
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        log.info("DELETE /users/{} - Deleting user", id);
        userService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }
}

