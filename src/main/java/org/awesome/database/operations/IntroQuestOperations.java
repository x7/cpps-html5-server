package org.awesome.database.operations;

import org.awesome.database.Database;
import org.awesome.database.Query;

import java.util.Map;

public class IntroQuestOperations {
    private static final String SCHEMA = Database.MODERN;

    public static boolean hasCompletedIntro(int userId) {
        return Query.getInt(SCHEMA, "SELECT COUNT(*) FROM penguins WHERE id = ? AND completed_intro", 0, userId) > 0;
    }

    public static boolean completeIntro(int userId) {
        return Query.update(SCHEMA, "UPDATE penguins SET completed_intro = TRUE WHERE id = ? AND NOT completed_intro", userId) > 0;
    }

    public static Map<Integer, Integer> getQuests(int userId) {
        return Query.getIntMap(SCHEMA, "SELECT quest_id, status FROM intro_quests WHERE user_id = ? ORDER BY quest_id", userId);
    }

    public static void addQuest(int userId, int questId, int status) {
        Query.update(SCHEMA, "INSERT INTO intro_quests (user_id, quest_id, status) VALUES (?, ?, ?) ON CONFLICT DO NOTHING", userId, questId, status);
    }

    public static boolean moveQuest(int userId, int questId, int fromStatus, int toStatus) {
        String sql = "UPDATE intro_quests SET status = ? WHERE user_id = ? AND quest_id = ? AND status = ?";

        return Query.update(SCHEMA, sql, toStatus, userId, questId, fromStatus) > 0;
    }
}
