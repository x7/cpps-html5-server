package org.awesome.database.modals;

import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;

import java.sql.Connection;
import java.sql.SQLException;
import java.sql.Statement;

@DatabaseModal
public class FriendModal {
    // a friendship is stored both ways so each side reads its own rows
    @DatabaseInit(order = 4)
    public static void createFriendTable(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS friends (
                user_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                friend_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                best_friend BOOLEAN NOT NULL DEFAULT FALSE,
                created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                PRIMARY KEY (user_id, friend_id)
            );
            ALTER TABLE friends ADD COLUMN IF NOT EXISTS best_friend BOOLEAN NOT NULL DEFAULT FALSE;
        """;

        try(Statement statement = connection.createStatement()) {
            statement.execute(sql);
        }

        System.out.println("Table 'friends' is ready.");
    }

    @DatabaseInit(order = 5)
    public static void createFriendRequestTable(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS friend_requests (
                user_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                requester_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                PRIMARY KEY (user_id, requester_id)
            );
        """;

        try(Statement statement = connection.createStatement()) {
            statement.execute(sql);
        }

        System.out.println("Table 'friend_requests' is ready.");
    }

    @DatabaseInit(order = 5)
    public static void createIgnoreTable(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS ignores (
                user_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                ignored_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                PRIMARY KEY (user_id, ignored_id)
            );
        """;

        try(Statement statement = connection.createStatement()) {
            statement.execute(sql);
        }

        System.out.println("Table 'ignores' is ready.");
    }
}
