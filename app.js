// --- ESTADO GLOBAL SIMULADO ---
let appState = {
    currentUser: null,
    currentRole: 'login',
    
    // Mesas (14 en total, según pág. 5, 8, 54)
    tables: [
        { id: 1, numero: 1, capacidad: 4, estado: 'libre', orderId: null },
        { id: 2, numero: 2, capacidad: 2, estado: 'libre', orderId: null },
        { id: 3, numero: 3, capacidad: 6, estado: 'libre', orderId: null }, // Familiar
        { id: 4, numero: 4, capacidad: 4, estado: 'libre', orderId: null },
        { id: 5, numero: 5, capacidad: 4, estado: 'libre', orderId: null },
        { id: 6, numero: 6, capacidad: 2, estado: 'libre', orderId: null },
        { id: 7, numero: 7, capacidad: 8, estado: 'libre', orderId: null }, // Familiar
        { id: 8, numero: 8, capacidad: 4, estado: 'libre', orderId: null },
        { id: 9, numero: 9, capacidad: 4, estado: 'libre', orderId: null },
        { id: 10, numero: 10, capacidad: 2, estado: 'libre', orderId: null },
        { id: 11, numero: 11, capacidad: 4, estado: 'libre', orderId: null },
        { id: 12, numero: 12, capacidad: 4, estado: 'libre', orderId: null },
        { id: 13, numero: 13, capacidad: 8, estado: 'libre', orderId: null }, // Familiar
        { id: 14, numero: 14, capacidad: 2, estado: 'libre', orderId: null }
    ],

    // Catálogo de platos (según pág. 36, 38)
    dishes: [
        { id: 1, nombre: 'Lomo Saltado', descripcion: 'Lomo fino, tomate, papas fritas, arroz blanco.', precio: 35.00, categoria: 'fondos', disponible: true },
        { id: 2, nombre: 'Ceviche Mixto', descripcion: 'Pescado, mariscos, leche de tigre, choclo.', precio: 28.00, categoria: 'entradas', disponible: true },
        { id: 3, nombre: 'Ají de Gallina', descripcion: 'Pollo deshilachado en salsa de ají amarillo.', precio: 30.00, categoria: 'fondos', disponible: true },
        { id: 4, nombre: 'Pollo a la Brasa', descripcion: 'Cuarto de pollo con papas y ensalada.', precio: 38.00, categoria: 'fondos', disponible: false }, // Agotado para demo
        { id: 5, nombre: 'Leche de Tigre', descripcion: 'Copa de leche de tigre concentrada con chicharrón.', precio: 12.00, categoria: 'entradas', disponible: true },
        { id: 6, nombre: 'Tres Leches', descripcion: 'Bizcocho bañado en tres tipos de leche con merengue.', precio: 12.00, categoria: 'postres', disponible: true },
        { id: 7, nombre: 'Arroz con Leche', descripcion: 'Postre tradicional limeño con canela.', precio: 8.00, categoria: 'postres', disponible: true },
        { id: 8, nombre: 'Inca Kola 1L', descripcion: 'Gaseosa Inca Kola helada de un litro.', precio: 12.00, categoria: 'bebidas', disponible: true },
        { id: 9, nombre: 'Chicha Morada Jarra', descripcion: 'Jarra de chicha de maíz morado natural.', precio: 15.00, categoria: 'bebidas', disponible: true }
    ],

    // Insumos de almacén (según pág. 15, 58)
    inventory: [
        { id: 1, nombre: 'Lomo Fino Res', stockActual: 15.5, stockMinimo: 5.0, puntoReorden: 8.0, unidad: 'KG', estado: 'ok' },
        { id: 2, nombre: 'Pescado Lenguado', stockActual: 4.2, stockMinimo: 3.0, puntoReorden: 6.0, unidad: 'KG', estado: 'low' },
        { id: 3, nombre: 'Ají Amarillo Insumo', stockActual: 12.0, stockMinimo: 4.0, puntoReorden: 6.0, unidad: 'KG', estado: 'ok' },
        { id: 4, nombre: 'Pollo Entero', stockActual: 0.0, stockMinimo: 4.0, puntoReorden: 6.0, unidad: 'UND', estado: 'critical' }, // Crítico
        { id: 5, nombre: 'Arroz Extra', stockActual: 50.0, stockMinimo: 10.0, puntoReorden: 20.0, unidad: 'KG', estado: 'ok' },
        { id: 6, nombre: 'Papas Blancas', stockActual: 45.0, stockMinimo: 15.0, puntoReorden: 25.0, unidad: 'KG', estado: 'ok' }
    ],

    // Recetas (Mapeo Plato -> Insumos para simular deducción)
    recipes: {
        1: [ { insumoId: 1, cantidad: 0.25 }, { insumoId: 5, cantidad: 0.15 }, { insumoId: 6, cantidad: 0.3 } ], // Lomo Saltado
        2: [ { insumoId: 2, cantidad: 0.3 } ], // Ceviche
        3: [ { insumoId: 3, cantidad: 0.1 }, { insumoId: 5, cantidad: 0.15 } ], // Aji gallina
        4: [ { insumoId: 4, cantidad: 0.25 }, { insumoId: 6, cantidad: 0.25 } ], // Pollo brasa
    },

    // Colaboradores (10 en total, según pág. 10, 65)
    staff: [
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
    ],

    // Base de datos de pedidos y comandas en curso
    orders: {},
    kitchenQueue: [],
    
    // Control de Caja Diaria (pág. 60-61)
    caja: {
        estado: 'CERRADA',
        montoApertura: 0,
        montoActual: 0,
        ventasTotales: 0,
        transacciones: []
    },

    // Variables de UI activas
    activeMesaId: null,
    activeOrderCart: [], // { platoId, cantidad, nota, enviado (boolean) }
    billingMesaId: null,
    billingDocType: 'boleta'
};

