package org.awesome.database.operations;

import org.awesome.database.Database;
import org.awesome.util.JsonUtil;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public class IglooLayoutOperations {
    public static final int MAX_SLOTS = 3;
    public static final int DEFAULT_BUILDING = 1;
    public static final int DEFAULT_LOCATION = 1;
    public static final int DEFAULT_FLOORING = 0;
    private static final String COLUMNS = "id, slot, building, location, flooring, music, furniture::text, locked, likes, active";

    public static List<Map<String, Object>> getLayouts(String schema, int userId) {
        ensureLayout(schema, userId);

        String sql = "SELECT " + COLUMNS + " FROM igloo_layouts WHERE user_id = ? ORDER BY slot";
        List<Map<String, Object>> layouts = new ArrayList<>();

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);

            try(ResultSet resultSet = statement.executeQuery()) {
                while(resultSet.next()) {
                    layouts.add(readLayout(resultSet));
                }
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error pulling igloo layouts for user " + userId);
        }

        return layouts;
    }

    public static Map<String, Object> getActiveLayout(String schema, String username) {
        String sql = """
            SELECT layout.id, layout.slot, layout.building, layout.location, layout.flooring, layout.music, layout.furniture::text, layout.locked, layout.likes, layout.active
            FROM igloo_layouts layout JOIN penguins penguin ON penguin.id = layout.user_id
            WHERE penguin.username = ? AND layout.active
        """;

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setString(1, username);

            try(ResultSet resultSet = statement.executeQuery()) {
                if(resultSet.next()) {
                    return readLayout(resultSet);
                }
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error pulling the active igloo for " + username);
        }

        return getDefaultLayout();
    }

    public static Map<String, Integer> getOpenIgloos(String schema) {
        String sql = """
            SELECT penguin.username, totals.likes FROM penguins penguin
            JOIN (SELECT user_id, SUM(likes) AS likes, BOOL_OR(active AND NOT locked) AS open FROM igloo_layouts GROUP BY user_id) totals ON totals.user_id = penguin.id
            WHERE totals.open ORDER BY penguin.id
        """;
        Map<String, Integer> igloos = new LinkedHashMap<>();

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql); ResultSet resultSet = statement.executeQuery()) {
            while(resultSet.next()) {
                igloos.put(resultSet.getString(1), resultSet.getInt(2));
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error pulling the open igloos");
        }

        return igloos;
    }

    public static int getTotalLikes(String schema, int userId) {
        int likes = 0;
        for(Map<String, Object> layout : getLayouts(schema, userId)) {
            likes += (int) layout.get("likes");
        }

        return likes;
    }

    public static Map<String, Object> getLayout(String schema, int userId, int layoutId) {
        return findLayout(getLayouts(schema, userId), layoutId);
    }

    public static boolean addLayout(String schema, int userId) {
        List<Map<String, Object>> layouts = getLayouts(schema, userId);
        if(layouts.size() >= MAX_SLOTS) {
            return false;
        }

        int slot = 1;
        for(Map<String, Object> layout : layouts) {
            if((int) layout.get("slot") == slot) {
                slot++;
            }
        }

        int id = insertLayout(schema, userId, slot);
        if(id < 0) {
            return false;
        }

        setActive(schema, userId, id);

        return true;
    }

    public static boolean removeLayout(String schema, int userId, int layoutId) {
        List<Map<String, Object>> layouts = getLayouts(schema, userId);
        Map<String, Object> removed = findLayout(layouts, layoutId);
        if(removed == null || layouts.size() <= 1) {
            return false;
        }

        execute(schema, "DELETE FROM igloo_layouts WHERE user_id = ? AND id = ?", userId, layoutId);
        if(!(boolean) removed.get("active")) {
            return true;
        }

        layouts.remove(removed);
        setActive(schema, userId, (int) getNextActive(layouts, (int) removed.get("slot")).get("id"));

        return true;
    }

    public static boolean setActive(String schema, int userId, int layoutId) {
        String sql = "UPDATE igloo_layouts SET active = (id = ?) WHERE user_id = ? AND EXISTS (SELECT 1 FROM igloo_layouts WHERE user_id = ? AND id = ?)";

        return execute(schema, sql, layoutId, userId, userId, layoutId) > 0;
    }

    public static boolean setLocked(String schema, int userId, int layoutId, boolean locked) {
        return execute(schema, "UPDATE igloo_layouts SET locked = ? WHERE user_id = ? AND id = ?", locked, userId, layoutId) > 0;
    }

    public static boolean updateLayout(String schema, int userId, int layoutId, Map<String, Integer> values, List<Map<String, Integer>> furniture) throws Exception {
        String sql = "UPDATE igloo_layouts SET building = ?, location = ?, flooring = ?, music = ?, furniture = ?::jsonb WHERE user_id = ? AND id = ?";
        String json = JsonUtil.objectMapper.writeValueAsString(furniture);

        return execute(schema, sql, values.get("building"), values.get("location"), values.get("flooring"), values.get("music"), json, userId, layoutId) > 0;
    }

    private static Map<String, Object> getNextActive(List<Map<String, Object>> layouts, int removedSlot) {
        Map<String, Object> next = layouts.get(0);
        for(Map<String, Object> layout : layouts) {
            if((int) layout.get("slot") < removedSlot) {
                next = layout;
            }
        }

        return next;
    }

    private static Map<String, Object> findLayout(List<Map<String, Object>> layouts, int layoutId) {
        for(Map<String, Object> layout : layouts) {
            if(layout.get("id").equals(layoutId)) {
                return layout;
            }
        }

        return null;
    }

    private static void ensureLayout(String schema, int userId) {
        String sql = "INSERT INTO igloo_layouts (user_id, slot, active) SELECT ?, 1, TRUE WHERE NOT EXISTS (SELECT 1 FROM igloo_layouts WHERE user_id = ?)";
        execute(schema, sql, userId, userId);
    }

    private static int insertLayout(String schema, int userId, int slot) {
        String sql = "INSERT INTO igloo_layouts (user_id, slot) VALUES (?, ?) RETURNING id";

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);
            statement.setInt(2, slot);

            try(ResultSet resultSet = statement.executeQuery()) {
                return resultSet.next() ? resultSet.getInt(1) : -1;
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error adding an igloo layout for user " + userId);
            return -1;
        }
    }

    private static int execute(String schema, String sql, Object... values) {
        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            for(int idx = 0; idx < values.length; idx++) {
                statement.setObject(idx + 1, values[idx]);
            }

            return statement.executeUpdate();
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error running igloo layout query: " + sql);
            return 0;
        }
    }

    private static Map<String, Object> readLayout(ResultSet resultSet) throws Exception {
        Map<String, Object> layout = new HashMap<>();
        layout.put("id", resultSet.getInt(1));
        layout.put("slot", resultSet.getInt(2));
        layout.put("building", resultSet.getInt(3));
        layout.put("location", resultSet.getInt(4));
        layout.put("flooring", resultSet.getInt(5));
        layout.put("music", resultSet.getInt(6));
        layout.put("furniture", JsonUtil.objectMapper.readValue(resultSet.getString(7), List.class));
        layout.put("locked", resultSet.getBoolean(8));
        layout.put("likes", resultSet.getInt(9));
        layout.put("active", resultSet.getBoolean(10));

        return layout;
    }

    private static Map<String, Object> getDefaultLayout() {
        Map<String, Object> layout = new HashMap<>();
        layout.put("id", 0);
        layout.put("slot", 1);
        layout.put("building", DEFAULT_BUILDING);
        layout.put("location", DEFAULT_LOCATION);
        layout.put("flooring", DEFAULT_FLOORING);
        layout.put("music", 0);
        layout.put("furniture", List.of());
        layout.put("locked", true);
        layout.put("likes", 0);
        layout.put("active", true);

        return layout;
    }
}
