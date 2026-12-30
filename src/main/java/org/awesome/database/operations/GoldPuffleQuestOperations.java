package org.awesome.database.operations;

import org.awesome.database.Database;
import org.awesome.database.Query;

public class GoldPuffleQuestOperations {
    private static final String SCHEMA = Database.MODERN;

    public static int getNuggets(int userId) {
        return Query.getInt(SCHEMA, "SELECT nuggets FROM gold_puffle_quest WHERE user_id = ?", 0, userId);
    }

    public static int addNuggets(int userId, int amount, int maxNuggets) {
        String sql = """
            INSERT INTO gold_puffle_quest (user_id, nuggets) VALUES (?, LEAST(?, ?))
            ON CONFLICT (user_id) DO UPDATE SET nuggets = LEAST(gold_puffle_quest.nuggets + ?, ?)
            RETURNING nuggets
        """;

        return Query.getInt(SCHEMA, sql, 0, userId, amount, maxNuggets, amount, maxNuggets);
    }

    public static boolean spendNuggets(int userId, int amount) {
        String sql = "UPDATE gold_puffle_quest SET nuggets = nuggets - ? WHERE user_id = ? AND nuggets >= ? RETURNING nuggets";

        return Query.getInt(SCHEMA, sql, -1, amount, userId, amount) >= 0;
    }
}
