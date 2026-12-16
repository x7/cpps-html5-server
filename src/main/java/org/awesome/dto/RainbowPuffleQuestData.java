package org.awesome.dto;

import java.util.ArrayList;
import java.util.List;

public record RainbowPuffleQuestData(int userId, int currentTask, long taskCompletedAt, List<Integer> coinsCollected,
                                     boolean bonusCollected, boolean adoptable, int questsDone) {
    public static RainbowPuffleQuestData fresh(int userId, int questsDone) {
        return new RainbowPuffleQuestData(userId, 0, 0, List.of(), false, false, questsDone);
    }

    public RainbowPuffleQuestData withNextTask(boolean adoptable, int questsDone) {
        return new RainbowPuffleQuestData(userId, currentTask + 1, System.currentTimeMillis(), coinsCollected, bonusCollected, adoptable, questsDone);
    }

    public RainbowPuffleQuestData withCoinsCollected(int task) {
        List<Integer> tasks = new ArrayList<>(coinsCollected);
        tasks.add(task);

        return new RainbowPuffleQuestData(userId, currentTask, taskCompletedAt, tasks, bonusCollected, adoptable, questsDone);
    }

    public RainbowPuffleQuestData withBonusCollected() {
        return new RainbowPuffleQuestData(userId, currentTask, taskCompletedAt, coinsCollected, true, adoptable, questsDone);
    }
}
