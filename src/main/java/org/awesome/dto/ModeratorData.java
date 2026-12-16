package org.awesome.dto;

import java.util.Map;

public record ModeratorData(String username, String password, String role) {
    public boolean isAdmin() {
        return "admin".equals(role);
    }

    public Map<String, Object> toMap() {
        return Map.of("username", username, "role", role);
    }
}