// --- SIMULACIÓN DE CLIENTES FRECUENTES ---
const demoClients = {
    '72839485': 'Juan Pérez',
    '45293849': 'Ana María Gómez',
    '20543928124': 'Mariscos del Norte S.A.C.',
    '20102938475': 'Pesquera Piura E.I.R.L.'
};

// --- INICIALIZACIÓN ---
document.addEventListener("DOMContentLoaded", () => {
    renderTablesMap();
    renderCatalog();
    renderStaffList();
    renderInventoryTable();
    updateKitchenUI();
    checkCajaStatus();
});

// --- SISTEMA DE LOGIN Y SESIÓN ---
function fillLogin(username, password) {
    document.getElementById('username').value = username;
    document.getElementById('password').value = password;
}

function handleLogin(event) {
    event.preventDefault();
    const userVal = document.getElementById('username').value.trim();
    const passVal = document.getElementById('password').value;
    
    const matchedUser = appState.staff.find(u => u.username === userVal && u.status === 'activo');
    
    if (matchedUser && passVal === '1234') { // Contraseña demo por defecto es 1234
        appState.currentUser = matchedUser;
        
        // Actualizar barra de simulación
        document.getElementById('session-username').innerText = `${matchedUser.nombre} (${matchedUser.rol.toUpperCase()})`;
        const dot = document.querySelector('.status-dot');
        dot.className = 'status-dot online';
        
        // Habilitar pestañas de roles permitidas según caso de uso
        document.getElementById('btn-role-mozo').disabled = false;
        document.getElementById('btn-role-cocina').disabled = false;
        document.getElementById('btn-role-caja').disabled = false;
        document.getElementById('btn-role-admin').disabled = false;
        
        // Abrir alerta
        showModal('success', '¡Credenciales Correctas!', `Redirigiendo a tu panel como ${matchedUser.rol.toUpperCase()}...`);
        
        // Auto redirigir según el rol del usuario
        setTimeout(() => {
            closeModal();
            switchRole(matchedUser.rol);
        }, 1500);
        
    } else {
        showModal('error', '¡Error de Validación!', 'Credenciales incorrectas o usuario inactivo en el sistema.');
    }
}

function switchRole(roleName) {
    appState.currentRole = roleName;
    
    // Activar pestaña del navbar
    document.querySelectorAll('.role-pill').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Control visual de navegación principal
    document.querySelectorAll('.view-section').forEach(view => {
        view.classList.remove('active');
    });
    
    if (roleName === 'login') {
        document.querySelector('[onclick="switchRole(\'login\')"]').classList.add('active');
        document.getElementById('view-login').classList.add('active');
    } else if (roleName === 'mozo') {
        document.getElementById('btn-role-mozo').classList.add('active');
        document.getElementById('view-mozo').classList.add('active');
        renderTablesMap();
    } else if (roleName === 'cocina') {
        document.getElementById('btn-role-cocina').classList.add('active');
        document.getElementById('view-cocina').classList.add('active');
        updateKitchenUI();
    } else if (roleName === 'caja') {
        document.getElementById('btn-role-caja').classList.add('active');
        document.getElementById('view-caja').classList.add('active');
        checkCajaStatus();
    } else if (roleName === 'admin') {
        document.getElementById('btn-role-admin').classList.add('active');
        document.getElementById('view-admin').classList.add('active');
        renderStaffList();
        renderInventoryTable();
    }
}

// --- PANTALLA MOZO: A. MAPA DE MESAS (PAG. 53-54) ---
function renderTablesMap() {
    const container = document.getElementById('tables-container');
    container.innerHTML = '';
    
    appState.tables.forEach(table => {
        const card = document.createElement('div');
        card.className = `table-card state-${table.estado}`;
        card.onclick = () => selectMesa(table.id);
        
        let statusText = 'Libre';
        if (table.estado === 'ocupada') statusText = 'Ocupada';
        if (table.estado === 'atendida') statusText = 'Listo (Cocinado)';
        if (table.estado === 'por_cobrar') statusText = 'Pre-cuenta';
        
        card.innerHTML = `
            <h3>Mesa ${table.numero}</h3>
            <div class="cap"><i class="fa-solid fa-users"></i> ${table.capacidad} pers.</div>
            <div class="status-tag">${statusText}</div>
        `;
        container.appendChild(card);
    });
}

function selectMesa(mesaId) {
    const table = appState.tables.find(t => t.id === mesaId);
    appState.activeMesaId = mesaId;
    
    // Cargar comanda si ya existe en la mesa, o crear una vacía
    if (table.estado !== 'libre' && appState.orders[table.id]) {
        appState.activeOrderCart = JSON.parse(JSON.stringify(appState.orders[table.id]));
    } else {
        appState.activeOrderCart = [];
    }
    
    // Configurar encabezado del pedido
    document.getElementById('order-title-mesa').innerText = `Mesa ${table.numero} (Toma de Comanda)`;
    
    // Switch de pestañas del Mozo
    document.getElementById('mozo-tables-map').classList.remove('active');
    document.getElementById('mozo-order-taking').classList.add('active');
    
    updateCartUI();
}

function showTablesMap() {
    document.getElementById('mozo-order-taking').classList.remove('active');
    document.getElementById('mozo-tables-map').classList.add('active');
    renderTablesMap();
}

