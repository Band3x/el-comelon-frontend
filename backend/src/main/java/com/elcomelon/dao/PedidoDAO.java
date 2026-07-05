package com.elcomelon.dao;

import com.elcomelon.db.BaseDatos;
import java.sql.*;
import java.util.List;
import java.util.Map;

public class PedidoDAO {
    
    /**
     * Ejecuta las inserciones de los detalles y la actualización del estado de la mesa.
     * @param mesaId ID de la mesa
     * @param mesaNumero Número de la mesa
     * @param items Lista de platos
     * @param mozo Nombre del mozo
     * @return ID de ticket generado
     */
    public int guardarPedido(int mesaId, int mesaNumero, List<Map<String, Object>> items, String mozo) {
        BaseDatos bd = BaseDatos.getInstance();
        int ticketId = -1;
        
        try (Connection conn = bd.getConnection()) {
            conn.setAutoCommit(false);
            
            try {
                // 1. Insertar comanda principal
                String sqlPedido = "INSERT INTO pedidos (mesa_id, mesa_numero, mozo, fecha_hora, estado) VALUES (?, ?, ?, NOW(), 'cola')";
                try (PreparedStatement ps = conn.prepareStatement(sqlPedido, Statement.RETURN_GENERATED_KEYS)) {
                    ps.setInt(1, mesaId);
                    ps.setInt(2, mesaNumero);
                    ps.setString(3, mozo);
                    ps.executeUpdate();
                    
                    try (ResultSet rs = ps.getGeneratedKeys()) {
                        if (rs.next()) {
                            ticketId = rs.getInt(1);
                        }
                    }
                }
                
                // 2. Insertar detalles de comanda
                String sqlDetalle = "INSERT INTO detalle_pedidos (pedido_id, plato_id, nombre, cantidad, nota) VALUES (?, ?, ?, ?, ?)";
                try (PreparedStatement ps = conn.prepareStatement(sqlDetalle)) {
                    for (Map<String, Object> item : items) {
                        int platoId = ((Number) item.get("platoId")).intValue();
                        String nombre = (String) item.get("nombre");
                        int cantidad = ((Number) item.get("cantidad")).intValue();
                        String nota = (String) item.get("nota");
                        
                        ps.setInt(1, ticketId);
                        ps.setInt(2, platoId);
                        ps.setString(3, nombre);
                        ps.setInt(4, cantidad);
                        ps.setString(5, nota != null ? nota : "");
                        ps.addBatch();
                    }
                    ps.executeBatch();
                }
                
                // 3. Actualizar estado de la mesa
                String sqlMesa = "UPDATE mesas SET estado = 'ocupada' WHERE id = ?";
                try (PreparedStatement ps = conn.prepareStatement(sqlMesa)) {
                    ps.setInt(1, mesaId);
                    ps.executeUpdate();
                }
                
                conn.commit();
                System.out.println("Pedido " + ticketId + " guardado con éxito en MySQL.");
                
            } catch (SQLException ex) {
                conn.rollback();
                throw ex;
            }
            
        } catch (SQLException e) {
            // Fallback de contingencia en memoria en caso de no existir una DB física configurada.
            System.err.println("Aviso: Guardando comanda en memoria por ausencia de base de datos física.");
            ticketId = (int) (Math.random() * 900) + 100;
            bd.guardarPedidoEnMemoria(mesaId, items);
        }
        
        return ticketId;
    }
}
