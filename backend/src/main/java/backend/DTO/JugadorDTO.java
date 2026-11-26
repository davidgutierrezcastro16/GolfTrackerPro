package backend.dto;

public class JugadorDTO {

    private Long id;
    private String nombre;
    private String email;
    private Double handicap;

    public JugadorDTO() {
    }

    public JugadorDTO(Long id, String nombre, String email, Double handicap) {
        this.id = id;
        this.nombre = nombre;
        this.email = email;
        this.handicap = handicap;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public Double getHandicap() {
        return handicap;
    }

    public void setHandicap(Double handicap) {
        this.handicap = handicap;
    }
}