package org.awesome.database.modals;

import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.util.LogType;
import org.awesome.util.Logger;

import java.sql.Connection;
import java.sql.SQLException;

@DatabaseModal
public class SignUpModal {
    public static final int LIMIT_HOURS = 24;

    @DatabaseInit(order = 5)
    public static void createSignUpTable(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS sign_ups (
                ip TEXT NOT NULL,
                created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            );
            CREATE INDEX IF NOT EXISTS sign_ups_ip ON sign_ups (ip, created_at);
        """;

        TableSetup.run(connection, sql);

        int removed = TableSetup.update(connection, "DELETE FROM sign_ups WHERE created_at < NOW() - make_interval(hours => ?)", LIMIT_HOURS);
        Logger.log(LogType.DATABASE, "Table 'sign_ups' is ready. Removed " + removed + " old sign ups");
    }
}
