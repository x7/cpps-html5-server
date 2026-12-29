package org.awesome.game.world;

import java.util.Map;

public record Puck(String room, int x, int y, int speedX, int speedY, long hitTime, Map<String, Object> penguin) {
    public Map<String, Object> toMap() {
        return Map.of(
            "room", room,
            "x", x,
            "y", y,
            "speedX", speedX,
            "speedY", speedY,
            "age", System.currentTimeMillis() - hitTime,
            "penguin", penguin
        );
    }
}
