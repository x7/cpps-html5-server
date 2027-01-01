package org.awesome.dto;

import java.util.List;
import java.util.Map;

public record RedemptionAwards(List<Integer> items, List<Integer> cards, List<Integer> puffles, int coins) {
    public Map<String, Object> toMap() {
        return Map.of("items", items, "cards", cards, "puffles", puffles, "coins", coins);
    }
}
