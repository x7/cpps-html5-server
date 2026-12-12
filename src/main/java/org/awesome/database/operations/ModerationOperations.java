package org.awesome.database.operations;

import org.awesome.database.Database;
import org.awesome.dto.PenguinData;
import org.awesome.util.PasswordHelper;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.time.Instant;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

public class ModerationOperations {
    public static final int PLAYERS_PER_PAGE = 24;
    public static final int ITEMS_PER_PAGE = 30;

    private static final String ITEMS = getItemColumns("");
    private static final String PENGUIN_ITEMS = getItemColumns("p.");

    private static String getItemColumns(String table) {
        return PenguinData.ITEM_SLOTS.stream().map(slot -> table + slot).collect(Collectors.joining(", "));
    }

    public static Map<String, Object> getModerator(String username) {
        List<Map<String, Object>> rows = query("SELECT id, username, password, role FROM moderators WHERE LOWER(username) = LOWER(?)", username);
        if(rows.isEmpty()) {
            return null;
        }

        return rows.getFirst();
    }

    public static boolean createModerator(String username, String password, String role) {
        return update("INSERT INTO moderators (username, password, role) VALUES (?, ?, ?)", username, PasswordHelper.hashPassword(password), role);
    }

    public static boolean changeModeratorPassword(String username, String password) {
        return update("UPDATE moderators SET password = ? WHERE LOWER(username) = LOWER(?)", PasswordHelper.hashPassword(password), username);
    }

    public static void setLastLogin(String username) {
        update("UPDATE moderators SET last_login_at = NOW() WHERE LOWER(username) = LOWER(?)", username);
    }

    public static List<Map<String, Object>> getModerators() {
        return query("SELECT id, username, role, created_at, last_login_at FROM moderators ORDER BY id");
    }

    public static List<Map<String, Object>> searchPenguins(String schema, String search, int page) {
        String sql = "SELECT id, username, color, " + ITEMS + " FROM penguins WHERE username ILIKE ? ORDER BY id LIMIT ? OFFSET ?";

        return query(Database.getDatabase(schema), sql, "%" + search + "%", PLAYERS_PER_PAGE, (page - 1) * PLAYERS_PER_PAGE);
    }

    public static int countPenguins(String schema, String search) {
        List<Map<String, Object>> rows = query(Database.getDatabase(schema), "SELECT COUNT(*) AS total FROM penguins WHERE username ILIKE ?", "%" + search + "%");

        return ((Number) rows.getFirst().get("total")).intValue();
    }

    public static Map<String, Object> getPenguin(String schema, int id) {
        List<Map<String, Object>> rows = query(Database.getDatabase(schema), "SELECT id, username, email_address, color, coins, " + ITEMS + " FROM penguins WHERE id = ?", id);
        if(rows.isEmpty()) {
            return null;
        }

        return rows.getFirst();
    }

    public static List<Map<String, Object>> searchInventory(String schema, int penguinId, int type, String search, int page) {
        String sql = """
            SELECT i.id, i.name, i.type, i.cost, i.member
            FROM inventory inv JOIN items i ON i.id = inv.item_id
            WHERE inv.user_id = ? AND (? = 0 OR i.type = ?) AND i.name ILIKE ?
            ORDER BY i.type, i.name, i.id LIMIT ? OFFSET ?
        """;

        return query(Database.getDatabase(schema), sql, penguinId, type, type, "%" + search + "%", ITEMS_PER_PAGE, (page - 1) * ITEMS_PER_PAGE);
    }

    public static int countInventory(String schema, int penguinId, int type, String search) {
        String sql = """
            SELECT COUNT(*) AS total
            FROM inventory inv JOIN items i ON i.id = inv.item_id
            WHERE inv.user_id = ? AND (? = 0 OR i.type = ?) AND i.name ILIKE ?
        """;
        List<Map<String, Object>> rows = query(Database.getDatabase(schema), sql, penguinId, type, type, "%" + search + "%");

        return ((Number) rows.getFirst().get("total")).intValue();
    }

    public static boolean setCoins(String schema, int penguinId, int coins) {
        return update(Database.getDatabase(schema), "UPDATE penguins SET coins = ? WHERE id = ?", coins, penguinId);
    }

    public static List<Map<String, Object>> searchItems(String schema, int penguinId, String search) {
        String sql = """
            SELECT i.id, i.name, i.type,
            EXISTS (SELECT 1 FROM inventory inv WHERE inv.user_id = ? AND inv.item_id = i.id) AS owned
            FROM items i
            WHERE i.name ILIKE ? OR CAST(i.id AS TEXT) = ?
            ORDER BY LOWER(i.name) = LOWER(?) DESC, i.name LIMIT 15
        """;

        return query(Database.getDatabase(schema), sql, penguinId, "%" + search + "%", search, search);
    }

    public static boolean addInventoryItem(String schema, int penguinId, int itemId, int type) {
        return update(Database.getDatabase(schema), "INSERT INTO inventory (user_id, type, item_id) VALUES (?, ?, ?)", penguinId, type, itemId);
    }