// --- PANTALLA MOZO: B. CATALOGO DE PLATOS Y CARRITO (PAG. 36-38) ---
function renderCatalog(filterCat = 'todos', searchVal = '') {
    const container = document.getElementById('catalog-container');
    container.innerHTML = '';
    
    let filtered = appState.dishes;
    if (filterCat !== 'todos') {
        filtered = filtered.filter(d => d.categoria === filterCat);
    }
    if (searchVal.trim() !== '') {
        filtered = filtered.filter(d => d.nombre.toLowerCase().includes(searchVal.toLowerCase()));
    }
    
    filtered.forEach(dish => {
        const card = document.createElement('div');
        card.className = `dish-card ${dish.disponible ? '' : 'out-of-stock'}`;
        
        card.innerHTML = `
            <div class="dish-info">
                <span class="badge-stock ${dish.disponible ? 'in' : 'out'}">
                    ${dish.disponible ? 'Disponible' : 'Agotado'}
                </span>
                <h5>${dish.nombre}</h5>
                <p>${dish.descripcion}</p>
            </div>
            <div class="dish-bottom">
                <span class="dish-price">S/ ${dish.precio.toFixed(2)}</span>
                <button class="btn-add-item" onclick="addItemToCart(${dish.id})" ${dish.disponible ? '' : 'disabled'}>
                    <i class="fa-solid fa-plus"></i>
                </button>
            </div>
        `;
        container.appendChild(card);
    });
}

function filterCategory(catName) {
    document.querySelectorAll('.cat-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.classList.add('active');
    renderCatalog(catName, document.getElementById('search-dishes').value);
}

function filterCatalog() {
    const activeTab = document.querySelector('.cat-tab.active');
    let cat = 'todos';
    if (activeTab) {
        // Extraer categoría del evento onclick o texto
        const txt = activeTab.innerText.toLowerCase();
        if (txt.includes('entrada')) cat = 'entradas';
        if (txt.includes('principal')) cat = 'fondos';
        if (txt.includes('postre')) cat = 'postres';
        if (txt.includes('bebida')) cat = 'bebidas';
    }
    renderCatalog(cat, document.getElementById('search-dishes').value);
}

function addItemToCart(dishId) {
    const dish = appState.dishes.find(d => d.id === dishId);
    
    // Validar si ya está en el carrito (y no ha sido enviado aún)
    const existing = appState.activeOrderCart.find(item => item.platoId === dishId && !item.enviado);
    
    if (existing) {
        existing.cantidad++;
    } else {
        // Preguntar una nota opcional de forma simulada
        let nota = '';
        if (dish.nombre === 'Lomo Saltado') nota = 'Poco término, papas crocantes';
        if (dish.nombre === 'Ceviche Mixto') nota = 'Sin cebolla';
        
        appState.activeOrderCart.push({
            platoId: dishId,
            cantidad: 1,
            nota: nota,
            enviado: false
        });
    }
    updateCartUI();
}

function updateCartUI() {
    const container = document.getElementById('order-items-container');
    container.innerHTML = '';
    
    const sentItems = appState.activeOrderCart.filter(i => i.enviado);
    const newItems = appState.activeOrderCart.filter(i => !i.enviado);
    
    // Grupo YA ENVIADOS (Bloqueados - Pág. 38)
    if (sentItems.length > 0) {
        const divLabel = document.createElement('div');
        divLabel.className = 'divider-group-label';
        divLabel.innerHTML = '<i class="fa-solid fa-circle-check"></i> Ya Enviado a Cocina';
        container.appendChild(divLabel);
        
        sentItems.forEach((item, index) => {
            const dish = appState.dishes.find(d => d.id === item.platoId);
            const row = document.createElement('div');
            row.className = 'order-item-row sent';
            row.innerHTML = `
                <div class="order-item-header">
                    <span>${dish.nombre}</span>
                    <span>S/ ${(dish.precio * item.cantidad).toFixed(2)}</span>
                </div>
                ${item.nota ? `<div class="order-item-notes"><i class="fa-solid fa-comment-dots"></i> ${item.nota}</div>` : ''}
                <div class="order-item-controls">
                    <span class="qty-val">${item.cantidad} unidades</span>
                </div>
            `;
            container.appendChild(row);
        });
    }
    
    // Grupo NUEVOS (Editables)
    if (newItems.length > 0) {
        const divLabel = document.createElement('div');
        divLabel.className = 'divider-group-label';
        divLabel.innerHTML = '<i class="fa-solid fa-circle-plus"></i> Nuevos por Enviar';
        container.appendChild(divLabel);
        
        newItems.forEach((item, index) => {
            const dish = appState.dishes.find(d => d.id === item.platoId);
            const row = document.createElement('div');
            row.className = 'order-item-row';
            row.innerHTML = `
                <div class="order-item-header">
                    <span>${dish.nombre}</span>
                    <span>S/ ${(dish.precio * item.cantidad).toFixed(2)}</span>
                </div>
                ${item.nota ? `<div class="order-item-notes"><i class="fa-solid fa-comment-dots"></i> ${item.nota}</div>` : ''}
                <div class="order-item-controls">
                    <div class="qty-control">
                        <button class="qty-btn" onclick="adjustQty(${item.platoId}, -1)"><i class="fa-solid fa-minus"></i></button>
                        <span class="qty-val">${item.cantidad}</span>
                        <button class="qty-btn" onclick="adjustQty(${item.platoId}, 1)"><i class="fa-solid fa-plus"></i></button>
                    </div>
                    <button class="btn-remove-item" onclick="removeCartItem(${item.platoId})">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            `;
            container.appendChild(row);
        });
    }
    
    if (appState.activeOrderCart.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--color-muted); padding: 40px 10px;">El pedido está vacío. Seleccione platos del catálogo.</p>';
    }
    
    // Totales
    let subtotal = 0;
    appState.activeOrderCart.forEach(item => {
        const dish = appState.dishes.find(d => d.id === item.platoId);
        subtotal += dish.precio * item.cantidad;
    });
    
    const igv = subtotal * 0.18;
    const total = subtotal + igv;
    
    document.getElementById('order-subtotal').innerText = `S/ ${subtotal.toFixed(2)}`;
    document.getElementById('order-igv').innerText = `S/ ${igv.toFixed(2)}`;
    document.getElementById('order-total').innerText = `S/ ${total.toFixed(2)}`;
    
    // Botones dinámicos según estado de la mesa
    const table = appState.tables.find(t => t.id === appState.activeMesaId);
    const btnSend = document.getElementById('btn-send-kitchen');
    const btnPrecuenta = document.getElementById('btn-issue-precuenta');
    
    if (table.estado === 'libre' || newItems.length > 0) {
        btnSend.classList.remove('hidden');
        btnPrecuenta.classList.add('hidden');
        document.getElementById('order-status-badge').innerText = 'NUEVO';
    } else {
        btnSend.classList.add('hidden');
        btnPrecuenta.classList.remove('hidden');
        document.getElementById('order-status-badge').innerText = table.estado.toUpperCase();
    }
}

