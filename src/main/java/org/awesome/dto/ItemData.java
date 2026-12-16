package org.awesome.dto;

import java.util.Map;

public record ItemData(int id, String name, int type, int cost, boolean member) {
    public ItemData asFree() {
        return new ItemData(id, name, type, 0, member);
    }

    public Map<String, Object> toMap() {
        return Map.of("id", id, "name", name, "type", type, "cost", cost);
    }
}
