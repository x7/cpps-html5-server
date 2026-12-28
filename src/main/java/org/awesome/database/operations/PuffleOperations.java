package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.dto.PuffleData;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;
import java.util.Map;

public class PuffleOperations {
    public static List<PuffleData> getPuffles(String schema, int ownerId) {
        String sql = "SELECT id, owner_id, name, type, health, hunger, rest, walking, hungry_notified FROM puffles WHERE owner_id = ? ORDER BY id";

        return Query.getAll(schema, sql, PuffleOperations::readPuffle, ownerId);
    }

    public static int countPuffles(String schema, String username) {
        String sql = "SELECT COUNT(*) FROM puffles JOIN penguins ON penguins.id = puffles.owner_id WHERE penguins.username = ?";

        return Query.getFirst(schema, sql, row -> row.getInt(1), username);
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

        return Query.getFirst(schema, sql, row -> new int[] { row.getInt(1), row.getInt(2) }, cost, ownerId, cost, ownerId, maxPuffles, ownerId, name, type);
    }

    public static Map<Integer, Integer> getCareItems(String schema, int ownerId) {
        return Query.getIntMap(schema, "SELECT item_id, quantity FROM puffle_items WHERE owner_id = ? AND quantity > 0", ownerId);
    }

    public static int buyCareItem(String schema, int ownerId, int itemId, int quantity, int maxQuantity, int cost) {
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

        return Query.getInt(schema, sql, -1, cost, ownerId, cost, ownerId, itemId, quantity, maxQuantity, ownerId, itemId, quantity);
    }

    public static boolean useCareItem(String schema, int ownerId, int itemId) {
        String sql = "UPDATE puffle_items SET quantity = quantity - 1 WHERE owner_id = ? AND item_id = ? AND quantity > 0";

        return Query.update(schema, sql, ownerId, itemId) > 0;
    }

    public static void setStats(String schema, PuffleData puffle) {
        Query.update(schema, "UPDATE puffles SET health = ?, hunger = ?, rest = ? WHERE id = ?", puffle.health(), puffle.hunger(), puffle.rest(), puffle.id());
    }

    public static void setWalking(String schema, int ownerId, int puffleId, boolean walking) {
        Query.update(schema, "UPDATE puffles SET walking = (id = ? AND ?) WHERE owner_id = ?", puffleId, walking, ownerId);
    }

    public static void setHungryNotified(String schema, int puffleId, boolean notified) {
        Query.update(schema, "UPDATE puffles SET hungry_notified = ? WHERE id = ?", notified, puffleId);
    }

    public static void deletePuffle(String schema, int puffleId) {
        Query.update(schema, "DELETE FROM puffles WHERE id = ?", puffleId);
    }

    private static PuffleData readPuffle(ResultSet row) throws SQLException {
        return new PuffleData(row.getInt(1), row.getInt(2), row.getString(3), row.getInt(4), row.getInt(5), row.getInt(6), row.getInt(7), row.getBoolean(8), row.getBoolean(9));
    }
}
