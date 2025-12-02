package GUI;

import clases.Trabajador;
import arreglos.ArregloTrabajador;

import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.awt.*;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;
import java.awt.event.MouseAdapter;
import java.awt.event.MouseEvent;

public class RegistroTrabajador extends JFrame {
    private static final long serialVersionUID = 1L;
    private ArregloTrabajador arregloTrabajador;
    private JTextField nombreField;
    private JTextField idPersonalField;
    private JComboBox<String> cargoComboBox; // ComboBox para seleccionar cargo
    private JTable trabajadoresTable;
    private DefaultTableModel tableModel;

    public RegistroTrabajador(ArregloTrabajador arregloTrabajador) {
        this.arregloTrabajador = arregloTrabajador;

        setTitle("Registro de Trabajadores");
        setSize(500, 300);
        setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);
        setLocationRelativeTo(null);

        // Panel para los campos de entrada
        JPanel inputPanel = new JPanel();
        inputPanel.setLayout(new GridLayout(3, 2, 10, 10));

        inputPanel.add(new JLabel("Nombre:"));
        nombreField = new JTextField();
        inputPanel.add(nombreField);

        inputPanel.add(new JLabel("ID Personal:"));
        idPersonalField = new JTextField();
        inputPanel.add(idPersonalField);

        inputPanel.add(new JLabel("Cargo:"));
        cargoComboBox = new JComboBox<>(new String[]{"Cajero", "Gerente"}); // Opciones de cargo
        inputPanel.add(cargoComboBox);

        // Crear la tabla de trabajadores
        String[] columnNames = {"Nombre", "Cargo", "ID Personal"};
        tableModel = new DefaultTableModel(columnNames, 0);
        trabajadoresTable = new JTable(tableModel);
        JScrollPane scrollPane = new JScrollPane(trabajadoresTable);

        // Agregar un MouseListener para seleccionar una fila y cargar los datos en los campos
        trabajadoresTable.addMouseListener(new MouseAdapter() {
            @Override
            public void mouseClicked(MouseEvent e) {
                int selectedRow = trabajadoresTable.getSelectedRow();
                if (selectedRow != -1) {
                    // Obtener los datos de la fila seleccionada
                    String nombre = (String) tableModel.getValueAt(selectedRow, 0);
                    String idPersonal = (String) tableModel.getValueAt(selectedRow, 2);
                    String cargo = (String) tableModel.getValueAt(selectedRow, 1);

                    // Cargar los datos en los campos de texto
                    nombreField.setText(nombre);
                    idPersonalField.setText(idPersonal);
                    cargoComboBox.setSelectedItem(cargo);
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

        // Acción para agregar trabajador
        agregarButton.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                String nombre = nombreField.getText();
                String idPersonal = idPersonalField.getText();
                String cargo = (String) cargoComboBox.getSelectedItem();

                if (!nombre.isEmpty() && !idPersonal.isEmpty()) {
                    if (!arregloTrabajador.existeIdPersonal(idPersonal)) {
                        Trabajador nuevoTrabajador = new Trabajador(nombre, cargo, idPersonal);
                        arregloTrabajador.agregarTrabajador(nuevoTrabajador);
                        actualizarTabla();
                        limpiarCampos();
                    } else {
                        JOptionPane.showMessageDialog(null, "El ID Personal ya existe. Por favor, introduzca uno diferente.");
                    }
                } else {
                    JOptionPane.showMessageDialog(null, "Por favor, complete todos los campos.");
                }
            }
        });

        // Acción para modificar trabajador
        modificarButton.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                int selectedRow = trabajadoresTable.getSelectedRow();
                if (selectedRow != -1) {
                    String nombre = nombreField.getText();
                    String idPersonal = idPersonalField.getText();
                    String cargo = (String) cargoComboBox.getSelectedItem();

                    if (!nombre.isEmpty() && !idPersonal.isEmpty()) {
                        Trabajador trabajadorModificado = new Trabajador(nombre, cargo, idPersonal);
                        arregloTrabajador.modificarTrabajador(selectedRow, trabajadorModificado);
                        actualizarTabla();
                        limpiarCampos();
                    } else {
                        JOptionPane.showMessageDialog(null, "Por favor, complete todos los campos.");
                    }
                } else {
                    JOptionPane.showMessageDialog(null, "Por favor, seleccione un trabajador para modificar.");
                }
            }
        });

        // Acción para eliminar trabajador
        eliminarButton.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                int selectedRow = trabajadoresTable.getSelectedRow();
                if (selectedRow != -1) {
                    arregloTrabajador.eliminarTrabajador(selectedRow);
                    actualizarTabla();
                    limpiarCampos();
                } else {
                    JOptionPane.showMessageDialog(null, "Por favor, seleccione un trabajador para eliminar.");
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
        for (Trabajador trabajador : arregloTrabajador.getTrabajadores()) {
            tableModel.addRow(new Object[]{trabajador.getNombre(), trabajador.getCargo(), trabajador.getIdPersonal()});
        }
    }

    private void limpiarCampos() {
        nombreField.setText("");
        idPersonalField.setText("");
        cargoComboBox.setSelectedIndex(0); // Restablecer a "Cajero"
    }

    public static void main(String[] args) {
        ArregloTrabajador arregloTrabajador = new ArregloTrabajador();
        RegistroTrabajador ventana = new RegistroTrabajador(arregloTrabajador);
        ventana.setVisible(true);
    }
}
