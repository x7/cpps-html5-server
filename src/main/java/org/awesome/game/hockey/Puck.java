package org.awesome.game.hockey;

import java.util.Map;

public record Puck(String room, double x, double y, int speedX, int speedY, long hitTime) {
    public Map<String, Object> toMap() {
        return Map.of(
            "room", room,
            "x", x,
            "y", y,
            "speedX", speedX,
            "speedY", speedY,
            "age", getAge()
        );
    }

    public long getAge() {
        return System.currentTimeMillis() - hitTime;
    }
}