function adjustQty(dishId, delta) {
    const item = appState.activeOrderCart.find(i => i.platoId === dishId && !i.enviado);
    if (item) {
        item.cantidad += delta;
        if (item.cantidad <= 0) {
            removeCartItem(dishId);
        } else {
            updateCartUI();
        }
    }
}

function removeCartItem(dishId) {
    appState.activeOrderCart = appState.activeOrderCart.filter(i => !(i.platoId === dishId && !i.enviado));
    updateCartUI();
}

// --- TRANSICIÓN: ENVIAR PEDIDO A COCINA (PAG. 39-40, 49) ---
function sendOrderToKitchen() {
    const newItems = appState.activeOrderCart.filter(i => !i.enviado);
    
    if (newItems.length === 0) {
        showModal('error', 'Pedido Vacío', 'Debe agregar al menos un plato nuevo para enviar a la cocina.');
        return;
    }
    
    // Cambiar estado a ENVIADO en el carrito local
    appState.activeOrderCart.forEach(i => i.enviado = true);
    
    // Guardar en base de datos global de pedidos
    appState.orders[appState.activeMesaId] = JSON.parse(JSON.stringify(appState.activeOrderCart));
    
    // Cambiar estado de la mesa a 'ocupada'
    const table = appState.tables.find(t => t.id === appState.activeMesaId);
    table.estado = 'ocupada';
    
    // Crear comanda de Cocina (Kanban Card)
    const ticketId = Math.floor(Math.random() * 900) + 100; // Ticket # de 3 cifras
    appState.kitchenQueue.push({
        id: ticketId,
        mesaId: table.id,
        mesaNumero: table.numero,
        items: newItems.map(item => {
            const dish = appState.dishes.find(d => d.id === item.platoId);
            return { nombre: dish.nombre, cantidad: item.cantidad, nota: item.nota };
        }),
        fechaHora: new Date(),
        estado: 'cola', // 'cola', 'preparando', 'listo'
        mozo: appState.currentUser ? appState.currentUser.nombre : 'Pedro Mozo'
    });
    
    showModal('success', '¡Pedido Exitoso!', `La comanda de la Mesa ${table.numero} fue enviada a la ticketera de cocina (Ticket #${ticketId}).`);
    
    setTimeout(() => {
        closeModal();
        showTablesMap();
        updateKitchenUI();
    }, 1800);
}

// --- PANTALLA 3: COCINA (TABLERO KANBAN) (PAG. 68-72) ---
function updateKitchenUI() {
    const colaContainer = document.getElementById('kitchen-cola');
    const prepContainer = document.getElementById('kitchen-preparando');
    const listoContainer = document.getElementById('kitchen-listos');
    
    colaContainer.innerHTML = '';
    prepContainer.innerHTML = '';
    listoContainer.innerHTML = '';
    
    let counts = { cola: 0, preparando: 0, listos: 0 };
    
    appState.kitchenQueue.forEach(comanda => {
        counts[comanda.estado]++;
        
        const card = document.createElement('div');
        card.className = `kitchen-card ${comanda.estado}`;
        card.onclick = () => openKitchenDetail(comanda.id);
        
        // Calcular tiempo de espera transcurrido
        const mins = Math.floor((new Date() - comanda.fechaHora) / 60000);
        const timeText = mins > 0 ? `${mins} min` : 'Hace instantes';
        
        let itemsList = '';
        comanda.items.slice(0, 3).forEach(i => {
            itemsList += `<li><span>${i.cantidad}x ${i.nombre}</span></li>`;
        });
        if (comanda.items.length > 3) {
            itemsList += `<li><span style="font-style:italic;">+ ${comanda.items.length - 3} platos más...</span></li>`;
        }
        
        card.innerHTML = `
            <div class="card-header-info">
                <h4>Mesa ${comanda.mesaNumero}</h4>
                <div class="timer"><i class="fa-regular fa-clock"></i> ${timeText}</div>
            </div>
            <ul class="card-items-preview">
                ${itemsList}
            </ul>
            <div class="card-footer">
                <span class="card-waiter">Mozo: ${comanda.mozo.split(' ')[0]}</span>
                ${comanda.items.some(i => i.nota) ? '<span class="card-has-notes"><i class="fa-solid fa-circle-exclamation"></i> Notas</span>' : ''}
            </div>
        `;
        
        if (comanda.estado === 'cola') colaContainer.appendChild(card);
        if (comanda.estado === 'preparando') prepContainer.appendChild(card);
        if (comanda.estado === 'listo') listoContainer.appendChild(card);
    });
    
    document.getElementById('count-cola').innerText = counts.cola;
    document.getElementById('count-preparando').innerText = counts.preparando;
    document.getElementById('count-listos').innerText = counts.listos;
}

