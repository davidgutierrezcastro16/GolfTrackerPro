package backend.service;

import backend.dto.UsuarioDTO;
import backend.model.Usuario;
import backend.repository.UsuarioRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import org.springframework.security.crypto.password.PasswordEncoder;

@Service
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    public UsuarioService(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder) {
    this.usuarioRepository = usuarioRepository;
    this.passwordEncoder = passwordEncoder;
}

    public List<UsuarioDTO> listarUsuarios() {
        return usuarioRepository.findAll()
                .stream()
                .map(this::convertirADTO)
                .toList();
    }

    public UsuarioDTO crearUsuario(Usuario usuario) {

    String passwordCifrada = passwordEncoder.encode(usuario.getPassword());

    usuario.setPassword(passwordCifrada);

    // Todos los usuarios nuevos serán ALUMNO
    usuario.setRol("ALUMNO");

    Usuario usuarioGuardado = usuarioRepository.save(usuario);

    return convertirADTO(usuarioGuardado);
}

    public UsuarioDTO buscarUsuario(Long id) {
        Usuario usuario = usuarioRepository.findById(id).orElse(null);

        if (usuario == null) {
            return null;
        }

        return convertirADTO(usuario);
    }
    public void cambiarPassword(Long id, String nuevaPassword) {

    Usuario usuario = usuarioRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

    usuario.setPassword(passwordEncoder.encode(nuevaPassword));

    usuarioRepository.save(usuario);
}
     private UsuarioDTO convertirADTO(Usuario usuario) {
        return new UsuarioDTO(
                usuario.getId(),
                usuario.getNombre(),
                usuario.getEmail()
        );
    }
}