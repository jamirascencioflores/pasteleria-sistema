package arreglos;

import clases.Cliente;

import java.util.ArrayList;

public class ArregloCliente {
    private ArrayList<Cliente> clientes;

    public ArregloCliente() {
        this.clientes = new ArrayList<>();
    }

    public void agregarCliente(Cliente cliente) {
        clientes.add(cliente);
    }

    public void modificarCliente(int index, Cliente clienteModificado) {
        if (index >= 0 && index < clientes.size()) {
            clientes.set(index, clienteModificado);
        }
    }

    public void eliminarCliente(int index) {
        if (index >= 0 && index < clientes.size()) {
            clientes.remove(index);
        }
    }

    public ArrayList<Cliente> getClientes() {
        return clientes;
    }
}
