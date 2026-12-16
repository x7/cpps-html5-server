package org.awesome.database.operations;

import org.awesome.database.Database;
import org.awesome.database.Query;
import org.awesome.dto.RainbowPuffleQuestData;

import java.sql.Timestamp;
import java.util.List;

public class RainbowPuffleQuestOperations {
    private static final String SCHEMA = Database.MODERN;

    public static RainbowPuffleQuestData getQuest(int userId) {
        String sql = """
            SELECT current_task, EXTRACT(EPOCH FROM task_completed_at) * 1000, coins_collected, bonus_collected, adoptable, quests_done
            FROM rainbow_puffle_quest WHERE user_id = ?
        """;

        RainbowPuffleQuestData quest = Query.getFirst(SCHEMA, sql, row -> new RainbowPuffleQuestData(userId, row.getInt(1), row.getLong(2),
            List.of((Integer[]) row.getArray(3).getArray()), row.getBoolean(4), row.getBoolean(5), row.getInt(6)), userId);
        if(quest == null) {
            return RainbowPuffleQuestData.fresh(userId, 0);
        }

        return quest;
    }

    public static void saveQuest(RainbowPuffleQuestData quest) {
        String sql = """
            INSERT INTO rainbow_puffle_quest (user_id, current_task, task_completed_at, coins_collected, bonus_collected, adoptable, quests_done)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT (user_id) DO UPDATE SET current_task = EXCLUDED.current_task, task_completed_at = EXCLUDED.task_completed_at,
                coins_collected = EXCLUDED.coins_collected, bonus_collected = EXCLUDED.bonus_collected,
                adoptable = EXCLUDED.adoptable, quests_done = EXCLUDED.quests_done
        """;
        Timestamp completedAt = quest.taskCompletedAt() > 0 ? new Timestamp(quest.taskCompletedAt()) : null;
        Integer[] coinsCollected = quest.coinsCollected().toArray(new Integer[0]);

        Query.update(SCHEMA, sql, quest.userId(), quest.currentTask(), completedAt, coinsCollected, quest.bonusCollected(), quest.adoptable(), quest.questsDone());
    }

    public static void finishAdoption(int userId) {
        Query.update(SCHEMA, "UPDATE rainbow_puffle_quest SET adoptable = FALSE WHERE user_id = ?", userId);
    }
}
