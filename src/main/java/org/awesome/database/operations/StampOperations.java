package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.util.JsonUtil;

import java.util.List;
import java.util.Map;

public class StampOperations {
    private static final Map<String, Object> DEFAULT_COVER = Map.of("colour", 1, "highlight", 1, "pattern", 0, "clasp", 1, "items", List.of());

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

    public static Map<String, Object> getCover(String schema, int userId) {
        String sql = "SELECT colour, highlight, pattern, clasp, items FROM stampbook_covers WHERE user_id = ?";
        Map<String, Object> cover = Query.getFirst(schema, sql, row -> Map.<String, Object>of(
            "colour", row.getInt(1),
            "highlight", row.getInt(2),
            "pattern", row.getInt(3),
            "clasp", row.getInt(4),
            "items", JsonUtil.objectMapper.readValue(row.getString(5), List.class)
        ), userId);
        if(cover == null) {
            return DEFAULT_COVER;
        }

        return cover;
    }

    public static void saveCover(String schema, int userId, int colour, int highlight, int pattern, int clasp, String items) {
        String sql = """
            INSERT INTO stampbook_covers (user_id, colour, highlight, pattern, clasp, items) VALUES (?, ?, ?, ?, ?, ?::jsonb)
            ON CONFLICT (user_id) DO UPDATE SET colour = EXCLUDED.colour, highlight = EXCLUDED.highlight,
            pattern = EXCLUDED.pattern, clasp = EXCLUDED.clasp, items = EXCLUDED.items
        """;

        Query.update(schema, sql, userId, colour, highlight, pattern, clasp, items);
    }
}
