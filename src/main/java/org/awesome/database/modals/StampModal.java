package org.awesome.database.modals;

import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.database.Database;
import org.awesome.game.epf.EpfAgents;
import org.awesome.game.world.GameWorld;
import org.awesome.util.LogType;
import org.awesome.util.Logger;

import java.sql.Connection;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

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

        TableSetup.run(connection, sql);
        Logger.log(LogType.DATABASE, "Table 'stamps' is ready");
    }

    @DatabaseInit(order = 4)
    public static void createStampbookCoversTable(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS stampbook_covers (
                user_id INTEGER PRIMARY KEY REFERENCES penguins(id) ON DELETE CASCADE,
                colour SMALLINT NOT NULL DEFAULT 1,
                highlight SMALLINT NOT NULL DEFAULT 1,
                pattern SMALLINT NOT NULL DEFAULT 0,
                clasp SMALLINT NOT NULL DEFAULT 1,
                items JSONB NOT NULL DEFAULT '[]'
            );
        """;

        TableSetup.run(connection, sql);
        Logger.log(LogType.DATABASE, "Table 'stampbook_covers' is ready");
    }

    @DatabaseInit(order = 5, schema = Database.OLD)
    public static void addOldMedalStamps(Connection connection) throws SQLException {
        addMissingMedalStamps(connection, GameWorld.OLD);
    }

    @DatabaseInit(order = 5, schema = Database.MODERN)
    public static void addModernMedalStamps(Connection connection) throws SQLException {
        addMissingMedalStamps(connection, GameWorld.MODERN);
    }

    private static void addMissingMedalStamps(Connection connection, GameWorld world) throws SQLException {
        String sql = """
            INSERT INTO stamps (user_id, stamp_id, recent)
            SELECT id, ?, FALSE FROM penguins WHERE epf_career_medals >= ?
            ON CONFLICT DO NOTHING
        """;
        List<Object[]> medalStamps = new ArrayList<>();
        EpfAgents.MEDAL_STAMPS.forEach((medals, stampId) -> {
            if(world.getStampManager().isWhitelisted(stampId)) {
                medalStamps.add(new Object[] { stampId, medals });
            }
        });

        TableSetup.runBatch(connection, sql, medalStamps);
    }
}
