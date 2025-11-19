package com.fullstack.userservice.domain.service;

import com.fullstack.userservice.domain.dto.UserRequestDTO;
import com.fullstack.userservice.domain.dto.UserResponseDTO;
import com.fullstack.userservice.domain.exception.UserNotFoundException;
import com.fullstack.userservice.domain.exception.EmailAlreadyExistsException;
import com.fullstack.userservice.domain.mapper.UserMapper;
import com.fullstack.userservice.domain.model.User;
import com.fullstack.userservice.domain.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * User Service
 * 
 * Camada de serviço que contém a lógica de negócio.
 * 
 * Clean Code Principles:
 * - Single Responsibility: apenas lógica relacionada a usuários
 * - Dependency Injection via construtor (melhor prática)
 * - Transações gerenciadas pelo Spring
 * - Logging adequado
 * - Exception handling específico
 * - Métodos pequenos e focados
 * 
 * SOLID Principles:
 * - S: Single Responsibility - apenas lógica de usuários
 * - O: Open/Closed - extensível sem modificar
 * - L: Liskov Substitution - pode ser substituído por implementação
 * - I: Interface Segregation - interface focada
 * - D: Dependency Inversion - depende de abstrações (Repository)
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;

    /**
     * Cria um novo usuário
     * 
     * @param userRequestDTO dados do usuário
     * @return UserResponseDTO usuário criado
     * @throws EmailAlreadyExistsException se o email já existe
     */
    public UserResponseDTO createUser(UserRequestDTO userRequestDTO) {
        log.info("Creating user with email: {}", userRequestDTO.getEmail());

        validateEmailNotExists(userRequestDTO.getEmail());

        User user = userMapper.toEntity(userRequestDTO);
        user.setActive(true);
        
        User savedUser = userRepository.save(user);
        log.info("User created successfully with id: {}", savedUser.getId());

        return userMapper.toResponseDTO(savedUser);
    }

    /**
     * Busca usuário por ID
     * 
     * @param id ID do usuário
     * @return UserResponseDTO
     * @throws UserNotFoundException se usuário não encontrado
     */
    @Transactional(readOnly = true)
    public UserResponseDTO getUserById(Long id) {
        log.debug("Fetching user with id: {}", id);
        
        User user = findUserById(id);
        return userMapper.toResponseDTO(user);
    }

    /**
     * Lista todos os usuários ativos
     * 
     * @return List<UserResponseDTO>
     */
    @Transactional(readOnly = true)
    public List<UserResponseDTO> getAllUsers() {
        log.debug("Fetching all active users");
        
        return userRepository.findAll().stream()
                .filter(User::getActive)
                .map(userMapper::toResponseDTO)
                .collect(Collectors.toList());
    }

    /**
     * Atualiza um usuário existente
     * 
     * @param id ID do usuário
     * @param userRequestDTO dados atualizados
     * @return UserResponseDTO usuário atualizado
     * @throws UserNotFoundException se usuário não encontrado
     * @throws EmailAlreadyExistsException se o novo email já existe
     */
    public UserResponseDTO updateUser(Long id, UserRequestDTO userRequestDTO) {
        log.info("Updating user with id: {}", id);

        User user = findUserById(id);

        // Valida se o email está sendo alterado e se já existe
        if (!user.getEmail().equals(userRequestDTO.getEmail())) {
            validateEmailNotExists(userRequestDTO.getEmail());
        }

        user.setEmail(userRequestDTO.getEmail());
        user.setName(userRequestDTO.getName());
        user.setPhone(userRequestDTO.getPhone());

        User updatedUser = userRepository.save(user);
        log.info("User updated successfully with id: {}", updatedUser.getId());

        return userMapper.toResponseDTO(updatedUser);
    }

    /**
     * Desativa um usuário (soft delete)
     * 
     * @param id ID do usuário
     * @throws UserNotFoundException se usuário não encontrado
     */
    public void deleteUser(Long id) {
        log.info("Deactivating user with id: {}", id);

        User user = findUserById(id);
        user.setActive(false);
        userRepository.save(user);

        log.info("User deactivated successfully with id: {}", id);
    }

    /**
     * Busca usuário por ID ou lança exceção
     * 
     * @param id ID do usuário
     * @return User
     * @throws UserNotFoundException se não encontrado
     */
    private User findUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new UserNotFoundException("User not found with id: " + id));
    }

    /**
     * Valida se o email não existe
     * 
     * @param email email a ser validado
     * @throws EmailAlreadyExistsException se o email já existe
     */
    private void validateEmailNotExists(String email) {
        if (userRepository.existsByEmail(email)) {
            throw new EmailAlreadyExistsException("Email already exists: " + email);
        }
    }
}

