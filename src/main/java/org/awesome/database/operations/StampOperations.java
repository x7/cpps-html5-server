package org.awesome.database.operations;

import org.awesome.database.Query;

import java.util.List;

public class StampOperations {
    public static List<Integer> getStamps(String schema, int userId) {
        String sql = "SELECT stamp_id FROM stamps WHERE user_id = ? ORDER BY earned_at";

        return Query.getAll(schema, sql, row -> row.getInt(1), userId);
    }

    public static List<Integer> takeRecentStamps(String schema, int userId) {
        String sql = "UPDATE stamps SET recent = FALSE WHERE user_id = ? AND recent RETURNING stamp_id";

        return Query.getAll(schema, sql, row -> row.getInt(1), userId);
    }

    public static boolean addStamp(String schema, int userId, int stampId) {
        String sql = "INSERT INTO stamps (user_id, stamp_id) VALUES (?, ?) ON CONFLICT DO NOTHING";

        return Query.update(schema, sql, userId, stampId) > 0;
    }
}
