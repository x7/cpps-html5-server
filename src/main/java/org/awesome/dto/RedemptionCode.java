package org.awesome.dto;

import java.util.List;

public record RedemptionCode(int id, List<Integer> items, int coins, boolean expired, boolean usedUp) {
}
