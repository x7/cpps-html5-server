package org.awesome.database.operations;

import org.awesome.database.Database;
import org.awesome.database.Query;
import org.awesome.dto.OnlinePlayer;
import org.awesome.util.PortHelper;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public class OnlineOperations {
    private static final int SECONDS_UNTIL_OFFLINE = 20;

    // players of a server that crashed are skipped
    private static final String SELECT_PLAYERS = """
        SELECT username, port, server_id, location, room_name FROM online_players
        JOIN modern.running_servers USING (port)
        WHERE last_seen > NOW() - make_interval(secs => ?)
    """;

    public static void addPlayer(String schema, String username) {
        String sql = """
            INSERT INTO online_players (username, port) VALUES (?, ?)
            ON CONFLICT (username) DO UPDATE SET port = EXCLUDED.port, server_id = NULL, location = '', room_name = ''
        """;

        Query.update(schema, sql, username, PortHelper.getPort());
    }

    public static void removePlayer(String schema, String username) {
        Query.update(schema, "DELETE FROM online_players WHERE username = ? AND port = ?", username, PortHelper.getPort());
    }

    public static void removeAllPlayers(String schema) {
        Query.update(schema, "DELETE FROM online_players WHERE port = ?", PortHelper.getPort());
    }

    public static void setServer(String schema, String username, String serverId) {
        String sql = "UPDATE online_players SET server_id = ?, location = '', room_name = '' WHERE username = ? AND port = ?";

        Query.update(schema, sql, serverId, username, PortHelper.getPort());
    }

    public static void setLocation(String schema, String username, String location, String roomName) {
        String sql = "UPDATE online_players SET location = ?, room_name = ? WHERE username = ? AND port = ?";

        Query.update(schema, sql, location, roomName, username, PortHelper.getPort());
    }

    public static OnlinePlayer getPlayer(String schema, String username) {
        return Query.getFirst(schema, SELECT_PLAYERS + " AND LOWER(username) = LOWER(?)", OnlineOperations::readPlayer, SECONDS_UNTIL_OFFLINE, username);
    }

    public static Map<String, OnlinePlayer> getPlayers(String schema) {
        Map<String, OnlinePlayer> players = new LinkedHashMap<>();
        for(OnlinePlayer player : Query.getAll(schema, SELECT_PLAYERS + " ORDER BY username", OnlineOperations::readPlayer, SECONDS_UNTIL_OFFLINE)) {
            players.put(player.username(), player);
        }

        return players;
    }

    public static void setRunning() {
        String sql = """
            INSERT INTO running_servers (port) VALUES (?)
            ON CONFLICT (port) DO UPDATE SET last_seen = NOW()
        """;

        Query.update(Database.MODERN, sql, PortHelper.getPort());
    }

    public static void setStopped() {
        Query.update(Database.MODERN, "DELETE FROM running_servers WHERE port = ?", PortHelper.getPort());
    }

    public static List<Integer> getRunningPorts() {
        String sql = "SELECT port FROM running_servers WHERE last_seen > NOW() - make_interval(secs => ?) ORDER BY port";

        return Query.getAll(Database.MODERN, sql, row -> row.getInt(1), SECONDS_UNTIL_OFFLINE);
    }

    private static OnlinePlayer readPlayer(ResultSet row) throws SQLException {
        return new OnlinePlayer(row.getString("username"), row.getInt("port"), row.getString("server_id"), row.getString("location"), row.getString("room_name"));
    }
}
