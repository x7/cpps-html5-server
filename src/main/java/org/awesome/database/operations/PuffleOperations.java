package org.awesome.database.operations;

import org.awesome.database.Database;
import org.awesome.dto.PuffleData;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class PuffleOperations {
    private static final String COLUMNS = "id, owner_id, name, type, health, hunger, rest, walking, hungry_notified";

    public static List<PuffleData> getPuffles(String schema, int ownerId) {
        List<PuffleData> puffles = new ArrayList<>();
        String sql = "SELECT " + COLUMNS + " FROM puffles WHERE owner_id = ? ORDER BY id";

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, ownerId);

            try(ResultSet resultSet = statement.executeQuery()) {
                while(resultSet.next()) {
                    puffles.add(readPuffle(resultSet));
                }
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error pulling puffles for user " + ownerId);
        }

        return puffles;
    }

    public static PuffleData getPuffle(String schema, int ownerId, int puffleId) {
        return getPuffles(schema, ownerId).stream().filter(puffle -> puffle.id() == puffleId).findFirst().orElse(null);
    }

    public static int[] adoptPuffle(String schema, int ownerId, String name, int type, int cost, int maxPuffles) {
        String sql = """
            WITH paid AS (
                UPDATE penguins SET coins = coins - ?
                WHERE id = ? AND coins >= ? AND (SELECT COUNT(*) FROM puffles WHERE owner_id = ?) < ?
                RETURNING coins
            ), added AS (
                INSERT INTO puffles (owner_id, name, type)
                SELECT ?, ?, ? FROM paid
                RETURNING id
            )
            SELECT added.id, paid.coins FROM added, paid
        """;

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, cost);
            statement.setInt(2, ownerId);
            statement.setInt(3, cost);
            statement.setInt(4, ownerId);
            statement.setInt(5, maxPuffles);
            statement.setInt(6, ownerId);
            statement.setString(7, name);
            statement.setInt(8, type);

            try(ResultSet resultSet = statement.executeQuery()) {
                if(resultSet.next()) {
                    return new int[] { resultSet.getInt(1), resultSet.getInt(2) };
                }
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error adopting a puffle for user " + ownerId);
        }

        return null;
    }

    public static Map<Integer, Integer> getCareItems(String schema, int ownerId) {
        Map<Integer, Integer> items = new HashMap<>();
        String sql = "SELECT item_id, quantity FROM puffle_items WHERE owner_id = ? AND quantity > 0";

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, ownerId);

            try(ResultSet resultSet = statement.executeQuery()) {
                while(resultSet.next()) {
                    items.put(resultSet.getInt(1), resultSet.getInt(2));
                }
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error pulling puffle items for user " + ownerId);
        }

        return items;
    }

    public static int buyCareItem(String schema, int ownerId, int rootId, int quantity, int maxQuantity, int cost) {
        String sql = """
            WITH paid AS (
                UPDATE penguins SET coins = coins - ?
                WHERE id = ? AND coins >= ?
                AND COALESCE((SELECT quantity FROM puffle_items WHERE owner_id = ? AND item_id = ?), 0) + ? <= ?
                RETURNING coins
            ), added AS (
                INSERT INTO puffle_items (owner_id, item_id, quantity)
                SELECT ?, ?, ? FROM paid
                ON CONFLICT (owner_id, item_id) DO UPDATE SET quantity = puffle_items.quantity + EXCLUDED.quantity
            )
            SELECT coins FROM paid
        """;

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, cost);
            statement.setInt(2, ownerId);
            statement.setInt(3, cost);
            statement.setInt(4, ownerId);
            statement.setInt(5, rootId);
            statement.setInt(6, quantity);
            statement.setInt(7, maxQuantity);
            statement.setInt(8, ownerId);
            statement.setInt(9, rootId);
            statement.setInt(10, quantity);

            try(ResultSet resultSet = statement.executeQuery()) {
                return resultSet.next() ? resultSet.getInt(1) : -1;
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error buying puffle item " + rootId + " for user " + ownerId);
            return -1;
        }
    }

    public static boolean useCareItem(String schema, int ownerId, int rootId) {
        String sql = "UPDATE puffle_items SET quantity = quantity - 1 WHERE owner_id = ? AND item_id = ? AND quantity > 0";

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, ownerId);
            statement.setInt(2, rootId);

            return statement.executeUpdate() > 0;
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error using puffle item " + rootId + " for user " + ownerId);
            return false;
        }
    }

    public static void setStats(String schema, PuffleData puffle) {
        String sql = "UPDATE puffles SET health = ?, hunger = ?, rest = ? WHERE id = ?";

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, puffle.health());
            statement.setInt(2, puffle.hunger());
            statement.setInt(3, puffle.rest());
            statement.setInt(4, puffle.id());
            statement.executeUpdate();
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error saving puffle " + puffle.id());
        }
    }

    public static void setWalking(String schema, int ownerId, int puffleId, boolean walking) {
        update(schema, "UPDATE puffles SET walking = (id = ? AND ?) WHERE owner_id = ?", puffleId, walking, ownerId);
    }

    public static void setHungryNotified(String schema, int puffleId, boolean notified) {
        update(schema, "UPDATE puffles SET hungry_notified = ? WHERE id = ?", notified, puffleId);
    }

    public static void deletePuffle(String schema, int puffleId) {
        update(schema, "DELETE FROM puffles WHERE id = ?", puffleId);
    }

    public static int spendCoins(String schema, int userId, int cost) {
        String sql = "UPDATE penguins SET coins = coins - ? WHERE id = ? AND coins >= ? RETURNING coins";

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, cost);
            statement.setInt(2, userId);
            statement.setInt(3, cost);

            try(ResultSet resultSet = statement.executeQuery()) {
                return resultSet.next() ? resultSet.getInt(1) : -1;
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error taking " + cost + " coins from user " + userId);
            return -1;
        }
    }

    public static void update(String schema, String sql, Object... values) {
        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            for(int idx = 0; idx < values.length; idx++) {
                statement.setObject(idx + 1, values[idx]);
            }

            statement.executeUpdate();
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error running puffle update: " + sql);
        }
    }

    private static PuffleData readPuffle(ResultSet resultSet) throws Exception {
        return new PuffleData(resultSet.getInt(1), resultSet.getInt(2), resultSet.getString(3), resultSet.getInt(4),
            resultSet.getInt(5), resultSet.getInt(6), resultSet.getInt(7), resultSet.getBoolean(8), resultSet.getBoolean(9));
    }
}
