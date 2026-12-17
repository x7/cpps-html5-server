package org.awesome.database.modals;

import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.util.LogType;
import org.awesome.util.Logger;

import java.sql.Connection;
import java.sql.SQLException;

@DatabaseModal
public class GameSaveModal {
    @DatabaseInit(order = 4)
    public static void createGameSavesTable(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS game_saves (
                user_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                game_id INTEGER NOT NULL,
                progress JSONB NOT NULL,
                saved_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                PRIMARY KEY (user_id, game_id)
            );
        """;

        TableSetup.run(connection, sql);
        Logger.log(LogType.DATABASE, "Table 'game_saves' is ready");
    }
}
