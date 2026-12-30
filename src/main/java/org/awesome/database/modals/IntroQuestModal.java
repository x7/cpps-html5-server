package org.awesome.database.modals;

import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.database.Database;
import org.awesome.util.LogType;
import org.awesome.util.Logger;

import java.sql.Connection;
import java.sql.SQLException;

@DatabaseModal
public class IntroQuestModal {
    @DatabaseInit(order = 6, schema = Database.MODERN)
    public static void createIntroQuestTable(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS intro_quests (
                user_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                quest_id INTEGER NOT NULL,
                status INTEGER NOT NULL,
                PRIMARY KEY (user_id, quest_id)
            );
        """;

        TableSetup.run(connection, sql);
        Logger.log(LogType.DATABASE, "Table 'intro_quests' is ready");
    }
}