    public static boolean removeInventoryItem(String schema, int penguinId, int itemId) {
        return update(Database.getDatabase(schema), "DELETE FROM inventory WHERE user_id = ? AND item_id = ?", penguinId, itemId);
    }

    public static void unequipItem(String schema, int penguinId, int itemId, int type) {
        String column = getSlotColumn(type);
        if(column == null) {
            return;
        }

        String empty = column.equals("color") ? "1" : "0";
        update(Database.getDatabase(schema), "UPDATE penguins SET " + column + " = " + empty + " WHERE id = ? AND " + column + " = ?", penguinId, itemId);
    }

    private static String getSlotColumn(int type) {
        if(type == 10) {
            return "color";
        }

        if(type < 1 || type > PenguinData.ITEM_SLOTS.size()) {
            return null;
        }

        return PenguinData.ITEM_SLOTS.get(type - 1);
    }

    public static List<Map<String, Object>> getInventoryCounts(String schema, int penguinId) {
        String sql = """
            SELECT i.type, COUNT(*) AS total
            FROM inventory inv JOIN items i ON i.id = inv.item_id
            WHERE inv.user_id = ?
            GROUP BY i.type ORDER BY i.type
        """;

        return query(Database.getDatabase(schema), sql, penguinId);
    }

    public static Map<String, Object> getActiveBan(String schema, int penguinId) {
        String sql = """
            SELECT id, moderator, reason, expires_at, created_at FROM bans
            WHERE penguin_id = ? AND revoked_at IS NULL AND (expires_at IS NULL OR expires_at > NOW())
            ORDER BY expires_at DESC NULLS FIRST LIMIT 1
        """;
        List<Map<String, Object>> rows = query(Database.getDatabase(schema), sql, penguinId);
        if(rows.isEmpty()) {
            return null;
        }

        return rows.getFirst();
    }

    public static List<Map<String, Object>> getBans(String schema, int penguinId) {
        return query(Database.getDatabase(schema), "SELECT id, moderator, reason, expires_at, created_at, revoked_by, revoked_at FROM bans WHERE penguin_id = ? ORDER BY created_at DESC", penguinId);
    }

    public static boolean addBan(int penguinId, String moderator, String reason, Integer hours) {
        return addBan(Database.MODERN, penguinId, moderator, reason, hours);
    }

    public static boolean addBan(String schema, int penguinId, String moderator, String reason, Integer hours) {
        Timestamp expires = null;
        if(hours != null) {
            expires = Timestamp.from(Instant.now().plusSeconds(hours * 3600L));
        }

        return update(Database.getDatabase(schema), "INSERT INTO bans (penguin_id, moderator, reason, expires_at) VALUES (?, ?, ?, ?)", penguinId, moderator, reason, expires);
    }

    public static boolean revokeBans(String schema, int penguinId, String moderator) {
        return update(Database.getDatabase(schema), "UPDATE bans SET revoked_by = ?, revoked_at = NOW() WHERE penguin_id = ? AND revoked_at IS NULL", moderator, penguinId);
    }

    public static void addLog(String moderator, String action, String target, String details) {
        addLog(Database.MODERN, moderator, action, target, details);
    }

    public static void addLog(String schema, String moderator, String action, String target, String details) {
        update(Database.getDatabase(schema), "INSERT INTO moderation_log (moderator, action, target, details) VALUES (?, ?, ?, ?)", moderator, action, target, details);
    }

    public static List<Map<String, Object>> getLog(String schema, String action, String search, int beforeId, int limit) {
        String sql = """
            SELECT l.id, l.moderator, l.action, l.target, l.details, l.created_at, p.id AS target_id
            FROM moderation_log l LEFT JOIN penguins p ON LOWER(p.username) = LOWER(l.target)
            WHERE l.id < ? AND (? = '' OR l.action = ?)
            AND (? = '' OR l.moderator ILIKE ? OR l.target ILIKE ? OR l.details ILIKE ?)
            ORDER BY l.id DESC LIMIT ?
        """;
        String like = "%" + search + "%";

        return query(Database.getDatabase(schema), sql, beforeId, action, action, search, like, like, like, limit);
    }

    public static List<Map<String, Object>> getLogForTarget(String schema, String username) {
        return query(Database.getDatabase(schema), "SELECT id, moderator, action, details, created_at FROM moderation_log WHERE LOWER(target) = LOWER(?) AND action <> 'login' ORDER BY id DESC LIMIT 100", username);
    }

    public static void addChat(String username, String room, String message, String status) {
        addChat(Database.MODERN, username, room, message, status);
    }

    public static void addChat(String schema, String username, String room, String message, String status) {
        update(Database.getDatabase(schema), "INSERT INTO chat_log (username, room, message, status) VALUES (?, ?, ?, ?)", username, room, message, status);
    }

    public static List<Map<String, Object>> getChat(String schema, String username, String status, String search, int beforeId, int limit) {
        String sql = """
            SELECT c.id, c.username, c.room, c.message, c.status, c.created_at, p.id AS penguin_id, p.color, %s
            FROM chat_log c LEFT JOIN penguins p ON LOWER(p.username) = LOWER(c.username)
            WHERE c.id < ? AND (? = '' OR LOWER(c.username) = LOWER(?)) AND (? = '' OR c.status = ?)
            AND (? = '' OR c.message ILIKE ? OR c.username ILIKE ?)
            ORDER BY c.id DESC LIMIT ?
        """.formatted(PENGUIN_ITEMS);
        String like = "%" + search + "%";

        return query(Database.getDatabase(schema), sql, beforeId, username, username, status, status, search, like, like, limit);
    }

