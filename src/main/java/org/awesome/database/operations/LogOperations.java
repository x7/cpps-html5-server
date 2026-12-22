package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.database.cache.ChatCache;
import org.awesome.database.cache.StaffLogCache;
import org.awesome.dto.ChatMessage;
import org.awesome.dto.ChatSearch;
import org.awesome.dto.ChatTotals;
import org.awesome.dto.LogSearch;
import org.awesome.dto.PenguinData;
import org.awesome.dto.StaffAction;

import java.time.Duration;
import java.time.Instant;
import java.util.List;
import java.util.Map;

public class LogOperations {
    private static final String WORN_ITEMS = "p." + String.join(", p.", PenguinData.ITEM_SLOTS);
    public static final int LOGINS_PER_PAGE = 25;
    private static final int TARGET_LIMIT = 500;
    private static final Duration AROUND_TIME = Duration.ofMinutes(10);
    private static final Duration ROOM_TIME = Duration.ofDays(30);

    public static void addLog(String schema, String moderator, String action, String target, String details) {
        Query.update(schema, "INSERT INTO moderation_log (moderator, action, target, details) VALUES (?, ?, ?, ?)", moderator, action, target, details);
    }

    public static List<Map<String, Object>> getLog(String schema, LogSearch search, int limit) {
        List<StaffAction> entries = StaffLogCache.of(schema).find(search::matches, search.before(), limit);
        List<String> targets = entries.stream().filter(StaffAction::isAboutPlayer).map(StaffAction::target).toList();
        Map<String, Map<String, Object>> looks = AdminOperations.getLooks(schema, targets);

        return entries.stream().map(entry -> {
            Map<String, Object> columns = entry.toColumns();
            addLook(columns, "target_id", entry.isAboutPlayer() ? looks.get(entry.target().toLowerCase()) : null);

            return columns;
        }).toList();
    }

    public static List<String> getStaffInLog(String schema) {
        return StaffLogCache.of(schema).getStaff();
    }

    public static List<Map<String, Object>> getLogForTarget(String schema, String username) {
        return StaffLogCache.of(schema).find(entry -> entry.target().equalsIgnoreCase(username) && entry.isAboutPlayer(), Integer.MAX_VALUE, TARGET_LIMIT)
            .stream().map(StaffAction::toColumns).toList();
    }

    private static void addLook(Map<String, Object> columns, String idColumn, Map<String, Object> look) {
        Map<String, Object> shown = look == null ? Map.of() : look;
        columns.put(idColumn, shown.get("id"));
        columns.put("color", shown.get("color"));
        PenguinData.ITEM_SLOTS.forEach(slot -> columns.put(slot, shown.get(slot)));
    }

    public static void addChat(String schema, String username, String server, String room, String message, String status) {
        Query.update(schema, "INSERT INTO chat_log (username, server, room, message, status) VALUES (?, ?, ?, ?, ?)", username, server, room, message, status);
    }

    public static List<Map<String, Object>> getChat(String schema, ChatSearch search, int limit) {
        return toLines(schema, ChatCache.of(schema).search(search, limit));
    }

    public static List<Map<String, Object>> getChatAround(String schema, int messageId, int limit) {
        ChatCache cache = ChatCache.of(schema);
        ChatMessage picked = cache.getMessage(messageId);
        if(picked == null) {
            return List.of();
        }

        List<ChatMessage> messages = cache.getBetween(picked.createdAt().minus(AROUND_TIME), picked.createdAt().plus(AROUND_TIME))
            .stream().filter(message -> message.isSaidIn(picked.server(), picked.room())).toList();
        int place = messages.indexOf(picked) + 1;

        return toLines(schema, messages.subList(Math.max(0, place - limit), Math.min(messages.size(), place + limit)));
    }

    public static List<Map<String, Object>> toLines(String schema, List<ChatMessage> messages) {
        Map<String, Map<String, Object>> looks = AdminOperations.getLooks(schema, messages.stream().map(ChatMessage::username).toList());

        return messages.stream().map(message -> {
            Map<String, Object> columns = message.toColumns();
            addLook(columns, "penguin_id", looks.get(message.username().toLowerCase()));

            return columns;
        }).toList();
    }

    public static List<Map<String, Object>> getChatRooms(String schema) {
        return ChatCache.of(schema).getRoomsSince(Instant.now().minus(ROOM_TIME));
    }

    public static Map<String, Object> getChatCounts(String schema, String username) {
        ChatTotals totals = ChatCache.of(schema).getTotals(username);

        return Map.of("total", totals.messages(), "flagged", totals.flagged());
    }

    public static void addLogin(String schema, int penguinId, String username, String ip) {
        Query.update(schema, "INSERT INTO login_history (penguin_id, username, ip) VALUES (?, ?, ?)", penguinId, username, ip);
    }

    public static List<Map<String, Object>> getLogins(String schema, int penguinId, int page) {
        String sql = "SELECT id, ip, logged_in_at AS created_at FROM login_history WHERE penguin_id = ? ORDER BY id DESC LIMIT ? OFFSET ?";

        return Query.getAll(schema, sql, Query::readColumns, penguinId, LOGINS_PER_PAGE, (page - 1) * LOGINS_PER_PAGE);
    }

    public static int countLogins(String schema, int penguinId) {
        return Query.getInt(schema, "SELECT COUNT(*) FROM login_history WHERE penguin_id = ?", 0, penguinId);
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
            ORDER BY last_seen DESC LIMIT 200
        """.formatted(WORN_ITEMS);

        return Query.getAll(schema, sql, Query::readColumns, penguinId);
    }
}
