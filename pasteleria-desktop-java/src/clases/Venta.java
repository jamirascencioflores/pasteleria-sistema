package clases;

public class Venta {
    private Producto producto; // Producto vendido
    private int cantidad; // Cantidad de productos vendidos
    private double precio; // Precio por unidad

    // Constructor
    public Venta(Producto producto, int cantidad, double precio) {
        this.producto = producto;
        this.cantidad = cantidad;
        this.precio = precio;
    }

    // Método para calcular el total
    public double getTotal() {
        return cantidad * precio;
    }

    // Getters
    public Producto getProducto() {
        return producto;
    }

    public int getCantidad() {
        return cantidad;
    }

    public double getPrecio() {
        return precio;
    }
}

