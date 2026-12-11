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
        Map<String, Object> ret = new HashMap<>();
        ret.put("id", id);
        ret.put("name", name);
        ret.put("type", type);
        ret.put("health", health);
        ret.put("hunger", hunger);
        ret.put("rest", rest);
        ret.put("walking", walking);

        return ret;
    }
}
