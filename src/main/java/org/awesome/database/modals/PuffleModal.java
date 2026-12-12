package org.awesome.database.modals;

import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.database.Database;

import java.sql.Connection;
import java.sql.SQLException;
import java.sql.Statement;

@DatabaseModal
public class PuffleModal {
    @DatabaseInit(order = 4, schema = Database.OLD)
    public static void createPuffleTable(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS puffles (
                id SERIAL PRIMARY KEY,
                owner_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                name TEXT NOT NULL,
                type INTEGER NOT NULL,
                health INTEGER NOT NULL DEFAULT 100,
                hunger INTEGER NOT NULL DEFAULT 100,
                rest INTEGER NOT NULL DEFAULT 100,
                walking BOOLEAN NOT NULL DEFAULT FALSE,
                hungry_notified BOOLEAN NOT NULL DEFAULT FALSE,
                adopted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            );
            CREATE INDEX IF NOT EXISTS puffles_owner ON puffles (owner_id);
            CREATE TABLE IF NOT EXISTS puffle_items (
                owner_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                item_id INTEGER NOT NULL,
                quantity INTEGER NOT NULL DEFAULT 1,
                PRIMARY KEY (owner_id, item_id)
            );
        """;

        try(Statement statement = connection.createStatement()) {
            statement.execute(sql);
        }

        System.out.println("Tables 'puffles' and 'puffle_items' are ready.");
    }

    @DatabaseInit(order = 4, schema = Database.MODERN)
    public static void createModernPuffleTables(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS puffles (
                id SERIAL PRIMARY KEY,
                owner_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                name TEXT NOT NULL,
                type INTEGER NOT NULL,
                subtype INTEGER NOT NULL DEFAULT 0,
                food INTEGER NOT NULL DEFAULT 100,
                play INTEGER NOT NULL DEFAULT 100,
                rest INTEGER NOT NULL DEFAULT 100,
                clean INTEGER NOT NULL DEFAULT 100,
                hat INTEGER NOT NULL DEFAULT 0,
                backyard BOOLEAN NOT NULL DEFAULT FALSE,
                walking BOOLEAN NOT NULL DEFAULT FALSE,
                has_dug BOOLEAN NOT NULL DEFAULT FALSE,
                adopted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            );
            CREATE INDEX IF NOT EXISTS puffles_owner ON puffles (owner_id);
            CREATE TABLE IF NOT EXISTS puffle_items (
                owner_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                item_id INTEGER NOT NULL,
                quantity INTEGER NOT NULL DEFAULT 1,
                PRIMARY KEY (owner_id, item_id)
            );
        """;

        try(Statement statement = connection.createStatement()) {
            statement.execute(sql);
        }

        System.out.println("Tables 'puffles' and 'puffle_items' are ready.");
    }
}
