package org.awesome.database.modals;

import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;

import java.sql.Connection;
import java.sql.SQLException;
import java.sql.Statement;

@DatabaseModal
public class CardModal {
    @DatabaseInit(order = 4)
    public static void createCardTables(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS cards (
                user_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                card_id INTEGER NOT NULL,
                quantity INTEGER NOT NULL DEFAULT 1,
                PRIMARY KEY (user_id, card_id)
            );
            CREATE TABLE IF NOT EXISTS ninja (
                user_id INTEGER PRIMARY KEY REFERENCES penguins(id) ON DELETE CASCADE,
                rank INTEGER NOT NULL DEFAULT 0,
                progress INTEGER NOT NULL DEFAULT 0
            );
        """;

        try(Statement statement = connection.createStatement()) {
            statement.execute(sql);
        }

        System.out.println("Tables 'cards' and 'ninja' are ready");
    }
}
