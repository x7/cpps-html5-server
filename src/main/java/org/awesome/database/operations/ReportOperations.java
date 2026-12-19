package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.dto.PenguinData;

import java.util.List;
import java.util.Map;

public class ReportOperations {
    private static final String WORN_ITEMS = "p." + String.join(", p.", PenguinData.ITEM_SLOTS);

    public static void addReport(String schema, String reporter, int targetId, int reason, String server, String room) {
        String sql = "INSERT INTO reports (reporter, target_id, reason, server, room) VALUES (?, ?, ?, ?, ?)";
        Query.update(schema, sql, reporter, targetId, reason, server, room);
    }

    public static List<Map<String, Object>> getReports(String schema, boolean handled, int before, int limit) {
        String sql = """
            SELECT r.id, r.reporter, r.reason, r.server, r.room, r.handled_by, r.handled_at, r.created_at,
            p.id AS penguin_id, p.username, p.color, %s, rp.id AS reporter_id
            FROM reports r JOIN penguins p ON p.id = r.target_id
            LEFT JOIN penguins rp ON LOWER(rp.username) = LOWER(r.reporter)
            WHERE r.id < ? AND (r.handled_at IS NOT NULL) = ?
            ORDER BY r.id DESC LIMIT ?
        """.formatted(WORN_ITEMS);

        return Query.getAll(schema, sql, Query::readColumns, before, handled, limit);
    }

    public static int countOpen(String schema) {
        return Query.getInt(schema, "SELECT COUNT(*) FROM reports WHERE handled_at IS NULL", 0);
    }

    public static Map<String, Object> getReport(String schema, int id) {
        String sql = "SELECT r.id, p.username FROM reports r JOIN penguins p ON p.id = r.target_id WHERE r.id = ?";

        return Query.getFirst(schema, sql, Query::readColumns, id);
    }

    public static List<Map<String, Object>> getChatBefore(String schema, int id, int limit) {
        String sql = """
            WITH picked AS (SELECT r.server, r.room, r.created_at, p.username FROM reports r JOIN penguins p ON p.id = r.target_id WHERE r.id = ?)
            SELECT * FROM (
                SELECT c.id, c.username, c.message, c.status, c.room, c.created_at FROM chat_log c, picked
                WHERE c.created_at BETWEEN picked.created_at - INTERVAL '15 minutes' AND picked.created_at
                AND ((c.server = picked.server AND c.room = picked.room) OR LOWER(c.username) = LOWER(picked.username))
                ORDER BY c.id DESC LIMIT ?
            ) AS lines ORDER BY id
        """;

        return Query.getAll(schema, sql, Query::readColumns, id, limit);
    }

    public static boolean handleReport(String schema, int id, String moderator) {
        String sql = "UPDATE reports SET handled_by = ?, handled_at = NOW() WHERE id = ? AND handled_at IS NULL";

        return Query.update(schema, sql, moderator, id) > 0;
    }
}
