package org.awesome.dto;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.Instant;
import java.util.HashMap;
import java.util.Map;

public record ChatMessage(int id, String username, String server, String room, String message, String status, Instant createdAt) implements LogEntry {
    public static ChatMessage read(ResultSet row) throws SQLException {
        return new ChatMessage(
            row.getInt("id"),
            row.getString("username").intern(),
            row.getString("server").intern(),
            row.getString("room").intern(),
            row.getString("message"),
            row.getString("status").intern(),
            row.getTimestamp("created_at").toInstant()
        );
    }

    public boolean isFlagged() {
        return !status.equals("sent") && !status.equals("muted");
    }

    public boolean isSaidBy(String name) {
        return username.equalsIgnoreCase(name);
    }

    public boolean isSaidIn(String serverName, String roomName) {
        return server.equals(serverName) && room.equals(roomName);
    }

    public Map<String, Object> toColumns() {
        Map<String, Object> columns = new HashMap<>();
        columns.put("id", id);
        columns.put("username", username);
        columns.put("server", server);
        columns.put("room", room);
        columns.put("message", message);
        columns.put("status", status);
        columns.put("created_at", createdAt.toString());

        return columns;
    }
}