function openKitchenDetail(comandaId) {
    const comanda = appState.kitchenQueue.find(c => c.id === comandaId);
    if (!comanda) return;
    
    document.getElementById('kitchen-detail-title').innerText = `Mesa ${comanda.mesaNumero} - Ticket #${comanda.id}`;
    document.getElementById('kitchen-detail-waiter').innerText = comanda.mozo;
    
    const mins = Math.floor((new Date() - comanda.fechaHora) / 60000);
    document.getElementById('kitchen-detail-time').innerText = `${mins} minutos`;
    
    const list = document.getElementById('kitchen-detail-items');
    list.innerHTML = '';
    comanda.items.forEach(i => {
        list.innerHTML += `
            <li class="kitchen-item-detail">
                <div>
                    <strong>${i.cantidad}x</strong> ${i.nombre}
                    ${i.nota ? `<span class="note">* Nota: ${i.nota}</span>` : ''}
                </div>
            </li>
        `;
    });
    
    // Acciones dinámicas de cocina según la columna
    const actions = document.getElementById('kitchen-modal-actions');
    actions.innerHTML = '';
    
    if (comanda.estado === 'cola') {
        actions.innerHTML = `
            <button class="btn-secondary" onclick="markKitchenItemUnavailable(${comanda.id})">Agotado / Cancelar</button>
            <button class="btn-primary" onclick="advanceKitchenState(${comanda.id}, 'preparando')">A Preparar</button>
        `;
    } else if (comanda.estado === 'preparando') {
        actions.innerHTML = `
            <button class="btn-secondary" onclick="closeKitchenModal()">Cerrar</button>
            <button class="btn-accent" onclick="advanceKitchenState(${comanda.id}, 'listo')">Marcar Listo</button>
        `;
    } else {
        actions.innerHTML = `<button class="btn-primary btn-block" onclick="closeKitchenModal()">Cerrar Despachado</button>`;
    }
    
    document.getElementById('modal-kitchen-detail').classList.add('active');
}

function closeKitchenModal() {
    document.getElementById('modal-kitchen-detail').classList.remove('active');
}

function advanceKitchenState(comandaId, newState) {
    const comanda = appState.kitchenQueue.find(c => c.id === comandaId);
    if (comanda) {
        comanda.estado = newState;
        
        // Si el estado pasa a listo, la mesa en salón cambia a 'atendida' automáticamente
        if (newState === 'listo') {
            const table = appState.tables.find(t => t.id === comanda.mesaId);
            if (table) {
                table.estado = 'atendida';
            }
        }
        
        closeKitchenModal();
        updateKitchenUI();
        renderTablesMap();
        
        showModal('success', 'Comanda Actualizada', `Ticket #${comanda.id} avanzado a: ${newState.toUpperCase()}`);
        setTimeout(closeModal, 1200);
    }
}

function markKitchenItemUnavailable(comandaId) {
    // Simular que el chef cancela un ítem
    closeKitchenModal();
    showModal('error', 'Insumo Agotado', 'El plato se marcó como Agotado y se notificó al salón.');
    setTimeout(closeModal, 2000);
}

// --- PANTALLA MOZO: C. EMITIR PRE-CUENTA (PAG. 15) ---
function issuePrecuenta() {
    const table = appState.tables.find(t => t.id === appState.activeMesaId);
    if (table) {
        table.estado = 'por_cobrar';
        showModal('success', 'Pre-cuenta Emitida', `Se imprimió la pre-cuenta de la Mesa ${table.numero}. El estado de la mesa cambió a "Por Cobrar".`);
        setTimeout(() => {
            closeModal();
            showTablesMap();
        }, 1500);
    }
}

// --- PANTALLA 4: CAJA Y FACTURACIÓN SUNAT (PAG. 31, 59-61) ---
function checkCajaStatus() {
    const balance = document.getElementById('caja-current-balance');
    const sales = document.getElementById('caja-total-sales');
    const statusText = document.getElementById('caja-status-text');
    const openPanel = document.getElementById('caja-open-close-panel');
    const billingPanel = document.getElementById('caja-billing-tables-panel');
    
    balance.innerText = appState.caja.montoActual.toFixed(2);
    sales.innerText = appState.caja.ventasTotales.toFixed(2);
    
    if (appState.caja.estado === 'ABIERTA') {
        statusText.innerText = 'Caja Abierta';
        statusText.parentElement.parentElement.style.borderColor = 'var(--color-libre)';
        openPanel.innerHTML = `
            <h3>Arqueo de Caja y Cierre</h3>
            <p>Al final del turno, realice el recuento físico para cerrar el turno contable.</p>
            <button class="btn-secondary" onclick="closeCaja()">Cerrar Caja Diaria</button>
        `;
        billingPanel.classList.remove('hidden');
        renderCajaBillingTables();
    } else {
        statusText.innerText = 'Caja Cerrada';
        statusText.parentElement.parentElement.style.borderColor = 'var(--border-color)';
        billingPanel.classList.add('hidden');
        document.getElementById('billing-detail-container').classList.add('hidden');
    }
}

function openCaja() {
    const amountVal = parseFloat(document.getElementById('caja-initial-amount').value);
    if (isNaN(amountVal) || amountVal < 0) {
        showModal('error', 'Monto Inválido', 'Ingrese un monto inicial de caja válido.');
        return;
    }
    
    appState.caja.estado = 'ABIERTA';
    appState.caja.montoApertura = amountVal;
    appState.caja.montoActual = amountVal;
    appState.caja.ventasTotales = 0;
    
    showModal('success', 'Caja Iniciada', `Turno de caja abierto exitosamente con S/ ${amountVal.toFixed(2)}.`);
    setTimeout(() => {
        closeModal();
        checkCajaStatus();
    }, 1500);
}

