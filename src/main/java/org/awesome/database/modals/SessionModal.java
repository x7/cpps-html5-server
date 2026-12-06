package org.awesome.database.modals;

import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.database.Database;

import java.sql.Connection;
import java.sql.SQLException;
import java.sql.Statement;

@DatabaseModal
public class SessionModal {
    public static final int SESSION_DAYS = 7;

    @DatabaseInit(order = 1)
    public static void createSessionTable() throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS sessions (
                id SERIAL PRIMARY KEY,
                user_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                username TEXT NOT NULL,
                refresh_token TEXT NOT NULL,
                created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            );
        """;

        Connection connection = Database.getDatabase();
        try(Statement statement = connection.createStatement()) {
            statement.execute(sql);
            statement.execute(migrateOldTable());
            statement.execute("CREATE UNIQUE INDEX IF NOT EXISTS sessions_refresh_token_unique ON sessions (refresh_token)");

            int removed = statement.executeUpdate("DELETE FROM sessions WHERE created_at < NOW() - INTERVAL '" + SESSION_DAYS + " days'");
            System.out.println("Table 'sessions' is ready. Removed " + removed + " expired sessions");
        }
    }

    private static String migrateOldTable() {
        return """
            DO $$
            BEGIN
                IF (SELECT data_type FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = 'sessions' AND column_name = 'user_id') = 'text' THEN
                    DELETE FROM sessions WHERE user_id !~ '^[0-9]+$';
                    ALTER TABLE sessions ALTER COLUMN user_id TYPE INTEGER USING user_id::INTEGER;
                END IF;

                ALTER TABLE sessions ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

                IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conrelid = 'sessions'::regclass AND contype = 'f') THEN
                    DELETE FROM sessions WHERE user_id NOT IN (SELECT id FROM penguins);
                    ALTER TABLE sessions ADD FOREIGN KEY (user_id) REFERENCES penguins(id) ON DELETE CASCADE;
                END IF;

                UPDATE sessions SET refresh_token = encode(sha256(refresh_token::bytea), 'hex') WHERE refresh_token LIKE '%.%';
                DELETE FROM sessions a USING sessions b WHERE a.id > b.id AND a.refresh_token = b.refresh_token;
            END $$;
        """;
    }
}
