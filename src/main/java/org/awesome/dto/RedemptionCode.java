package org.awesome.dto;

public record RedemptionCode(int id, RedemptionAwards awards, int picks, boolean expired, boolean usedUp) {
    public RedemptionCode withAwards(RedemptionAwards newAwards) {
        return new RedemptionCode(id, newAwards, picks, expired, usedUp);
    }
}
