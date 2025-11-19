package com.fullstack.userservice.domain.mapper;

import com.fullstack.userservice.domain.dto.UserRequestDTO;
import com.fullstack.userservice.domain.dto.UserResponseDTO;
import com.fullstack.userservice.domain.model.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

/**
 * User Mapper
 * 
 * Mapper usando MapStruct para conversão entre Entity e DTOs.
 * 
 * Clean Code Principles:
 * - Separação de responsabilidades (mapping isolado)
 * - Reduz código boilerplate
 * - Type-safe mapping
 * - Compile-time code generation (performance)
 * 
 * MapStruct gera código em tempo de compilação, sendo mais performático
 * que soluções baseadas em reflection.
 */
@Mapper(componentModel = "spring")
public interface UserMapper {

    /**
     * Converte UserRequestDTO para User Entity
     * 
     * @param dto UserRequestDTO
     * @return User
     */
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "active", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    User toEntity(UserRequestDTO dto);

    /**
     * Converte User Entity para UserResponseDTO
     * 
     * @param user User
     * @return UserResponseDTO
     */
    UserResponseDTO toResponseDTO(User user);
}

