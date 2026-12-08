package org.awesome.database.operations;

import org.awesome.database.Database;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.List;

public class FriendOperations {
    public static List<String> getFriends(String schema, int userId) {
        String sql = """
            SELECT penguins.username FROM friends
            JOIN penguins ON penguins.id = friends.friend_id
            WHERE friends.user_id = ?
            ORDER BY LOWER(penguins.username)
        """;
        List<String> friends = new ArrayList<>();

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);

            try(ResultSet resultSet = statement.executeQuery()) {
                while(resultSet.next()) {
                    friends.add(resultSet.getString(1));
                }
            }
        } catch (Exception error) {
            System.out.println("Error pulling friends for user " + userId + ": " + error);
        }

        return friends;
    }

    public static int countFriends(String schema, int userId) {
        return queryInt(schema, "SELECT COUNT(*) FROM friends WHERE user_id = ?", userId);
    }

    public static boolean isFriend(String schema, int userId, int friendId) {
        return queryInt(schema, "SELECT COUNT(*) FROM friends WHERE user_id = ? AND friend_id = ?", userId, friendId) > 0;
    }

    public static boolean addFriend(String schema, int userId, int friendId) {
        String sql = "INSERT INTO friends (user_id, friend_id) VALUES (?, ?), (?, ?) ON CONFLICT DO NOTHING";

        return update(schema, sql, userId, friendId, friendId, userId);
    }

    public static boolean removeFriend(String schema, int userId, int friendId) {
        String sql = "DELETE FROM friends WHERE (user_id = ? AND friend_id = ?) OR (user_id = ? AND friend_id = ?)";

        return update(schema, sql, userId, friendId, friendId, userId);
    }

    private static int queryInt(String schema, String sql, int... params) {
        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            setParams(statement, params);

            try(ResultSet resultSet = statement.executeQuery()) {
                return resultSet.next() ? resultSet.getInt(1) : 0;
            }
        } catch (Exception error) {
            System.out.println("Error reading friends: " + error);
            return 0;
        }
    }

    private static boolean update(String schema, String sql, int... params) {
        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            setParams(statement, params);
            statement.executeUpdate();

            return true;
        } catch (Exception error) {
            System.out.println("Error updating friends: " + error);
            return false;
        }
    }

    private static void setParams(PreparedStatement statement, int... params) throws Exception {
        for(int idx = 0; idx < params.length; idx++) {
            statement.setInt(idx + 1, params[idx]);
        }
    }
}