function closeCaja() {
    const totalVentas = appState.caja.ventasTotales;
    const totalEsperado = appState.caja.montoActual;
    
    appState.caja.estado = 'CERRADA';
    
    showModal('success', 'Cierre de Caja Exitoso', `Cierre finalizado. Ventas: S/ ${totalVentas.toFixed(2)}. Total Efectivo en Bóveda: S/ ${totalEsperado.toFixed(2)}.`);
    
    setTimeout(() => {
        closeModal();
        checkCajaStatus();
    }, 2000);
}

function renderCajaBillingTables() {
    const container = document.getElementById('tables-to-bill-container');
    container.innerHTML = '';
    
    const occupiedTables = appState.tables.filter(t => t.estado !== 'libre');
    
    occupiedTables.forEach(table => {
        const pill = document.createElement('div');
        pill.className = `bill-table-pill ${appState.billingMesaId === table.id ? 'active' : ''}`;
        pill.onclick = () => selectMesaForBilling(table.id);
        
        let totalVal = 0;
        if (appState.orders[table.id]) {
            appState.orders[table.id].forEach(item => {
                const dish = appState.dishes.find(d => d.id === item.platoId);
                totalVal += dish.precio * item.cantidad;
            });
        }
        
        // Incluir IGV en la previsualización
        totalVal = totalVal * 1.18;
        
        pill.innerHTML = `
            <h5>Mesa ${table.numero}</h5>
            <span>Total: S/ ${totalVal.toFixed(2)}</span>
            <small style="color:var(--color-${table.estado}); font-weight:700;">${table.estado.toUpperCase()}</small>
        `;
        container.appendChild(pill);
    });
    
    if (occupiedTables.length === 0) {
        container.innerHTML = '<p style="color: var(--color-muted); font-size:0.85rem; padding: 20px 0;">No hay mesas ocupadas por cobrar en este momento.</p>';
    }
}

function selectMesaForBilling(mesaId) {
    appState.billingMesaId = mesaId;
    renderCajaBillingTables();
    
    const table = appState.tables.find(t => t.id === mesaId);
    const detailContainer = document.getElementById('billing-detail-container');
    
    document.getElementById('bill-mesa-title').innerText = `Mesa ${table.numero}`;
    document.getElementById('bill-mesa-status').innerText = table.estado.toUpperCase();
    document.getElementById('bill-mesa-status').className = `badge ${table.estado}`;
    
    // Calcular total
    let totalVal = 0;
    appState.orders[table.id].forEach(item => {
        const dish = appState.dishes.find(d => d.id === item.platoId);
        totalVal += dish.precio * item.cantidad;
    });
    totalVal = totalVal * 1.18;
    
    document.getElementById('bill-total-amount').innerText = `S/ ${totalVal.toFixed(2)}`;
    
    // Limpiar campos de facturación
    document.getElementById('bill-doc-number').value = '';
    document.getElementById('bill-client-name').value = '';
    document.getElementById('bill-client-email').value = '';
    
    detailContainer.classList.remove('hidden');
    setDocumentType('boleta');
}

function setDocumentType(type) {
    appState.billingDocType = type;
    const btnBoleta = document.getElementById('btn-bill-boleta');
    const btnFactura = document.getElementById('btn-bill-factura');
    const lblDoc = document.getElementById('lbl-doc-num');
    const docInput = document.getElementById('bill-doc-number');
    
    if (type === 'boleta') {
        btnBoleta.classList.add('active');
        btnFactura.classList.remove('active');
        lblDoc.innerText = 'DNI del Cliente';
        docInput.placeholder = 'Ej: 72839485';
    } else {
        btnBoleta.classList.remove('active');
        btnFactura.classList.add('active');
        lblDoc.innerText = 'RUC de la Empresa';
        docInput.placeholder = 'Ej: 20543928124';
    }
}

function autoSearchClient() {
    const docNum = document.getElementById('bill-doc-number').value.trim();
    if (demoClients[docNum]) {
        document.getElementById('bill-client-name').value = demoClients[docNum];
        document.getElementById('bill-client-email').value = docNum.length === 11 ? 'ventas@mariscosnorte.com' : 'juan.perez@gmail.com';
    }
}

function searchClientAPI() {
    const docNum = document.getElementById('bill-doc-number').value.trim();
    if (demoClients[docNum]) {
        document.getElementById('bill-client-name').value = demoClients[docNum];
        showModal('success', 'Relleno de SUNAT/RENIEC', 'Datos del cliente recuperados exitosamente.');
        setTimeout(closeModal, 1000);
    } else {
        showModal('warning', 'Sin Registro', 'Documento no encontrado. Ingrese el nombre de forma manual.');
    }
}

