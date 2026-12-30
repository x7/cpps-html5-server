package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.dto.FriendEntry;

import java.util.List;

public class FriendOperations {
    public static List<FriendEntry> getFriends(String schema, int userId) {
        String sql = """
            SELECT penguins.id, penguins.username, friends.best_friend FROM friends
            JOIN penguins ON penguins.id = friends.friend_id
            WHERE friends.user_id = ?
            ORDER BY LOWER(penguins.username)
        """;

        return getPlayers(schema, sql, userId);
    }

    public static List<FriendEntry> getPlayersWithFriend(String schema, int friendId) {
        String sql = """
            SELECT penguins.id, penguins.username, friends.best_friend FROM friends
            JOIN penguins ON penguins.id = friends.user_id
            WHERE friends.friend_id = ?
        """;

        return getPlayers(schema, sql, friendId);
    }

    public static List<FriendEntry> getRequests(String schema, int userId) {
        String sql = """
            SELECT penguins.id, penguins.username, FALSE FROM friend_requests
            JOIN penguins ON penguins.id = friend_requests.requester_id
            WHERE friend_requests.user_id = ?
            ORDER BY friend_requests.created_at
        """;

        return getPlayers(schema, sql, userId);
    }

    public static int countFriends(String schema, int userId) {
        return Query.getInt(schema, "SELECT COUNT(*) FROM friends WHERE user_id = ?", 0, userId);
    }

    public static boolean isFriend(String schema, int userId, int friendId) {
        return Query.getInt(schema, "SELECT COUNT(*) FROM friends WHERE user_id = ? AND friend_id = ?", 0, userId, friendId) > 0;
    }

    public static boolean addFriend(String schema, int userId, int friendId) {
        String sql = "INSERT INTO friends (user_id, friend_id) VALUES (?, ?), (?, ?) ON CONFLICT DO NOTHING";

        return Query.update(schema, sql, userId, friendId, friendId, userId) >= 0;
    }

    public static boolean addMascot(String schema, int userId, int mascotId) {
        return Query.update(schema, "INSERT INTO friends (user_id, friend_id) VALUES (?, ?) ON CONFLICT DO NOTHING", userId, mascotId) > 0;
    }

    public static boolean removeFriend(String schema, int userId, int friendId) {
        String sql = "DELETE FROM friends WHERE (user_id = ? AND friend_id = ?) OR (user_id = ? AND friend_id = ?)";

        return Query.update(schema, sql, userId, friendId, friendId, userId) >= 0;
    }

    public static boolean toggleBestFriend(String schema, int userId, int friendId) {
        String sql = "UPDATE friends SET best_friend = NOT best_friend WHERE user_id = ? AND friend_id = ?";

        return Query.update(schema, sql, userId, friendId) > 0;
    }

    public static boolean addRequest(String schema, int userId, int requesterId) {
        String sql = "INSERT INTO friend_requests (user_id, requester_id) VALUES (?, ?) ON CONFLICT DO NOTHING";

        return Query.update(schema, sql, userId, requesterId) > 0;
    }

    public static boolean hasRequest(String schema, int userId, int requesterId) {
        return Query.getInt(schema, "SELECT COUNT(*) FROM friend_requests WHERE user_id = ? AND requester_id = ?", 0, userId, requesterId) > 0;
    }

    public static boolean takeRequest(String schema, int userId, int requesterId) {
        return Query.update(schema, "DELETE FROM friend_requests WHERE user_id = ? AND requester_id = ?", userId, requesterId) > 0;
    }

    public static void clearRequests(String schema, int userId) {
        Query.update(schema, "DELETE FROM friend_requests WHERE user_id = ? OR requester_id = ?", userId, userId);
    }

    public static List<FriendEntry> getIgnores(String schema, int userId) {
        String sql = """
            SELECT penguins.id, penguins.username, FALSE FROM ignores
            JOIN penguins ON penguins.id = ignores.ignored_id
            WHERE ignores.user_id = ?
            ORDER BY LOWER(penguins.username)
        """;

        return getPlayers(schema, sql, userId);
    }

    public static boolean isIgnored(String schema, int userId, int ignoredId) {
        return Query.getInt(schema, "SELECT COUNT(*) FROM ignores WHERE user_id = ? AND ignored_id = ?", 0, userId, ignoredId) > 0;
    }

    public static boolean addIgnore(String schema, int userId, int ignoredId) {
        return Query.update(schema, "INSERT INTO ignores (user_id, ignored_id) VALUES (?, ?) ON CONFLICT DO NOTHING", userId, ignoredId) > 0;
    }

    public static boolean removeIgnore(String schema, int userId, int ignoredId) {
        return Query.update(schema, "DELETE FROM ignores WHERE user_id = ? AND ignored_id = ?", userId, ignoredId) > 0;
    }

    private static List<FriendEntry> getPlayers(String schema, String sql, int userId) {
        return Query.getAll(schema, sql, row -> new FriendEntry(row.getInt(1), row.getString(2), row.getBoolean(3)), userId);
    }
}
