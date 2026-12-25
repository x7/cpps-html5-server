package org.awesome.game.cardjitsu.snow;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class SnowSteps {
    private final Map<SnowPlayer, List<Map<String, Object>>> steps = new HashMap<>();

    public SnowSteps(List<SnowPlayer> players) {
        players.forEach(player -> steps.put(player, new ArrayList<>()));
    }

    public void add(String type, Map<String, Object> details) {
        steps.keySet().forEach(player -> addFor(player, type, details));
    }

    public void add(String type, SnowFighter fighter) {
        add(type, Map.of("id", fighter.id()));
    }

    public void add(String type, SnowTile tile) {
        add(type, Map.of("x", tile.x(), "y", tile.y()));
    }

    public void addFor(SnowPlayer player, String type, Map<String, Object> details) {
        Map<String, Object> step = new HashMap<>(details);
        step.put("type", type);
        steps.get(player).add(step);
    }

    public void waitForAnimations() {
        add("wait", Map.of());
    }

    public List<Map<String, Object>> take(SnowPlayer player) {
        return steps.put(player, new ArrayList<>());
    }
}
