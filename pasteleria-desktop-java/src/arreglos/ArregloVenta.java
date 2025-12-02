package arreglos;

import clases.Venta;

import java.util.ArrayList;

public class ArregloVenta {
    private ArrayList<Venta> ventas;

    public ArregloVenta() {
        this.ventas = new ArrayList<>();
    }

    public void agregarVenta(Venta venta) {
        ventas.add(venta);
    }

    public ArrayList<Venta> getVentas() {
        return ventas;
    }
}