package org.awesome.database.operations;

import org.awesome.database.Database;
import org.awesome.dto.IglooItemData;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class IglooInventoryOperations {
    public static IglooItemData getItem(String schema, String type, int itemId) {
        String sql = "SELECT id, type, name, cost, member, max_quantity FROM igloo_items WHERE type = ? AND id = ?";

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setString(1, type);
            statement.setInt(2, itemId);

            try(ResultSet resultSet = statement.executeQuery()) {
                if(!resultSet.next()) {
                    return null;
                }

                return new IglooItemData(resultSet.getInt(1), resultSet.getString(2), resultSet.getString(3), resultSet.getInt(4), resultSet.getBoolean(5), resultSet.getInt(6));
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error pulling igloo item " + type + " " + itemId);
            return null;
        }
    }

    public static int getQuantity(String schema, int userId, IglooItemData item) {
        String sql = "SELECT quantity FROM igloo_inventory WHERE user_id = ? AND type = ? AND item_id = ?";

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);
            statement.setString(2, item.type());
            statement.setInt(3, item.id());

            try(ResultSet resultSet = statement.executeQuery()) {
                return resultSet.next() ? resultSet.getInt(1) : 0;
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error checking igloo item " + item.id() + " for user " + userId);
            return 0;
        }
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

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);
            statement.setString(2, item.type());
            statement.setInt(3, item.id());
            statement.setInt(4, userId);
            statement.setInt(5, item.cost());
            statement.setInt(6, item.maxQuantity());
            statement.setInt(7, item.cost());

            try(ResultSet resultSet = statement.executeQuery()) {
                return resultSet.next() ? resultSet.getInt(1) : -1;
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error buying igloo item " + item.id() + " for user " + userId);
            return -1;
        }
    }

    public static List<Map<String, Integer>> getFurniture(String schema, int userId) {
        String sql = """
            SELECT item.id, item.sort, item.placement, inventory.quantity FROM igloo_inventory inventory
            JOIN igloo_items item ON item.type = inventory.type AND item.id = inventory.item_id
            WHERE inventory.user_id = ? AND inventory.type = 'furniture'
            ORDER BY inventory.obtained_at DESC, item.id DESC
        """;
        List<Map<String, Integer>> items = new ArrayList<>();

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);

            try(ResultSet resultSet = statement.executeQuery()) {
                while(resultSet.next()) {
                    Map<String, Integer> item = new HashMap<>();
                    item.put("id", resultSet.getInt(1));
                    item.put("sort", resultSet.getInt(2));
                    item.put("placement", resultSet.getInt(3));
                    item.put("quantity", resultSet.getInt(4));
                    items.add(item);
                }
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error pulling furniture for user " + userId);
        }

        return items;
    }

    public static List<Integer> getOwnedIds(String schema, int userId, String type) {
        String sql = "SELECT item_id FROM igloo_inventory WHERE user_id = ? AND type = ? ORDER BY obtained_at DESC, item_id DESC";
        List<Integer> ids = new ArrayList<>();

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);
            statement.setString(2, type);

            try(ResultSet resultSet = statement.executeQuery()) {
                while(resultSet.next()) {
                    ids.add(resultSet.getInt(1));
                }
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error pulling owned " + type + " for user " + userId);
        }

        return ids;
    }
}
