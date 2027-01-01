package org.awesome.database.operations;

import org.awesome.database.Database;
import org.awesome.database.Query;
import org.awesome.util.JsonUtil;

import java.util.List;
import java.util.Map;

public class IglooOperations {
    public static final String TYPE = "type";
    private static final String BUILDING = "building";
    public static final String MUSIC = "music";
    public static final String FURNITURE = "furniture";
    public static final String LOCKED = "locked";
    public static final String FLOORING = "flooring";
    public static final int DEFAULT_TYPE = 1;
    private static final String EMPTY_FURNITURE = "[]";

    public static Map<String, Object> getIgloo(String schema, String username) {
        if(Database.MODERN.equals(schema)) {
            return IglooLayoutOperations.getActiveLayout(schema, username);
        }

        String sql = """
            SELECT COALESCE(igloo.type, ?), COALESCE(igloo.music, 0), COALESCE(igloo.furniture::text, ?), COALESCE(igloo.flooring, 0) FROM penguins penguin
            LEFT JOIN igloos igloo ON igloo.user_id = penguin.id
            WHERE penguin.username = ?
        """;

        Map<String, Object> igloo = Query.getFirst(schema, sql, row -> Map.of(
            TYPE, row.getInt(1),
            MUSIC, row.getInt(2),
            FURNITURE, JsonUtil.objectMapper.readValue(row.getString(3), List.class),
            FLOORING, row.getInt(4)
        ), DEFAULT_TYPE, EMPTY_FURNITURE, username);
        if(igloo == null) {
            return Map.of(TYPE, DEFAULT_TYPE, MUSIC, 0, FURNITURE, List.of(), FLOORING, 0);
        }

        return igloo;
    }

    public static int getBuilding(Map<String, Object> igloo) {
        return (int) (igloo.containsKey(BUILDING) ? igloo.get(BUILDING) : igloo.get(TYPE));
    }

    public static void setType(String schema, int userId, int type) {
        update(schema, userId, TYPE, "?", type);
        update(schema, userId, FURNITURE, "?::jsonb", EMPTY_FURNITURE);
        update(schema, userId, FLOORING, "?", 0);
    }

    public static void setFlooring(String schema, int userId, int flooring) {
        update(schema, userId, FLOORING, "?", flooring);
    }

    public static void setMusic(String schema, int userId, int music) {
        update(schema, userId, MUSIC, "?", music);
    }

    public static void setFurniture(String schema, int userId, List<Map<String, Integer>> furniture) {
        update(schema, userId, FURNITURE, "?::jsonb", JsonUtil.toJson(furniture));
    }

    public static void setLocked(String schema, int userId, boolean locked) {
        update(schema, userId, LOCKED, "?", locked);
    }

    public static boolean isLocked(String schema, int userId) {
        String openIgloo = Database.MODERN.equals(schema) ? "igloo_layouts WHERE active AND" : "igloos WHERE";

        return Query.getInt(schema, "SELECT COUNT(*) FROM " + openIgloo + " user_id = ? AND NOT locked", 0, userId) == 0;
    }

    private static void update(String schema, int userId, String column, String placeholder, Object value) {
        String sql = "INSERT INTO igloos (user_id, " + column + ") VALUES (?, " + placeholder + ") ON CONFLICT (user_id) DO UPDATE SET " + column + " = EXCLUDED." + column;

        Query.update(schema, sql, userId, value);
    }
}
