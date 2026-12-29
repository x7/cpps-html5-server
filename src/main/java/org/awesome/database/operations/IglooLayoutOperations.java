package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.util.JsonUtil;

import java.sql.ResultSet;
import java.util.List;
import java.util.Map;

public class IglooLayoutOperations {
    public static final int MAX_SLOTS = 3;
    public static final int DEFAULT_BUILDING = 1;
    public static final int DEFAULT_LOCATION = 1;
    public static final int DEFAULT_FLOORING = 0;
    private static final String COLUMNS = "layout.id, layout.slot, layout.building, layout.location, layout.flooring, layout.music, layout.furniture::text, layout.locked, layout.likes, layout.active";

    public static List<Map<String, Object>> getLayouts(String schema, int userId) {
        addFirstLayout(schema, "id", userId);

        return Query.getAll(schema, "SELECT " + COLUMNS + " FROM igloo_layouts layout WHERE user_id = ? ORDER BY slot", IglooLayoutOperations::readLayout, userId);
    }

    private static void addFirstLayout(String schema, String column, Object owner) {
        String sql = "INSERT INTO igloo_layouts (user_id, slot, active) SELECT id, 1, TRUE FROM penguins WHERE " + column + " = ? AND NOT EXISTS (SELECT 1 FROM igloo_layouts WHERE user_id = penguins.id) ON CONFLICT DO NOTHING";
        Query.update(schema, sql, owner);
    }

    public static Map<String, Object> getActiveLayout(String schema, String username) {
        addFirstLayout(schema, "username", username);

        String sql = "SELECT " + COLUMNS + " FROM igloo_layouts layout JOIN penguins penguin ON penguin.id = layout.user_id WHERE penguin.username = ? AND layout.active";

        Map<String, Object> layout = Query.getFirst(schema, sql, IglooLayoutOperations::readLayout, username);
        if(layout == null) {
            return getDefaultLayout();
        }

        return layout;
    }

    public static List<Map<String, Object>> getOpenIgloos(String schema) {
        String sql = """
            SELECT penguin.username, %s AS "displayName", totals.likes::INTEGER AS likes FROM penguins penguin
            JOIN (SELECT user_id, SUM(likes) AS likes, BOOL_OR(active AND NOT locked) AS open FROM igloo_layouts GROUP BY user_id) totals ON totals.user_id = penguin.id
            WHERE totals.open ORDER BY penguin.id
        """.formatted(PenguinOperations.DISPLAY_NAME);

        return Query.getAll(schema, sql, Query::readColumns);
    }

    public static int getTotalLikes(String schema, int userId) {
        return getLayouts(schema, userId).stream().mapToInt(layout -> (int) layout.get("likes")).sum();
    }

    public static boolean addLayout(String schema, int userId) {
        List<Map<String, Object>> layouts = getLayouts(schema, userId);
        if(layouts.size() >= MAX_SLOTS) {
            return false;
        }

        int freeSlot = 1;
        for(Map<String, Object> layout : layouts) {
            if((int) layout.get("slot") == freeSlot) {
                freeSlot++;
            }
        }

        int layoutId = Query.getInt(schema, "INSERT INTO igloo_layouts (user_id, slot) VALUES (?, ?) RETURNING id", -1, userId, freeSlot);
        if(layoutId < 0) {
            return false;
        }

        setActive(schema, userId, layoutId);

        return true;
    }

    public static boolean removeLayout(String schema, int userId, int layoutId) {
        List<Map<String, Object>> layouts = getLayouts(schema, userId);
        Map<String, Object> removed = layouts.stream().filter(layout -> layout.get("id").equals(layoutId)).findFirst().orElse(null);
        if(removed == null || layouts.size() <= 1) {
            return false;
        }

        Query.update(schema, "DELETE FROM igloo_layouts WHERE user_id = ? AND id = ?", userId, layoutId);
        if((boolean) removed.get("active")) {
            layouts.remove(removed);
            setActive(schema, userId, getNextLayoutId(layouts, (int) removed.get("slot")));
        }

        return true;
    }

    private static int getNextLayoutId(List<Map<String, Object>> layouts, int removedSlot) {
        Map<String, Object> nextLayout = layouts.get(0);
        for(Map<String, Object> layout : layouts) {
            if((int) layout.get("slot") < removedSlot) {
                nextLayout = layout;
            }
        }

        return (int) nextLayout.get("id");
    }

    public static boolean setActive(String schema, int userId, int layoutId) {
        String sql = "UPDATE igloo_layouts SET active = (id = ?) WHERE user_id = ? AND EXISTS (SELECT 1 FROM igloo_layouts WHERE user_id = ? AND id = ?)";

        return Query.update(schema, sql, layoutId, userId, userId, layoutId) > 0;
    }

    public static boolean setLocked(String schema, int userId, int layoutId, boolean locked) {
        return Query.update(schema, "UPDATE igloo_layouts SET locked = ? WHERE user_id = ? AND id = ?", locked, userId, layoutId) > 0;
    }

    public static boolean updateLayout(String schema, int userId, int layoutId, Map<String, Integer> values, List<Map<String, Integer>> furniture) {
        String sql = "UPDATE igloo_layouts SET building = ?, location = ?, flooring = ?, music = ?, furniture = ?::jsonb WHERE user_id = ? AND id = ?";
        String furnitureJson = JsonUtil.toJson(furniture);

        return Query.update(schema, sql, values.get("building"), values.get("location"), values.get("flooring"), values.get("music"), furnitureJson, userId, layoutId) > 0;
    }

    private static Map<String, Object> readLayout(ResultSet row) throws Exception {
        Map<String, Object> layout = Query.readColumns(row);
        layout.put("furniture", JsonUtil.objectMapper.readValue(row.getString("furniture"), List.class));

        return layout;
    }

    private static Map<String, Object> getDefaultLayout() {
        return Map.of(
            "id", 0,
            "slot", 1,
            "building", DEFAULT_BUILDING,
            "location", DEFAULT_LOCATION,
            "flooring", DEFAULT_FLOORING,
            "music", 0,
            "furniture", List.of(),
            "locked", true,
            "likes", 0,
            "active", true
        );
    }
}
