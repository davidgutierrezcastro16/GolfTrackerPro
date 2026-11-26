package backend.service;

import backend.dto.LoginDTO;
import backend.dto.UsuarioDTO;
import backend.exception.AuthException;
import backend.model.Usuario;
import backend.repository.UsuarioRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(UsuarioRepository usuarioRepository,
                       PasswordEncoder passwordEncoder,
                       JwtService jwtService) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public String login(LoginDTO loginDTO) {

        Usuario usuario = usuarioRepository.findByEmail(loginDTO.getEmail())
                .orElse(null);

        if (usuario == null) {
            throw new AuthException("Credenciales incorrectas");
        }

        if (!passwordEncoder.matches(
                loginDTO.getPassword(),
                usuario.getPassword())) {
            throw new AuthException("Credenciales incorrectas");
        }

        return jwtService.generarToken(usuario.getEmail(), usuario.getRol());
    }
}