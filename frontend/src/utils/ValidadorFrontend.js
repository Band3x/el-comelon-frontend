export const ValidadorFrontend = {
    /**
     * Revisa que el pedido no esté vacío antes de enviar la petición.
     * @param {Array} items - Los platos en el carrito
     * @returns {Object} Result { valido: boolean, mensaje: string }
     */
    validarPedido: (items) => {
        if (!items || items.length === 0) {
            return {
                valido: false,
                mensaje: 'El pedido está vacío. Debe agregar al menos un plato para enviar a la cocina.'
            };
        }
        
        // Verificar que no haya ítems con cantidad inválida o menor/igual a cero
        const tieneCantidadesInvalidas = items.some(item => !item.cantidad || item.cantidad <= 0);
        if (tieneCantidadesInvalidas) {
            return {
                valido: false,
                mensaje: 'Todos los ítems agregados deben tener una cantidad válida mayor a cero.'
            };
        }
        
        return {
            valido: true,
            mensaje: 'El pedido es válido.'
        };
    }
};
