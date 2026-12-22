package org.awesome.database.operations;

import org.awesome.database.Query;

import java.sql.Timestamp;
import java.time.Duration;
import java.time.Instant;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class BanOperations {
    public static Map<String, Object> getActiveBan(String schema, int penguinId) {
        String sql = """
            SELECT id, moderator, reason, expires_at, created_at FROM bans
            WHERE penguin_id = ? AND revoked_at IS NULL AND (expires_at IS NULL OR expires_at > NOW())
            ORDER BY expires_at DESC NULLS FIRST LIMIT 1
        """;

        return Query.getFirst(schema, sql, Query::readColumns, penguinId);
    }

    public static Map<Object, Map<String, Object>> getActiveBans(String schema, Integer[] penguinIds) {
        String sql = """
            SELECT DISTINCT ON (penguin_id) penguin_id, id, moderator, reason, expires_at, created_at FROM bans
            WHERE penguin_id = ANY(?) AND revoked_at IS NULL AND (expires_at IS NULL OR expires_at > NOW())
            ORDER BY penguin_id, expires_at DESC NULLS FIRST
        """;

        Map<Object, Map<String, Object>> bans = new HashMap<>();
        for(Map<String, Object> ban : Query.getAll(schema, sql, Query::readColumns, (Object) penguinIds)) {
            bans.put(ban.remove("penguin_id"), ban);
        }

        return bans;
    }

    public static List<Map<String, Object>> getBans(String schema, int penguinId) {
        String sql = "SELECT id, moderator, reason, expires_at, created_at, revoked_by, revoked_at FROM bans WHERE penguin_id = ? ORDER BY created_at DESC";

        return Query.getAll(schema, sql, Query::readColumns, penguinId);
    }

    public static void addBan(String schema, int penguinId, String moderator, String reason, Integer hours) {
        Query.update(schema, "INSERT INTO bans (penguin_id, moderator, reason, expires_at) VALUES (?, ?, ?, ?)", penguinId, moderator, reason, getEnd(hours));
    }

    static Timestamp getEnd(Integer hours) {
        return hours == null ? null : Timestamp.from(Instant.now().plus(Duration.ofHours(hours)));
    }

    public static void revokeBans(String schema, int penguinId, String moderator) {
        Query.update(schema, "UPDATE bans SET revoked_by = ?, revoked_at = NOW() WHERE penguin_id = ? AND revoked_at IS NULL", moderator, penguinId);
    }
}
