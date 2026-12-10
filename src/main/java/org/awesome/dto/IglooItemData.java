package org.awesome.dto;

import java.util.Map;

public record IglooItemData(int id, String type, String name, int cost, boolean member, int maxQuantity) {
    public Map<String, Object> toResponse() {
        return Map.of("id", id, "type", type, "name", name, "cost", cost);
    }
}
