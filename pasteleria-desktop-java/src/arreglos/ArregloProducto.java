package arreglos;

import clases.Producto;

import java.util.ArrayList;

public class ArregloProducto {
    private ArrayList<Producto> productos;

    public ArregloProducto() {
        this.productos = new ArrayList<>();
    }

    public void agregarProducto(Producto producto) {
        productos.add(producto);
    }

    public void modificarProducto(int index, Producto producto) {
        if (index >= 0 && index < productos.size()) {
            productos.set(index, producto);
        }
    }

    public void eliminarProducto(int index) {
        if (index >= 0 && index < productos.size()) {
            productos.remove(index);
        }
    }

    public ArrayList<Producto> getProductos() {
        return productos;
    }
}
