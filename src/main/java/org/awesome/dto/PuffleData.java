package org.awesome.dto;

import java.util.HashMap;
import java.util.Map;

public record PuffleData(int id, int ownerId, String name, int type, int health, int hunger, int rest, boolean walking, boolean hungryNotified) {
    public PuffleData withStats(int health, int hunger, int rest) {
        return new PuffleData(id, ownerId, name, type, health, hunger, rest, walking, hungryNotified);
    }

    public boolean isGone() {
        return health <= 0 && hunger <= 0 && rest <= 0;
    }

    public Map<String, Object> toMap() {
        Map<String, Object> puffle = new HashMap<>();
        puffle.put("id", id);
        puffle.put("name", name);
        puffle.put("type", type);
        puffle.put("health", health);
        puffle.put("hunger", hunger);
        puffle.put("rest", rest);
        puffle.put("walking", walking);

        return puffle;
    }
}
