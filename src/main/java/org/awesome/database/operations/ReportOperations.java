package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.database.cache.ChatCache;
import org.awesome.database.cache.StaffLogCache;
import org.awesome.dto.ChatMessage;
import org.awesome.dto.PenguinData;
import org.awesome.dto.StaffAction;

import java.time.Duration;
import java.time.Instant;
import java.util.List;
import java.util.Map;

public class ReportOperations {
    private static final String WORN_ITEMS = "p." + String.join(", p.", PenguinData.ITEM_SLOTS);
    private static final Duration CHAT_TIME = Duration.ofMinutes(15);
    private static final Duration LATE_ACTION_TIME = Duration.ofMinutes(10);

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

        return addOutcomes(schema, Query.getAll(schema, sql, Query::readColumns, before, handled, limit));
    }

    public static List<Map<String, Object>> getReportsOn(String schema, int penguinId) {
        String sql = """
            SELECT r.id, r.reporter, r.reason, r.server, r.room, r.handled_by, r.handled_at, r.created_at, p.username
            FROM reports r JOIN penguins p ON p.id = r.target_id
            WHERE r.target_id = ? ORDER BY r.id DESC LIMIT 50
        """;

        return addOutcomes(schema, Query.getAll(schema, sql, Query::readColumns, penguinId));
    }

    private static List<Map<String, Object>> addOutcomes(String schema, List<Map<String, Object>> reports) {
        List<StaffAction> actions = StaffLogCache.of(schema).find(StaffAction::isOutcome, Integer.MAX_VALUE, Integer.MAX_VALUE);
        for(Map<String, Object> report : reports) {
            report.put("outcomes", actions.stream().filter(action -> isOutcomeOf(action, report)).map(StaffAction::toColumns).toList());
        }

        return reports;
    }

    private static boolean isOutcomeOf(StaffAction action, Map<String, Object> report) {
        if(report.get("handled_at") == null || !action.target().equalsIgnoreCase(report.get("username").toString())) {
            return false;
        }

        Instant reportedAt = Instant.parse(report.get("created_at").toString());
        Instant handledAt = Instant.parse(report.get("handled_at").toString());

        return action.createdAt().isAfter(reportedAt) && action.createdAt().isBefore(handledAt.plus(LATE_ACTION_TIME));
    }

    public static int countOpen(String schema) {
        return Query.getInt(schema, "SELECT COUNT(*) FROM reports WHERE handled_at IS NULL", 0);
    }

    public static Map<String, Object> getReport(String schema, int id) {
        String sql = "SELECT r.id, r.server, r.room, r.created_at, p.username FROM reports r JOIN penguins p ON p.id = r.target_id WHERE r.id = ?";

        return Query.getFirst(schema, sql, Query::readColumns, id);
    }

    public static List<Map<String, Object>> getChatBefore(String schema, int id, int limit) {
        Map<String, Object> report = getReport(schema, id);
        if(report == null) {
            return List.of();
        }

        String username = report.get("username").toString();
        String server = report.get("server").toString();
        String room = report.get("room").toString();
        Instant reportedAt = Instant.parse(report.get("created_at").toString());

        List<ChatMessage> messages = ChatCache.of(schema).getBetween(reportedAt.minus(CHAT_TIME), reportedAt)
            .stream().filter(message -> message.isSaidBy(username) || message.isSaidIn(server, room)).toList();

        return LogOperations.toLines(schema, messages.subList(Math.max(0, messages.size() - limit), messages.size()));
    }

    public static boolean handleReport(String schema, int id, String moderator) {
        String sql = "UPDATE reports SET handled_by = ?, handled_at = NOW() WHERE id = ? AND handled_at IS NULL";

        return Query.update(schema, sql, moderator, id) > 0;
    }
}
