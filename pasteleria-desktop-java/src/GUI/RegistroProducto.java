package GUI;

import clases.Producto;
import arreglos.ArregloProducto;

import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.awt.*;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;
import java.awt.event.MouseAdapter;
import java.awt.event.MouseEvent;

public class RegistroProducto extends JFrame {
    private static final long serialVersionUID = 1L;
    private ArregloProducto arregloProducto;
    private JTextField nombreField;
    private JTextField stockField;
    private JComboBox<String> descripcionComboBox; // ComboBox para seleccionar descripción
    private JTable productosTable;
    private DefaultTableModel tableModel;

    public RegistroProducto(ArregloProducto arregloProducto) {
        this.arregloProducto = arregloProducto;

        setTitle("Registro de Productos");
        setSize(500, 300);
        setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);
        setLocationRelativeTo(null);

        // Panel para los campos de entrada
        JPanel inputPanel = new JPanel();
        inputPanel.setLayout(new GridLayout(3, 2, 10, 10));

        inputPanel.add(new JLabel("Nombre:"));
        nombreField = new JTextField();
        inputPanel.add(nombreField);

        inputPanel.add(new JLabel("Stock:"));
        stockField = new JTextField();
        inputPanel.add(stockField);

        inputPanel.add(new JLabel("Descripción:"));
        descripcionComboBox = new JComboBox<>(new String[]{"Dulce", "Salado"}); // Opciones de descripción
        inputPanel.add(descripcionComboBox);

        // Crear la tabla de productos
        String[] columnNames = {"Nombre", "Descripción", "Stock"};
        tableModel = new DefaultTableModel(columnNames, 0);
        productosTable = new JTable(tableModel);
        JScrollPane scrollPane = new JScrollPane(productosTable);

        // Evento de clic en la tabla para seleccionar y modificar
        productosTable.addMouseListener(new MouseAdapter() {
            @Override
            public void mouseClicked(MouseEvent e) {
                int selectedRow = productosTable.getSelectedRow();
                if (selectedRow != -1) {
                    // Cargar los datos seleccionados en los campos de entrada
                    nombreField.setText(tableModel.getValueAt(selectedRow, 0).toString());
                    descripcionComboBox.setSelectedItem(tableModel.getValueAt(selectedRow, 1).toString());
                    stockField.setText(tableModel.getValueAt(selectedRow, 2).toString());
                }
            }
        });

        // Panel para los botones
        JPanel buttonPanel = new JPanel();
        JButton agregarButton = new JButton("Agregar");
        JButton modificarButton = new JButton("Modificar");
        JButton eliminarButton = new JButton("Eliminar");

        buttonPanel.add(agregarButton);
        buttonPanel.add(modificarButton);
        buttonPanel.add(eliminarButton);

        // Acción para agregar producto
        agregarButton.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                String nombre = nombreField.getText();
                String descripcion = (String) descripcionComboBox.getSelectedItem();
                int stock;

                try {
                    stock = Integer.parseInt(stockField.getText());

                    if (!nombre.isEmpty() && stock >= 0) {
                        Producto nuevoProducto = new Producto(nombre, descripcion, stock);
                        arregloProducto.agregarProducto(nuevoProducto);
                        actualizarTabla();
                        limpiarCampos();
                    } else {
                        JOptionPane.showMessageDialog(null, "Por favor, complete todos los campos correctamente.");
                    }
                } catch (NumberFormatException ex) {
                    JOptionPane.showMessageDialog(null, "Por favor, ingrese un número válido para el stock.");
                }
            }
        });

        // Acción para modificar producto
        modificarButton.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                int selectedRow = productosTable.getSelectedRow();
                if (selectedRow != -1) {
                    String nombre = nombreField.getText();
                    String descripcion = (String) descripcionComboBox.getSelectedItem();
                    int stock;

                    try {
                        stock = Integer.parseInt(stockField.getText());

                        if (!nombre.isEmpty() && stock >= 0) {
                            // Modificar los valores directamente en el arreglo
                            Producto productoModificado = arregloProducto.getProductos().get(selectedRow);
                            productoModificado.setNombre(nombre);
                            productoModificado.setDescripcion(descripcion);
                            productoModificado.setStock(stock);

                            actualizarTabla();
                            limpiarCampos();
                        } else {
                            JOptionPane.showMessageDialog(null, "Por favor, complete todos los campos correctamente.");
                        }
                    } catch (NumberFormatException ex) {
                        JOptionPane.showMessageDialog(null, "Por favor, ingrese un número válido para el stock.");
                    }
                } else {
                    JOptionPane.showMessageDialog(null, "Por favor, seleccione un producto para modificar.");
                }
            }
        });

        // Acción para eliminar producto
        eliminarButton.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                int selectedRow = productosTable.getSelectedRow();
                if (selectedRow != -1) {
                    arregloProducto.eliminarProducto(selectedRow);
                    actualizarTabla();
                    limpiarCampos();
                } else {
                    JOptionPane.showMessageDialog(null, "Por favor, seleccione un producto para eliminar.");
                }
            }
        });

        // Agregar paneles al JFrame
        add(inputPanel, BorderLayout.NORTH);
        add(scrollPane, BorderLayout.CENTER);
        add(buttonPanel, BorderLayout.SOUTH);
    }

    private void actualizarTabla() {
        tableModel.setRowCount(0); // Limpiar la tabla antes de actualizar
        for (Producto producto : arregloProducto.getProductos()) {
            tableModel.addRow(new Object[]{producto.getNombre(), producto.getDescripcion(), producto.getStock()});
        }
    }

    private void limpiarCampos() {
        nombreField.setText("");
        stockField.setText("");
        descripcionComboBox.setSelectedIndex(0); // Restablecer a "Dulce"
    }

    public static void main(String[] args) {
        ArregloProducto arregloProducto = new ArregloProducto();
        RegistroProducto ventana = new RegistroProducto(arregloProducto);
        ventana.setVisible(true);
    }
}
