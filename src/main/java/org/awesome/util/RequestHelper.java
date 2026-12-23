package org.awesome.util;

import jakarta.servlet.http.HttpServletRequest;

import java.net.InetAddress;
import java.util.HexFormat;
import java.util.Map;

public class RequestHelper {
    private static final String LOCAL_IP = "127.0.0.1";
    private static final int IPV6_NETWORK_BYTES = 8;

    public static String getClientIp(HttpServletRequest request) {
        String address = request.getRemoteAddr();
        if(!isLocal(address)) {
            return address;
        }

        String clientIp = request.getHeader("X-Client-IP");

        return clientIp == null || clientIp.isBlank() ? LOCAL_IP : clientIp.trim();
    }

    public static String getClientNetwork(HttpServletRequest request) {
        String ip = getClientIp(request);
        if(!ip.contains(":")) {
            return ip;
        }

        byte[] address = InetAddress.ofLiteral(ip).getAddress();

        return address.length == 4 ? ip : HexFormat.of().formatHex(address, 0, IPV6_NETWORK_BYTES);
    }

    public static boolean isLocal(String address) {
        return LOCAL_IP.equals(address) || "0:0:0:0:0:0:0:1".equals(address);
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
