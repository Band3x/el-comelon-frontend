import React, { useState, useEffect } from 'react';
import GestionarPedido from './components/GestionarPedido';

// --- DATOS INICIALES SIMULADOS ---
const INITIAL_TABLES = [
    { id: 1, numero: 1, capacidad: 4, estado: 'libre', orderItems: null },
    { id: 2, numero: 2, capacidad: 2, estado: 'libre', orderItems: null },
    { id: 3, numero: 3, capacidad: 6, estado: 'libre', orderItems: null },
    { id: 4, numero: 4, capacidad: 4, estado: 'libre', orderItems: null },
    { id: 5, numero: 5, capacidad: 4, estado: 'libre', orderItems: null },
    { id: 6, numero: 6, capacidad: 2, estado: 'libre', orderItems: null },
    { id: 7, numero: 7, capacidad: 8, estado: 'libre', orderItems: null },
    { id: 8, numero: 8, capacidad: 4, estado: 'libre', orderItems: null },
    { id: 9, numero: 9, capacidad: 4, estado: 'libre', orderItems: null },
    { id: 10, numero: 10, capacidad: 2, estado: 'libre', orderItems: null },
    { id: 11, numero: 11, capacidad: 4, estado: 'libre', orderItems: null },
    { id: 12, numero: 12, capacidad: 4, estado: 'libre', orderItems: null },
    { id: 13, numero: 13, capacidad: 8, estado: 'libre', orderItems: null },
    { id: 14, numero: 14, capacidad: 2, estado: 'libre', orderItems: null }
];

const INITIAL_DISHES = [
    { id: 1, nombre: 'Lomo Saltado', descripcion: 'Lomo fino, tomate, papas fritas, arroz blanco.', precio: 35.00, categoria: 'fondos', disponible: true },
    { id: 2, nombre: 'Ceviche Mixto', descripcion: 'Pescado, mariscos, leche de tigre, choclo.', precio: 28.00, categoria: 'entradas', disponible: true },
    { id: 3, nombre: 'Ají de Gallina', descripcion: 'Pollo deshilachado en salsa de ají amarillo.', precio: 30.00, categoria: 'fondos', disponible: true },
    { id: 4, nombre: 'Pollo a la Brasa', descripcion: 'Cuarto de pollo con papas y ensalada.', precio: 38.00, categoria: 'fondos', disponible: false },
    { id: 5, nombre: 'Leche de Tigre', descripcion: 'Copa de leche de tigre concentrada con chicharrón.', precio: 12.00, categoria: 'entradas', disponible: true },
    { id: 6, nombre: 'Tres Leches', descripcion: 'Bizcocho bañado en tres tipos de leche con merengue.', precio: 12.00, categoria: 'postres', disponible: true },
    { id: 7, nombre: 'Arroz con Leche', descripcion: 'Postre tradicional limeño con canela.', precio: 8.00, categoria: 'postres', disponible: true },
    { id: 8, nombre: 'Inca Kola 1L', descripcion: 'Gaseosa Inca Kola helada de un litro.', precio: 12.00, categoria: 'bebidas', disponible: true },
    { id: 9, nombre: 'Chicha Morada Jarra', descripcion: 'Jarra de chicha de maíz morado natural.', precio: 15.00, categoria: 'bebidas', disponible: true }
];

const INITIAL_INVENTORY = [
    { id: 1, nombre: 'Lomo Fino Res', stockActual: 15.5, stockMinimo: 5.0, puntoReorden: 8.0, unidad: 'KG', estado: 'ok' },
    { id: 2, nombre: 'Pescado Lenguado', stockActual: 4.2, stockMinimo: 3.0, puntoReorden: 6.0, unidad: 'KG', estado: 'low' },
    { id: 3, nombre: 'Ají Amarillo Insumo', stockActual: 12.0, stockMinimo: 4.0, puntoReorden: 6.0, unidad: 'KG', estado: 'ok' },
    { id: 4, nombre: 'Pollo Entero', stockActual: 0.0, stockMinimo: 4.0, puntoReorden: 6.0, unidad: 'UND', estado: 'critical' },
    { id: 5, nombre: 'Arroz Extra', stockActual: 50.0, stockMinimo: 10.0, puntoReorden: 20.0, unidad: 'KG', estado: 'ok' },
    { id: 6, nombre: 'Papas Blancas', stockActual: 45.0, stockMinimo: 15.0, puntoReorden: 25.0, unidad: 'KG', estado: 'ok' }
];

const RECIPES = {
    1: [ { insumoId: 1, cantidad: 0.25 }, { insumoId: 5, cantidad: 0.15 }, { insumoId: 6, cantidad: 0.3 } ], // Lomo Saltado
    2: [ { insumoId: 2, cantidad: 0.3 } ], // Ceviche
    3: [ { insumoId: 3, cantidad: 0.1 }, { insumoId: 5, cantidad: 0.15 } ], // Aji gallina
    4: [ { insumoId: 4, cantidad: 0.25 }, { insumoId: 6, cantidad: 0.25 } ], // Pollo brasa
};

const INITIAL_STAFF = [
    { id: 1, nombre: 'Lesly Aranda Campos', dni: '10419452', rol: 'admin', username: 'lesly_admin', status: 'activo' },
    { id: 2, nombre: 'Pedro Infante', dni: '45293849', rol: 'mozo', username: 'pedro_mozo', status: 'activo' },
    { id: 3, nombre: 'Carlos Ramos', dni: '32987654', rol: 'chef', username: 'carlos_chef', status: 'activo' },
    { id: 4, nombre: 'Ana Villanueva', dni: '71234098', rol: 'cajero', username: 'ana_cajera', status: 'activo' },
    { id: 5, nombre: 'María Quispe', dni: '45123789', rol: 'mozo', username: 'maria_mozo', status: 'activo' },
    { id: 6, nombre: 'Sofía Torres', dni: '71234098', rol: 'cajero', username: 'sofia_caja', status: 'activo' },
    { id: 7, nombre: 'Luis Paredes', dni: '48765321', rol: 'almacenero', username: 'luis_almacen', status: 'activo' },
    { id: 8, nombre: 'Valentina Cruz', dni: '73456123', rol: 'mozo', username: 'valentina_mozo', status: 'activo' },
    { id: 9, nombre: 'Jorge Medina', dni: '55678432', rol: 'chef', username: 'jorge_cocinero', status: 'inactivo' },
    { id: 10, nombre: 'Pedro Huanca', dni: '52347890', rol: 'chef', username: 'pedro_cocinero', status: 'activo' }
];