// --- PROCESAR PAGO & DEDUCCIÓN DE STOCK (PAG. 31, 58, 61) ---
function processPayment() {
    const tableId = appState.billingMesaId;
    const docNum = document.getElementById('bill-doc-number').value.trim();
    const clientName = document.getElementById('bill-client-name').value.trim();
    
    if (appState.billingDocType === 'factura' && docNum.length !== 11) {
        showModal('error', 'Error de Validación', 'El número de RUC de facturación debe contener 11 dígitos.');
        return;
    }
    if (clientName === '') {
        showModal('error', 'Error de Validación', 'Ingrese el nombre o la razón social del cliente.');
        return;
    }
    
    // Obtener detalles del pedido
    const orderItems = appState.orders[tableId];
    let subtotal = 0;
    orderItems.forEach(item => {
        const dish = appState.dishes.find(d => d.id === item.platoId);
        subtotal += dish.precio * item.cantidad;
    });
    const igv = subtotal * 0.18;
    const total = subtotal + igv;
    
    // --- SIMULACIÓN: DEDUCCIÓN DE INGREDIENTES EN ALMACÉN (KARDEX) ---
    orderItems.forEach(item => {
        const recipe = appState.recipes[item.platoId];
        if (recipe) {
            recipe.forEach(ingredient => {
                const insumo = appState.inventory.find(i => i.id === ingredient.insumoId);
                if (insumo) {
                    const cantTotalDescuento = ingredient.cantidad * item.cantidad;
                    insumo.stockActual = Math.max(0, insumo.stockActual - cantTotalDescuento);
                    
                    // Modificar estado del stock
                    if (insumo.stockActual <= insumo.stockMinimo) {
                        insumo.estado = 'critical';
                    } else if (insumo.stockActual <= insumo.puntoReorden) {
                        insumo.estado = 'low';
                    } else {
                        insumo.estado = 'ok';
                    }
                }
            });
        }
    });
    
    // Registrar la venta en caja
    appState.caja.montoActual += total;
    appState.caja.ventasTotales += total;
    
    // Generar boleta / factura impresa
    const serie = appState.billingDocType === 'boleta' ? 'B001' : 'F001';
    const correlativo = String(Math.floor(Math.random() * 8900) + 1100);
    const docText = `${serie}-${correlativo}`;
    
    document.getElementById('ticket-number').innerText = docText;
    document.getElementById('ticket-date').innerText = new Date().toLocaleString();
    document.getElementById('ticket-client-name').innerText = clientName;
    document.getElementById('ticket-doc-field').innerHTML = `<strong>${appState.billingDocType.toUpperCase()}:</strong>`;
    document.getElementById('ticket-doc-val').innerText = docNum !== '' ? docNum : '00000000';
    
    const ticketItemsBody = document.getElementById('ticket-items-body');
    ticketItemsBody.innerHTML = '';
    orderItems.forEach(item => {
        const dish = appState.dishes.find(d => d.id === item.platoId);
        ticketItemsBody.innerHTML += `
            <tr>
                <td>${item.cantidad}</td>
                <td>${dish.nombre}</td>
                <td class="text-right">S/ ${(dish.precio * item.cantidad).toFixed(2)}</td>
            </tr>
        `;
    });
    
    document.getElementById('ticket-op-gravada').innerText = `S/ ${subtotal.toFixed(2)}`;
    document.getElementById('ticket-igv').innerText = `S/ ${igv.toFixed(2)}`;
    document.getElementById('ticket-grand-total').innerText = `S/ ${total.toFixed(2)}`;
    document.getElementById('ticket-type-text').innerText = appState.billingDocType === 'boleta' ? 'Boleta de Venta Electrónica' : 'Factura de Venta Electrónica';
    document.getElementById('ticket-hash-text').innerText = Math.random().toString(16).substring(2, 8) + '...' + Math.random().toString(16).substring(2, 6);
    
    // Liberar la mesa
    const table = appState.tables.find(t => t.id === tableId);
    table.estado = 'libre';
    table.orderId = null;
    delete appState.orders[tableId];
    
    // Mostrar ticket
    document.getElementById('modal-ticket-receipt').classList.add('active');
    
    // Ocultar sección de cobro
    document.getElementById('billing-detail-container').classList.add('hidden');
    appState.billingMesaId = null;
}

function closeTicketModal() {
    document.getElementById('modal-ticket-receipt').classList.remove('active');
    checkCajaStatus();
    renderTablesMap();
    renderInventoryTable();
}

// --- PANTALLA 5: ADMINISTRADOR (PAG. 63-67) ---
let currentAdminTab = 'staff';
let activeStaffFilter = 'todos';

function switchAdminTab(tabName) {
    currentAdminTab = tabName;
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.admin-tab-content').forEach(c => c.classList.remove('active'));
    
    // Buscar el botón clicado y activarlo
    if (tabName === 'staff') {
        document.querySelector('[onclick="switchAdminTab(\'staff\')"]').classList.add('active');
        document.getElementById('admin-tab-staff').classList.add('active');
        renderStaffList();
    } else if (tabName === 'inventory') {
        document.querySelector('[onclick="switchAdminTab(\'inventory\')"]').classList.add('active');
        document.getElementById('admin-tab-inventory').classList.add('active');
        renderInventoryTable();
    } else if (tabName === 'reports') {
        document.querySelector('[onclick="switchAdminTab(\'reports\')"]').classList.add('active');
        document.getElementById('admin-tab-reports').classList.add('active');
        renderReports();
    }
}

function renderStaffList() {
    const container = document.getElementById('staff-container');
    container.innerHTML = '';
    
    let filtered = appState.staff;
    if (activeStaffFilter !== 'todos') {
        filtered = filtered.filter(s => s.rol === activeStaffFilter);
    }
    
    filtered.forEach(person => {
        const card = document.createElement('div');
        card.className = 'staff-card';
        
        // Obtener letra inicial para el avatar
        const initial = person.nombre.substring(0, 1);
        
        card.innerHTML = `
            <span class="staff-status-badge ${person.status}">${person.status.toUpperCase()}</span>
            <div class="staff-card-header">
                <div class="staff-avatar">${initial}</div>
                <div class="staff-info">
                    <h4>${person.nombre}</h4>
                    <span class="staff-role-badge">${person.rol}</span>
                </div>
            </div>
            <div class="staff-card-body">
                <p><strong>DNI:</strong> ${person.dni}</p>
                <p><strong>Usuario:</strong> ${person.username}</p>
            </div>
            <div class="staff-card-actions">
                <button class="btn-card-action edit" onclick="editStaffMember(${person.id})">
                    <i class="fa-solid fa-pen"></i> Editar
                </button>
                <button class="btn-card-action delete" onclick="toggleStaffStatus(${person.id})">
                    <i class="fa-solid fa-power-off"></i> ${person.status === 'activo' ? 'Desactivar' : 'Activar'}
                </button>
            </div>
        `;
        container.appendChild(card);
    });
}

