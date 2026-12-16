package org.awesome.dto;

import java.util.Map;

public record IglooItemData(int id, String type, String name, int cost, boolean member, int maxQuantity) {
    public IglooItemData asFree() {
        return new IglooItemData(id, type, name, 0, member, maxQuantity);
    }

    public Map<String, Object> toMap() {
        return Map.of("id", id, "type", type, "name", name, "cost", cost);
    }
}
