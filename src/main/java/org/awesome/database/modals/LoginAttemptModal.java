package org.awesome.database.modals;

import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.util.LogType;
import org.awesome.util.Logger;

import java.sql.Connection;
import java.sql.SQLException;

@DatabaseModal
public class LoginAttemptModal {
    public static final int LOCK_MINUTES = 60;

    @DatabaseInit(order = 5)
    public static void createLoginAttemptTable(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS login_attempts (
                penguin_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                ip TEXT NOT NULL,
                failures INTEGER NOT NULL,
                last_failed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                PRIMARY KEY (penguin_id, ip)
            );
        """;

        TableSetup.run(connection, sql);

        int removed = TableSetup.update(connection, "DELETE FROM login_attempts WHERE last_failed_at < NOW() - make_interval(mins => ?)", LOCK_MINUTES);
        Logger.log(LogType.DATABASE, "Table 'login_attempts' is ready. Removed " + removed + " old login attempts");
    }
}
