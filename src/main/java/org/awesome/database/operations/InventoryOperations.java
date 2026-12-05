package org.awesome.database.operations;

import org.awesome.database.Database;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class InventoryOperations {
    public static List<Map<String, Integer>> getInventory(int userId) {
        String sql = "SELECT item_id, type FROM inventory WHERE user_id = ? ORDER BY type, item_id";
        List<Map<String, Integer>> items = new ArrayList<>();

        Connection connection = Database.getDatabase();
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

    public static boolean hasItem(int userId, int itemId, int type) {
        String sql = "SELECT 1 FROM inventory WHERE user_id = ? AND item_id = ? AND type = ?";

        Connection connection = Database.getDatabase();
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

    // TODO: addItem once shops/catalogs can give items
}
