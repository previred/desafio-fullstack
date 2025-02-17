package cl.devzaratech.backend.service;

import cl.devzaratech.backend.dto.UsuarioDTO;
import cl.devzaratech.backend.entity.Usuario;
import cl.devzaratech.backend.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.env.Environment;
import org.springframework.stereotype.Service;

import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;
import java.util.Optional;


@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    private static String DATE_FORMAT_PATTERN;
    public static final SimpleDateFormat DATE_FORMAT;

    static {
        // Valor por defecto en caso de que no se pueda obtener de application.properties
        DATE_FORMAT_PATTERN = "yyyy-MM-dd";
        DATE_FORMAT = new SimpleDateFormat(DATE_FORMAT_PATTERN);
    }


    public UsuarioService(Environment env) {
        DATE_FORMAT_PATTERN = env.getProperty("spring.jackson.date-format", "yyyy-MM-dd");
        DATE_FORMAT.applyPattern(DATE_FORMAT_PATTERN); // Aplica el formato actualizado
    }


    public List<Usuario> listarUsuarios() {
        return usuarioRepository.findAll();
    }

    public Optional<Usuario> buscarUsuarioPorRut(Long rut) {
        return usuarioRepository.findByRut(rut);
    }

    public Optional<Usuario> buscarUsuarioPorCorreo(String correo) {
        return usuarioRepository.findByCorreoElectronico(correo);
    }

    public Usuario crearUsuario(UsuarioDTO usuarioDTO) throws ParseException {
        Usuario usuario = new Usuario();
        usuario.setNombres(usuarioDTO.nombres());
        usuario.setApellidos(usuarioDTO.apellidos());
        usuario.setRut(usuarioDTO.rut());
        usuario.setDv(usuarioDTO.dv());
        //Date fechaNacimiento = dto.fechaNacimiento();
        //usuario.setFechaNacimiento(fechaNacimiento);

        try {
            usuario.setFechaNacimiento(new SimpleDateFormat("yyyy-MM-dd").parse(usuarioDTO.fechaNacimiento()));
        } catch (ParseException e) {
            e.printStackTrace();  // Manejo adecuado de errores
        }

        usuario.setCorreoElectronico(usuarioDTO.correoElectronico());
        usuario.setContrasena(usuarioDTO.contrasena());
        return usuarioRepository.save(usuario);
    }

    public Optional<Usuario> actualizarUsuarioPorId(Long id, UsuarioDTO usuarioDTO) throws ParseException {
        return usuarioRepository.findById(id).map(usuario -> {
            usuario.setNombres(usuarioDTO.nombres());
            usuario.setApellidos(usuarioDTO.apellidos());
            usuario.setRut(usuarioDTO.rut());
            try {
                usuario.setFechaNacimiento(new SimpleDateFormat("yyyy-MM-dd").parse(usuarioDTO.fechaNacimiento()));
            } catch (ParseException e) {
                e.printStackTrace();  // Manejo adecuado de errores
            }

            usuario.setCorreoElectronico(usuarioDTO.correoElectronico());
            usuario.setContrasena(usuarioDTO.contrasena());
            return usuarioRepository.save(usuario);
        });
    }


    public Optional<Usuario> actualizarUsuarioPorRut(Long rut, UsuarioDTO usuarioDTO) {
        return usuarioRepository.findByRut(rut).map(usuario -> {
            usuario.setNombres(usuarioDTO.nombres());
            usuario.setApellidos(usuarioDTO.apellidos());
            try {
                usuario.setFechaNacimiento(new SimpleDateFormat("yyyy-MM-dd").parse(usuarioDTO.fechaNacimiento()));
            } catch (ParseException e) {
                e.printStackTrace();  // Manejo adecuado de errores
            }

            usuario.setCorreoElectronico(usuarioDTO.correoElectronico());
            usuario.setContrasena(usuarioDTO.contrasena());
            return usuarioRepository.save(usuario);
        });
    }

    public boolean eliminarUsuarioPorId(Long id) {
        Optional<Usuario> usuario = usuarioRepository.findById(id);
        if (usuario.isPresent()) {
            usuarioRepository.delete(usuario.get());
            return true;
        }
        return false;
    }

    public boolean eliminarUsuarioPorRut(Long rut) {
        Optional<Usuario> usuario = usuarioRepository.findByRut(rut);
        if (usuario.isPresent()) {
            usuarioRepository.delete(usuario.get());
            return true;
        }
        return false;
    }

    public boolean eliminarUsuarioPorCorreo(String correo) {
        Optional<Usuario> usuario = usuarioRepository.findByCorreoElectronico(correo);
        if (usuario.isPresent()) {
            usuarioRepository.delete(usuario.get());
            return true;
        }
        return false;
    }
}
