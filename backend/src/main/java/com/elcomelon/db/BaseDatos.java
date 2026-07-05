package com.elcomelon.db;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

public class BaseDatos {
    private static BaseDatos instance = null;
    
    // Simulación en memoria como fallback (Thread-Safe)
    private static final Map<Integer, List<Map<String, Object>>> inMemoryOrders = new ConcurrentHashMap<>();
    private static final Map<Integer, String> inMemoryTableStates = new ConcurrentHashMap<>();

    private BaseDatos() {
        // Inicializar el estado de las 14 mesas en memoria
        for (int i = 1; i <= 14; i++) {
            inMemoryTableStates.put(i, "libre");
        }
    }

    public static synchronized BaseDatos getInstance() {
        if (instance == null) {
            instance = new BaseDatos();
        }
        return instance;
    }

    /**
     * Obtiene la conexión física a la base de datos MySQL.
     * @return Connection JDBC
     * @throws SQLException si la conexión falla o no está configurada
     */
    public Connection getConnection() throws SQLException {
        String dbUrl = System.getenv("DB_URL");
        String dbUser = System.getenv("DB_USER");
        String dbPassword = System.getenv("DB_PASSWORD");

        if (dbUrl == null || dbUrl.isEmpty()) {
            throw new SQLException("Base de datos física no configurada (falta variable de entorno DB_URL).");
        }

        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
            return DriverManager.getConnection(dbUrl, dbUser, dbPassword);
        } catch (ClassNotFoundException e) {
            throw new SQLException("Driver JDBC de MySQL no encontrado en el classpath.", e);
        }
    }

    // --- Métodos de Simulación en Memoria (Fallback de Seguridad) ---
    
    public void guardarPedidoEnMemoria(int mesaId, List<Map<String, Object>> items) {
        inMemoryOrders.put(mesaId, items);
        inMemoryTableStates.put(mesaId, "ocupada");
    }

    public List<Map<String, Object>> obtenerPedidoEnMemoria(int mesaId) {
        return inMemoryOrders.get(mesaId);
    }

    public void actualizarEstadoMesaEnMemoria(int mesaId, String estado) {
        inMemoryTableStates.put(mesaId, estado);
    }

    public String obtenerEstadoMesaEnMemoria(int mesaId) {
        return inMemoryTableStates.getOrDefault(mesaId, "libre");
    }
}
