package org.awesome.dto;

public record RedemptionCode(int id, RedemptionAwards awards, int picks, boolean golden, boolean expired, boolean usedUp) {
    public static final int MIN_LENGTH = 8;
    public static final int MAX_LENGTH = 16;

    public RedemptionCode withAwards(RedemptionAwards newAwards) {
        return new RedemptionCode(id, newAwards, picks, golden, expired, usedUp);
    }
}
