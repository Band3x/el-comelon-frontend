import React, { useState, useEffect } from 'react';
import { ValidadorFrontend } from '../utils/ValidadorFrontend';
import { apiService } from '../services/api';

export default function GestionarPedido({ mesa, dishes, onBack, onOrderSuccess, currentUser, showModal }) {
    // estado: useState para guardar y limpiar temporalmente los datos del carrito en el formulario
    const [cart, setCart] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('todos');

    // Cargar comanda previa si existe
    useEffect(() => {
        if (mesa && mesa.orderItems) {
            setCart(JSON.parse(JSON.stringify(mesa.orderItems)));
        } else {
            setCart([]);
        }
    }, [mesa]);

    const handleSearch = (e) => {
        setSearchQuery(e.target.value);
    };

    const handleCategoryChange = (category) => {
        setActiveCategory(category);
    };

    const filteredDishes = dishes.filter(dish => {
        const matchesCategory = activeCategory === 'todos' || dish.categoria === activeCategory;
        const matchesSearch = dish.nombre.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const addItemToCart = (dishId) => {
        const dish = dishes.find(d => d.id === dishId);
        if (!dish || !dish.disponible) return;

        setCart(prevCart => {
            const existing = prevCart.find(item => item.platoId === dishId && !item.enviado);
            if (existing) {
                return prevCart.map(item => 
                    (item.platoId === dishId && !item.enviado)
                        ? { ...item, cantidad: item.cantidad + 1 }
                        : item
                );
            } else {
                let defaultNota = '';
                if (dish.nombre === 'Lomo Saltado') defaultNota = 'Poco término, papas crocantes';
                if (dish.nombre === 'Ceviche Mixto') defaultNota = 'Sin cebolla';

                return [
                    ...prevCart,
                    {
                        platoId: dishId,
                        cantidad: 1,
                        nota: defaultNota,
                        enviado: false
                    }
                ];
            }
        });
    };

    const adjustQty = (dishId, delta) => {
        setCart(prevCart => {
            return prevCart.map(item => {
                if (item.platoId === dishId && !item.enviado) {
                    const newQty = item.cantidad + delta;
                    if (newQty <= 0) return null; // Filtrar
                    return { ...item, cantidad: newQty };
                }
                return item;
            }).filter(Boolean);
        });
    };

    const removeCartItem = (dishId) => {
        setCart(prevCart => prevCart.filter(item => !(item.platoId === dishId && !item.enviado)));
    };

    // Calcular Totales
    const subtotal = cart.reduce((acc, item) => {
        const dish = dishes.find(d => d.id === item.platoId);
        return acc + (dish ? dish.precio * item.cantidad : 0);
    }, 0);

    const igv = subtotal * 0.18;
    const total = subtotal + igv;

    // mozo: Mozo inicia la acción cuando selecciona la opción "Enviar a cocina" en la interfaz
    const handleSendToKitchen = async () => {
        const newItems = cart.filter(item => !item.enviado);
        
        // 4. validadorFrontend: Revisa que el pedido no esté vacío antes de enviar
        const validacion = ValidadorFrontend.validarPedido(newItems);
        if (!validacion.valido) {
            showModal('error', 'Pedido Vacío', validacion.mensaje);
            return;
        }

        try {
            // Mapear los items al formato del backend
            const itemsParaBackend = newItems.map(item => {
                const dish = dishes.find(d => d.id === item.platoId);
                return {
                    platoId: item.platoId,
                    nombre: dish ? dish.nombre : '',
                    cantidad: item.cantidad,
                    nota: item.nota
                };
            });

            const pedidoData = {
                mesaId: mesa.id,
                mesaNumero: mesa.numero,
                items: itemsParaBackend,
                mozo: currentUser ? currentUser.nombre : 'Pedro Mozo'
            };

            // 5. api: Envía la petición HTTP (POST) al backend de Java
            showModal('warning', 'Procesando...', 'Enviando comanda a la cocina...');
            const resultado = await apiService.enviarPedido(pedidoData);

            // Si es exitoso, actualizar carrito (limpiar temporales marcándolos como enviados)
            const updatedCart = cart.map(item => ({ ...item, enviado: true }));
            setCart(updatedCart);

            // 6. ui: Muestra modal de éxito al usuario
            showModal('success', '¡Pedido Exitoso!', `La comanda de la Mesa ${mesa.numero} fue enviada a la cocina (Ticket #${resultado.ticketId || 'OK'}).`);
            
            setTimeout(() => {
                onOrderSuccess(mesa.id, updatedCart, resultado.ticketId);
            }, 1800);

        } catch (error) {
            // 6. ui: Muestra errores de validación o mensajes del servidor
            showModal('error', 'Error del Servidor', error.message || 'No se pudo conectar con el backend de Java.');
        }
    };

    const handleIssuePrecuenta = () => {
        onBack();
        showModal('success', 'Pre-cuenta Emitida', `Se imprimió la pre-cuenta de la Mesa ${mesa.numero}.`);
    };

    const sentItems = cart.filter(item => item.enviado);
    const newItems = cart.filter(item => !item.enviado);

    return (
        <div id="mozo-order-taking" className="sub-view active">
            <div className="order-taking-layout">
                {/* Catálogo de Platos (Izquierda) */}
                <div className="catalog-panel">
                    <div className="catalog-header">
                        <button className="btn-back" onClick={onBack}>
                            <i className="fa-solid fa-arrow-left"></i> Volver a Mesas
                        </button>
                        <h3>Nuevo Pedido - Mesa {mesa.numero}</h3>
                        <div className="search-bar">
                            <i className="fa-solid fa-magnifying-glass"></i>
                            <input 
                                type="text" 
                                id="search-dishes" 
                                placeholder="Buscar platos..." 
                                value={searchQuery}
                                onChange={handleSearch}
                            />
                        </div>
                    </div>
                    <div className="category-tabs" id="category-tabs-container">
                        <button 
                            className={`cat-tab ${activeCategory === 'todos' ? 'active' : ''}`} 
                            onClick={() => handleCategoryChange('todos')}
                        >
                            Todos
                        </button>
                        <button 
                            className={`cat-tab ${activeCategory === 'entradas' ? 'active' : ''}`} 
                            onClick={() => handleCategoryChange('entradas')}
                        >
                            Entradas
                        </button>
                        <button 
                            className={`cat-tab ${activeCategory === 'fondos' ? 'active' : ''}`} 
                            onClick={() => handleCategoryChange('fondos')}
                        >
                            Platos Principales
                        </button>
                        <button 
                            className={`cat-tab ${activeCategory === 'postres' ? 'active' : ''}`} 
                            onClick={() => handleCategoryChange('postres')}
                        >
                            Postres
                        </button>
                        <button 
                            className={`cat-tab ${activeCategory === 'bebidas' ? 'active' : ''}`} 
                            onClick={() => handleCategoryChange('bebidas')}
                        >
                            Bebidas
                        </button>
                    </div>
                    <div className="catalog-grid" id="catalog-container">
                        {filteredDishes.map(dish => (
                            <div key={dish.id} className={`dish-card ${dish.disponible ? '' : 'out-of-stock'}`}>
                                <div className="dish-info">
                                    <span className={`badge-stock ${dish.disponible ? 'in' : 'out'}`}>
                                        {dish.disponible ? 'Disponible' : 'Agotado'}
                                    </span>
                                    <h5>{dish.nombre}</h5>
                                    <p>{dish.descripcion}</p>
                                </div>
                                <div className="dish-bottom">
                                    <span className="dish-price">S/ {dish.precio.toFixed(2)}</span>
                                    <button 
                                        className="btn-add-item" 
                                        onClick={() => addItemToCart(dish.id)} 
                                        disabled={!dish.disponible}
                                    >
                                        <i className="fa-solid fa-plus"></i>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Detalle del Pedido Actual (Derecha) */}
                <div className="order-sidebar">
                    <div className="sidebar-header">
                        <h4>Detalle del Pedido</h4>
                        <span className="badge" id="order-status-badge">
                            {mesa.estado === 'libre' && newItems.length > 0 ? 'NUEVO' : mesa.estado.toUpperCase()}
                        </span>
                    </div>
                    
                    <div className="order-items-list" id="order-items-container">
                        {/* Grupo YA ENVIADOS */}
                        {sentItems.length > 0 && (
                            <>
                                <div className="divider-group-label">
                                    <i className="fa-solid fa-circle-check"></i> Ya Enviado a Cocina
                                </div>
                                {sentItems.map((item, idx) => {
                                    const dish = dishes.find(d => d.id === item.platoId);
                                    return (
                                        <div key={`sent-${idx}`} className="order-item-row sent">
                                            <div className="order-item-header">
                                                <span>{dish ? dish.nombre : 'Plato'}</span>
                                                <span>S/ {dish ? (dish.precio * item.cantidad).toFixed(2) : '0.00'}</span>
                                            </div>
                                            {item.nota && (
                                                <div className="order-item-notes">
                                                    <i className="fa-solid fa-comment-dots"></i> {item.nota}
                                                </div>
                                            )}
                                            <div className="order-item-controls">
                                                <span className="qty-val">{item.cantidad} unidades</span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </>
                        )}

                        {/* Grupo NUEVOS */}
                        {newItems.length > 0 && (
                            <>
                                <div className="divider-group-label">
                                    <i className="fa-solid fa-circle-plus"></i> Nuevos por Enviar
                                </div>
                                {newItems.map((item, idx) => {
                                    const dish = dishes.find(d => d.id === item.platoId);
                                    return (
                                        <div key={`new-${idx}`} className="order-item-row">
                                            <div className="order-item-header">
                                                <span>{dish ? dish.nombre : 'Plato'}</span>
                                                <span>S/ {dish ? (dish.precio * item.cantidad).toFixed(2) : '0.00'}</span>
                                            </div>
                                            {item.nota && (
                                                <div className="order-item-notes">
                                                    <i className="fa-solid fa-comment-dots"></i> {item.nota}
                                                </div>
                                            )}
                                            <div className="order-item-controls">
                                                <div className="qty-control">
                                                    <button className="qty-btn" onClick={() => adjustQty(item.platoId, -1)}>
                                                        <i className="fa-solid fa-minus"></i>
                                                    </button>
                                                    <span className="qty-val">{item.cantidad}</span>
                                                    <button className="qty-btn" onClick={() => adjustQty(item.platoId, 1)}>
                                                        <i className="fa-solid fa-plus"></i>
                                                    </button>
                                                </div>
                                                <button className="btn-remove-item" onClick={() => removeCartItem(item.platoId)}>
                                                    <i className="fa-solid fa-trash-can"></i>
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </>
                        )}

                        {cart.length === 0 && (
                            <p style={{ textAlign: 'center', color: 'var(--color-muted)', padding: '40px 10px' }}>
                                El pedido está vacío. Seleccione platos del catálogo.
                            </p>
                        )}
                    </div>

                    <div className="order-summary-box">
                        <div className="summary-line">
                            <span>Subtotal</span>
                            <span id="order-subtotal">S/ {subtotal.toFixed(2)}</span>
                        </div>
                        <div className="summary-line">
                            <span>IGV (18%)</span>
                            <span id="order-igv">S/ {igv.toFixed(2)}</span>
                        </div>
                        <div className="summary-line total">
                            <span>Total</span>
                            <span id="order-total">S/ {total.toFixed(2)}</span>
                        </div>
                        <div className="order-actions">
                            <button className="btn-secondary" onClick={onBack}>Cancelar</button>
                            {(mesa.estado === 'libre' || newItems.length > 0) ? (
                                <button className="btn-primary" id="btn-send-kitchen" onClick={handleSendToKitchen}>
                                    <i className="fa-solid fa-paper-plane"></i> Enviar a Cocina
                                </button>
                            ) : (
                                <button className="btn-accent" id="btn-issue-precuenta" onClick={handleIssuePrecuenta}>
                                    <i className="fa-solid fa-file-invoice-dollar"></i> Emitir Pre-cuenta
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
