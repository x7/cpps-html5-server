package org.awesome.database.modals;

import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.database.Database;

import java.sql.Connection;
import java.sql.SQLException;
import java.sql.Statement;

@DatabaseModal
public class FriendModal {
    // a friendship is stored both ways so each side reads its own rows
    @DatabaseInit(order = 4, schema = Database.OLD)
    public static void createFriendTable(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS friends (
                user_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                friend_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                PRIMARY KEY (user_id, friend_id)
            );
        """;

        try(Statement statement = connection.createStatement()) {
            statement.execute(sql);
        }

        System.out.println("Table 'friends' is ready.");
    }
}
