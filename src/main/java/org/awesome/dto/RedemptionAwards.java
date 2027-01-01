package org.awesome.dto;

import java.util.List;
import java.util.Map;
import java.util.stream.Stream;

public record RedemptionAwards(List<Integer> items, List<Integer> cards, List<Integer> puffles, int coins) {
    public Map<String, Object> toMap() {
        return Map.of("items", items, "cards", cards, "puffles", puffles, "coins", coins);
    }

    public RedemptionAwards add(RedemptionAwards other) {
        return new RedemptionAwards(join(items, other.items), join(cards, other.cards), join(puffles, other.puffles), coins + other.coins);
    }

    private static List<Integer> join(List<Integer> first, List<Integer> second) {
        return Stream.concat(first.stream(), second.stream()).toList();
    }
}
