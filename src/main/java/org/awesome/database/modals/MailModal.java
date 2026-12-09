package org.awesome.database.modals;

import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;

import java.sql.Connection;
import java.sql.SQLException;
import java.sql.Statement;

@DatabaseModal
public class MailModal {
    @DatabaseInit(order = 4)
    public static void createMailTable(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS mail (
                id SERIAL PRIMARY KEY,
                recipient_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                sender_id INTEGER REFERENCES penguins(id) ON DELETE CASCADE,
                sender_name TEXT NOT NULL,
                postcard_id INTEGER NOT NULL,
                details TEXT NOT NULL DEFAULT '',
                read BOOLEAN NOT NULL DEFAULT FALSE,
                sent_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            );
            CREATE INDEX IF NOT EXISTS mail_recipient ON mail (recipient_id);
        """;

        try(Statement statement = connection.createStatement()) {
            statement.execute(sql);
        }

        System.out.println("Table 'mail' is ready");
    }
}
