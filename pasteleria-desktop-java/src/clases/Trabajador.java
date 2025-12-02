package clases;

public class Trabajador {
    private String nombre;
    private String cargo; // Puede ser "Cajero" o "Gerente"
    private String idPersonal;

    // Constructor
    public Trabajador(String nombre, String cargo, String idPersonal) {
        this.nombre = nombre;
        this.cargo = cargo;
        this.idPersonal = idPersonal;
    }

    // Getters
    public String getNombre() {
        return nombre;
    }

    public String getCargo() {
        return cargo;
    }

    public String getIdPersonal() {
        return idPersonal;
    }

    // Setters
    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public void setCargo(String cargo) {
        this.cargo = cargo;
    }

    public void setIdPersonal(String idPersonal) {
        this.idPersonal = idPersonal;
    }
}
