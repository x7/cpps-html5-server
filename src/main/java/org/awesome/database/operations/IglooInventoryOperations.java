package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.dto.IglooItemData;

import java.util.List;
import java.util.Map;

public class IglooInventoryOperations {
    public static IglooItemData getItem(String schema, String type, int itemId) {
        String sql = "SELECT id, type, name, cost, member, max_quantity FROM igloo_items WHERE type = ? AND id = ?";

        return Query.getFirst(schema, sql, row -> new IglooItemData(row.getInt(1), row.getString(2), row.getString(3), row.getInt(4), row.getBoolean(5), row.getInt(6)), type, itemId);
    }

    public static int getQuantity(String schema, int userId, IglooItemData item) {
        return Query.getInt(schema, "SELECT quantity FROM igloo_inventory WHERE user_id = ? AND type = ? AND item_id = ?", 0, userId, item.type(), item.id());
    }

    public static int buyItem(String schema, int userId, IglooItemData item) {
        String sql = """
            WITH added AS (
                INSERT INTO igloo_inventory (user_id, type, item_id)
                SELECT ?, ?, ? WHERE EXISTS (SELECT 1 FROM penguins WHERE id = ? AND coins >= ?)
                ON CONFLICT (user_id, type, item_id) DO UPDATE SET quantity = igloo_inventory.quantity + 1
                WHERE igloo_inventory.quantity < ?
                RETURNING user_id
            )
            UPDATE penguins SET coins = coins - ? WHERE id IN (SELECT user_id FROM added) RETURNING coins
        """;

        return Query.getInt(schema, sql, -1, userId, item.type(), item.id(), userId, item.cost(), item.maxQuantity(), item.cost());
    }

    public static List<Map<String, Object>> getFurniture(String schema, int userId) {
        String sql = """
            SELECT item.id, item.sort, item.placement, inventory.quantity, item.member FROM igloo_inventory inventory
            JOIN igloo_items item ON item.type = inventory.type AND item.id = inventory.item_id
            WHERE inventory.user_id = ? AND inventory.type = 'furniture'
            ORDER BY inventory.obtained_at DESC, item.id DESC
        """;

        return Query.getAll(schema, sql, row -> Map.of("id", row.getInt(1), "sort", row.getInt(2), "placement", row.getInt(3), "quantity", row.getInt(4), "member", row.getBoolean(5)), userId);
    }

    public static List<Integer> getOwnedIds(String schema, int userId, String type) {
        String sql = "SELECT item_id FROM igloo_inventory WHERE user_id = ? AND type = ? ORDER BY obtained_at DESC, item_id DESC";

        return Query.getAll(schema, sql, row -> row.getInt(1), userId, type);
    }
}
