package org.awesome.util;

import jakarta.servlet.http.HttpServletRequest;

import java.util.Map;

public class RequestHelper {
    public static String getClientIp(HttpServletRequest request) {
        String clientIp = request.getHeader("X-Client-IP");
        if(clientIp != null && !clientIp.isBlank()) {
            return clientIp.trim();
        }

        String address = request.getRemoteAddr();

        return "0:0:0:0:0:0:0:1".equals(address) ? "127.0.0.1" : address;
    }

    public static String getString(Map<String, Object> body, String key) {
        return body.get(key) instanceof String text ? text : "";
    }

    public static boolean getBoolean(Map<String, Object> body, String key) {
        return Boolean.TRUE.equals(body.get(key));
    }

    public static int getInt(Map<String, Object> body, String key) {
        return body.get(key) instanceof Number number ? number.intValue() : -1;
    }
}
