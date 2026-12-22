package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.database.cache.ChatCache;
import org.awesome.dto.ChatTotals;
import org.awesome.dto.PenguinData;

import java.time.Duration;
import java.time.Instant;
import java.util.Collection;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class AdminOperations {
    public static final int PLAYERS_PER_PAGE = 24;
    public static final int ITEMS_PER_PAGE = 25;
    private static final int USERNAME_LIMIT = 60;
    private static final String WORN_ITEMS = String.join(", ", PenguinData.ITEM_SLOTS);
    private static final int COLOR_TYPE = 10;
    private static final String IS_ONLINE = """
        (LOWER(username) IN (
            SELECT LOWER(online_players.username) FROM online_players JOIN modern.running_servers USING (port)
            WHERE last_seen > NOW() - INTERVAL '20 seconds'
        ))
    """;

    public static Map<String, Object> getStats(String schema) {
        String sql = """
            SELECT
                (SELECT COUNT(*) FROM penguins) AS players,
                (SELECT COUNT(DISTINCT penguin_id) FROM bans WHERE revoked_at IS NULL AND (expires_at IS NULL OR expires_at > NOW())) AS active_bans
        """;
        ChatTotals today = ChatCache.of(schema).getTotalsSince(Instant.now().minus(Duration.ofHours(24)));
        Map<String, Object> stats = Query.getFirst(schema, sql, Query::readColumns);
        stats.put("messages_today", today.messages());
        stats.put("flagged_today", today.flagged());

        return stats;
    }

    public static Map<String, Map<String, Object>> getLooks(String schema, Collection<String> usernames) {
        Map<String, Map<String, Object>> looks = new HashMap<>();
        String[] names = usernames.stream().map(String::toLowerCase).distinct().toArray(String[]::new);
        if(names.length == 0) {
            return looks;
        }

        String sql = "SELECT id, username, color, " + WORN_ITEMS + " FROM penguins WHERE LOWER(username) = ANY(?)";
        for(Map<String, Object> penguin : Query.getAll(schema, sql, Query::readColumns, (Object) names)) {
            looks.put(penguin.get("username").toString().toLowerCase(), penguin);
        }

        return looks;
    }

    public static Map<String, Object> getPenguin(String schema, int penguinId) {
        String sql = "SELECT id, username, email_address, email_verified, username_verified, username_denied, created_at, membership, membership_badge_status, color, coins, " + WORN_ITEMS + " FROM penguins WHERE id = ?";

        return Query.getFirst(schema, sql, Query::readColumns, penguinId);
    }

    public static List<Map<String, Object>> searchPenguins(String schema, String search, String filter, String sort, int page) {
        String sql = """
            SELECT id, username, color, email_verified, membership, membership_badge_status, %s, COALESCE(warned.warnings, 0) AS warnings,
            COALESCE(chat.flagged, 0) AS flagged,
            (SELECT MAX(logged_in_at) FROM login_history WHERE penguin_id = penguins.id) AS last_login
            FROM penguins LEFT JOIN (SELECT username AS name, warnings FROM chat_warnings) AS warned ON warned.name = LOWER(penguins.username)
            LEFT JOIN UNNEST(?, ?) AS chat(name, flagged) ON chat.name = LOWER(penguins.username)
            WHERE (username ILIKE ? OR CAST(id AS TEXT) = ?) AND %s
            ORDER BY %s, id LIMIT ? OFFSET ?
        """.formatted(WORN_ITEMS, getFilter(filter), getOrder(sort));

        Map<String, Long> flagged = ChatCache.of(schema).getFlaggedPlayers();

        return Query.getAll(schema, sql, Query::readColumns, flagged.keySet().toArray(String[]::new), flagged.values().toArray(Long[]::new), "%" + search + "%", search, PLAYERS_PER_PAGE, (page - 1) * PLAYERS_PER_PAGE);
    }

    public static int countPenguins(String schema, String search, String filter) {
        String sql = "SELECT COUNT(*) FROM penguins WHERE (username ILIKE ? OR CAST(id AS TEXT) = ?) AND " + getFilter(filter);

        return Query.getInt(schema, sql, 0, "%" + search + "%", search);
    }

    private static String getFilter(String filter) {
        return switch(filter) {
            case "online" -> IS_ONLINE;
            case "warned" -> "LOWER(username) IN (SELECT username FROM chat_warnings WHERE warnings > 0)";
            case "banned" -> "id IN (SELECT penguin_id FROM bans WHERE revoked_at IS NULL AND (expires_at IS NULL OR expires_at > NOW()))";
            case "muted" -> "id IN (SELECT penguin_id FROM mutes WHERE expires_at IS NULL OR expires_at > NOW())";
            case "unverified" -> "email_verified = 0";
            default -> "TRUE";
        };
    }

    private static String getOrder(String sort) {
        return switch(sort) {
            case "name" -> "LOWER(username)";
            case "newest" -> "id DESC";
            case "flagged" -> "flagged DESC";
            default -> IS_ONLINE + " DESC";
        };
    }

    public static List<Map<String, Object>> getUnverifiedUsernames(String schema, boolean denied) {
        String sql = """
            SELECT id, username, color, created_at, %s,
            (SELECT COUNT(DISTINCT other.penguin_id) FROM login_history mine
            JOIN login_history other ON other.ip = mine.ip AND other.penguin_id <> mine.penguin_id
            WHERE mine.penguin_id = penguins.id) AS same_ip
            FROM penguins WHERE username_verified = 0 AND username_denied = ? ORDER BY id LIMIT ?
        """.formatted(WORN_ITEMS);

        return Query.getAll(schema, sql, Query::readColumns, denied ? 1 : 0, USERNAME_LIMIT);
    }

    public static int countUnverifiedUsernames(String schema, boolean denied) {
        return Query.getInt(schema, "SELECT COUNT(*) FROM penguins WHERE username_verified = 0 AND username_denied = ?", 0, denied ? 1 : 0);
    }

    public static void setUsernameVerified(String schema, int penguinId, boolean verified) {
        Query.update(schema, "UPDATE penguins SET username_verified = ?, username_denied = ? WHERE id = ?", verified ? 1 : 0, verified ? 0 : 1, penguinId);
    }

    public static void verifyEmail(String schema, int penguinId) {
        Query.update(schema, "UPDATE penguins SET email_verified = 1 WHERE id = ?", penguinId);
    }

    public static void setMembershipBadge(String schema, int penguinId, int badge) {
        Query.update(schema, "UPDATE penguins SET membership = 1, membership_badge_status = ? WHERE id = ?", badge, penguinId);
    }

    public static void removeMembership(String schema, int penguinId) {
        Query.update(schema, "UPDATE penguins SET membership = 0 WHERE id = ?", penguinId);
    }

    public static void setCoins(String schema, int penguinId, int coins) {
        Query.update(schema, "UPDATE penguins SET coins = ? WHERE id = ?", coins, penguinId);
    }

    public static List<Map<String, Object>> searchInventory(String schema, int penguinId, int type, String search, int page) {
        String sql = """
            SELECT i.id, i.name, i.type, i.cost, i.member
            FROM inventory inv JOIN items i ON i.id = inv.item_id
            WHERE inv.user_id = ? AND (? = 0 OR i.type = ?) AND i.name ILIKE ?
            ORDER BY i.type, i.name, i.id LIMIT ? OFFSET ?
        """;

        return Query.getAll(schema, sql, Query::readColumns, penguinId, type, type, "%" + search + "%", ITEMS_PER_PAGE, (page - 1) * ITEMS_PER_PAGE);
    }

    public static int countInventory(String schema, int penguinId, int type, String search) {
        String sql = """
            SELECT COUNT(*)
            FROM inventory inv JOIN items i ON i.id = inv.item_id
            WHERE inv.user_id = ? AND (? = 0 OR i.type = ?) AND i.name ILIKE ?
        """;

        return Query.getInt(schema, sql, 0, penguinId, type, type, "%" + search + "%");
    }

    public static List<Map<String, Object>> getInventoryCounts(String schema, int penguinId) {
        String sql = """
            SELECT i.type, COUNT(*) AS total
            FROM inventory inv JOIN items i ON i.id = inv.item_id
            WHERE inv.user_id = ?
            GROUP BY i.type ORDER BY i.type
        """;

        return Query.getAll(schema, sql, Query::readColumns, penguinId);
    }

    public static List<Map<String, Object>> searchItems(String schema, int penguinId, String search) {
        String sql = """
            SELECT i.id, i.name, i.type,
            EXISTS (SELECT 1 FROM inventory inv WHERE inv.user_id = ? AND inv.item_id = i.id) AS owned
            FROM items i
            WHERE i.name ILIKE ? OR CAST(i.id AS TEXT) = ?
            ORDER BY LOWER(i.name) = LOWER(?) DESC, i.name LIMIT 15
        """;

        return Query.getAll(schema, sql, Query::readColumns, penguinId, "%" + search + "%", search, search);
    }

    public static void removeItem(String schema, int penguinId, int itemId) {
        Query.update(schema, "DELETE FROM inventory WHERE user_id = ? AND item_id = ?", penguinId, itemId);
    }

    public static void unequipItem(String schema, int penguinId, int itemId, int type) {
        if(type == COLOR_TYPE) {
            Query.update(schema, "UPDATE penguins SET color = 1 WHERE id = ? AND color = ?", penguinId, itemId);
            return;
        }

        if(type < 1 || type > PenguinData.ITEM_SLOTS.size()) {
            return;
        }

        String slot = PenguinData.ITEM_SLOTS.get(type - 1);
        Query.update(schema, "UPDATE penguins SET " + slot + " = 0 WHERE id = ? AND " + slot + " = ?", penguinId, itemId);
    }
}
