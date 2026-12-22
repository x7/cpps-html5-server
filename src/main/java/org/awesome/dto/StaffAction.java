package org.awesome.dto;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.Instant;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public record StaffAction(int id, String moderator, String action, String target, String details, Instant createdAt) implements LogEntry {
    private static final List<String> STAFF_ACTIONS = List.of("add moderator", "remove moderator", "change role", "reset password", "change password");
    private static final List<String> OUTCOMES = List.of("ban", "kick", "warn", "mute", "deny username");

    public static StaffAction read(ResultSet row) throws SQLException {
        return new StaffAction(
            row.getInt("id"),
            row.getString("moderator").intern(),
            row.getString("action").intern(),
            row.getString("target").intern(),
            row.getString("details"),
            row.getTimestamp("created_at").toInstant()
        );
    }

    public boolean isAboutPlayer() {
        return !isAboutStaff() && !action.equals("login");
    }

    public boolean isAboutStaff() {
        return STAFF_ACTIONS.contains(action);
    }

    public boolean isOutcome() {
        return OUTCOMES.contains(action) && !moderator.equals("server");
    }

    public Map<String, Object> toColumns() {
        Map<String, Object> columns = new HashMap<>();
        columns.put("id", id);
        columns.put("moderator", moderator);
        columns.put("action", action);
        columns.put("target", target);
        columns.put("details", details);
        columns.put("created_at", createdAt.toString());

        return columns;
    }
}
