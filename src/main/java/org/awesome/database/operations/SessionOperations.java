package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.database.modals.SessionModal;
import org.awesome.util.PasswordHelper;

public class SessionOperations {
    public static boolean addSession(String schema, int userId, String username, String refreshToken) {
        String sql = "INSERT INTO sessions (user_id, username, refresh_token) VALUES (?, ?, ?)";

        return Query.update(schema, sql, userId, username, PasswordHelper.hashToken(refreshToken)) > 0;
    }

    public static void deleteOtherSessions(String schema, int userId, String refreshToken) {
        Query.update(schema, "DELETE FROM sessions WHERE user_id = ? AND refresh_token <> ?", userId, PasswordHelper.hashToken(refreshToken));
    }

    public static String consumeSession(String schema, String refreshToken) {
        String sql = """
            DELETE FROM sessions
            WHERE refresh_token = ? AND created_at > NOW() - make_interval(days => ?)
            RETURNING username
        """;

        return Query.getFirst(schema, sql, row -> row.getString(1), PasswordHelper.hashToken(refreshToken), SessionModal.SESSION_DAYS);
    }
}
