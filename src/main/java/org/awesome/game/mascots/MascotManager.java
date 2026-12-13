package org.awesome.game.mascots;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

import java.nio.file.Path;
import java.util.LinkedHashMap;
import java.util.Map;

public class MascotManager {
    private static final Path FILE = Path.of("").toAbsolutePath().resolve("src", "main", "java", "org", "awesome", "game", "data", "old", "mascots.json");

    private static Map<String, JsonNode> mascots = null;

    public static synchronized Map<String, JsonNode> getMascots() {
        if(mascots != null) {
            return mascots;
        }

        mascots = new LinkedHashMap<>();
        JsonNode json = JsonUtil.readJsonFile(FILE);
        if(json == null) {
            System.out.println("Couldn't read mascots.json, no mascots loaded");
            return mascots;
        }

        for(Map.Entry<String, JsonNode> entry : json.properties()) {
            mascots.put(entry.getKey(), entry.getValue());
        }

        return mascots;
    }

    public static JsonNode getMascot(String username) {
        for(Map.Entry<String, JsonNode> entry : getMascots().entrySet()) {
            if(entry.getKey().equalsIgnoreCase(username)) {
                return entry.getValue();
            }
        }

        return null;
    }

    public static String getMascotByStamp(int stampId) {
        for(Map.Entry<String, JsonNode> entry : getMascots().entrySet()) {
            if(entry.getValue().get("stamp").asInt() == stampId) {
                return entry.getKey();
            }
        }

        return null;
    }

    public static boolean isMascot(String username) {
        return getMascot(username) != null;
    }

    public static int getBackground(String username) {
        JsonNode mascot = getMascot(username);
        if(mascot == null) {
            return 0;
        }

        return mascot.get("background").asInt();
    }
}
