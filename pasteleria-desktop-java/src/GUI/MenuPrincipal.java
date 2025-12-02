package GUI;

import javax.swing.*;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;

import arreglos.ArregloProducto;
import arreglos.ArregloCliente;
import arreglos.ArregloTrabajador;
import arreglos.ArregloVenta;

public class MenuPrincipal extends JFrame {
    private static final long serialVersionUID = 1L;
    private ArregloProducto arregloProducto;
    private ArregloCliente arregloCliente;
    private ArregloTrabajador arregloTrabajador;
    private ArregloVenta arregloVenta;

    // Constructor actualizado para incluir ArregloTrabajador
    public MenuPrincipal(ArregloProducto arregloProducto, ArregloCliente arregloCliente, ArregloTrabajador arregloTrabajador) {
        this.arregloProducto = arregloProducto;
        this.arregloCliente = arregloCliente; // Se inicializa directamente
        this.arregloTrabajador = arregloTrabajador; // Inicialización de arregloTrabajador

        setTitle("Sistema de Ventas");
        setSize(400, 300);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLocationRelativeTo(null);

        JMenuBar menuBar = new JMenuBar();

        JMenu mantenimientoMenu = new JMenu("Mantenimiento");
        JMenuItem clientesItem = new JMenuItem("Registrar Cliente");
        clientesItem.addActionListener(new ActionListener() {
            public void actionPerformed(ActionEvent e) {
                new RegistroCliente(arregloCliente).setVisible(true); // Pasar arregloCliente
            }
        });

        JMenuItem trabajadorItem = new JMenuItem("Registrar Trabajador");
        trabajadorItem.addActionListener(new ActionListener() {
            public void actionPerformed(ActionEvent e) {
                // Asegúrate de que arregloTrabajador no sea nulo
                new RegistroTrabajador(arregloTrabajador).setVisible(true);
            }
        });

        JMenuItem productoItem = new JMenuItem("Registrar Producto");
        productoItem.addActionListener(new ActionListener() {
            public void actionPerformed(ActionEvent e) {
                new RegistroProducto(arregloProducto).setVisible(true);
            }
        });

        mantenimientoMenu.add(clientesItem);
        mantenimientoMenu.add(trabajadorItem);
        mantenimientoMenu.add(productoItem);
        menuBar.add(mantenimientoMenu);

        JMenu ventasMenu = new JMenu("Ventas");
        JMenuItem registrarOrdenItem = new JMenuItem("Registrar Orden");
        registrarOrdenItem.addActionListener(new ActionListener() {
            public void actionPerformed(ActionEvent e) {
                new RegistroVenta(arregloCliente, arregloProducto).setVisible(true); // Pasar arreglos
            }
        });
        ventasMenu.add(registrarOrdenItem);
        menuBar.add(ventasMenu);

        setJMenuBar(menuBar);
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            ArregloProducto arregloProducto = new ArregloProducto();
            ArregloCliente arregloCliente = new ArregloCliente();
            ArregloTrabajador arregloTrabajador = new ArregloTrabajador(); // Inicializa arregloTrabajador
            MenuPrincipal menu = new MenuPrincipal(arregloProducto, arregloCliente, arregloTrabajador);
            menu.setVisible(true);
        });
    }

    // Getters y setters
    public ArregloProducto getArregloProducto() {
        return arregloProducto;
    }

    public void setArregloProducto(ArregloProducto arregloProducto) {
        this.arregloProducto = arregloProducto;
    }

    public ArregloCliente getArregloCliente() {
        return arregloCliente;
    }

    public void setArregloCliente(ArregloCliente arregloCliente) {
        this.arregloCliente = arregloCliente;
    }

    public ArregloTrabajador getArregloTrabajador() {
        return arregloTrabajador;
    }

    public void setArregloTrabajador(ArregloTrabajador arregloTrabajador) {
        this.arregloTrabajador = arregloTrabajador;
    }
}