const DEMO_CLIENTS = {
    '72839485': 'Juan Pérez',
    '45293849': 'Ana María Gómez',
    '20543928124': 'Mariscos del Norte S.A.C.',
    '20102938475': 'Pesquera Piura E.I.R.L.'
};

export default function App() {
    // --- ESTADOS GLOBALES ---
    const [currentUser, setCurrentUser] = useState(null);
    const [currentRole, setCurrentRole] = useState('login');
    const [tables, setTables] = useState(INITIAL_TABLES);
    const [dishes, setDishes] = useState(INITIAL_DISHES);
    const [inventory, setInventory] = useState(INITIAL_INVENTORY);
    const [staff, setStaff] = useState(INITIAL_STAFF);
    const [kitchenQueue, setKitchenQueue] = useState([]);
    const [caja, setCaja] = useState({
        estado: 'CERRADA',
        montoApertura: 0,
        montoActual: 0,
        ventasTotales: 0
    });

    // Control de Vistas Auxiliares
    const [selectedTableId, setSelectedTableId] = useState(null);
    const [billingTableId, setBillingTableId] = useState(null);
    const [billingDocType, setBillingDocType] = useState('boleta');
    const [billingDocNumber, setBillingDocNumber] = useState('');
    const [billingClientName, setBillingClientName] = useState('');
    const [billingClientEmail, setBillingClientEmail] = useState('');

    // Control de Pestañas en Admin
    const [activeAdminTab, setActiveAdminTab] = useState('staff');
    const [activeStaffFilter, setActiveStaffFilter] = useState('todos');

    // Modales
    const [modal, setModal] = useState({ show: false, type: 'success', title: '', message: '' });
    const [staffModal, setStaffModal] = useState({ show: false, editId: null, name: '', dni: '', role: 'mozo', username: '', status: 'activo' });
    const [kitchenDetailComanda, setKitchenDetailComanda] = useState(null);
    const [ticketReceipt, setTicketReceipt] = useState(null);

    // Login local temporales
    const [usernameInput, setUsernameInput] = useState('');
    const [passwordInput, setPasswordInput] = useState('');

    // Caja inicial temporales
    const [cajaInitialInput, setCajaInitialInput] = useState('');

    // --- MANEJO DE MODAL GENERAL ---
    const showGlobalModal = (type, title, message) => {
        setModal({ show: true, type, title, message });
    };

    const closeGlobalModal = () => {
        setModal({ ...modal, show: false });
    };

    // --- ACCIONES DE SESIÓN ---
    const handleLogin = (e) => {
        e.preventDefault();
        const matched = staff.find(u => u.username === usernameInput.trim() && u.status === 'activo');
        if (matched && passwordInput === '1234') {
            setCurrentUser(matched);
            showGlobalModal('success', '¡Credenciales Correctas!', `Redirigiendo a tu panel como ${matched.rol.toUpperCase()}...`);
            setTimeout(() => {
                closeGlobalModal();
                switchRole(matched.rol);
            }, 1500);
        } else {
            showGlobalModal('error', '¡Error de Validación!', 'Credenciales incorrectas o usuario inactivo.');
        }
    };

    const fillLogin = (u, p) => {
        setUsernameInput(u);
        setPasswordInput(p);
    };

    const switchRole = (role) => {
        setCurrentRole(role);
        setSelectedTableId(null);
        setBillingTableId(null);
    };

    // --- ACCIONES DE PEDIDOS (MOZO) ---
    const handleSelectMesa = (mesaId) => {
        setSelectedTableId(mesaId);
    };

    const handleOrderSuccess = (mesaId, updatedCart, ticketId) => {
        // Actualizar el estado de la mesa a ocupada con sus items
        setTables(prev => prev.map(t => {
            if (t.id === mesaId) {
                return { ...t, estado: 'ocupada', orderItems: updatedCart };
            }
            return t;
        }));

        // Añadir a cola de cocina
        const ticketNum = ticketId || Math.floor(Math.random() * 900) + 100;
        const newItems = updatedCart.filter(item => !item.enviado || item.cantidad > 0); // Para demo simplificada

        const comandaParaCocina = {
            id: ticketNum,
            mesaId: mesaId,
            mesaNumero: tables.find(t => t.id === mesaId).numero,
            items: newItems.map(item => {
                const d = dishes.find(dish => dish.id === item.platoId);
                return { nombre: d ? d.nombre : 'Plato', cantidad: item.cantidad, nota: item.nota };
            }),
            fechaHora: new Date(),
            estado: 'cola',
            mozo: currentUser ? currentUser.nombre : 'Pedro Mozo'
        };

        setKitchenQueue(prev => [...prev, comandaParaCocina]);
        setSelectedTableId(null);
    };

    // --- ACCIONES DE COCINA ---
    const handleAdvanceKitchenState = (comandaId, newState) => {
        setKitchenQueue(prev => prev.map(c => {
            if (c.id === comandaId) {
                return { ...c, estado: newState };
            }
            return c;
        }));

        const comanda = kitchenQueue.find(c => c.id === comandaId);
        if (newState === 'listo') {
            setTables(prev => prev.map(t => {
                if (t.id === comanda.mesaId) {
                    return { ...t, estado: 'atendida' };
                }
                return t;
            }));
        }

        setKitchenDetailComanda(null);
        showGlobalModal('success', 'Comanda Actualizada', `Ticket #${comandaId} avanzado a: ${newState.toUpperCase()}`);
        setTimeout(closeGlobalModal, 1200);
    };

    const handleMarkUnavailable = (comandaId) => {
        setKitchenDetailComanda(null);
        showGlobalModal('error', 'Insumo Agotado', 'El plato se marcó como Agotado y se notificó al salón.');
        setTimeout(closeGlobalModal, 2000);
    };

    // --- ACCIONES DE CAJA ---
    const handleOpenCaja = () => {
        const amt = parseFloat(cajaInitialInput);
        if (isNaN(amt) || amt < 0) {
            showGlobalModal('error', 'Monto Inválido', 'Ingrese un monto inicial válido.');
            return;
        }

        setCaja({
            estado: 'ABIERTA',
            montoApertura: amt,
            montoActual: amt,
            ventasTotales: 0
        });
        showGlobalModal('success', 'Caja Iniciada', `Turno abierto con S/ ${amt.toFixed(2)}.`);
        setTimeout(closeGlobalModal, 1500);
    };

    const handleCloseCaja = () => {
        const totalVentas = caja.ventasTotales;
        const totalEsperado = caja.montoActual;

        setCaja({
            estado: 'CERRADA',
            montoApertura: 0,
            montoActual: 0,
            ventasTotales: 0
        });

        showGlobalModal('success', 'Cierre de Caja Exitoso', `Cierre finalizado. Ventas: S/ ${totalVentas.toFixed(2)}. Total Efectivo: S/ ${totalEsperado.toFixed(2)}.`);
        setTimeout(closeGlobalModal, 2000);
    };

    const handleSelectMesaBilling = (mesaId) => {
        setBillingTableId(mesaId);
        setBillingDocNumber('');
        setBillingClientName('');
        setBillingClientEmail('');
        setBillingDocType('boleta');
    };

    const handleAutoSearchClient = (num) => {
        setBillingDocNumber(num);
        if (DEMO_CLIENTS[num]) {
            setBillingClientName(DEMO_CLIENTS[num]);
            setBillingClientEmail(num.length === 11 ? 'ventas@mariscosnorte.com' : 'juan.perez@gmail.com');
        }
    };

    const handleProcessPayment = () => {
        const t = tables.find(tab => tab.id === billingTableId);
        if (!t || !t.orderItems) return;

        if (billingDocType === 'factura' && billingDocNumber.length !== 11) {
            showGlobalModal('error', 'Error de Validación', 'El RUC debe contener 11 dígitos.');
            return;
        }
        if (billingClientName.trim() === '') {
            showGlobalModal('error', 'Error de Validación', 'Ingrese la razón social o nombre del cliente.');
            return;
        }

        // Calcular total
        const sub = t.orderItems.reduce((acc, item) => {
            const d = dishes.find(dish => dish.id === item.platoId);
            return acc + (d ? d.precio * item.cantidad : 0);
        }, 0);
        const tax = sub * 0.18;
        const tot = sub + tax;

        // Deducción en Almacén (Simulación)
        setInventory(prevInv => {
            return prevInv.map(ins => {
                let currentStock = ins.stockActual;
                t.orderItems.forEach(item => {
                    const recipe = RECIPES[item.platoId];
                    if (recipe) {
                        const ing = recipe.find(r => r.insumoId === ins.id);
                        if (ing) {
                            currentStock = Math.max(0, currentStock - (ing.cantidad * item.cantidad));
                        }
                    }
                });

                let status = 'ok';
                if (currentStock <= ins.stockMinimo) status = 'critical';
                else if (currentStock <= ins.puntoReorden) status = 'low';

                return { ...ins, stockActual: currentStock, estado: status };
            });
        });

        // Registrar venta
        setCaja(prevCaja => ({
            ...prevCaja,
            montoActual: prevCaja.montoActual + tot,
            ventasTotales: prevCaja.ventasTotales + tot
        }));

        // Generar ticket
        const correlativo = String(Math.floor(Math.random() * 8900) + 1100);
        const docText = `${billingDocType === 'boleta' ? 'B001' : 'F001'}-${correlativo}`;

        setTicketReceipt({
            numero: docText,
            cliente: billingClientName,
            documento: billingDocNumber || '00000000',
            tipoDoc: billingDocType,
            fecha: new Date().toLocaleString(),
            items: t.orderItems.map(item => {
                const d = dishes.find(dish => dish.id === item.platoId);
                return { nombre: d ? d.nombre : 'Plato', cantidad: item.cantidad, total: d ? d.precio * item.cantidad : 0 };
            }),
            subtotal: sub,
            igv: tax,
            total: tot,
            hash: Math.random().toString(16).substring(2, 8) + '...' + Math.random().toString(16).substring(2, 6)
        });

        // Liberar mesa
        setTables(prev => prev.map(tab => {
            if (tab.id === billingTableId) {
                return { ...tab, estado: 'libre', orderItems: null };
            }
            return tab;
        }));

        setBillingTableId(null);
    };

    // --- ACCIONES DE ADMIN (PERSONAL & KARDEX) ---
    const handleSaveStaff = (e) => {
        e.preventDefault();
        const { editId, name, dni, role, username, status } = staffModal;
        if (editId === null) {
            const nextId = staff.length + 1;
            setStaff([...staff, { id: nextId, nombre: name, dni, rol: role, username, status }]);
            showGlobalModal('success', '¡Personal Guardado!', `Se registró exitosamente a ${name}.`);
        } else {
            setStaff(prev => prev.map(s => {
                if (s.id === editId) {
                    return { ...s, nombre: name, dni, rol: role, username, status };
                }
                return s;
            }));
            showGlobalModal('success', 'Personal Actualizado', `Cambios de ${name} guardados.`);
        }
        setStaffModal({ ...staffModal, show: false });
        setTimeout(closeGlobalModal, 1500);
    };

    const handleEditStaff = (person) => {
        setStaffModal({
            show: true,
            editId: person.id,
            name: person.nombre,
            dni: person.dni,
            role: person.rol,
            username: person.username,
            status: person.status
        });
    };

    const handleToggleStaffStatus = (id) => {
        setStaff(prev => prev.map(s => {
            if (s.id === id) {
                const nextStatus = s.status === 'activo' ? 'inactivo' : 'activo';
                showGlobalModal('success', 'Estado Actualizado', `Estado de ${s.nombre} cambiado a ${nextStatus.toUpperCase()}.`);
                setTimeout(closeGlobalModal, 1200);
                return { ...s, status: nextStatus };
            }
            return s;
        }));
    };

    const handleAdjustInventory = (id) => {
        setInventory(prev => prev.map(ins => {
            if (ins.id === id) {
                const nextStock = ins.stockActual + 10.0;
                showGlobalModal('success', 'Ajuste de Kardex', `Se sumaron +10.00 ${ins.unidad} a ${ins.nombre}.`);
                setTimeout(closeGlobalModal, 1200);
                return { ...ins, stockActual: nextStock, estado: nextStock > ins.puntoReorden ? 'ok' : 'low' };
            }
            return ins;
        }));
    };

    return (
        <div className="react-root-app">
            {/* BARRA DE CONTROL DEL SIMULADOR */}
            <div className="simulation-controller">
                <div className="sim-brand">
                    <i className="fa-solid fa-shrimp logo-icon"></i>
                    <span>EL COMELÓN</span>
                    <small>SIMULADOR REACT</small>
                </div>
                <div className="role-selector-pills">
                    <button className={`role-pill ${currentRole === 'login' ? 'active' : ''}`} onClick={() => switchRole('login')}>
                        <i className="fa-solid fa-lock"></i> Login
                    </button>
                    <button className={`role-pill ${currentRole === 'mozo' ? 'active' : ''}`} onClick={() => switchRole('mozo')} disabled={!currentUser}>
                        <i className="fa-solid fa-utensils"></i> Mozo
                    </button>
                    <button className={`role-pill ${currentRole === 'cocina' ? 'active' : ''}`} onClick={() => switchRole('cocina')} disabled={!currentUser}>
                        <i className="fa-solid fa-fire-burner"></i> Cocina
                    </button>
                    <button className={`role-pill ${currentRole === 'caja' ? 'active' : ''}`} onClick={() => switchRole('caja')} disabled={!currentUser}>
                        <i className="fa-solid fa-cash-register"></i> Caja
                    </button>
                    <button className={`role-pill ${currentRole === 'admin' ? 'active' : ''}`} onClick={() => switchRole('admin')} disabled={!currentUser}>
                        <i className="fa-solid fa-user-gear"></i> Admin
                    </button>
                </div>
                <div className="user-session-info" id="session-info">
                    <span className={`status-dot ${currentUser ? 'online' : 'offline'}`}></span>
                    <span id="session-username">{currentUser ? `${currentUser.nombre} (${currentUser.rol.toUpperCase()})` : 'Sin Sesión'}</span>
                </div>
            </div>

            {/* CONTENEDOR DE PANTALLAS */}
            <main id="app-container">
                {/* 1. VIEW LOGIN */}
                {currentRole === 'login' && (
                    <section id="view-login" className="view-section active">
                        <div className="login-wrapper">
                            <div className="login-banner">
                                <div className="banner-overlay">
                                    <h2>El sabor marino en el corazón de Sechura</h2>
                                    <p>Platos criollos, mariscos frescos y la calidez norteña en cada detalle.</p>
                                    <div className="banner-badges">
                                        <span><i className="fa-solid fa-circle-check"></i> Comandas Digitales</span>
                                        <span><i className="fa-solid fa-circle-check"></i> Cocina en Tiempo Real</span>
                                    </div>
                                </div>
                            </div>
                            <div className="login-panel">
                                <div className="login-header">
                                    <i className="fa-solid fa-shrimp big-logo"></i>
                                    <h1>El Comelón</h1>
                                    <p>Sistema Web Interno</p>
                                </div>
                                <form id="login-form" onSubmit={handleLogin}>
                                    <div className="form-group">
                                        <label htmlFor="username"><i className="fa-regular fa-user"></i> Usuario o Correo</label>
                                        <input 
                                            type="text" 
                                            id="username" 
                                            placeholder="ej: lesly_admin o pedro_mozo" 
                                            value={usernameInput} 
                                            onChange={(e) => setUsernameInput(e.target.value)} 
                                            required 
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="password"><i className="fa-regular fa-key"></i> Contraseña</label>
                                        <div className="password-input-wrapper">
                                            <input 
                                                type="password" 
                                                id="password" 
                                                placeholder="••••••••" 
                                                value={passwordInput}
                                                onChange={(e) => setPasswordInput(e.target.value)}
                                                required 
                                            />
                                        </div>
                                    </div>
                                    <button type="submit" className="btn-primary btn-block">Ingresar</button>
                                </form>
                                <div className="login-footer">
                                    <p>Demostración de Cuentas:</p>
                                    <div className="demo-accounts">
                                        <span onClick={() => fillLogin('lesly_admin', '1234')}>lesly_admin (Admin)</span>
                                        <span onClick={() => fillLogin('pedro_mozo', '1234')}>pedro_mozo (Mozo)</span>
                                        <span onClick={() => fillLogin('carlos_chef', '1234')}>carlos_chef (Chef)</span>
                                        <span onClick={() => fillLogin('ana_cajera', '1234')}>ana_cajera (Cajera)</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* 2. VIEW MOZO */}
                {currentRole === 'mozo' && (
                    <section id="view-mozo" className="view-section active">
                        {selectedTableId === null ? (
                            <div id="mozo-tables-map" className="sub-view active">
                                <div className="view-header-title">
                                    <h2>Panel de Salón - Mapa de Mesas</h2>
                                    <p>Gestiona los estados de atención y crea comandas para las 14 mesas del local.</p>
                                </div>
                                <div className="status-legend">
                                    <div className="legend-item"><span className="legend-dot libre"></span> Libre</div>
                                    <div className="legend-item"><span className="legend-dot ocupada"></span> Ocupada</div>
                                    <div className="legend-item"><span className="legend-dot atendida"></span> Cocina Entregada</div>
                                    <div className="legend-item"><span className="legend-dot por-cobrar"></span> Pre-cuenta</div>
                                </div>
                                <div className="tables-grid">
                                    {tables.map(table => (
                                        <div 
                                            key={table.id} 
                                            className={`table-card state-${table.estado}`}
                                            onClick={() => handleSelectMesa(table.id)}
                                        >
                                            <h3>Mesa {table.numero}</h3>
                                            <div className="cap"><i className="fa-solid fa-users"></i> {table.capacidad} pers.</div>
                                            <div className="status-tag">
                                                {table.estado === 'libre' && 'Libre'}
                                                {table.estado === 'ocupada' && 'Ocupada'}
                                                {table.estado === 'atendida' && 'Listo (Cocinado)'}
                                                {table.estado === 'por_cobrar' && 'Pre-cuenta'}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <GestionarPedido 
                                mesa={tables.find(t => t.id === selectedTableId)}
                                dishes={dishes}
                                onBack={() => setSelectedTableId(null)}
                                onOrderSuccess={handleOrderSuccess}
                                currentUser={currentUser}
                                showModal={showGlobalModal}
                            />
                        )}
                    </section>
                )}

                {/* 3. VIEW COCINA */}
                {currentRole === 'cocina' && (
                    <section id="view-cocina" className="view-section active">
                        <div className="view-header-title">
                            <h2>Panel de Control de Cocina</h2>
                            <p>Monitoreo y despacho de comandas en tiempo real.</p>
                        </div>
                        <div className="kitchen-kanban">
                            {/* Columna 1: En Cola */}
                            <div className="kanban-column">
                                <div className="column-header en-cola">
                                    <h3><i className="fa-regular fa-clock"></i> En Cola</h3>
                                    <span className="column-count">{kitchenQueue.filter(c => c.estado === 'cola').length}</span>
                                </div>
                                <div className="kanban-cards-container">
                                    {kitchenQueue.filter(c => c.estado === 'cola').map(comanda => (
                                        <div key={comanda.id} className="kitchen-card cola" onClick={() => setKitchenDetailComanda(comanda)}>
                                            <div className="card-header-info">
                                                <h4>Mesa {comanda.mesaNumero}</h4>
                                                <div className="timer"><i className="fa-regular fa-clock"></i> Reciente</div>
                                            </div>
                                            <ul className="card-items-preview">
                                                {comanda.items.slice(0, 3).map((item, i) => (
                                                    <li key={i}><span>{item.cantidad}x {item.nombre}</span></li>
                                                ))}
                                            </ul>
                                            <div className="card-footer">
                                                <span className="card-waiter">Mozo: {comanda.mozo.split(' ')[0]}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Columna 2: En Preparacion */}
                            <div className="kanban-column">
                                <div className="column-header preparando">
                                    <h3><i class="fa-solid fa-fire-burner"></i> Preparando</h3>
                                    <span className="column-count">{kitchenQueue.filter(c => c.estado === 'preparando').length}</span>
                                </div>
                                <div className="kanban-cards-container">
                                    {kitchenQueue.filter(c => c.estado === 'preparando').map(comanda => (
                                        <div key={comanda.id} className="kitchen-card preparando" onClick={() => setKitchenDetailComanda(comanda)}>
                                            <div className="card-header-info">
                                                <h4>Mesa {comanda.mesaNumero}</h4>
                                                <div className="timer"><i className="fa-regular fa-clock"></i> En fuego</div>
                                            </div>
                                            <ul className="card-items-preview">
                                                {comanda.items.slice(0, 3).map((item, i) => (
                                                    <li key={i}><span>{item.cantidad}x {item.nombre}</span></li>
                                                ))}
                                            </ul>
                                            <div className="card-footer">
                                                <span className="card-waiter">Mozo: {comanda.mozo.split(' ')[0]}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Columna 3: Listos */}
                            <div className="kanban-column">
                                <div className="column-header listos">
                                    <h3><i className="fa-regular fa-circle-check"></i> Listos</h3>
                                    <span className="column-count">{kitchenQueue.filter(c => c.estado === 'listo').length}</span>
                                </div>
                                <div className="kanban-cards-container">
                                    {kitchenQueue.filter(c => c.estado === 'listo').map(comanda => (
                                        <div key={comanda.id} className="kitchen-card listo" onClick={() => setKitchenDetailComanda(comanda)}>
                                            <div className="card-header-info">
                                                <h4>Mesa {comanda.mesaNumero}</h4>
                                                <div className="timer"><i className="fa-regular fa-circle-check"></i> Listo</div>
                                            </div>
                                            <ul className="card-items-preview">
                                                {comanda.items.slice(0, 3).map((item, i) => (
                                                    <li key={i}><span>{item.cantidad}x {item.nombre}</span></li>
                                                ))}
                                            </ul>
                                            <div className="card-footer">
                                                <span className="card-waiter">Mozo: {comanda.mozo.split(' ')[0]}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* 4. VIEW CAJA */}
                {currentRole === 'caja' && (
                    <section id="view-caja" className="view-section active">
                        <div className="caja-layout">
                            <div className="caja-main">
                                <div className="view-header-title">
                                    <h2>Gestión de Caja y Facturación</h2>
                                    <p>Realiza la apertura/cierre de turnos y emite comprobantes de pago.</p>
                                </div>
                                <div className="caja-cards-row">
                                    <div className="dashboard-card status-card" style={{ borderColor: caja.estado === 'ABIERTA' ? 'var(--color-libre)' : 'var(--border-color)' }}>
                                        <div className="card-icon"><i className="fa-solid fa-vault"></i></div>
                                        <div className="card-details">
                                            <h4>{caja.estado === 'ABIERTA' ? 'Caja Abierta' : 'Caja Cerrada'}</h4>
                                            <p>Turno del día</p>
                                        </div>
                                    </div>
                                    <div className="dashboard-card">
                                        <h3>S/ {caja.montoActual.toFixed(2)}</h3>
                                        <p>Saldo en Efectivo (Esperado)</p>
                                    </div>
                                    <div className="dashboard-card">
                                        <h3>S/ {caja.ventasTotales.toFixed(2)}</h3>
                                        <p>Ventas Totales</p>
                                    </div>
                                </div>

                                {caja.estado === 'CERRADA' ? (
                                    <div className="caja-action-panel card-box">
                                        <h3>Apertura de Caja</h3>
                                        <p>Ingrese el saldo inicial de efectivo ("sencillo") para habilitar operaciones.</p>
                                        <div className="inline-form">
                                            <input 
                                                type="number" 
                                                placeholder="Sencillo inicial (Ej: 150.00)" 
                                                value={cajaInitialInput}
                                                onChange={(e) => setCajaInitialInput(e.target.value)}
                                            />
                                            <button className="btn-primary" onClick={handleOpenCaja}>Iniciar Turno</button>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <div className="caja-action-panel card-box">
                                            <h3>Arqueo de Caja y Cierre</h3>
                                            <p>Al final del turno, realice el recuento físico para cerrar el turno contable.</p>
                                            <button className="btn-secondary" onClick={handleCloseCaja}>Cerrar Caja Diaria</button>
                                        </div>

                                        <div className="caja-sales-table card-box" id="caja-billing-tables-panel">
                                            <h3>Cuentas Pendientes por Cobrar</h3>
                                            <div className="tables-to-bill-grid">
                                                {tables.filter(t => t.estado !== 'libre').map(table => {
                                                    const sub = table.orderItems ? table.orderItems.reduce((acc, item) => {
                                                        const d = dishes.find(dish => dish.id === item.platoId);
                                                        return acc + (d ? d.precio * item.cantidad : 0);
                                                    }, 0) : 0;
                                                    const totalVal = sub * 1.18;
                                                    return (
                                                        <div 
                                                            key={table.id} 
                                                            className={`bill-table-pill ${billingTableId === table.id ? 'active' : ''}`}
                                                            onClick={() => handleSelectMesaBilling(table.id)}
                                                        >
                                                            <h5>Mesa {table.numero}</h5>
                                                            <span>Total: S/ {totalVal.toFixed(2)}</span>
                                                            <small style={{ color: `var(--color-${table.estado})`, fontWeight: '700' }}>{table.estado.toUpperCase()}</small>
                                                        </div>
                                                    );
                                                })}
                                                {tables.filter(t => t.estado !== 'libre').length === 0 && (
                                                    <p style={{ color: 'var(--color-muted)', fontSize: '0.85rem' }}>No hay mesas pendientes.</p>
                                                )}
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* FACTURACIÓN SIDEBAR */}
                            <div className="caja-billing-sidebar">
                                <div className="card-box">
                                    <h3>Facturación Electrónica SUNAT</h3>
                                    {billingTableId === null ? (
                                        <p className="section-desc">Seleccione una mesa para iniciar el cobro.</p>
                                    ) : (
                                        <div id="billing-detail-container">
                                            <div className="billing-mesa-info">
                                                <span>Mesa {tables.find(t => t.id === billingTableId).numero}</span>
                                                <span className={`badge ${tables.find(t => t.id === billingTableId).estado}`}>
                                                    {tables.find(t => t.id === billingTableId).estado.toUpperCase()}
                                                </span>
                                            </div>
                                            <hr className="divider" />
                                            <div className="billing-form">
                                                <div className="form-group">
                                                    <label>Tipo de Comprobante</label>
                                                    <div className="segmented-control">
                                                        <button className={`segment-btn ${billingDocType === 'boleta' ? 'active' : ''}`} onClick={() => setBillingDocType('boleta')}>Boleta</button>
                                                        <button className={`segment-btn ${billingDocType === 'factura' ? 'active' : ''}`} onClick={() => setBillingDocType('factura')}>Factura</button>
                                                    </div>
                                                </div>
                                                <div className="form-group">
                                                    <label>{billingDocType === 'boleta' ? 'DNI del Cliente' : 'RUC de la Empresa'}</label>
                                                    <div className="input-with-action">
                                                        <input 
                                                            type="text" 
                                                            placeholder={billingDocType === 'boleta' ? 'Ej: 72839485' : 'Ej: 20543928124'} 
                                                            value={billingDocNumber}
                                                            onChange={(e) => handleAutoSearchClient(e.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="form-group">
                                                    <label>Nombres / Razón Social</label>
                                                    <input 
                                                        type="text" 
                                                        placeholder="Nombre del cliente" 
                                                        value={billingClientName}
                                                        onChange={(e) => setBillingClientName(e.target.value)}
                                                    />
                                                </div>
                                                <div className="form-group">
                                                    <label>Correo Electrónico (Opcional)</label>
                                                    <input 
                                                        type="email" 
                                                        placeholder="Para envío de comprobante" 
                                                        value={billingClientEmail}
                                                        onChange={(e) => setBillingClientEmail(e.target.value)}
                                                    />
                                                </div>
                                            </div>
                                            <hr className="divider" />
                                            <div className="bill-totals">
                                                <div className="summary-line">
                                                    <span>Monto a Pagar</span>
                                                    <strong>
                                                        S/ {(
                                                            (tables.find(t => t.id === billingTableId).orderItems || []).reduce((acc, item) => {
                                                                const d = dishes.find(dish => dish.id === item.platoId);
                                                                return acc + (d ? d.precio * item.cantidad : 0);
                                                            }, 0) * 1.18
                                                        ).toFixed(2)}
                                                    </strong>
                                                </div>
                                            </div>
                                            <button className="btn-accent btn-block" onClick={handleProcessPayment}>
                                                <i className="fa-solid fa-receipt"></i> Registrar Pago y SUNAT
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* 5. VIEW ADMIN */}
                {currentRole === 'admin' && (
                    <section id="view-admin" className="view-section active">
                        <div className="admin-layout">
                            <div className="admin-tabs">
                                <button className={`admin-tab ${activeAdminTab === 'staff' ? 'active' : ''}`} onClick={() => setActiveAdminTab('staff')}>
                                    <i className="fa-solid fa-users"></i> Control de Personal
                                </button>
                                <button className={`admin-tab ${activeAdminTab === 'inventory' ? 'active' : ''}`} onClick={() => setActiveAdminTab('inventory')}>
                                    <i className="fa-solid fa-boxes-stacked"></i> Kardex de Insumos
                                </button>
                            </div>

                            {activeAdminTab === 'staff' && (
                                <div className="admin-tab-content active">
                                    <div className="view-header-title admin-header-flex">
                                        <div>
                                            <h2>Gestión de Colaboradores</h2>
                                            <p>Administra los accesos y roles de tu equipo.</p>
                                        </div>
                                        <button className="btn-primary" onClick={() => setStaffModal({ show: true, editId: null, name: '', dni: '', role: 'mozo', username: '', status: 'activo' })}>
                                            <i className="fa-solid fa-plus"></i> Nuevo Personal
                                        </button>
                                    </div>
                                    <div className="staff-filters">
                                        {['todos', 'mozo', 'cajero', 'chef', 'admin'].map(r => (
                                            <button 
                                                key={r} 
                                                className={`filter-pill ${activeStaffFilter === r ? 'active' : ''}`}
                                                onClick={() => setActiveStaffFilter(r)}
                                            >
                                                {r.toUpperCase()}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="staff-grid">
                                        {staff.filter(s => activeStaffFilter === 'todos' || s.rol === activeStaffFilter).map(person => (
                                            <div key={person.id} className="staff-card">
                                                <span className={`staff-status-badge ${person.status}`}>{person.status.toUpperCase()}</span>
                                                <div className="staff-card-header">
                                                    <div className="staff-avatar">{person.nombre.charAt(0)}</div>
                                                    <div className="staff-info">
                                                        <h4>{person.nombre}</h4>
                                                        <span className="staff-role-badge">{person.rol}</span>
                                                    </div>
                                                </div>
                                                <div className="staff-card-body">
                                                    <p><strong>DNI:</strong> {person.dni}</p>
                                                    <p><strong>Usuario:</strong> {person.username}</p>
                                                </div>
                                                <div className="staff-card-actions">
                                                    <button className="btn-card-action edit" onClick={() => handleEditStaff(person)}>
                                                        <i className="fa-solid fa-pen"></i> Editar
                                                    </button>
                                                    <button className="btn-card-action delete" onClick={() => handleToggleStaffStatus(person.id)}>
                                                        <i className="fa-solid fa-power-off"></i> {person.status === 'activo' ? 'Desactivar' : 'Activar'}
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeAdminTab === 'inventory' && (
                                <div className="admin-tab-content active">
                                    <div className="view-header-title">
                                        <h2>Control de Inventario y Kardex Físico</h2>
                                        <p>Monitorea en tiempo real el stock de insumos básicos.</p>
                                    </div>
                                    <div className="inventory-dashboard card-box">
                                        <table className="inventory-table">
                                            <thead>
                                                <tr>
                                                    <th>Insumo</th>
                                                    <th>Stock Actual</th>
                                                    <th>Stock Mínimo</th>
                                                    <th>Unidad</th>
                                                    <th>Estado</th>
                                                    <th>Acción</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {inventory.map(ins => (
                                                    <tr key={ins.id}>
                                                        <td><strong>{ins.nombre}</strong></td>
                                                        <td>{ins.stockActual.toFixed(2)}</td>
                                                        <td>{ins.stockMinimo.toFixed(2)}</td>
                                                        <td>{ins.unidad}</td>
                                                        <td>
                                                            <span className={`stock-tag ${ins.estado}`}>
                                                                {ins.estado === 'ok' && 'Suficiente'}
                                                                {ins.estado === 'low' && 'Punto Reorden'}
                                                                {ins.estado === 'critical' && 'Stock Crítico'}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            <button className="btn-secondary" style={{ padding: '4px 10px', fontSize: '0.75rem' }} onClick={() => handleAdjustInventory(ins.id)}>
                                                                <i className="fa-solid fa-plus-minus"></i> Ajustar
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}
                        </div>
                    </section>
                )}
            </main>

            {/* MODALES FLOTANTES */}
            {/* Modal General */}
            {modal.show && (
                <div className="modal-overlay active">
                    <div className="modal-box">
                        <div className={`modal-status-icon ${modal.type}`}>
                            {modal.type === 'success' && <i className="fa-solid fa-circle-check"></i>}
                            {modal.type === 'error' && <i className="fa-solid fa-circle-xmark"></i>}
                            {modal.type === 'warning' && <i className="fa-solid fa-triangle-exclamation"></i>}
                        </div>
                        <h3>{modal.title}</h3>
                        <p>{modal.message}</p>
                        <div className="modal-actions">
                            <button className="btn-primary btn-block" onClick={closeGlobalModal}>Entendido</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal Personal Form */}
            {staffModal.show && (
                <div className="modal-overlay active">
                    <div className="modal-box staff-modal">
                        <h3>{staffModal.editId === null ? 'Agregar Nuevo Personal' : 'Editar Datos de Colaborador'}</h3>
                        <form onSubmit={handleSaveStaff}>
                            <div className="form-group">
                                <label>Nombres y Apellidos</label>
                                <input 
                                    type="text" 
                                    required 
                                    value={staffModal.name} 
                                    onChange={(e) => setStaffModal({ ...staffModal, name: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label>DNI</label>
                                <input 
                                    type="text" 
                                    required 
                                    maxLength="8"
                                    value={staffModal.dni} 
                                    onChange={(e) => setStaffModal({ ...staffModal, dni: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label>Rol en el Sistema</label>
                                <select 
                                    value={staffModal.role} 
                                    onChange={(e) => setStaffModal({ ...staffModal, role: e.target.value })}
                                >
                                    <option value="mozo">Mozo (Toma Pedidos)</option>
                                    <option value="cajero">Cajero / Recepcionista</option>
                                    <option value="chef">Chef / Ayudante de Cocina</option>
                                    <option value="admin">Administrador</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Nombre de Usuario</label>
                                <input 
                                    type="text" 
                                    required 
                                    value={staffModal.username} 
                                    onChange={(e) => setStaffModal({ ...staffModal, username: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label>Estado</label>
                                <select 
                                    value={staffModal.status} 
                                    onChange={(e) => setStaffModal({ ...staffModal, status: e.target.value })}
                                >
                                    <option value="activo">Activo</option>
                                    <option value="inactivo">Inactivo</option>
                                </select>
                            </div>
                            <div className="modal-actions flex-row">
                                <button type="button" className="btn-secondary" onClick={() => setStaffModal({ ...staffModal, show: false })}>Cancelar</button>
                                <button type="submit" className="btn-primary">Guardar Colaborador</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal Kitchen Detail */}
            {kitchenDetailComanda !== null && (
                <div className="modal-overlay active">
                    <div className="modal-box">
                        <h3>Mesa {kitchenDetailComanda.mesaNumero} - Ticket #{kitchenDetailComanda.id}</h3>
                        <p>Mozo: {kitchenDetailComanda.mozo} | Estado: {kitchenDetailComanda.estado.toUpperCase()}</p>
                        <hr className="divider" />
                        <ul className="kitchen-items-list">
                            {kitchenDetailComanda.items.map((item, idx) => (
                                <li key={idx} className="kitchen-item-detail">
                                    <div>
                                        <strong>{item.cantidad}x</strong> {item.nombre}
                                        {item.nota && <span className="note">* Nota: {item.nota}</span>}
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <div className="modal-actions flex-row">
                            {kitchenDetailComanda.estado === 'cola' && (
                                <>
                                    <button className="btn-secondary" onClick={() => handleMarkUnavailable(kitchenDetailComanda.id)}>Agotado / Cancelar</button>
                                    <button className="btn-primary" onClick={() => handleAdvanceKitchenState(kitchenDetailComanda.id, 'preparando')}>A Preparar</button>
                                </>
                            )}
                            {kitchenDetailComanda.estado === 'preparando' && (
                                <>
                                    <button className="btn-secondary" onClick={() => setKitchenDetailComanda(null)}>Cerrar</button>
                                    <button className="btn-accent" onClick={() => handleAdvanceKitchenState(kitchenDetailComanda.id, 'listo')}>Marcar Listo</button>
                                </>
                            )}
                            {kitchenDetailComanda.estado === 'listo' && (
                                <button className="btn-primary btn-block" onClick={() => setKitchenDetailComanda(null)}>Cerrar Despachado</button>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Modal Ticket Receipt */}
            {ticketReceipt !== null && (
                <div className="modal-overlay active">
                    <div className="modal-box ticket-receipt-modal">
                        <div className="ticket-brand">
                            <i className="fa-solid fa-shrimp"></i>
                            <h2>EL COMELÓN</h2>
                            <p>RESTAURANT EL COMELON S.A.C.</p>
                            <p>RUC: 10419452161</p>
                            <p>Sechura - Piura</p>
                        </div>
                        <div className="ticket-meta">
                            <p><strong>Nro. Comprobante:</strong> {ticketReceipt.numero}</p>
                            <p><strong>Fecha:</strong> {ticketReceipt.fecha}</p>
                            <p><strong>Cliente:</strong> {ticketReceipt.cliente}</p>
                            <p><strong>{ticketReceipt.tipoDoc.toUpperCase()}:</strong> {ticketReceipt.documento}</p>
                        </div>
                        <hr className="ticket-divider" />
                        <table className="ticket-table">
                            <thead>
                                <tr>
                                    <th>Cant.</th>
                                    <th>Plato</th>
                                    <th className="text-right">Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {ticketReceipt.items.map((item, idx) => (
                                    <tr key={idx}>
                                        <td>{item.cantidad}</td>
                                        <td>{item.nombre}</td>
                                        <td className="text-right">S/ {item.total.toFixed(2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <hr className="ticket-divider" />
                        <div className="ticket-totals">
                            <div className="ticket-total-line">
                                <span>OP. GRAVADA</span>
                                <span>S/ {ticketReceipt.subtotal.toFixed(2)}</span>
                            </div>
                            <div className="ticket-total-line">
                                <span>I.G.V. (18%)</span>
                                <span>S/ {ticketReceipt.igv.toFixed(2)}</span>
                            </div>
                            <div className="ticket-total-line grand-total">
                                <span>TOTAL A PAGAR</span>
                                <span>S/ {ticketReceipt.total.toFixed(2)}</span>
                            </div>
                        </div>
                        <hr className="ticket-divider" />
                        <div className="ticket-sunat">
                            <div className="sunat-qr-mock">
                                <i className="fa-solid fa-qrcode"></i>
                            </div>
                            <div className="sunat-hash">
                                <p>Representación impresa de la {ticketReceipt.tipoDoc === 'boleta' ? 'Boleta de Venta Electrónica' : 'Factura de Venta Electrónica'}.</p>
                                <p>Autorizado por SUNAT mediante PSE. Hash: {ticketReceipt.hash}</p>
                            </div>
                        </div>
                        <div className="modal-actions">
                            <button className="btn-primary btn-block" onClick={() => setTicketReceipt(null)}>Aceptar y Liberar Mesa</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
