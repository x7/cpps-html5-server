package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.dto.PenguinData;
import org.awesome.util.PasswordHelper;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.LinkedHashMap;
import java.util.Map;

public class PenguinOperations {
    public static PenguinData getPenguinByUsername(String schema, String username) {
        String sql = """
            SELECT id, username, password, email_address, color, coins, head, face, neck, body, hand, feet, pin, background, membership, membership_badge_status, COALESCE(display_name, username) AS display_name
            FROM penguins
            WHERE LOWER(username) = LOWER(?)
        """;

        return Query.getFirst(schema, sql, PenguinOperations::readPenguin, username);
    }

    private static PenguinData readPenguin(ResultSet row) throws SQLException {
        Map<String, Integer> items = new LinkedHashMap<>();
        for(String slot : PenguinData.ITEM_SLOTS) {
            items.put(slot, row.getInt(slot));
        }

        return new PenguinData(
            row.getInt("id"),
            row.getString("username"),
            row.getString("display_name"),
            row.getString("password"),
            row.getString("email_address"),
            row.getInt("color"),
            row.getInt("coins"),
            row.getInt("membership") == 1,
            row.getInt("membership_badge_status"),
            items
        );
    }

    public static int getPenguinAge(String schema, String username) {
        return Query.getInt(schema, "SELECT CURRENT_DATE - created_at::date FROM penguins WHERE LOWER(username) = LOWER(?)", 0, username);
    }

    public static boolean isModerator(String schema, String username) {
        return Query.getInt(schema, "SELECT moderator FROM penguins WHERE LOWER(username) = LOWER(?)", 0, username) == 1;
    }

    public static boolean createPenguin(String schema, String username, String password, String email, int color) {
        String sql = "INSERT INTO penguins (username, password, email_address, color) VALUES (?, ?, ?, ?)";

        return Query.update(schema, sql, username, PasswordHelper.hashPassword(password), email, color) > 0;
    }

    public static boolean updateItem(String schema, String username, String slot, int itemId) {
        if(!PenguinData.isWearSlot(slot)) {
            return false;
        }

        return Query.update(schema, "UPDATE penguins SET " + slot + " = ? WHERE LOWER(username) = LOWER(?)", itemId, username) > 0;
    }

    public static boolean isNewspaperRead(String schema, int userId) {
        return Query.getInt(schema, "SELECT COUNT(*) FROM penguins WHERE id = ? AND newspaper_read", 1, userId) > 0;
    }

    public static void setNewspaperRead(String schema, int userId) {
        Query.update(schema, "UPDATE penguins SET newspaper_read = TRUE WHERE id = ?", userId);
    }

    public static int addCoins(String schema, int userId, int amount) {
        return Query.getInt(schema, "UPDATE penguins SET coins = coins + ? WHERE id = ? RETURNING coins", -1, amount, userId);
    }

    public static int spendCoins(String schema, int userId, int cost) {
        return Query.getInt(schema, "UPDATE penguins SET coins = coins - ? WHERE id = ? AND coins >= ? RETURNING coins", -1, cost, userId, cost);
    }

    // TODO: getPenguinById, updatePenguin, deletePenguin and getAllPenguins
}
