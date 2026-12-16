package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.dto.PenguinData;

import java.util.List;
import java.util.Map;

public class LogOperations {
    private static final String WORN_ITEMS = "p." + String.join(", p.", PenguinData.ITEM_SLOTS);

    public static void addLog(String schema, String moderator, String action, String target, String details) {
        Query.update(schema, "INSERT INTO moderation_log (moderator, action, target, details) VALUES (?, ?, ?, ?)", moderator, action, target, details);
    }

    public static List<Map<String, Object>> getLog(String schema, String action, String search, int beforeId, int limit) {
        String sql = """
            SELECT l.id, l.moderator, l.action, l.target, l.details, l.created_at, p.id AS target_id
            FROM moderation_log l LEFT JOIN penguins p ON LOWER(p.username) = LOWER(l.target)
            WHERE l.id < ? AND (? = '' OR l.action = ?)
            AND (? = '' OR l.moderator ILIKE ? OR l.target ILIKE ? OR l.details ILIKE ?)
            ORDER BY l.id DESC LIMIT ?
        """;
        String pattern = "%" + search + "%";

        return Query.getAll(schema, sql, Query::readColumns, beforeId, action, action, search, pattern, pattern, pattern, limit);
    }

    public static List<Map<String, Object>> getLogForTarget(String schema, String username) {
        String sql = "SELECT id, moderator, action, details, created_at FROM moderation_log WHERE LOWER(target) = LOWER(?) AND action <> 'login' ORDER BY id DESC LIMIT 100";

        return Query.getAll(schema, sql, Query::readColumns, username);
    }

    public static void addChat(String schema, String username, String room, String message, String status) {
        Query.update(schema, "INSERT INTO chat_log (username, room, message, status) VALUES (?, ?, ?, ?)", username, room, message, status);
    }

    public static List<Map<String, Object>> getChat(String schema, String username, String status, String search, int beforeId, int limit) {
        String sql = """
            SELECT c.id, c.username, c.room, c.message, c.status, c.created_at, p.id AS penguin_id, p.color, %s
            FROM chat_log c LEFT JOIN penguins p ON LOWER(p.username) = LOWER(c.username)
            WHERE c.id < ? AND (? = '' OR LOWER(c.username) = LOWER(?)) AND (? = '' OR c.status = ?)
            AND (? = '' OR c.message ILIKE ? OR c.username ILIKE ?)
            ORDER BY c.id DESC LIMIT ?
        """.formatted(WORN_ITEMS);
        String pattern = "%" + search + "%";

        return Query.getAll(schema, sql, Query::readColumns, beforeId, username, username, status, status, search, pattern, pattern, limit);
    }

    public static Map<String, Object> getChatCounts(String schema, String username) {
        String sql = "SELECT COUNT(*) AS total, COUNT(*) FILTER (WHERE status <> 'sent') AS flagged FROM chat_log WHERE LOWER(username) = LOWER(?)";

        return Query.getFirst(schema, sql, Query::readColumns, username);
    }

    public static void addLogin(String schema, int penguinId, String username, String ip) {
        Query.update(schema, "INSERT INTO login_history (penguin_id, username, ip) VALUES (?, ?, ?)", penguinId, username, ip);
    }

    public static List<Map<String, Object>> getLogins(String schema, int penguinId) {
        String sql = "SELECT id, ip, logged_in_at AS created_at FROM login_history WHERE penguin_id = ? ORDER BY id DESC LIMIT 100";

        return Query.getAll(schema, sql, Query::readColumns, penguinId);
    }

    public static Map<String, Object> getLoginCounts(String schema, int penguinId) {
        String sql = """
            SELECT COUNT(*) AS total, COUNT(DISTINCT ip) AS ips,
            COUNT(*) FILTER (WHERE logged_in_at > NOW() - INTERVAL '7 days') AS week
            FROM login_history WHERE penguin_id = ?
        """;

        return Query.getFirst(schema, sql, Query::readColumns, penguinId);
    }

    public static List<Map<String, Object>> getSameIpPenguins(String schema, int penguinId) {
        String sql = """
            SELECT p.id, p.username, p.color, %s, MAX(other.logged_in_at) AS last_seen, ARRAY_TO_STRING(ARRAY_AGG(DISTINCT other.ip), ', ') AS ips
            FROM login_history mine
            JOIN login_history other ON other.ip = mine.ip AND other.penguin_id <> mine.penguin_id
            JOIN penguins p ON p.id = other.penguin_id
            WHERE mine.penguin_id = ?
            GROUP BY p.id
            ORDER BY last_seen DESC LIMIT 30
        """.formatted(WORN_ITEMS);

        return Query.getAll(schema, sql, Query::readColumns, penguinId);
    }
}
