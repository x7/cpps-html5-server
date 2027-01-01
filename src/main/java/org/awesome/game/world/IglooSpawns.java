package org.awesome.game.world;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;

public class IglooSpawns {
    private static final Map<GameWorld, Map<Integer, List<int[]>>> spawns = Map.of(
        GameWorld.MODERN, readSpawns("igloo_items.json"),
        GameWorld.OLD, readSpawns("old/igloo_items.json")
    );

    private static Map<Integer, List<int[]>> readSpawns(String fileName) {
        Map<Integer, List<int[]>> spawns = new HashMap<>();
        for(Map.Entry<String, JsonNode> igloo : JsonUtil.readGameData(fileName).path("igloo").properties()) {
            spawns.put(Integer.parseInt(igloo.getKey()), RoomManager.readPoints(igloo.getValue().path("spawns")));
        }

        return spawns;
    }

    public static int[] getSpawn(GameWorld world, int building, int[] defaultSpawn) {
        List<int[]> points = spawns.get(world).getOrDefault(building, List.of());
        if(points.isEmpty()) {
            return defaultSpawn;
        }

        return points.get(ThreadLocalRandom.current().nextInt(points.size()));
    }
}
