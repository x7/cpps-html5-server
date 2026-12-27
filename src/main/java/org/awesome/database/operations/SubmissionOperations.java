package org.awesome.database.operations;

import org.awesome.database.Query;

import java.util.List;
import java.util.Map;

public class SubmissionOperations {
    private static final int MAX_PER_HOUR = 10;

    public static boolean addSubmission(String schema, int penguinId, String kind, String message, byte[] picture) {
        String sql = """
            INSERT INTO newspaper_submissions (penguin_id, kind, message, picture)
            SELECT ?, ?, ?, CAST(? AS BYTEA)
            WHERE (SELECT COUNT(*) FROM newspaper_submissions WHERE penguin_id = ? AND created_at > NOW() - INTERVAL '1 hour') < ?
        """;

        return Query.update(schema, sql, penguinId, kind, message, picture, penguinId, MAX_PER_HOUR) > 0;
    }

    public static List<Map<String, Object>> getSubmissions(String schema, boolean handled, int before, int limit) {
        String sql = """
            SELECT s.id, s.kind, s.message, s.picture IS NOT NULL AS has_picture, s.handled_by, s.handled_at, s.created_at,
            p.id AS penguin_id, p.username, p.color, %s
            FROM newspaper_submissions s JOIN penguins p ON p.id = s.penguin_id
            WHERE (s.handled_at IS NOT NULL) = ? AND s.id < ?
            ORDER BY s.id DESC LIMIT ?
        """.formatted(ReportOperations.WORN_ITEMS);

        return Query.getAll(schema, sql, Query::readColumns, handled, before, limit);
    }

    public static int countOpen(String schema) {
        return Query.getInt(schema, "SELECT COUNT(*) FROM newspaper_submissions WHERE handled_at IS NULL", 0);
    }

    public static byte[] getPicture(String schema, int id) {
        return Query.getFirst(schema, "SELECT picture FROM newspaper_submissions WHERE id = ?", row -> row.getBytes(1), id);
    }

    public static String handleSubmission(String schema, int id, String moderator) {
        String sql = """
            UPDATE newspaper_submissions s SET handled_by = ?, handled_at = NOW()
            FROM penguins p WHERE p.id = s.penguin_id AND s.id = ? AND s.handled_at IS NULL
            RETURNING p.username
        """;

        return Query.getFirst(schema, sql, row -> row.getString(1), moderator, id);
    }
}
