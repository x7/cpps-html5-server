package org.awesome.database.modals;

import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.database.Database;
import org.awesome.util.LogType;
import org.awesome.util.Logger;

import java.sql.Connection;
import java.sql.SQLException;

@DatabaseModal
public class IglooModal {
    @DatabaseInit(order = 5, schema = Database.OLD)
    public static void createIglooTable(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS igloos (
                user_id INTEGER PRIMARY KEY REFERENCES penguins(id) ON DELETE CASCADE,
                type INTEGER NOT NULL DEFAULT 1,
                music INTEGER NOT NULL DEFAULT 0
            );
            ALTER TABLE igloos ADD COLUMN IF NOT EXISTS furniture JSONB NOT NULL DEFAULT '[]';
            ALTER TABLE igloos ADD COLUMN IF NOT EXISTS locked BOOLEAN NOT NULL DEFAULT TRUE;
            ALTER TABLE igloos ADD COLUMN IF NOT EXISTS flooring INTEGER NOT NULL DEFAULT 0;
        """;

        TableSetup.run(connection, sql);
        Logger.log(LogType.DATABASE, "Table 'igloos' is ready.");
    }

    @DatabaseInit(order = 5, schema = Database.MODERN)
    public static void createIglooLayoutTable(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS igloo_layouts (
                id SERIAL PRIMARY KEY,
                user_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                slot INTEGER NOT NULL,
                building INTEGER NOT NULL DEFAULT 1,
                location INTEGER NOT NULL DEFAULT 1,
                flooring INTEGER NOT NULL DEFAULT 0,
                music INTEGER NOT NULL DEFAULT 0,
                furniture JSONB NOT NULL DEFAULT '[]',
                locked BOOLEAN NOT NULL DEFAULT TRUE,
                likes INTEGER NOT NULL DEFAULT 0,
                active BOOLEAN NOT NULL DEFAULT FALSE,
                UNIQUE (user_id, slot)
            );
            CREATE TABLE IF NOT EXISTS igloo_likes (
                layout_id INTEGER NOT NULL REFERENCES igloo_layouts(id) ON DELETE CASCADE,
                user_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                liked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                PRIMARY KEY (layout_id, user_id)
            );
        """;

        TableSetup.run(connection, sql);
        Logger.log(LogType.DATABASE, "Tables 'igloo_layouts' and 'igloo_likes' are ready.");
    }
}
