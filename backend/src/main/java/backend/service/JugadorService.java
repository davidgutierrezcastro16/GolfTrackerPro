
package backend.service;

import backend.model.Jugador;
import backend.repository.JugadorRepository;
import backend.dto.JugadorDTO;
import backend.exception.RecursoNoEncontradoException;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class JugadorService {

    private final JugadorRepository jugadorRepository;

    public JugadorService(JugadorRepository jugadorRepository) {
        this.jugadorRepository = jugadorRepository;
    }

    // Listar todos los jugadores
    public List<JugadorDTO> listarJugadores() {
        return jugadorRepository.findAll()
                .stream()
                .map(this::convertirADTO)
                .toList();
    }

    // Crear un jugador
    public JugadorDTO crearJugador(Jugador jugador) {
        Jugador jugadorGuardado = jugadorRepository.save(jugador);

        return convertirADTO(jugadorGuardado);
    }

    // Buscar un jugador por ID
    public JugadorDTO buscarJugador(Long id) {
        Jugador jugador = jugadorRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException(
                        "Jugador no encontrado con ID: " + id
                ));

        return convertirADTO(jugador);
    }

    // Actualizar un jugador
    public JugadorDTO actualizarJugador(Long id, Jugador jugador) {
        Jugador jugadorExistente = jugadorRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException(
                        "Jugador no encontrado con ID: " + id
                ));

        jugadorExistente.setNombre(jugador.getNombre());
        jugadorExistente.setEmail(jugador.getEmail());
        jugadorExistente.setHandicap(jugador.getHandicap());

        Jugador jugadorActualizado = jugadorRepository.save(jugadorExistente);

        return convertirADTO(jugadorActualizado);
    }

    // Eliminar un jugador
    public void eliminarJugador(Long id) {
        if (!jugadorRepository.existsById(id)) {
            throw new RecursoNoEncontradoException(
                    "Jugador no encontrado con ID: " + id
            );
        }

        jugadorRepository.deleteById(id);
    }

    // Convertir entidad Jugador a JugadorDTO
    private JugadorDTO convertirADTO(Jugador jugador) {
        return new JugadorDTO(
                jugador.getId(),
                jugador.getNombre(),
                jugador.getEmail(),
                jugador.getHandicap()
        );
    }
}
