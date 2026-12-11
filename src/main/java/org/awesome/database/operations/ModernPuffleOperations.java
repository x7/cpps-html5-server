package org.awesome.database.operations;

import org.awesome.database.Database;
import org.awesome.dto.ModernPuffleData;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import static org.awesome.database.operations.PuffleOperations.update;

public class ModernPuffleOperations {
    private static final String SCHEMA = Database.MODERN;
    private static final String COLUMNS = "id, owner_id, name, type, subtype, food, play, rest, clean, hat, backyard, walking, has_dug, EXTRACT(EPOCH FROM adopted_at)::BIGINT";

    public static List<ModernPuffleData> getPuffles(int ownerId) {
        List<ModernPuffleData> puffles = new ArrayList<>();
        String sql = "SELECT " + COLUMNS + " FROM puffles WHERE owner_id = ? ORDER BY id";

        Connection connection = Database.getDatabase(SCHEMA);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, ownerId);

            try(ResultSet resultSet = statement.executeQuery()) {
                while(resultSet.next()) {
                    puffles.add(readPuffle(resultSet));
                }
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error pulling modern puffles for user " + ownerId);
        }

        return puffles;
    }

    public static ModernPuffleData getPuffle(int ownerId, int puffleId) {
        for(ModernPuffleData puffle : getPuffles(ownerId)) {
            if(puffle.id() == puffleId) {
                return puffle;
            }
        }

        return null;
    }

    public static ModernPuffleData getWalkingPuffle(int ownerId) {
        for(ModernPuffleData puffle : getPuffles(ownerId)) {
            if(puffle.walking()) {
                return puffle;
            }
        }

        return null;
    }

    public static int[] adoptPuffle(int ownerId, String name, int type, int subtype, int cost, int maxPuffles) {
        String sql = """
            WITH paid AS (
                UPDATE penguins SET coins = coins - ?
                WHERE id = ? AND coins >= ? AND (SELECT COUNT(*) FROM puffles WHERE owner_id = ?) < ?
                RETURNING coins
            ), added AS (
                INSERT INTO puffles (owner_id, name, type, subtype)
                SELECT ?, ?, ?, ? FROM paid
                RETURNING id
            )
            SELECT added.id, paid.coins FROM added, paid
        """;

        Connection connection = Database.getDatabase(SCHEMA);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, cost);
            statement.setInt(2, ownerId);
            statement.setInt(3, cost);
            statement.setInt(4, ownerId);
            statement.setInt(5, maxPuffles);
            statement.setInt(6, ownerId);
            statement.setString(7, name);
            statement.setInt(8, type);
            statement.setInt(9, subtype);

            try(ResultSet resultSet = statement.executeQuery()) {
                if(resultSet.next()) {
                    return new int[] { resultSet.getInt(1), resultSet.getInt(2) };
                }
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error adopting a modern puffle for user " + ownerId);
        }

        return null;
    }

    public static void setStats(ModernPuffleData puffle) {
        update(SCHEMA, "UPDATE puffles SET food = ?, play = ?, rest = ?, clean = ? WHERE id = ?",
            puffle.food(), puffle.play(), puffle.rest(), puffle.clean(), puffle.id());
    }

    public static void setWalking(int ownerId, int puffleId, boolean walking) {
        update(SCHEMA, "UPDATE puffles SET walking = (id = ? AND ?) WHERE owner_id = ?", puffleId, walking, ownerId);
    }

    public static void setHat(int puffleId, int hat) {
        update(SCHEMA, "UPDATE puffles SET hat = ? WHERE id = ?", hat, puffleId);
    }

    public static void setBackyard(int puffleId, boolean backyard) {
        update(SCHEMA, "UPDATE puffles SET backyard = ? WHERE id = ?", backyard, puffleId);
    }

    public static void setHasDug(int puffleId) {
        update(SCHEMA, "UPDATE puffles SET has_dug = TRUE WHERE id = ?", puffleId);
    }

    public static void deletePuffle(int puffleId) {
        update(SCHEMA, "DELETE FROM puffles WHERE id = ?", puffleId);
    }

    public static Map<Integer, Integer> getItems(int ownerId) {
        Map<Integer, Integer> items = new LinkedHashMap<>();
        String sql = "SELECT item_id, quantity FROM puffle_items WHERE owner_id = ? ORDER BY item_id";

        Connection connection = Database.getDatabase(SCHEMA);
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

    public static int buyItem(int ownerId, int itemId, int quantity, int cost, int maxQuantity) {
        String sql = """
            WITH added AS (
                INSERT INTO puffle_items (owner_id, item_id, quantity)
                SELECT ?, ?, ? WHERE EXISTS (SELECT 1 FROM penguins WHERE id = ? AND coins >= ?)
                ON CONFLICT (owner_id, item_id) DO UPDATE SET quantity = LEAST(puffle_items.quantity + EXCLUDED.quantity, ?)
                WHERE puffle_items.quantity < ?
                RETURNING owner_id
            )
            UPDATE penguins SET coins = coins - ? WHERE id IN (SELECT owner_id FROM added) RETURNING coins
        """;

        Connection connection = Database.getDatabase(SCHEMA);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, ownerId);
            statement.setInt(2, itemId);
            statement.setInt(3, quantity);
            statement.setInt(4, ownerId);
            statement.setInt(5, cost);
            statement.setInt(6, maxQuantity);
            statement.setInt(7, maxQuantity);
            statement.setInt(8, cost);

            try(ResultSet resultSet = statement.executeQuery()) {
                return resultSet.next() ? resultSet.getInt(1) : -1;
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error buying puffle item " + itemId + " for user " + ownerId);
            return -1;
        }
    }

    public static void useItem(int ownerId, int itemId) {
        update(SCHEMA, "UPDATE puffle_items SET quantity = quantity - 1 WHERE owner_id = ? AND item_id = ?", ownerId, itemId);
        update(SCHEMA, "DELETE FROM puffle_items WHERE owner_id = ? AND quantity <= 0", ownerId);
    }

    public static int addCoins(int ownerId, int amount) {
        String sql = "UPDATE penguins SET coins = coins + ? WHERE id = ? RETURNING coins";

        Connection connection = Database.getDatabase(SCHEMA);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, amount);
            statement.setInt(2, ownerId);

            try(ResultSet resultSet = statement.executeQuery()) {
                return resultSet.next() ? resultSet.getInt(1) : -1;
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error giving " + amount + " coins to user " + ownerId);
            return -1;
        }
    }

    private static ModernPuffleData readPuffle(ResultSet resultSet) throws Exception {
        return new ModernPuffleData(resultSet.getInt(1), resultSet.getInt(2), resultSet.getString(3), resultSet.getInt(4),
            resultSet.getInt(5), resultSet.getInt(6), resultSet.getInt(7), resultSet.getInt(8), resultSet.getInt(9),
            resultSet.getInt(10), resultSet.getBoolean(11), resultSet.getBoolean(12), resultSet.getBoolean(13), resultSet.getLong(14));
    }
}
