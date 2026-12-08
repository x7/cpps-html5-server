package org.awesome.database.modals;

import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;

import java.sql.Connection;
import java.sql.SQLException;
import java.sql.Statement;

@DatabaseModal
public class SavedLoginModal {
    public static final int SAVED_LOGIN_DAYS = 30;

    @DatabaseInit(order = 5)
    public static void createSavedLoginTable(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS saved_logins (
                id SERIAL PRIMARY KEY,
                user_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                token TEXT NOT NULL UNIQUE,
                created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            );
            ALTER TABLE saved_logins DROP COLUMN IF EXISTS last_used_at;
        """;

        try(Statement statement = connection.createStatement()) {
            statement.execute(sql);

            int removed = statement.executeUpdate("DELETE FROM saved_logins WHERE created_at < NOW() - INTERVAL '" + SAVED_LOGIN_DAYS + " days'");
            System.out.println("Table 'saved_logins' is ready. Removed " + removed + " expired saved logins");
        }
    }
}
