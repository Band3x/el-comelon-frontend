package com.elcomelon.service;

import com.elcomelon.dao.PedidoDAO;
import com.elcomelon.validation.ValidacionPedido;
import java.util.List;
import java.util.Map;

public class PedidoService {
    private final ValidacionPedido validador;
    private final PedidoDAO dao;

    public PedidoService() {
        this.validador = new ValidacionPedido();
        this.dao = new PedidoDAO();
    }

    /**
     * Coordina la lógica principal del registro del pedido.
     * @param mesaId ID de la mesa
     * @param mesaNumero Número de la mesa
     * @param items Lista de platos en el pedido
     * @param mozo Nombre del mozo solicitante
     * @return El ID del ticket registrado
     * @throws IllegalArgumentException si la validación de reglas de negocio falla
     */
    public int registrarPedido(int mesaId, int mesaNumero, List<Map<String, Object>> items, String mozo) {
        // 1. Coordinar validación en servidor
        validador.validar(mesaId, items, mozo);
        
        // 2. Coordinar inserciones y cambio de estado de mesa (DAO)
        return dao.guardarPedido(mesaId, mesaNumero, items, mozo);
    }
}
