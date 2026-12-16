package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.dto.PenguinData;

import java.util.List;
import java.util.Map;

public class AdminOperations {
    public static final int PLAYERS_PER_PAGE = 24;
    public static final int ITEMS_PER_PAGE = 30;
    private static final int USERNAME_LIMIT = 60;
    private static final String WORN_ITEMS = String.join(", ", PenguinData.ITEM_SLOTS);
    private static final int COLOR_TYPE = 10;

    public static Map<String, Object> getStats(String schema) {
        String sql = """
            SELECT
                (SELECT COUNT(*) FROM penguins) AS players,
                (SELECT COUNT(DISTINCT penguin_id) FROM bans WHERE revoked_at IS NULL AND (expires_at IS NULL OR expires_at > NOW())) AS active_bans,
                (SELECT COUNT(*) FROM chat_log WHERE created_at > NOW() - INTERVAL '24 hours') AS messages_today,
                (SELECT COUNT(*) FROM chat_log WHERE status <> 'sent' AND created_at > NOW() - INTERVAL '24 hours') AS flagged_today
        """;

        return Query.getFirst(schema, sql, Query::readColumns);
    }

    public static Map<String, Object> getPenguin(String schema, int penguinId) {
        String sql = "SELECT id, username, email_address, color, coins, " + WORN_ITEMS + " FROM penguins WHERE id = ?";

        return Query.getFirst(schema, sql, Query::readColumns, penguinId);
    }

    public static List<Map<String, Object>> searchPenguins(String schema, String search, int page) {
        String sql = "SELECT id, username, color, " + WORN_ITEMS + " FROM penguins WHERE username ILIKE ? ORDER BY id LIMIT ? OFFSET ?";

        return Query.getAll(schema, sql, Query::readColumns, "%" + search + "%", PLAYERS_PER_PAGE, (page - 1) * PLAYERS_PER_PAGE);
    }

    public static int countPenguins(String schema, String search) {
        return Query.getInt(schema, "SELECT COUNT(*) FROM penguins WHERE username ILIKE ?", 0, "%" + search + "%");
    }

    public static List<Map<String, Object>> getUnverifiedUsernames(String schema, boolean denied) {
        String sql = "SELECT id, username, color, created_at, " + WORN_ITEMS + " FROM penguins WHERE username_verified = 0 AND username_denied = ? ORDER BY id LIMIT ?";

        return Query.getAll(schema, sql, Query::readColumns, denied ? 1 : 0, USERNAME_LIMIT);
    }

    public static int countUnverifiedUsernames(String schema, boolean denied) {
        return Query.getInt(schema, "SELECT COUNT(*) FROM penguins WHERE username_verified = 0 AND username_denied = ?", 0, denied ? 1 : 0);
    }

    public static void setUsernameVerified(String schema, int penguinId, boolean verified) {
        Query.update(schema, "UPDATE penguins SET username_verified = ?, username_denied = ? WHERE id = ?", verified ? 1 : 0, verified ? 0 : 1, penguinId);
    }

    public static void setCoins(String schema, int penguinId, int coins) {
        Query.update(schema, "UPDATE penguins SET coins = ? WHERE id = ?", coins, penguinId);
    }

    public static List<Map<String, Object>> searchInventory(String schema, int penguinId, int type, String search, int page) {
        String sql = """
            SELECT i.id, i.name, i.type, i.cost, i.member
            FROM inventory inv JOIN items i ON i.id = inv.item_id
            WHERE inv.user_id = ? AND (? = 0 OR i.type = ?) AND i.name ILIKE ?
            ORDER BY i.type, i.name, i.id LIMIT ? OFFSET ?
        """;

        return Query.getAll(schema, sql, Query::readColumns, penguinId, type, type, "%" + search + "%", ITEMS_PER_PAGE, (page - 1) * ITEMS_PER_PAGE);
    }

    public static int countInventory(String schema, int penguinId, int type, String search) {
        String sql = """
            SELECT COUNT(*)
            FROM inventory inv JOIN items i ON i.id = inv.item_id
            WHERE inv.user_id = ? AND (? = 0 OR i.type = ?) AND i.name ILIKE ?
        """;

        return Query.getInt(schema, sql, 0, penguinId, type, type, "%" + search + "%");
    }

    public static List<Map<String, Object>> getInventoryCounts(String schema, int penguinId) {
        String sql = """
            SELECT i.type, COUNT(*) AS total
            FROM inventory inv JOIN items i ON i.id = inv.item_id
            WHERE inv.user_id = ?
            GROUP BY i.type ORDER BY i.type
        """;

        return Query.getAll(schema, sql, Query::readColumns, penguinId);
    }

    public static List<Map<String, Object>> searchItems(String schema, int penguinId, String search) {
        String sql = """
            SELECT i.id, i.name, i.type,
            EXISTS (SELECT 1 FROM inventory inv WHERE inv.user_id = ? AND inv.item_id = i.id) AS owned
            FROM items i
            WHERE i.name ILIKE ? OR CAST(i.id AS TEXT) = ?
            ORDER BY LOWER(i.name) = LOWER(?) DESC, i.name LIMIT 15
        """;

        return Query.getAll(schema, sql, Query::readColumns, penguinId, "%" + search + "%", search, search);
    }

    public static void removeItem(String schema, int penguinId, int itemId) {
        Query.update(schema, "DELETE FROM inventory WHERE user_id = ? AND item_id = ?", penguinId, itemId);
    }

    public static void unequipItem(String schema, int penguinId, int itemId, int type) {
        if(type == COLOR_TYPE) {
            Query.update(schema, "UPDATE penguins SET color = 1 WHERE id = ? AND color = ?", penguinId, itemId);
            return;
        }

        if(type < 1 || type > PenguinData.ITEM_SLOTS.size()) {
            return;
        }

        String slot = PenguinData.ITEM_SLOTS.get(type - 1);
        Query.update(schema, "UPDATE penguins SET " + slot + " = 0 WHERE id = ? AND " + slot + " = ?", penguinId, itemId);
    }
}
