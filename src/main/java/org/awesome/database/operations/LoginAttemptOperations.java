package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.database.modals.LoginAttemptModal;

public class LoginAttemptOperations {
    private static final int MAX_FAILURES = 5;

    public static boolean isLocked(String schema, int penguinId, String ip) {
        String sql = "SELECT failures FROM login_attempts WHERE penguin_id = ? AND ip = ? AND last_failed_at > NOW() - make_interval(mins => ?)";

        return Query.getInt(schema, sql, 0, penguinId, ip, LoginAttemptModal.LOCK_MINUTES) >= MAX_FAILURES;
    }

    public static void addFailure(String schema, int penguinId, String ip) {
        String sql = """
            INSERT INTO login_attempts (penguin_id, ip, failures) VALUES (?, ?, 1)
            ON CONFLICT (penguin_id, ip) DO UPDATE SET
                failures = CASE WHEN login_attempts.last_failed_at > NOW() - make_interval(mins => ?) THEN login_attempts.failures + 1 ELSE 1 END,
                last_failed_at = NOW()
        """;

        Query.update(schema, sql, penguinId, ip, LoginAttemptModal.LOCK_MINUTES);
    }

    public static void clearAll(String schema, int penguinId) {
        Query.update(schema, "DELETE FROM login_attempts WHERE penguin_id = ?", penguinId);
    }

    public static void clear(String schema, int penguinId, String ip) {
        Query.update(schema, "DELETE FROM login_attempts WHERE penguin_id = ? AND ip = ?", penguinId, ip);
    }
}
