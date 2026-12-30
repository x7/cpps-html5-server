package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.dto.ItemData;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

public class InventoryOperations {
    public static List<Map<String, Object>> getInventory(String schema, int userId) {
        String sql = """
            SELECT inventory.item_id, inventory.type, COALESCE(items.member, FALSE) FROM inventory
            LEFT JOIN items ON items.id = inventory.item_id
            WHERE inventory.user_id = ? ORDER BY inventory.type, inventory.item_id
            """;

        return Query.getAll(schema, sql, row -> Map.of("id", row.getInt(1), "type", row.getInt(2), "member", row.getBoolean(3)), userId);
    }

    public static boolean hasItem(String schema, int userId, int itemId, int type) {
        return Query.getInt(schema, "SELECT COUNT(*) FROM inventory WHERE user_id = ? AND item_id = ? AND type = ?", 0, userId, itemId, type) > 0;
    }

    public static LocalDate getObtainedDate(String schema, int userId, int itemId) {
        String sql = "SELECT obtained_at::date FROM inventory WHERE user_id = ? AND item_id = ?";

        return Query.getFirst(schema, sql, row -> row.getObject(1, LocalDate.class), userId, itemId);
    }

    public static ItemData getItem(String schema, int itemId) {
        String sql = "SELECT id, name, type, cost, member FROM items WHERE id = ?";

        return Query.getFirst(schema, sql, row -> new ItemData(row.getInt(1), row.getString(2), row.getInt(3), row.getInt(4), row.getBoolean(5)), itemId);
    }

    public static boolean addItem(String schema, int userId, int itemId, int type) {
        String sql = "INSERT INTO inventory (user_id, type, item_id) VALUES (?, ?, ?) ON CONFLICT DO NOTHING";

        return Query.update(schema, sql, userId, type, itemId) > 0;
    }

    public static int buyItem(String schema, int userId, ItemData item) {
        return buyWith(schema, userId, item, "coins");
    }

    public static int buyEpfItem(String schema, int userId, ItemData item) {
        return buyWith(schema, userId, item, "epf_medals");
    }

    private static int buyWith(String schema, int userId, ItemData item, String currency) {
        String sql = """
            WITH added AS (
                INSERT INTO inventory (user_id, type, item_id)
                SELECT ?, ?, ? WHERE EXISTS (SELECT 1 FROM penguins WHERE id = ? AND %1$s >= ?)
                ON CONFLICT DO NOTHING
                RETURNING user_id
            )
            UPDATE penguins SET %1$s = %1$s - ? WHERE id IN (SELECT user_id FROM added) RETURNING %1$s
        """.formatted(currency);

        return Query.getInt(schema, sql, -1, userId, item.type(), item.id(), userId, item.cost(), item.cost());
    }
}
