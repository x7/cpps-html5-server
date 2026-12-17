package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.dto.ChatSearch;
import org.awesome.dto.LogSearch;
import org.awesome.dto.PenguinData;

import java.util.List;
import java.util.Map;

public class LogOperations {
    private static final String WORN_ITEMS = "p." + String.join(", p.", PenguinData.ITEM_SLOTS);
    private static final String SELECT_CHAT = """
        SELECT c.id, c.username, c.server, c.room, c.message, c.status, c.created_at, p.id AS penguin_id, p.color, %s
        FROM chat_log c LEFT JOIN penguins p ON LOWER(p.username) = LOWER(c.username)
    """.formatted(WORN_ITEMS);

    public static void addLog(String schema, String moderator, String action, String target, String details) {
        Query.update(schema, "INSERT INTO moderation_log (moderator, action, target, details) VALUES (?, ?, ?, ?)", moderator, action, target, details);
    }

    public static List<Map<String, Object>> getLog(String schema, LogSearch search, int limit) {
        String sql = """
            SELECT l.id, l.moderator, l.action, l.target, l.details, l.created_at, p.id AS target_id, p.color, %s
            FROM moderation_log l LEFT JOIN penguins p ON LOWER(p.username) = LOWER(l.target) AND l.action NOT IN ('login', 'add moderator', 'change password')
            WHERE l.id < ? AND (? = '' OR l.action = ?) AND (? = '' OR l.moderator = ?) AND l.target ILIKE ?
            AND l.created_at > NOW() - make_interval(days => ?)
            AND (l.moderator ILIKE ? OR l.target ILIKE ? OR l.details ILIKE ?)
            ORDER BY l.id DESC LIMIT ?
        """.formatted(WORN_ITEMS);
        String pattern = "%" + search.search() + "%";

        return Query.getAll(schema, sql, Query::readColumns, search.before(), search.action(), search.action(), search.staff(), search.staff(),
            "%" + search.target() + "%", search.days(), pattern, pattern, pattern, limit);
    }

    public static List<String> getStaffInLog(String schema) {
        return Query.getAll(schema, "SELECT DISTINCT moderator FROM moderation_log ORDER BY moderator", row -> row.getString(1));
    }

    public static List<Map<String, Object>> getLogForTarget(String schema, String username) {
        String sql = "SELECT id, moderator, action, details, created_at FROM moderation_log WHERE LOWER(target) = LOWER(?) AND action <> 'login' ORDER BY id DESC LIMIT 100";

        return Query.getAll(schema, sql, Query::readColumns, username);
    }

    public static void addChat(String schema, String username, String server, String room, String message, String status) {
        Query.update(schema, "INSERT INTO chat_log (username, server, room, message, status) VALUES (?, ?, ?, ?, ?)", username, server, room, message, status);
    }

    public static List<Map<String, Object>> getChat(String schema, ChatSearch search, int limit) {
        String sql = SELECT_CHAT + """
            WHERE c.id < ? AND (? = '' OR LOWER(c.username) = LOWER(?))
            AND (? = '' OR c.status = ? OR (? = 'flagged' AND c.status <> 'sent'))
            AND (? = '' OR c.server = ?) AND (? = '' OR c.room = ?)
            AND (c.message ILIKE ? OR c.username ILIKE ? OR c.room ILIKE ? OR c.server ILIKE ?)
            ORDER BY c.id DESC LIMIT ?
        """;
        String pattern = "%" + search.search() + "%";

        return Query.getAll(schema, sql, Query::readColumns, search.before(), search.username(), search.username(),
            search.status(), search.status(), search.status(), search.server(), search.server(), search.room(), search.room(),
            pattern, pattern, pattern, pattern, limit);
    }

    public static List<Map<String, Object>> getChatAround(String schema, int messageId, int limit) {
        String sql = """
            WITH picked AS (SELECT id, server, room, created_at FROM chat_log WHERE id = ?),
            same_room AS (SELECT c.* FROM chat_log c JOIN picked ON c.server = picked.server AND c.room = picked.room
                AND c.created_at BETWEEN picked.created_at - INTERVAL '10 minutes' AND picked.created_at + INTERVAL '10 minutes')
            SELECT id, username, message, status, created_at FROM (
                (SELECT * FROM same_room WHERE id <= ? ORDER BY id DESC LIMIT ?)
                UNION ALL
                (SELECT * FROM same_room WHERE id > ? ORDER BY id LIMIT ?)
            ) AS messages ORDER BY id
        """;

        return Query.getAll(schema, sql, Query::readColumns, messageId, messageId, limit, messageId, limit);
    }

    public static List<Map<String, Object>> getChatRooms(String schema) {
        String sql = "SELECT DISTINCT server, room FROM chat_log WHERE created_at > NOW() - INTERVAL '30 days' ORDER BY server, room";

        return Query.getAll(schema, sql, Query::readColumns);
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
