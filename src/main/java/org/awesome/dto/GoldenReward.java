package org.awesome.dto;

import java.util.List;

public record GoldenReward(String choice, List<Integer> cards, int rank, int item, String itemName) {
    public RedemptionAwards toAwards() {
        return new RedemptionAwards(item == 0 ? List.of() : List.of(item), cards, List.of(), 0);
    }
}
