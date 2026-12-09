package org.awesome.database.modals;

import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;

import java.sql.Connection;
import java.sql.SQLException;
import java.sql.Statement;

@DatabaseModal
public class StampModal {
    @DatabaseInit(order = 4)
    public static void createStampsTable(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS stamps (
                user_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                stamp_id INTEGER NOT NULL,
                recent BOOLEAN NOT NULL DEFAULT TRUE,
                earned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                PRIMARY KEY (user_id, stamp_id)
            );
        """;

        try(Statement statement = connection.createStatement()) {
            statement.execute(sql);
        }

        System.out.println("Table 'stamps' is ready");
    }
}
