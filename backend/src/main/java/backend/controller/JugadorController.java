
package backend.controller;

import backend.model.Jugador;
import backend.service.JugadorService;
import backend.dto.JugadorDTO;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;

import jakarta.validation.Valid;
import java.util.List;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;

@RestController
@RequestMapping("/api/jugadores")
public class JugadorController {

    private final JugadorService jugadorService;

    public JugadorController(JugadorService jugadorService) {
        this.jugadorService = jugadorService;
    }

    // Listar todos los jugadores
    @Operation(
        summary = "Listar jugadores",
        description = "Obtiene la lista de todos los jugadores registrados."
    )
    @ApiResponse(
        responseCode = "200",
        description = "Lista de jugadores obtenida correctamente"
    )
    @GetMapping
    public List<JugadorDTO> listarJugadores() {
        return jugadorService.listarJugadores();
    }

    // Crear un jugador
    @Operation(
        summary = "Crear un jugador",
        description = "Registra un nuevo jugador de golf con su nombre, email y hándicap."
    )
    @ApiResponse(
        responseCode = "200",
        description = "Jugador creado correctamente"
    )
    @ApiResponse(
        responseCode = "400",
        description = "Los datos enviados no son válidos",
        content = @Content
    )
    @PostMapping
    public JugadorDTO crearJugador(
            @Valid
            @io.swagger.v3.oas.annotations.parameters.RequestBody(
                description = "Datos del jugador que se desea registrar",
                required = true,
                content = @Content(
                    mediaType = "application/json",
                    examples = @ExampleObject(
                        name = "Jugador de ejemplo",
                        value = """
                            {
                              "nombre": "David",
                              "email": "usuario@ejemplo.com",
                              "handicap": 18.5
                            }
                            """
                    )
                )
            )
            @RequestBody Jugador jugador) {
        return jugadorService.crearJugador(jugador);
    }

    // Buscar un jugador por ID
    @Operation(
        summary = "Buscar jugador por ID",
        description = "Obtiene los datos de un jugador mediante su identificador."
    )
    @ApiResponse(
        responseCode = "200",
        description = "Jugador encontrado correctamente"
    )
    @ApiResponse(
        responseCode = "404",
        description = "No se ha encontrado el jugador"
    )
    @GetMapping("/{id}")
    public JugadorDTO buscarJugador(@PathVariable Long id) {
        return jugadorService.buscarJugador(id);
    }

    // Actualizar un jugador
    @Operation(
        summary = "Actualizar jugador",
        description = "Modifica los datos de un jugador existente."
    )
    @ApiResponse(
        responseCode = "200",
        description = "Jugador actualizado correctamente"
    )
    @ApiResponse(
        responseCode = "400",
        description = "Los datos enviados no son válidos",
        content = @Content
    )
    @ApiResponse(
    responseCode = "404",
    description = "No se ha encontrado el jugador",
    content = @Content
)
     @ApiResponse(
        responseCode = "401",
        description = "No autenticado o token JWT no válido",
        content = @Content
    )
    @PutMapping("/{id}")
    public JugadorDTO actualizarJugador(
            @PathVariable Long id,
            @Valid @RequestBody Jugador jugador) {
        return jugadorService.actualizarJugador(id, jugador);
    }

    // Eliminar un jugador
    @Operation(
        summary = "Eliminar jugador",
        description = "Elimina un jugador mediante su identificador."
    )
    @ApiResponse(
        responseCode = "204",
        description = "Jugador eliminado correctamente"
    )
    @ApiResponse(
    responseCode = "404",
    description = "No se ha encontrado el jugador",
    content = @Content
)
    @ApiResponse(
        responseCode = "404",
        description = "No se ha encontrado el jugador"
    )
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminarJugador(@PathVariable Long id) {
        jugadorService.eliminarJugador(id);
    }
}
