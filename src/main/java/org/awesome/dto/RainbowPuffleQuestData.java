package org.awesome.dto;

import java.util.List;

public record RainbowPuffleQuestData(int userId, int currentTask, long taskCompletedAt, List<Integer> coinsCollected,
                                     boolean bonusCollected, boolean adoptable, int questsDone) {
    public static RainbowPuffleQuestData fresh(int userId, int questsDone) {
        return new RainbowPuffleQuestData(userId, 0, 0, List.of(), false, false, questsDone);
    }
}
