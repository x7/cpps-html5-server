package org.awesome.game.world;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ThreadLocalRandom;
import java.util.HashMap;
import java.util.Map;

public class IglooSpawns {
    private static final Path itemsFile = Path.of("").toAbsolutePath().resolve("src", "main", "java", "org", "awesome", "game", "data", "old", "igloo_items.json");
    private static final Map<Integer, List<int[]>> spawns = load();

    private static Map<Integer, List<int[]>> load() {
        Map<Integer, List<int[]>> ret = new HashMap<>();
        JsonNode items = JsonUtil.readJsonFile(itemsFile);
        if(items == null) {
            return ret;
        }

        for(Map.Entry<String, JsonNode> igloo : items.path("igloo").properties()) {
            List<int[]> points = new ArrayList<>();
            for(JsonNode point : igloo.getValue().path("spawns")) {
                points.add(new int[] { point.get(0).asInt(), point.get(1).asInt() });
            }

            if(!points.isEmpty()) {
                ret.put(Integer.parseInt(igloo.getKey()), points);
            }
        }

        return ret;
    }

    public static int[] get(int type, int[] fallback) {
        List<int[]> points = spawns.get(type);
        if(points == null) {
            return fallback;
        }

        return points.get(ThreadLocalRandom.current().nextInt(points.size()));
    }
}
