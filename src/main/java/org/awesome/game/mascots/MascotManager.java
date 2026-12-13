package org.awesome.game.mascots;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.game.world.GameWorld;
import org.awesome.util.JsonUtil;

import java.nio.file.Path;
import java.util.EnumMap;
import java.util.LinkedHashMap;
import java.util.Map;

public class MascotManager {
    private static final Path DATA = Path.of("").toAbsolutePath().resolve("src", "main", "java", "org", "awesome", "game", "data");

    private static final Map<GameWorld, Map<String, JsonNode>> mascots = new EnumMap<>(GameWorld.class);

    public static synchronized Map<String, JsonNode> getMascots(GameWorld world) {
        Map<String, JsonNode> cached = mascots.get(world);
        if(cached != null) {
            return cached;
        }

        Map<String, JsonNode> list = new LinkedHashMap<>();
        mascots.put(world, list);

        Path file = world == GameWorld.OLD ? DATA.resolve("old").resolve("mascots.json") : DATA.resolve("mascots.json");
        JsonNode json = JsonUtil.readJsonFile(file);
        if(json == null) {
            System.out.println("Couldn't read " + file + ", no mascots loaded");
            return list;
        }

        for(Map.Entry<String, JsonNode> entry : json.properties()) {
            list.put(entry.getKey(), entry.getValue());
        }

        return list;
    }

    public static JsonNode getMascot(GameWorld world, String username) {
        for(Map.Entry<String, JsonNode> entry : getMascots(world).entrySet()) {
            if(entry.getKey().equalsIgnoreCase(username)) {
                return entry.getValue();
            }
        }

        return null;
    }

    public static String getMascotByStamp(GameWorld world, int stampId) {
        for(Map.Entry<String, JsonNode> entry : getMascots(world).entrySet()) {
            if(entry.getValue().get("stamp").asInt() == stampId) {
                return entry.getKey();
            }
        }

        return null;
    }

    public static boolean isMascot(GameWorld world, String username) {
        return getMascot(world, username) != null;
    }

    public static int getBackground(GameWorld world, String username) {
        JsonNode mascot = getMascot(world, username);
        if(mascot == null) {
            return 0;
        }

        return mascot.get("background").asInt();
    }
}
