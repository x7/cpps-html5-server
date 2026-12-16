package org.awesome.database.modals;

import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.database.Database;
import org.awesome.util.LogType;
import org.awesome.util.Logger;

import java.sql.Connection;
import java.sql.SQLException;

@DatabaseModal
public class RainbowPuffleQuestModal {
    @DatabaseInit(order = 6, schema = Database.MODERN)
    public static void createRainbowPuffleQuestTable(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS rainbow_puffle_quest (
                user_id INTEGER PRIMARY KEY REFERENCES penguins(id) ON DELETE CASCADE,
                current_task INTEGER NOT NULL DEFAULT 0,
                task_completed_at TIMESTAMPTZ,
                coins_collected INTEGER[] NOT NULL DEFAULT '{}',
                bonus_collected BOOLEAN NOT NULL DEFAULT FALSE,
                adoptable BOOLEAN NOT NULL DEFAULT FALSE,
                quests_done INTEGER NOT NULL DEFAULT 0
            );
        """;

        TableSetup.run(connection, sql);
        Logger.log(LogType.DATABASE, "Table 'rainbow_puffle_quest' is ready");
    }
}
