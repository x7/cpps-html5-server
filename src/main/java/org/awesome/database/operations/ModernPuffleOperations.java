package org.awesome.database.operations;

import org.awesome.database.Database;
import org.awesome.database.Query;
import org.awesome.dto.ModernPuffleData;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;
import java.util.Map;

public class ModernPuffleOperations {
    private static final String SCHEMA = Database.MODERN;

    public static List<ModernPuffleData> getPuffles(int ownerId) {
        String sql = """
            SELECT id, owner_id, name, type, subtype, food, play, rest, clean, hat, backyard, walking, has_dug, EXTRACT(EPOCH FROM adopted_at)::BIGINT
            FROM puffles WHERE owner_id = ? ORDER BY id
        """;

        return Query.getAll(SCHEMA, sql, ModernPuffleOperations::readPuffle, ownerId);
    }

    public static ModernPuffleData getPuffle(int ownerId, int puffleId) {
        return getPuffles(ownerId).stream().filter(puffle -> puffle.id() == puffleId).findFirst().orElse(null);
    }

    public static ModernPuffleData getWalkingPuffle(int ownerId) {
        return getPuffles(ownerId).stream().filter(ModernPuffleData::walking).findFirst().orElse(null);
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

        return Query.getFirst(SCHEMA, sql, row -> new int[] { row.getInt(1), row.getInt(2) }, cost, ownerId, cost, ownerId, maxPuffles, ownerId, name, type, subtype);
    }

    public static void setStats(ModernPuffleData puffle) {
        String sql = "UPDATE puffles SET food = ?, play = ?, rest = ?, clean = ? WHERE id = ?";

        Query.update(SCHEMA, sql, puffle.food(), puffle.play(), puffle.rest(), puffle.clean(), puffle.id());
    }

    public static void setWalking(int ownerId, int puffleId, boolean walking) {
        PuffleOperations.setWalking(SCHEMA, ownerId, puffleId, walking);
    }

    public static int countDugKinds(int ownerId) {
        String sql = "SELECT COUNT(DISTINCT CASE WHEN subtype > 0 THEN subtype ELSE type END) FROM puffles WHERE owner_id = ? AND has_dug";

        return Query.getFirst(SCHEMA, sql, row -> row.getInt(1), ownerId);
    }

    public static void setHat(int puffleId, int hat) {
        Query.update(SCHEMA, "UPDATE puffles SET hat = ? WHERE id = ?", hat, puffleId);
    }

    public static void setBackyard(int puffleId, boolean backyard) {
        Query.update(SCHEMA, "UPDATE puffles SET backyard = ? WHERE id = ?", backyard, puffleId);
    }

    public static void setHasDug(int puffleId) {
        Query.update(SCHEMA, "UPDATE puffles SET has_dug = TRUE WHERE id = ?", puffleId);
    }

    public static void deletePuffle(int puffleId) {
        PuffleOperations.deletePuffle(SCHEMA, puffleId);
    }

    public static Map<Integer, Integer> getItems(int ownerId) {
        return Query.getIntMap(SCHEMA, "SELECT item_id, quantity FROM puffle_items WHERE owner_id = ? ORDER BY item_id", ownerId);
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

        return Query.getInt(SCHEMA, sql, -1, ownerId, itemId, quantity, ownerId, cost, maxQuantity, maxQuantity, cost);
    }

    public static void useItem(int ownerId, int itemId) {
        Query.update(SCHEMA, "UPDATE puffle_items SET quantity = quantity - 1 WHERE owner_id = ? AND item_id = ?", ownerId, itemId);
        Query.update(SCHEMA, "DELETE FROM puffle_items WHERE owner_id = ? AND quantity <= 0", ownerId);
    }

    private static ModernPuffleData readPuffle(ResultSet row) throws SQLException {
        return new ModernPuffleData(row.getInt(1), row.getInt(2), row.getString(3), row.getInt(4), row.getInt(5), row.getInt(6), row.getInt(7), row.getInt(8), row.getInt(9),
            row.getInt(10), row.getBoolean(11), row.getBoolean(12), row.getBoolean(13), row.getLong(14));
    }
}
