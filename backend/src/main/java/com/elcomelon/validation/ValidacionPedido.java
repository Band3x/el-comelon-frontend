package com.elcomelon.validation;

import com.elcomelon.db.BaseDatos;
import java.util.List;
import java.util.Map;

public class ValidacionPedido {
    
    /**
     * Valida las reglas de negocio en el servidor (segunda barrera de seguridad).
     * @param mesaId ID de la mesa
     * @param items Lista de platos en la comanda
     * @param mozo Nombre del mozo solicitante
     * @throws IllegalArgumentException si la validación falla
     */
    public void validar(int mesaId, List<Map<String, Object>> items, String mozo) {
        // 1. Validaciones de integridad estructural
        if (mesaId <= 0 || mesaId > 14) {
            throw new IllegalArgumentException("Número de mesa inválido (rango permitido: 1-14).");
        }
        
        if (mozo == null || mozo.trim().isEmpty()) {
            throw new IllegalArgumentException("Debe especificar un mozo registrado para registrar el pedido.");
        }
        
        if (items == null || items.isEmpty()) {
            throw new IllegalArgumentException("La comanda está vacía. Debe seleccionar al menos un plato.");
        }
        
        // 2. Validaciones individuales de los platos
        for (Map<String, Object> item : items) {
            Object cantObj = item.get("cantidad");
            if (cantObj == null) {
                throw new IllegalArgumentException("Formato inválido: la cantidad no puede ser nula.");
            }
            
            int cantidad = ((Number) cantObj).intValue();
            if (cantidad <= 0) {
                throw new IllegalArgumentException("La cantidad solicitada debe ser mayor a cero.");
            }
            
            String nombrePlato = (String) item.get("nombre");
            if (nombrePlato == null || nombrePlato.trim().isEmpty()) {
                throw new IllegalArgumentException("El nombre del plato no es válido.");
            }
            
            // Simular regla de stock agotado en servidor (e.g. Pollo a la Brasa)
            if ("Pollo a la Brasa".equalsIgnoreCase(nombrePlato)) {
                throw new IllegalArgumentException("El plato '" + nombrePlato + "' se encuentra agotado en cocina.");
            }
        }
        
        // 3. Validar estado de la mesa en el servidor
        String estadoMesa = BaseDatos.getInstance().obtenerEstadoMesaEnMemoria(mesaId);
        if ("por_cobrar".equalsIgnoreCase(estadoMesa)) {
            throw new IllegalArgumentException("La mesa está bloqueada en proceso de facturación de pre-cuenta.");
        }
    }
}
