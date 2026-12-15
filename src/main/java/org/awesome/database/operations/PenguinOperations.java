package org.awesome.database.operations;

import org.awesome.dto.PenguinData;
import org.awesome.database.Database;
import org.awesome.util.PasswordHelper;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.LinkedHashMap;
import java.util.Map;

public class PenguinOperations {
    public static PenguinData getPenguinByUsername(String username) {
        return getPenguinByUsername(Database.MODERN, username);
    }

    public static PenguinData getPenguinByUsername(String schema, String username) {
        String sql = """
            SELECT id, username, password, email_address, color, coins, head, face, neck, body, hand, feet, pin, background, membership, membership_badge_status, COALESCE(display_name, username) AS display_name
            FROM penguins
            WHERE LOWER(username) = LOWER(?);
        """;

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement preparedStatement = connection.prepareStatement(sql)) {
            preparedStatement.setString(1, username);

            try(ResultSet resultSet = preparedStatement.executeQuery()) {
                if(!resultSet.next()) {
                    return null;
                }

                int id = resultSet.getInt(1);
                String penguinUsername = resultSet.getString(2);
                String password = resultSet.getString(3);
                String email = resultSet.getString(4);
                int color = resultSet.getInt(5);
                int coins = resultSet.getInt(6);
                boolean member = resultSet.getInt("membership") == 1;
                int membershipBadge = resultSet.getInt("membership_badge_status");
                String displayName = resultSet.getString("display_name");

                Map<String, Integer> items = new LinkedHashMap<>();
                for(String slot : PenguinData.ITEM_SLOTS) {
                    items.put(slot, resultSet.getInt(slot));
                }

                return new PenguinData(id, penguinUsername, displayName, password, email, color, coins, member, membershipBadge, items);
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error pulling penguin data for username " + username);
            return null;
        }
    }

    public static int getPenguinAge(String username) {
        return getPenguinAge(Database.MODERN, username);
    }

    public static int getPenguinAge(String schema, String username) {
        String sql = """
            SELECT CURRENT_DATE - created_at::date
            FROM penguins
            WHERE LOWER(username) = LOWER(?);
        """;

        return queryPenguinInt(schema, sql, username);
    }

    public static boolean isModerator(String schema, String username) {
        String sql = "SELECT moderator FROM penguins WHERE LOWER(username) = LOWER(?);";

        return queryPenguinInt(schema, sql, username) == 1;
    }

    private static int queryPenguinInt(String schema, String sql, String username) {
        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement preparedStatement = connection.prepareStatement(sql)) {
            preparedStatement.setString(1, username);

            try(ResultSet resultSet = preparedStatement.executeQuery()) {
                if(!resultSet.next()) {
                    return 0;
                }

                return resultSet.getInt(1);
            }
        } catch (Exception error) {
            System.out.println("Error loading penguin " + username + ": " + error);
            return 0;
        }
    }

    public static boolean createPenguin(String username, String password, String email, int color) {
        return createPenguin(Database.MODERN, username, password, email, color);
    }

    public static boolean createPenguin(String schema, String username, String password, String email, int color) {
        String sql = """
            INSERT INTO penguins (username, password, email_address, color)
            VALUES (?, ?, ?, ?);
        """;

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setString(1, username);
            statement.setString(2, PasswordHelper.hashPassword(password));
            statement.setString(3, email);
            statement.setInt(4, color);
            statement.executeUpdate();

            return true;
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error adding a value to penguins table");
            return false;
        }
    }

    // slot has to come from PenguinData.ITEM_SLOTS, it goes straight into the sql
    public static boolean updateItem(String schema, String username, String slot, int itemId) {
        if(!PenguinData.isWearSlot(slot)) {
            return false;
        }

        String sql = "UPDATE penguins SET " + slot + " = ? WHERE LOWER(username) = LOWER(?);";

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, itemId);
            statement.setString(2, username);

            return statement.executeUpdate() > 0;
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error updating " + slot + " for " + username);
            return false;
        }
    }

    public static boolean isNewspaperRead(String schema, int userId) {
        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement("SELECT newspaper_read FROM penguins WHERE id = ?")) {
            statement.setInt(1, userId);

            try(ResultSet resultSet = statement.executeQuery()) {
                return resultSet.next() && resultSet.getBoolean(1);
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error checking the newspaper for user " + userId);
            return true;
        }
    }

    public static void setNewspaperRead(String schema, int userId) {
        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement("UPDATE penguins SET newspaper_read = TRUE WHERE id = ?")) {
            statement.setInt(1, userId);
            statement.executeUpdate();
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error marking the newspaper read for user " + userId);
        }
    }

    public static int addCoins(String schema, int userId, int amount) {
        String sql = "UPDATE penguins SET coins = coins + ? WHERE id = ? RETURNING coins";

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, amount);
            statement.setInt(2, userId);

            try(ResultSet resultSet = statement.executeQuery()) {
                return resultSet.next() ? resultSet.getInt(1) : -1;
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error giving " + amount + " coins to user " + userId);
            return -1;
        }
    }

    // TODO: getPenguinById, updatePenguin, deletePenguin and getAllPenguins
}
