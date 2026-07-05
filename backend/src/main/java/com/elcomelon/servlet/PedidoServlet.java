package com.elcomelon.servlet;

import com.elcomelon.service.PedidoService;
import com.google.gson.Gson;
import com.google.gson.reflect.TypeToken;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.BufferedReader;
import java.io.IOException;
import java.lang.reflect.Type;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@WebServlet(name = "PedidoServlet", urlPatterns = "/api/pedidos")
public class PedidoServlet extends HttpServlet {
    private final PedidoService pedidoService = new PedidoService();
    private final Gson gson = new Gson();

    @Override
    protected void doOptions(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        setAccessControlHeaders(resp);
        resp.setStatus(HttpServletResponse.SC_OK);
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        setAccessControlHeaders(response);
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        Map<String, Object> jsonResponse = new HashMap<>();

        try {
            // 1. Leer el JSON enviado desde React
            BufferedReader reader = request.getReader();
            StringBuilder sb = new StringBuilder();
            String line;
            while ((line = reader.readLine()) != null) {
                sb.append(line);
            }

            // 2. Parsear el cuerpo de la petición
            Type mapType = new TypeToken<Map<String, Object>>() {}.getType();
            Map<String, Object> requestData = gson.fromJson(sb.toString(), mapType);

            if (requestData == null) {
                response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                jsonResponse.put("success", false);
                jsonResponse.put("message", "Cuerpo del JSON inválido o vacío.");
                response.getWriter().write(gson.toJson(jsonResponse));
                return;
            }

            int mesaId = ((Number) requestData.get("mesaId")).intValue();
            int mesaNumero = ((Number) requestData.get("mesaNumero")).intValue();
            String mozo = (String) requestData.get("mozo");
            
            @SuppressWarnings("unchecked")
            List<Map<String, Object>> items = (List<Map<String, Object>>) requestData.get("items");

            // 3. Procesar mediante el servicio (capa de negocio)
            int ticketId = pedidoService.registrarPedido(mesaId, mesaNumero, items, mozo);

            // 4. Devolver respuesta exitosa
            response.setStatus(HttpServletResponse.SC_OK);
            jsonResponse.put("success", true);
            jsonResponse.put("ticketId", ticketId);
            response.getWriter().write(gson.toJson(jsonResponse));

        } catch (IllegalArgumentException e) {
            // Errores controlados de reglas de negocio
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            jsonResponse.put("success", false);
            jsonResponse.put("message", e.getMessage());
            response.getWriter().write(gson.toJson(jsonResponse));
        } catch (Exception e) {
            // Errores no controlados
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            jsonResponse.put("success", false);
            jsonResponse.put("message", "Error interno en el servidor: " + e.getMessage());
            response.getWriter().write(gson.toJson(jsonResponse));
        }
    }

    private void setAccessControlHeaders(HttpServletResponse resp) {
        resp.setHeader("Access-Control-Allow-Origin", "*");
        resp.setHeader("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
        resp.setHeader("Access-Control-Allow-Headers", "Content-Type");
    }
}
