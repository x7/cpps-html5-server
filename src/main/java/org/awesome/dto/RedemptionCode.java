package org.awesome.dto;

public record RedemptionCode(int id, RedemptionAwards awards, boolean expired, boolean usedUp) {
}
