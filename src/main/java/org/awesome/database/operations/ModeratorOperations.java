package org.awesome.database.operations;

import org.awesome.database.Database;
import org.awesome.database.Query;
import org.awesome.dto.ModeratorData;
import org.awesome.util.PasswordHelper;

import java.sql.Timestamp;
import java.time.Instant;
import java.util.List;
import java.util.Map;

public class ModeratorOperations {
    private static final String SCHEMA = Database.MODERN;
    private static final String SELECT = "SELECT id, username, password, role, COALESCE(sessions_from, created_at) AS sessions_from FROM moderators";

    public static ModeratorData getModerator(String username) {
        return Query.getFirst(SCHEMA, SELECT + " WHERE LOWER(username) = LOWER(?)", ModeratorData::read, username);
    }

    public static ModeratorData getModerator(int id) {
        return Query.getFirst(SCHEMA, SELECT + " WHERE id = ?", ModeratorData::read, id);
    }

    public static List<Map<String, Object>> getModerators() {
        return Query.getAll(SCHEMA, "SELECT id, username, role, created_at, last_login_at FROM moderators ORDER BY id", Query::readColumns);
    }

    public static void createModerator(String username, String password, String role) {
        Query.update(SCHEMA, "INSERT INTO moderators (username, password, role, sessions_from) VALUES (?, ?, ?, ?)", username, PasswordHelper.hashPassword(password), role, Timestamp.from(Instant.now()));
    }

    public static void removeModerator(int id) {
        Query.update(SCHEMA, "DELETE FROM moderators WHERE id = ?", id);
    }

    public static void changeRole(int id, String role) {
        Query.update(SCHEMA, "UPDATE moderators SET role = ?, sessions_from = ? WHERE id = ?", role, Timestamp.from(Instant.now()), id);
    }

    public static void resetPassword(int id, String password) {
        Query.update(SCHEMA, "UPDATE moderators SET password = ?, sessions_from = ? WHERE id = ?", PasswordHelper.hashPassword(password), Timestamp.from(Instant.now()), id);
    }

    public static void changePassword(String username, String password) {
        Query.update(SCHEMA, "UPDATE moderators SET password = ? WHERE LOWER(username) = LOWER(?)", PasswordHelper.hashPassword(password), username);
    }

    public static void setLastLogin(String username) {
        Query.update(SCHEMA, "UPDATE moderators SET last_login_at = NOW() WHERE LOWER(username) = LOWER(?)", username);
    }
}
