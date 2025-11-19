package com.fullstack.userservice.domain.exception;

/**
 * User Not Found Exception
 * 
 * Exceção customizada para quando um usuário não é encontrado.
 * 
 * Clean Code Principles:
 * - Exceções específicas e descritivas
 * - Herda de RuntimeException (unchecked exception)
 * - Mensagens claras
 */
public class UserNotFoundException extends RuntimeException {

    public UserNotFoundException(String message) {
        super(message);
    }

    public UserNotFoundException(String message, Throwable cause) {
        super(message, cause);
    }
}

