package org.awesome.util;

import jakarta.servlet.http.HttpServletRequest;

import java.util.Map;

public class RequestHelper {
    private static final String CLIENT_IP_HEADER = "X-Client-IP";

    public static String getClientIp(HttpServletRequest request) {
        String clientIp = request.getHeader(CLIENT_IP_HEADER);
        if(clientIp != null && !clientIp.isBlank()) {
            return clientIp.trim();
        }

        String address = request.getRemoteAddr();
        if("0:0:0:0:0:0:0:1".equals(address)) {
            return "127.0.0.1";
        }

        return address;
    }

    public static String getString(Map<String, Object> body, String key) {
        Object value = body.get(key);

        return value instanceof String text ? text : "";
    }

    public static boolean getBoolean(Map<String, Object> body, String key) {
        return Boolean.TRUE.equals(body.get(key));
    }

    public static int getInt(Map<String, Object> body, String key) {
        Object value = body.get(key);

        return value instanceof Number number ? number.intValue() : -1;
    }
}
