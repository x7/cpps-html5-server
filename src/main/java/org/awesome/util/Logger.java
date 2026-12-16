package org.awesome.util;

import com.fasterxml.jackson.databind.JsonNode;
import org.slf4j.LoggerFactory;

import java.util.HashMap;
import java.util.Map;
import java.util.Set;

public class Logger {
    private static final int MAX_PACKET_LENGTH = 2000;
    private static final Set<String> HIDDEN_PACKET_KEYS = Set.of("token", "packet_type");

    public static void log(LogType type, String message) {
        write(type, message, null);
    }

    public static void error(String message, Exception error) {
        write(LogType.ERROR, message, error);
    }

    public static void packetIn(String user, String packetType, Map<String, Object> data) {
        if(!isEnabled(LogType.PACKETS_IN)) {
            return;
        }

        Map<String, Object> visibleData = new HashMap<>(data);
        visibleData.keySet().removeAll(HIDDEN_PACKET_KEYS);
        write(LogType.PACKETS_IN, user + " -> " + packetType + " " + shorten(JsonUtil.toJson(visibleData)), null);
    }

    public static void packetOut(String receiver, String queue, Object message) {
        if(!isEnabled(LogType.PACKETS_OUT)) {
            return;
        }

        write(LogType.PACKETS_OUT, receiver + " <- " + queue + " " + shorten(JsonUtil.toJson(message)), null);
    }

    public static boolean isEnabled(LogType type) {
        JsonNode config = ConfigHelper.getConfig();

        return config == null || config.path("logging").path(type.getConfigKey()).asBoolean(true);
    }

    private static void write(LogType type, String message, Exception error) {
        if(isEnabled(type)) {
            LoggerFactory.getLogger(type.getConfigKey()).atLevel(type.getLevel()).setCause(error).log(message);
        }
    }

    private static String shorten(String json) {
        if(json.length() <= MAX_PACKET_LENGTH) {
            return json;
        }

        return json.substring(0, MAX_PACKET_LENGTH) + "... (" + json.length() + " characters)";
    }
}
