package GUI;

import clases.Cliente;
import arreglos.ArregloCliente;

import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.awt.*;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;
import java.awt.event.MouseAdapter;
import java.awt.event.MouseEvent;

public class RegistroCliente extends JFrame {
    private static final long serialVersionUID = 1L;
    private ArregloCliente arregloCliente;
    private JTextField nombreField;
    private JTextField dniField;
    private JTextField telefonoField;
    private JTable clientesTable;
    private DefaultTableModel tableModel;

    public RegistroCliente(ArregloCliente arregloCliente) {
        this.arregloCliente = arregloCliente;

        setTitle("Registro de Clientes");
        setSize(500, 300);
        setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);
        setLocationRelativeTo(null);

        // Panel para los campos de entrada
        JPanel inputPanel = new JPanel();
        inputPanel.setLayout(new GridLayout(3, 2, 10, 10));

        inputPanel.add(new JLabel("Nombre:"));
        nombreField = new JTextField();
        inputPanel.add(nombreField);

        inputPanel.add(new JLabel("DNI:"));
        dniField = new JTextField();
        inputPanel.add(dniField);

        inputPanel.add(new JLabel("Teléfono:"));
        telefonoField = new JTextField();
        inputPanel.add(telefonoField);

        // Crear la tabla de clientes
        String[] columnNames = {"Nombre", "DNI", "Teléfono"};
        tableModel = new DefaultTableModel(columnNames, 0);
        clientesTable = new JTable(tableModel);
        JScrollPane scrollPane = new JScrollPane(clientesTable);

        // Agregar un MouseListener para seleccionar una fila y cargar los datos en los campos
        clientesTable.addMouseListener(new MouseAdapter() {
            @Override
            public void mouseClicked(MouseEvent e) {
                int selectedRow = clientesTable.getSelectedRow();
                if (selectedRow != -1) {
                    // Obtener los datos de la fila seleccionada
                    String nombre = (String) tableModel.getValueAt(selectedRow, 0);
                    String dni = (String) tableModel.getValueAt(selectedRow, 1);
                    String telefono = (String) tableModel.getValueAt(selectedRow, 2);

                    // Cargar los datos en los campos de texto
                    nombreField.setText(nombre);
                    dniField.setText(dni);
                    telefonoField.setText(telefono);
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

        // Acción para agregar cliente
        agregarButton.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                String nombre = nombreField.getText();
                String dni = dniField.getText();
                String telefono = telefonoField.getText();

                if (!nombre.isEmpty() && !dni.isEmpty() && !telefono.isEmpty()) {
                    Cliente nuevoCliente = new Cliente(nombre, dni, telefono);
                    arregloCliente.agregarCliente(nuevoCliente);
                    actualizarTabla();
                    limpiarCampos();
                } else {
                    JOptionPane.showMessageDialog(null, "Por favor, complete todos los campos.");
                }
            }
        });

        // Acción para modificar cliente
        modificarButton.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                int selectedRow = clientesTable.getSelectedRow();
                if (selectedRow != -1) {
                    String nombre = nombreField.getText();
                    String dni = dniField.getText();
                    String telefono = telefonoField.getText();

                    if (!nombre.isEmpty() && !dni.isEmpty() && !telefono.isEmpty()) {
                        Cliente clienteModificado = new Cliente(nombre, dni, telefono);
                        arregloCliente.modificarCliente(selectedRow, clienteModificado);
                        actualizarTabla();
                        limpiarCampos();
                        JOptionPane.showMessageDialog(null, "Cliente modificado con éxito.");
                    } else {
                        JOptionPane.showMessageDialog(null, "Por favor, complete todos los campos.");
                    }
                } else {
                    JOptionPane.showMessageDialog(null, "Por favor, seleccione un cliente para modificar.");
                }
            }
        });

        // Acción para eliminar cliente
        eliminarButton.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                int selectedRow = clientesTable.getSelectedRow();
                if (selectedRow != -1) {
                    arregloCliente.eliminarCliente(selectedRow);
                    actualizarTabla();
                    limpiarCampos();
                    JOptionPane.showMessageDialog(null, "Cliente eliminado con éxito.");
                } else {
                    JOptionPane.showMessageDialog(null, "Por favor, seleccione un cliente para eliminar.");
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
        for (Cliente cliente : arregloCliente.getClientes()) {
            tableModel.addRow(new Object[]{cliente.getNombre(), cliente.getDni(), cliente.getTelefono()});
        }
    }

    private void limpiarCampos() {
        nombreField.setText("");
        dniField.setText("");
        telefonoField.setText("");
    }

    public static void main(String[] args) {
        ArregloCliente arregloCliente = new ArregloCliente();
        RegistroCliente ventana = new RegistroCliente(arregloCliente);
        ventana.setVisible(true);
    }
}
