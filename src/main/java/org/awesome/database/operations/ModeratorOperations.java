package org.awesome.database.operations;

import org.awesome.database.Database;
import org.awesome.database.Query;
import org.awesome.dto.ModeratorData;
import org.awesome.util.PasswordHelper;

import java.util.List;
import java.util.Map;

public class ModeratorOperations {
    private static final String SCHEMA = Database.MODERN;

    public static ModeratorData getModerator(String username) {
        String sql = "SELECT username, password, role FROM moderators WHERE LOWER(username) = LOWER(?)";

        return Query.getFirst(SCHEMA, sql, row -> new ModeratorData(row.getString(1), row.getString(2), row.getString(3)), username);
    }

    public static List<Map<String, Object>> getModerators() {
        return Query.getAll(SCHEMA, "SELECT id, username, role, created_at, last_login_at FROM moderators ORDER BY id", Query::readColumns);
    }

    public static void createModerator(String username, String password, String role) {
        Query.update(SCHEMA, "INSERT INTO moderators (username, password, role) VALUES (?, ?, ?)", username, PasswordHelper.hashPassword(password), role);
    }

    public static void changePassword(String username, String password) {
        Query.update(SCHEMA, "UPDATE moderators SET password = ? WHERE LOWER(username) = LOWER(?)", PasswordHelper.hashPassword(password), username);
    }

    public static void setLastLogin(String username) {
        Query.update(SCHEMA, "UPDATE moderators SET last_login_at = NOW() WHERE LOWER(username) = LOWER(?)", username);
    }
}
