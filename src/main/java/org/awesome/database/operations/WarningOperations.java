package org.awesome.database.operations;

import org.awesome.database.Query;

public class WarningOperations {
    public static int addWarning(String schema, String username) {
        String sql = """
            INSERT INTO chat_warnings (username, warnings) VALUES (LOWER(?), 1)
            ON CONFLICT (username) DO UPDATE SET warnings = chat_warnings.warnings + 1
            RETURNING warnings
        """;

        return Query.getInt(schema, sql, 0, username);
    }

    public static int getWarnings(String schema, String username) {
        return Query.getInt(schema, "SELECT warnings FROM chat_warnings WHERE username = LOWER(?)", 0, username);
    }

    public static void clearWarnings(String schema, String username) {
        Query.update(schema, "DELETE FROM chat_warnings WHERE username = LOWER(?)", username);
    }
}
