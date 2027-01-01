package org.awesome.dto;

import java.time.LocalDate;

public record CodeSettings(String code, boolean golden, RedemptionAwards awards, int picks, Integer maxUses, LocalDate lastDay) {
}
