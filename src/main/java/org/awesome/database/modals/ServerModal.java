package org.awesome.database.modals;

import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.database.Database;
import org.awesome.util.LogType;
import org.awesome.util.Logger;

import java.sql.Connection;
import java.sql.SQLException;

@DatabaseModal
public class ServerModal {
    @DatabaseInit(order = 1, schema = Database.MODERN)
    public static void createRunningServerTable(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS running_servers (
                port INTEGER PRIMARY KEY,
                last_seen TIMESTAMPTZ NOT NULL DEFAULT NOW()
            );
        """;

        TableSetup.run(connection, sql);
        Logger.log(LogType.DATABASE, "Table 'running_servers' is ready.");
    }

    @DatabaseInit(order = 1)
    public static void createOnlinePlayerTable(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS online_players (
                username TEXT PRIMARY KEY,
                port INTEGER NOT NULL,
                server_id TEXT,
                location TEXT NOT NULL DEFAULT '',
                room_name TEXT NOT NULL DEFAULT ''
            );
        """;

        TableSetup.run(connection, sql);
        Logger.log(LogType.DATABASE, "Table 'online_players' is ready.");
    }
}
