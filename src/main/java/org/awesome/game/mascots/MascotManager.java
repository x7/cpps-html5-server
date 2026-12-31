package org.awesome.game.mascots;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.game.world.GameWorld;
import org.awesome.util.JsonUtil;

import java.util.Map;
import java.util.Set;

public class MascotManager {
    private static final JsonNode modernMascots = JsonUtil.readGameData("mascots.json");
    private static final JsonNode oldMascots = JsonUtil.readGameData("old/mascots.json");

    public static Set<Map.Entry<String, JsonNode>> getMascots(GameWorld world) {
        return world == GameWorld.OLD ? oldMascots.properties() : modernMascots.properties();
    }

    private static JsonNode getMascot(GameWorld world, String username) {
        for(Map.Entry<String, JsonNode> mascot : getMascots(world)) {
            if(mascot.getKey().equalsIgnoreCase(username)) {
                return mascot.getValue();
            }
        }

        return null;
    }

    public static String getMascotByStamp(GameWorld world, int stampId) {
        for(Map.Entry<String, JsonNode> mascot : getMascots(world)) {
            if(mascot.getValue().get("stamp").asInt() == stampId) {
                return mascot.getKey();
            }
        }

        return null;
    }

    public static boolean isMascot(GameWorld world, String username) {
        return getMascot(world, username) != null;
    }

    public static int getStamp(GameWorld world, String username) {
        JsonNode mascot = getMascot(world, username);

        return mascot == null ? 0 : mascot.get("stamp").asInt();
    }

    public static int getBackground(GameWorld world, String username) {
        JsonNode mascot = getMascot(world, username);

        return mascot == null ? 0 : mascot.get("background").asInt();
    }
}
