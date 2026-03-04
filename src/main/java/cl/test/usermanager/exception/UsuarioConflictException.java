package cl.test.usermanager.exception;

public class UsuarioConflictException extends RuntimeException {

    public UsuarioConflictException(String mensaje) {
        super(mensaje);
    }
}
