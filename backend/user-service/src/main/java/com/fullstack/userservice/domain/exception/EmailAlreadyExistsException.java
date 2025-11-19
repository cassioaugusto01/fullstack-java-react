package com.fullstack.userservice.domain.exception;

/**
 * Email Already Exists Exception
 * 
 * Exceção customizada para quando um email já está em uso.
 * 
 * Clean Code Principles:
 * - Exceção específica para regra de negócio
 * - Facilita tratamento adequado no controller
 */
public class EmailAlreadyExistsException extends RuntimeException {

    public EmailAlreadyExistsException(String message) {
        super(message);
    }

    public EmailAlreadyExistsException(String message, Throwable cause) {
        super(message, cause);
    }
}

