package org.awesome.game.world;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;

public class IglooSpawns {
    private static final Map<Integer, List<int[]>> spawns = new HashMap<>();

    static {
        JsonNode igloos = JsonUtil.readGameData("old/igloo_items.json").path("igloo");
        for(Map.Entry<String, JsonNode> igloo : igloos.properties()) {
            spawns.put(Integer.parseInt(igloo.getKey()), RoomManager.readPoints(igloo.getValue().path("spawns")));
        }
    }

    public static int[] getSpawn(int iglooType, int[] defaultSpawn) {
        List<int[]> points = spawns.getOrDefault(iglooType, List.of());
        if(points.isEmpty()) {
            return defaultSpawn;
        }

        return points.get(ThreadLocalRandom.current().nextInt(points.size()));
    }
}