function filterStaff(role) {
    activeStaffFilter = role;
    document.querySelectorAll('.filter-pill').forEach(pill => pill.classList.remove('active'));
    event.target.classList.add('active');
    renderStaffList();
}

function openStaffModal() {
    document.getElementById('staff-modal-title').innerText = 'Agregar Nuevo Personal';
    document.getElementById('staff-edit-id').value = '';
    document.getElementById('staff-form-element').reset();
    document.getElementById('modal-staff-form').classList.add('active');
}

function closeStaffModal() {
    document.getElementById('modal-staff-form').classList.remove('active');
}

function saveStaffMember(event) {
    event.preventDefault();
    const editId = document.getElementById('staff-edit-id').value;
    const name = document.getElementById('staff-name').value;
    const dni = document.getElementById('staff-dni').value;
    const role = document.getElementById('staff-role').value;
    const username = document.getElementById('staff-username').value;
    const status = document.getElementById('staff-status').value;
    
    if (editId === '') {
        // Crear nuevo miembro
        const newId = appState.staff.length + 1;
        appState.staff.push({ id: newId, nombre: name, dni, rol: role, username, status });
        showModal('success', '¡Personal Guardado!', `Se registró exitosamente a ${name}.`);
    } else {
        // Modificar miembro
        const person = appState.staff.find(s => s.id === parseInt(editId));
        if (person) {
            person.nombre = name;
            person.dni = dni;
            person.rol = role;
            person.username = username;
            person.status = status;
            showModal('success', 'Personal Actualizado', `Se guardaron los cambios del colaborador ${name}.`);
        }
    }
    
    closeStaffModal();
    renderStaffList();
    setTimeout(closeModal, 1500);
}

function editStaffMember(staffId) {
    const person = appState.staff.find(s => s.id === staffId);
    if (person) {
        document.getElementById('staff-modal-title').innerText = 'Editar Datos de Colaborador';
        document.getElementById('staff-edit-id').value = person.id;
        document.getElementById('staff-name').value = person.nombre;
        document.getElementById('staff-dni').value = person.dni;
        document.getElementById('staff-role').value = person.rol;
        document.getElementById('staff-username').value = person.username;
        document.getElementById('staff-status').value = person.status;
        
        document.getElementById('modal-staff-form').classList.add('active');
    }
}

function toggleStaffStatus(staffId) {
    const person = appState.staff.find(s => s.id === staffId);
    if (person) {
        person.status = person.status === 'activo' ? 'inactivo' : 'activo';
        renderStaffList();
        showModal('success', 'Estado Actualizado', `Estado de ${person.nombre} modificado a ${person.status.toUpperCase()}.`);
        setTimeout(closeModal, 1200);
    }
}

// --- TABLA DE INVENTARIO KARDEX (PAG. 15, 58) ---
function renderInventoryTable() {
    const tbody = document.getElementById('inventory-table-body');
    tbody.innerHTML = '';
    
    appState.inventory.forEach(insumo => {
        let statusBadge = `<span class="stock-tag ok">Suficiente</span>`;
        if (insumo.estado === 'low') {
            statusBadge = `<span class="stock-tag low">Punto Reorden</span>`;
        } else if (insumo.estado === 'critical') {
            statusBadge = `<span class="stock-tag critical">Stock Crítico</span>`;
        }
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${insumo.nombre}</strong></td>
            <td>${insumo.stockActual.toFixed(2)}</td>
            <td>${insumo.stockMinimo.toFixed(2)}</td>
            <td>${insumo.unidad}</td>
            <td>${statusBadge}</td>
            <td>
                <button class="btn-secondary" style="padding: 4px 10px; font-size:0.75rem;" onclick="addStockManual(${insumo.id})">
                    <i class="fa-solid fa-plus-minus"></i> Ajustar
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function addStockManual(insumoId) {
    const insumo = appState.inventory.find(i => i.id === insumoId);
    if (insumo) {
        // Simular un ingreso de compras (Kardex manual - pág. 59)
        const cantidadAjuste = 10.0;
        insumo.stockActual += cantidadAjuste;
        insumo.estado = insumo.stockActual > insumo.puntoReorden ? 'ok' : 'low';
        
        renderInventoryTable();
        showModal('success', 'Ajuste de Kardex', `Se registraron +${cantidadAjuste} ${insumo.unidad} en el stock de ${insumo.nombre}.`);
        setTimeout(closeModal, 1200);
    }
}

// --- REPORTES (PAG. 62) ---
function renderReports() {
    const rankingContainer = document.getElementById('ranking-list-container');
    rankingContainer.innerHTML = `
        <li><span>1. Ceviche Mixto</span> <strong>28 porciones</strong></li>
        <li><span>2. Lomo Saltado</span> <strong>24 porciones</strong></li>
        <li><span>3. Leche de Tigre</span> <strong>19 porciones</strong></li>
        <li><span>4. Ají de Gallina</span> <strong>15 porciones</strong></li>
        <li><span>5. Inca Kola 1L</span> <strong>12 botellas</strong></li>
    `;
}

// --- MODAL GENERAL DE AVISO ---
function showModal(type, title, message) {
    const overlay = document.getElementById('modal-container');
    const icon = document.getElementById('modal-icon');
    const titleEl = document.getElementById('modal-title');
    const messageEl = document.getElementById('modal-message');
    
    overlay.className = 'modal-overlay active';
    titleEl.innerText = title;
    messageEl.innerText = message;
    
    if (type === 'success') {
        icon.className = 'modal-status-icon success';
        icon.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    } else if (type === 'error') {
        icon.className = 'modal-status-icon error';
        icon.innerHTML = '<i class="fa-solid fa-circle-xmark"></i>';
    } else {
        icon.className = 'modal-status-icon warning';
        icon.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i>';
    }
}

function closeModal() {
    document.getElementById('modal-container').classList.remove('active');
}
