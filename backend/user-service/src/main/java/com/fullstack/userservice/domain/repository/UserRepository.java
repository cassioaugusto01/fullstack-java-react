package com.fullstack.userservice.domain.repository;

import com.fullstack.userservice.domain.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * User Repository
 * 
 * Interface do repositório seguindo o padrão Repository do Spring Data JPA.
 * 
 * Clean Code Principles:
 * - Interface clara e focada
 * - Métodos descritivos
 * - Uso de Optional para evitar NullPointerException
 * - Spring Data JPA fornece implementação automática
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    /**
     * Busca usuário por email
     * Spring Data JPA cria a query automaticamente baseado no nome do método
     * 
     * @param email email do usuário
     * @return Optional<User> para evitar null
     */
    Optional<User> findByEmail(String email);

    /**
     * Verifica se existe usuário com o email informado
     * 
     * @param email email a ser verificado
     * @return true se existe, false caso contrário
     */
    boolean existsByEmail(String email);
}