    public static Map<String, Object> getChatCounts(String schema, String username) {
        List<Map<String, Object>> rows = query(Database.getDatabase(schema), "SELECT COUNT(*) AS total, COUNT(*) FILTER (WHERE status <> 'sent') AS flagged FROM chat_log WHERE LOWER(username) = LOWER(?)", username);

        return rows.getFirst();
    }

    public static Map<String, Object> getStats(String schema) {
        String sql = """
            SELECT
                (SELECT COUNT(*) FROM penguins) AS players,
                (SELECT COUNT(DISTINCT penguin_id) FROM bans WHERE revoked_at IS NULL AND (expires_at IS NULL OR expires_at > NOW())) AS active_bans,
                (SELECT COUNT(*) FROM chat_log WHERE created_at > NOW() - INTERVAL '24 hours') AS messages_today,
                (SELECT COUNT(*) FROM chat_log WHERE status <> 'sent' AND created_at > NOW() - INTERVAL '24 hours') AS flagged_today
        """;

        return query(Database.getDatabase(schema), sql).getFirst();
    }

    public static void addLogin(int penguinId, String username, String ip) {
        addLogin(Database.MODERN, penguinId, username, ip);
    }

    public static void addLogin(String schema, int penguinId, String username, String ip) {
        update(Database.getDatabase(schema), "INSERT INTO login_history (penguin_id, username, ip) VALUES (?, ?, ?)", penguinId, username, ip);
    }

    public static List<Map<String, Object>> getLogins(String schema, int penguinId) {
        return query(Database.getDatabase(schema), "SELECT id, ip, logged_in_at AS created_at FROM login_history WHERE penguin_id = ? ORDER BY id DESC LIMIT 100", penguinId);
    }

    public static Map<String, Object> getLoginCounts(String schema, int penguinId) {
        String sql = """
            SELECT COUNT(*) AS total, COUNT(DISTINCT ip) AS ips,
            COUNT(*) FILTER (WHERE logged_in_at > NOW() - INTERVAL '7 days') AS week
            FROM login_history WHERE penguin_id = ?
        """;

        return query(Database.getDatabase(schema), sql, penguinId).getFirst();
    }

    public static List<Map<String, Object>> getSameIpPenguins(String schema, int penguinId) {
        String sql = """
            SELECT p.id, p.username, p.color, %s, MAX(other.logged_in_at) AS last_seen, ARRAY_TO_STRING(ARRAY_AGG(DISTINCT other.ip), ', ') AS ips
            FROM login_history mine
            JOIN login_history other ON other.ip = mine.ip AND other.penguin_id <> mine.penguin_id
            JOIN penguins p ON p.id = other.penguin_id
            WHERE mine.penguin_id = ?
            GROUP BY p.id
            ORDER BY last_seen DESC LIMIT 30
        """.formatted(PENGUIN_ITEMS);

        return query(Database.getDatabase(schema), sql, penguinId);
    }

    private static List<Map<String, Object>> query(String sql, Object... values) {
        return query(Database.getDatabase(), sql, values);
    }

    private static List<Map<String, Object>> query(Connection connection, String sql, Object... values) {
        List<Map<String, Object>> rows = new ArrayList<>();
        try(PreparedStatement statement = prepare(connection, sql, values); ResultSet resultSet = statement.executeQuery()) {
            ResultSetMetaData columns = resultSet.getMetaData();
            while(resultSet.next()) {
                rows.add(readRow(resultSet, columns));
            }
        } catch (SQLException error) {
            System.out.println("Moderation query failed: " + error.getMessage());
        }

        return rows;
    }

    private static Map<String, Object> readRow(ResultSet resultSet, ResultSetMetaData columns) throws SQLException {
        Map<String, Object> row = new HashMap<>();
        for(int i = 1; i <= columns.getColumnCount(); i++) {
            Object value = resultSet.getObject(i);
            if(value instanceof Timestamp timestamp) {
                value = timestamp.toInstant().toString();
            }

            row.put(columns.getColumnLabel(i), value);
        }

        return row;
    }

    private static boolean update(String sql, Object... values) {
        return update(Database.getDatabase(), sql, values);
    }

    private static boolean update(Connection connection, String sql, Object... values) {
        try(PreparedStatement statement = prepare(connection, sql, values)) {
            statement.executeUpdate();
            return true;
        } catch (SQLException error) {
            System.out.println("Moderation update failed: " + error.getMessage());
            return false;
        }
    }

    private static PreparedStatement prepare(Connection connection, String sql, Object... values) throws SQLException {
        PreparedStatement statement = connection.prepareStatement(sql);
        for(int i = 0; i < values.length; i++) {
            statement.setObject(i + 1, values[i]);
        }

        return statement;
    }
}
