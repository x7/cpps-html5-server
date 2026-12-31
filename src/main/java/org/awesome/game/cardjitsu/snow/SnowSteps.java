package org.awesome.game.cardjitsu.snow;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class SnowSteps {
    private static final Map<String, Integer> SHORTEST_TIMES = Map.ofEntries(
        Map.entry("round", 2200),
        Map.entry("attack", 400),
        Map.entry("card", 3650),
        Map.entry("revive_card", 2000),
        Map.entry("revive_card_end", 1200),
        Map.entry("scrap_impact", 400),
        Map.entry("scrap_field", 350),
        Map.entry("tank_swipe", 250),
        Map.entry("tusk_push", 3350),
        Map.entry("tusk_summon", 2400),
        Map.entry("sensei_attack", 2300)
    );

    private static final Map<String, Integer> NINJA_ATTACK_TIMES = Map.of("fire", 1700, "water", 700, "snow", 750);
    private static final int MOVE_TIME = 600;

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

    public int getShortestTime(SnowPlayer player) {
        int time = 0;
        boolean isMoving = false;
        for(Map<String, Object> step : steps.get(player)) {
            String type = (String) step.get("type");
            time += getShortestTime(step);
            if(isMoving && type.equals("wait")) {
                time += MOVE_TIME;
                isMoving = false;
            }

            isMoving = isMoving || type.equals("move");
        }

        return time;
    }

    private static int getShortestTime(Map<String, Object> step) {
        String type = (String) step.get("type");
        if(type.equals("pause")) {
            return (int) step.get("time");
        }

        int time = SHORTEST_TIMES.getOrDefault(type, 0);

        return type.equals("attack") ? NINJA_ATTACK_TIMES.getOrDefault((String) step.get("id"), time) : time;
    }

    public List<Map<String, Object>> take(SnowPlayer player) {
        return steps.put(player, new ArrayList<>());
    }
}
