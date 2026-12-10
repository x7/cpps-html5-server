package org.awesome.database.operations;

import org.awesome.database.Database;
import org.awesome.util.JsonUtil;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class IglooOperations {
    public static final String TYPE = "type";
    public static final String MUSIC = "music";
    public static final String FURNITURE = "furniture";
    public static final int DEFAULT_TYPE = 1;
    private static final String EMPTY_FURNITURE = "[]";

    public static Map<String, Object> getIgloo(String schema, String username) {
        if(Database.MODERN.equals(schema)) {
            return IglooLayoutOperations.getActiveLayout(schema, username);
        }

        String sql = """
            SELECT COALESCE(igloo.type, ?), COALESCE(igloo.music, 0), COALESCE(igloo.furniture::text, ?) FROM penguins penguin
            LEFT JOIN igloos igloo ON igloo.user_id = penguin.id
            WHERE penguin.username = ?
        """;
        Map<String, Object> igloo = new HashMap<>();
        igloo.put(TYPE, DEFAULT_TYPE);
        igloo.put(MUSIC, 0);
        igloo.put(FURNITURE, List.of());

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, DEFAULT_TYPE);
            statement.setString(2, EMPTY_FURNITURE);
            statement.setString(3, username);

            try(ResultSet resultSet = statement.executeQuery()) {
                if(resultSet.next()) {
                    igloo.put(TYPE, resultSet.getInt(1));
                    igloo.put(MUSIC, resultSet.getInt(2));
                    igloo.put(FURNITURE, JsonUtil.objectMapper.readValue(resultSet.getString(3), List.class));
                }
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error pulling igloo for " + username);
        }

        return igloo;
    }

    public static void setType(String schema, int userId, int type) {
        update(schema, userId, TYPE, "?", type);
        update(schema, userId, FURNITURE, "?::jsonb", EMPTY_FURNITURE);
    }

    public static void setMusic(String schema, int userId, int music) {
        update(schema, userId, MUSIC, "?", music);
    }

    public static void setFurniture(String schema, int userId, List<Map<String, Integer>> furniture) throws Exception {
        update(schema, userId, FURNITURE, "?::jsonb", JsonUtil.objectMapper.writeValueAsString(furniture));
    }

    private static void update(String schema, int userId, String column, String placeholder, Object value) {
        String sql = "INSERT INTO igloos (user_id, " + column + ") VALUES (?, " + placeholder + ") ON CONFLICT (user_id) DO UPDATE SET " + column + " = EXCLUDED." + column;

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);
            statement.setObject(2, value);
            statement.executeUpdate();
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error updating igloo " + column + " for user " + userId);
        }
    }
}
