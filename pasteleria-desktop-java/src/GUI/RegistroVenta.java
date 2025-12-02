package GUI;

import clases.Producto;
import clases.Venta;
import clases.Cliente; // Asegúrate de que esta clase esté definida
import arreglos.ArregloProducto;
import arreglos.ArregloVenta;
import arreglos.ArregloCliente;

import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.awt.*;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;

public class RegistroVenta extends JFrame {
    private static final long serialVersionUID = 1L;
    private ArregloProducto arregloProducto;
    private ArregloVenta arregloVenta;
    private ArregloCliente arregloCliente; // Arreglo para los clientes
    private JComboBox<Producto> productoComboBox; // ComboBox para seleccionar productos
    private JTextField cantidadField;
    private JTextField precioField;
    private JTextArea totalTextArea;

    public RegistroVenta(ArregloCliente arregloCliente, ArregloProducto arregloProducto) {
        this.arregloProducto = arregloProducto;
        this.arregloVenta = new ArregloVenta();
        this.arregloCliente = arregloCliente; // Inicializar arreglo de clientes

        setTitle("Registro de Ventas");
        setSize(400, 300);
        setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);
        setLocationRelativeTo(null);

        // Panel para los campos de entrada
        JPanel inputPanel = new JPanel();
        inputPanel.setLayout(new GridLayout(4, 2, 10, 10));

        inputPanel.add(new JLabel("Producto:"));
        productoComboBox = new JComboBox<>(arregloProducto.getProductos().toArray(new Producto[0])); // Cargar productos
        inputPanel.add(productoComboBox);

        inputPanel.add(new JLabel("Cantidad:"));
        cantidadField = new JTextField();
        inputPanel.add(cantidadField);

        inputPanel.add(new JLabel("Precio:"));
        precioField = new JTextField();
        inputPanel.add(precioField);

        JButton agregarButton = new JButton("Agregar Venta");
        inputPanel.add(agregarButton);

        // Área de texto para mostrar el total
        totalTextArea = new JTextArea();
        totalTextArea.setEditable(false);
        totalTextArea.setBorder(BorderFactory.createTitledBorder("Total a Pagar"));

        // Panel para los botones
        JPanel buttonPanel = new JPanel();
        JButton calcularButton = new JButton("Calcular Total");

        buttonPanel.add(calcularButton);

        // Acción para agregar venta
        agregarButton.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                Producto productoSeleccionado = (Producto) productoComboBox.getSelectedItem();
                int cantidad;
                double precio;

                try {
                    cantidad = Integer.parseInt(cantidadField.getText());
                    precio = Double.parseDouble(precioField.getText());

                    if (productoSeleccionado != null && cantidad > 0 && precio > 0) {
                        // Verificar stock disponible
                        if (productoSeleccionado.getStock() >= cantidad) {
                            Venta nuevaVenta = new Venta(productoSeleccionado, cantidad, precio);
                            arregloVenta.agregarVenta(nuevaVenta);
                            productoSeleccionado.setStock(productoSeleccionado.getStock() - cantidad); // Reducir stock
                            JOptionPane.showMessageDialog(null, "Venta agregada con éxito.");
                            limpiarCampos();
                        } else {
                            JOptionPane.showMessageDialog(null, "No hay suficiente stock disponible.");
                        }
                    } else {
                        JOptionPane.showMessageDialog(null, "Por favor, complete todos los campos correctamente.");
                    }
                } catch (NumberFormatException ex) {
                    JOptionPane.showMessageDialog(null, "Por favor, ingrese números válidos para cantidad y precio.");
                }
            }
        });

        // Acción para calcular total
        calcularButton.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                try {
                    Producto productoSeleccionado = (Producto) productoComboBox.getSelectedItem();
                    int cantidad = Integer.parseInt(cantidadField.getText());
                    double precio = Double.parseDouble(precioField.getText());

                    if (productoSeleccionado != null && cantidad > 0 && precio > 0) {
                        // Calcular el total a pagar
                        double total = cantidad * precio;
                        totalTextArea.setText("Total a Pagar: S/. " + total);
                    } else {
                        JOptionPane.showMessageDialog(null, "Por favor, complete todos los campos correctamente.");
                    }
                } catch (NumberFormatException ex) {
                    JOptionPane.showMessageDialog(null, "Por favor, ingrese números válidos para cantidad y precio.");
                }
            }
        });

        // Agregar paneles al JFrame
        add(inputPanel, BorderLayout.NORTH);
        add(totalTextArea, BorderLayout.CENTER);
        add(buttonPanel, BorderLayout.SOUTH);
    }

    private void limpiarCampos() {
        cantidadField.setText("");
        precioField.setText("");
    }

    public static void main(String[] args) {
        // Crear algunos productos de ejemplo
        ArregloProducto arregloProducto = new ArregloProducto();
        arregloProducto.agregarProducto(new Producto("Tarta de Chocolate", "Dulce", 10));
        arregloProducto.agregarProducto(new Producto("Quiche de Espinaca", "Salado", 5));

        // Crear algunos clientes de ejemplo (asegúrate de que la clase Cliente esté definida)
        ArregloCliente arregloCliente = new ArregloCliente();
        arregloCliente.agregarCliente(new Cliente("Juan Pérez", "12345678", "987654321")); // Ejemplo de cliente

        RegistroVenta ventana = new RegistroVenta(arregloCliente, arregloProducto);
        ventana.setVisible(true);
    }
}