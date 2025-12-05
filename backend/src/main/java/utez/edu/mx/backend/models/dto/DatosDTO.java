package utez.edu.mx.backend.models.dto;

public class DatosDTO {

    private Long peso;
    private Double altura;

    public DatosDTO() {
    }

    public DatosDTO(Long peso, Double altura) {
        this.peso = peso;
        this.altura = altura;
    }

    public Long getPeso() {
        return peso;
    }

    public void setPeso(Long peso) {
        this.peso = peso;
    }

    public Double getAltura() {
        return altura;
    }

    public void setAltura(Double altura) {
        this.altura = altura;
    }
}
