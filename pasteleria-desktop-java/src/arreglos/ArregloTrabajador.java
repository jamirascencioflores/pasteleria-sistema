package arreglos;

import clases.Trabajador;

import java.util.ArrayList;

public class ArregloTrabajador {
    private ArrayList<Trabajador> trabajadores;

    public ArregloTrabajador() {
        this.trabajadores = new ArrayList<>();
    }

    public void agregarTrabajador(Trabajador trabajador) {
        trabajadores.add(trabajador);
    }

    public void modificarTrabajador(int index, Trabajador trabajadorModificado) {
        if (index >= 0 && index < trabajadores.size()) {
            trabajadores.set(index, trabajadorModificado);
        }
    }

    public void eliminarTrabajador(int index) {
        if (index >= 0 && index < trabajadores.size()) {
            trabajadores.remove(index);
        }
    }

    public boolean existeIdPersonal(String idPersonal) {
        for (Trabajador trabajador : trabajadores) { // Suponiendo que `trabajadores` es una lista de Trabajador
            if (trabajador.getIdPersonal().equals(idPersonal)) {
                return true;
            }
        }
        return false;
    }

    public ArrayList<Trabajador> getTrabajadores() {
        return trabajadores;
    }
}
