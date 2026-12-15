package org.awesome.database.operations;

import org.awesome.database.Database;
import org.awesome.dto.FriendEntry;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.List;

public class FriendOperations {
    public static List<FriendEntry> getFriends(String schema, int userId) {
        String sql = """
            SELECT penguins.id, penguins.username, friends.best_friend FROM friends
            JOIN penguins ON penguins.id = friends.friend_id
            WHERE friends.user_id = ?
            ORDER BY LOWER(penguins.username)
        """;

        return queryEntries(schema, sql, userId);
    }

    public static List<FriendEntry> getRequests(String schema, int userId) {
        String sql = """
            SELECT penguins.id, penguins.username, FALSE FROM friend_requests
            JOIN penguins ON penguins.id = friend_requests.requester_id
            WHERE friend_requests.user_id = ?
            ORDER BY friend_requests.created_at
        """;

        return queryEntries(schema, sql, userId);
    }

    public static int countFriends(String schema, int userId) {
        return queryInt(schema, "SELECT COUNT(*) FROM friends WHERE user_id = ?", userId);
    }

    public static boolean isFriend(String schema, int userId, int friendId) {
        return queryInt(schema, "SELECT COUNT(*) FROM friends WHERE user_id = ? AND friend_id = ?", userId, friendId) > 0;
    }

    public static boolean addFriend(String schema, int userId, int friendId) {
        String sql = "INSERT INTO friends (user_id, friend_id) VALUES (?, ?), (?, ?) ON CONFLICT DO NOTHING";

        return execute(schema, sql, userId, friendId, friendId, userId) >= 0;
    }

    public static boolean removeFriend(String schema, int userId, int friendId) {
        String sql = "DELETE FROM friends WHERE (user_id = ? AND friend_id = ?) OR (user_id = ? AND friend_id = ?)";

        return execute(schema, sql, userId, friendId, friendId, userId) >= 0;
    }

    public static boolean toggleBestFriend(String schema, int userId, int friendId) {
        String sql = "UPDATE friends SET best_friend = NOT best_friend WHERE user_id = ? AND friend_id = ?";

        return execute(schema, sql, userId, friendId) > 0;
    }

    public static boolean addRequest(String schema, int userId, int requesterId) {
        String sql = "INSERT INTO friend_requests (user_id, requester_id) VALUES (?, ?) ON CONFLICT DO NOTHING";

        return execute(schema, sql, userId, requesterId) > 0;
    }

    public static boolean takeRequest(String schema, int userId, int requesterId) {
        return execute(schema, "DELETE FROM friend_requests WHERE user_id = ? AND requester_id = ?", userId, requesterId) > 0;
    }

    public static void clearRequests(String schema, int userId) {
        execute(schema, "DELETE FROM friend_requests WHERE user_id = ? OR requester_id = ?", userId, userId);
    }

    public static List<FriendEntry> getIgnores(String schema, int userId) {
        String sql = """
            SELECT penguins.id, penguins.username, FALSE FROM ignores
            JOIN penguins ON penguins.id = ignores.ignored_id
            WHERE ignores.user_id = ?
            ORDER BY LOWER(penguins.username)
        """;

        return queryEntries(schema, sql, userId);
    }

    public static boolean isIgnored(String schema, int userId, int ignoredId) {
        return queryInt(schema, "SELECT COUNT(*) FROM ignores WHERE user_id = ? AND ignored_id = ?", userId, ignoredId) > 0;
    }

    public static boolean addIgnore(String schema, int userId, int ignoredId) {
        return execute(schema, "INSERT INTO ignores (user_id, ignored_id) VALUES (?, ?) ON CONFLICT DO NOTHING", userId, ignoredId) > 0;
    }

    public static boolean removeIgnore(String schema, int userId, int ignoredId) {
        return execute(schema, "DELETE FROM ignores WHERE user_id = ? AND ignored_id = ?", userId, ignoredId) > 0;
    }

    private static List<FriendEntry> queryEntries(String schema, String sql, int userId) {
        List<FriendEntry> entries = new ArrayList<>();

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);

            try(ResultSet resultSet = statement.executeQuery()) {
                while(resultSet.next()) {
                    entries.add(new FriendEntry(resultSet.getInt(1), resultSet.getString(2), resultSet.getBoolean(3)));
                }
            }
        } catch(Exception error) {
            System.out.println("Error pulling friends for user " + userId + ": " + error);
        }

        return entries;
    }

    private static int queryInt(String schema, String sql, int... params) {
        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            setParams(statement, params);

            try(ResultSet resultSet = statement.executeQuery()) {
                return resultSet.next() ? resultSet.getInt(1) : 0;
            }
        } catch(Exception error) {
            System.out.println("Error reading friends: " + error);
            return 0;
        }
    }

    private static int execute(String schema, String sql, int... params) {
        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            setParams(statement, params);

            return statement.executeUpdate();
        } catch(Exception error) {
            System.out.println("Error updating friends: " + error);
            return -1;
        }
    }

    private static void setParams(PreparedStatement statement, int... params) throws Exception {
        for(int idx = 0; idx < params.length; idx++) {
            statement.setInt(idx + 1, params[idx]);
        }
    }
}
