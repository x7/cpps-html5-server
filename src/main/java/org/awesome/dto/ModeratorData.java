package org.awesome.dto;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Map;

public record ModeratorData(int id, String username, String password, String role, Instant sessionsFrom) {
    public static ModeratorData read(ResultSet row) throws SQLException {
        return new ModeratorData(
            row.getInt("id"),
            row.getString("username"),
            row.getString("password"),
            row.getString("role"),
            row.getTimestamp("sessions_from").toInstant()
        );
    }

    public boolean isAdmin() {
        return "admin".equals(role);
    }

    public boolean allowsSession(Instant startedAt) {
        return !startedAt.isBefore(sessionsFrom.truncatedTo(ChronoUnit.SECONDS));
    }

    public Map<String, Object> toMap() {
        return Map.of("username", username, "role", role);
    }
}
