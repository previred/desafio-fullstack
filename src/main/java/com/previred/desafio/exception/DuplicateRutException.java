package com.previred.desafio.exception;

public class DuplicateRutException extends RuntimeException {

    public DuplicateRutException(Long rut) {
        super("Ya existe un usuario con el RUT " + rut);
    }
}
