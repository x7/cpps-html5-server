package org.awesome.util;

import jakarta.servlet.http.HttpServletRequest;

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
}
