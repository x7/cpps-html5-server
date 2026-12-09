package org.awesome.database.operations;

import org.awesome.database.Database;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.List;

public class StampOperations {
    public static List<Integer> getStamps(String schema, int userId) {
        return queryStamps(schema, "SELECT stamp_id FROM stamps WHERE user_id = ? ORDER BY earned_at", userId);
    }

    public static List<Integer> takeRecentStamps(String schema, int userId) {
        return queryStamps(schema, "UPDATE stamps SET recent = FALSE WHERE user_id = ? AND recent RETURNING stamp_id", userId);
    }

    public static boolean addStamp(String schema, int userId, int stampId) {
        String sql = "INSERT INTO stamps (user_id, stamp_id) VALUES (?, ?) ON CONFLICT DO NOTHING";

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);
            statement.setInt(2, stampId);

            return statement.executeUpdate() > 0;
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error adding stamp " + stampId + " for user " + userId);
            return false;
        }
    }

    private static List<Integer> queryStamps(String schema, String sql, int userId) {
        List<Integer> stamps = new ArrayList<>();

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);

            try(ResultSet resultSet = statement.executeQuery()) {
                while(resultSet.next()) {
                    stamps.add(resultSet.getInt(1));
                }
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error pulling stamps for user " + userId);
        }

        return stamps;
    }
}
