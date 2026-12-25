package org.awesome.database.operations;

import org.awesome.database.Query;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

public class CardOperations {
    public static Map<Integer, Integer> getCards(String schema, int userId) {
        String sql = "SELECT card_id, quantity FROM cards WHERE user_id = ? ORDER BY card_id";

        return Query.getIntMap(schema, sql, userId);
    }

    public static void addCards(String schema, int userId, List<int[]> cards) {
        String sql = "INSERT INTO cards (user_id, card_id, quantity) VALUES (?, ?, ?) ON CONFLICT (user_id, card_id) DO UPDATE SET quantity = cards.quantity + EXCLUDED.quantity";
        List<Object[]> newCards = new ArrayList<>();

        for(int[] card : cards) {
            newCards.add(new Object[] { userId, card[0], card[1] });
        }

        Query.updateBatch(schema, sql, newCards);
    }

    public static int[] getNinja(String schema, int userId) {
        return getProgress(schema, userId, "SELECT rank, progress FROM ninja WHERE user_id = ?");
    }

    public static int[] getSuitNinja(String schema, int userId, String suit) {
        return getProgress(schema, userId, "SELECT " + suit + "_rank, " + suit + "_progress FROM ninja WHERE user_id = ?");
    }

    private static int[] getProgress(String schema, int userId, String sql) {
        int[] ninja = Query.getFirst(schema, sql, row -> new int[] { row.getInt(1), row.getInt(2) }, userId);
        if(ninja == null) {
            return new int[] { 0, 0 };
        }

        return ninja;
    }

    public static int addWin(String schema, int userId, String column) {
        String sql = """
            INSERT INTO ninja (user_id, %1$s) VALUES (?, 1)
            ON CONFLICT (user_id) DO UPDATE SET %1$s = ninja.%1$s + 1 RETURNING %1$s
        """.formatted(column);

        return Query.getFirst(schema, sql, row -> row.getInt(1), userId);
    }

    public static void setNinja(String schema, int userId, int rank, int progress) {
        String sql = "INSERT INTO ninja (user_id, rank, progress) VALUES (?, ?, ?) ON CONFLICT (user_id) DO UPDATE SET rank = EXCLUDED.rank, progress = EXCLUDED.progress";

        Query.update(schema, sql, userId, rank, progress);
    }

    public static void setSuitNinja(String schema, int userId, String suit, int rank, int progress) {
        String rankColumn = suit + "_rank";
        String progressColumn = suit + "_progress";
        String sql = """
            INSERT INTO ninja (user_id, %1$s, %2$s) VALUES (?, ?, ?)
            ON CONFLICT (user_id) DO UPDATE SET %1$s = EXCLUDED.%1$s, %2$s = EXCLUDED.%2$s
        """.formatted(rankColumn, progressColumn);

        Query.update(schema, sql, userId, rank, progress);
    }
}
