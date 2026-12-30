package org.awesome.database.modals;

import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.database.Database;
import org.awesome.util.LogType;
import org.awesome.util.Logger;

import java.sql.Connection;
import java.sql.SQLException;

@DatabaseModal
public class GoldPuffleQuestModal {
    @DatabaseInit(order = 6, schema = Database.MODERN)
    public static void createGoldPuffleQuestTable(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS gold_puffle_quest (
                user_id INTEGER PRIMARY KEY REFERENCES penguins(id) ON DELETE CASCADE,
                nuggets INTEGER NOT NULL DEFAULT 0
            );
        """;

        TableSetup.run(connection, sql);
        Logger.log(LogType.DATABASE, "Table 'gold_puffle_quest' is ready");
    }
}
