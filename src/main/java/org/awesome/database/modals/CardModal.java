package org.awesome.database.modals;

import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.util.LogType;
import org.awesome.util.Logger;

import java.sql.Connection;
import java.sql.SQLException;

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
            ALTER TABLE ninja ADD COLUMN IF NOT EXISTS fire_rank INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE ninja ADD COLUMN IF NOT EXISTS fire_progress INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE ninja ADD COLUMN IF NOT EXISTS water_rank INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE ninja ADD COLUMN IF NOT EXISTS water_progress INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE ninja ADD COLUMN IF NOT EXISTS wins INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE ninja ADD COLUMN IF NOT EXISTS fire_wins INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE ninja ADD COLUMN IF NOT EXISTS water_wins INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE ninja ADD COLUMN IF NOT EXISTS snow_rank INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE ninja ADD COLUMN IF NOT EXISTS snow_progress INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE ninja ADD COLUMN IF NOT EXISTS snow_fire_wins INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE ninja ADD COLUMN IF NOT EXISTS snow_water_wins INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE ninja ADD COLUMN IF NOT EXISTS snow_snow_wins INTEGER NOT NULL DEFAULT 0;
        """;

        TableSetup.run(connection, sql);
        Logger.log(LogType.DATABASE, "Tables 'cards' and 'ninja' are ready");
    }
}
