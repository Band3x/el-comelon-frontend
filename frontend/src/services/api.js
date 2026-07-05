const API_BASE_URL = import.meta.env.VITE_API_URL || '';

export const apiService = {
    /**
     * Envía la petición HTTP (POST) al backend de Java.
     * @param {Object} pedidoData - Datos del pedido (mesaId, items, mozo)
     * @returns {Promise<Object>} Respuesta del servidor
     */
    enviarPedido: async (pedidoData) => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/pedidos`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(pedidoData),
            });
            
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || 'Error al procesar el pedido en el servidor.');
            }
            return data;
        } catch (error) {
            console.error('Error en apiService:', error);
            throw error;
        }
    }
};
