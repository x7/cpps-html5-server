package org.awesome.database.operations;

import org.awesome.database.Database;
import org.awesome.dto.ItemData;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class InventoryOperations {
    public static List<Map<String, Integer>> getInventory(String schema, int userId) {
        String sql = "SELECT item_id, type FROM inventory WHERE user_id = ? ORDER BY type, item_id";
        List<Map<String, Integer>> items = new ArrayList<>();

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);

            try(ResultSet resultSet = statement.executeQuery()) {
                while(resultSet.next()) {
                    Map<String, Integer> item = new HashMap<>();
                    item.put("id", resultSet.getInt(1));
                    item.put("type", resultSet.getInt(2));
                    items.add(item);
                }
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error pulling inventory for user " + userId);
        }

        return items;
    }

    public static boolean hasItem(String schema, int userId, int itemId, int type) {
        String sql = "SELECT 1 FROM inventory WHERE user_id = ? AND item_id = ? AND type = ?";

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);
            statement.setInt(2, itemId);
            statement.setInt(3, type);

            try(ResultSet resultSet = statement.executeQuery()) {
                return resultSet.next();
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error checking item " + itemId + " for user " + userId);
            return false;
        }
    }

    public static ItemData getItem(String schema, int itemId) {
        String sql = "SELECT id, name, type, cost, member FROM items WHERE id = ?";

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, itemId);

            try(ResultSet resultSet = statement.executeQuery()) {
                if(!resultSet.next()) {
                    return null;
                }

                return new ItemData(resultSet.getInt(1), resultSet.getString(2), resultSet.getInt(3), resultSet.getInt(4), resultSet.getBoolean(5));
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error pulling item " + itemId);
            return null;
        }
    }

    public static int buyItem(String schema, int userId, ItemData item) {
        String sql = """
            WITH added AS (
                INSERT INTO inventory (user_id, type, item_id)
                SELECT ?, ?, ? WHERE EXISTS (SELECT 1 FROM penguins WHERE id = ? AND coins >= ?)
                ON CONFLICT DO NOTHING
                RETURNING user_id
            )
            UPDATE penguins SET coins = coins - ? WHERE id IN (SELECT user_id FROM added) RETURNING coins
        """;

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);
            statement.setInt(2, item.type());
            statement.setInt(3, item.id());
            statement.setInt(4, userId);
            statement.setInt(5, item.cost());
            statement.setInt(6, item.cost());

            try(ResultSet resultSet = statement.executeQuery()) {
                return resultSet.next() ? resultSet.getInt(1) : -1;
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error buying item " + item.id() + " for user " + userId);
            return -1;
        }
    }
}
