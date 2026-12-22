package org.awesome.database.operations;

import org.awesome.database.Query;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class MuteOperations {
    public static Map<Object, Map<String, Object>> getActiveMutes(String schema, Integer... penguinIds) {
        String sql = """
            SELECT penguin_id, moderator, expires_at, created_at FROM mutes
            WHERE penguin_id = ANY(?) AND (expires_at IS NULL OR expires_at > NOW())
        """;

        List<Map<String, Object>> rows = Query.getAll(schema, sql, Query::readColumns, (Object) penguinIds);
        Map<Object, Map<String, Object>> mutes = new HashMap<>();
        rows.forEach(mute -> mutes.put(mute.remove("penguin_id"), mute));

        return mutes;
    }

    public static void addMute(String schema, int penguinId, String moderator, Integer hours) {
        String sql = """
            INSERT INTO mutes (penguin_id, moderator, expires_at) VALUES (?, ?, ?)
            ON CONFLICT (penguin_id) DO UPDATE SET moderator = EXCLUDED.moderator, expires_at = EXCLUDED.expires_at, created_at = NOW()
        """;

        Query.update(schema, sql, penguinId, moderator, BanOperations.getEnd(hours));
    }

    public static void removeMute(String schema, int penguinId) {
        Query.update(schema, "DELETE FROM mutes WHERE penguin_id = ?", penguinId);
    }
}
