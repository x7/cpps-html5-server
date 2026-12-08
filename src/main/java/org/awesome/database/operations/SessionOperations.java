package org.awesome.database.operations;

import org.awesome.database.Database;
import org.awesome.database.modals.SessionModal;
import org.awesome.util.PasswordHelper;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.HashMap;
import java.util.Map;

public class SessionOperations {
    public static boolean addSession(String username, int userId, String refreshToken) {
        return addSession(Database.MODERN, username, userId, refreshToken);
    }

    public static boolean addSession(String schema, String username, int userId, String refreshToken) {
        String sql = """
            INSERT INTO sessions (user_id, username, refresh_token)
            VALUES (?, ?, ?);
        """;

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);
            statement.setString(2, username);
            statement.setString(3, PasswordHelper.hashToken(refreshToken));
            statement.executeUpdate();

            return true;
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error adding a value to sessions table");

            return false;
        }
    }

    public static Map<String, Object> getSession(String refreshToken) {
        String sql = """
            SELECT user_id, username
            FROM sessions
            WHERE refresh_token = ? AND created_at > NOW() - make_interval(days => ?);
        """;

        Connection connection = Database.getDatabase();
        try(PreparedStatement preparedStatement = connection.prepareStatement(sql)) {
            preparedStatement.setString(1, PasswordHelper.hashToken(refreshToken));
            preparedStatement.setInt(2, SessionModal.SESSION_DAYS);

            try(ResultSet resultSet = preparedStatement.executeQuery()) {
                if(!resultSet.next()) {
                    System.out.println("No session found for the given refresh token");
                    return null;
                }

                Map<String, Object> result = new HashMap<>();
                result.put("user_id", resultSet.getInt(1));
                result.put("username", resultSet.getString(2));

                return result;
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error pulling session data");
            return null;
        }
    }

    public static boolean deleteSession(String refreshToken) {
        String sql = "DELETE FROM sessions WHERE refresh_token = ?";

        Connection connection = Database.getDatabase();
        try(PreparedStatement preparedStatement = connection.prepareStatement(sql)) {
            preparedStatement.setString(1, PasswordHelper.hashToken(refreshToken));

            return preparedStatement.executeUpdate() > 0;
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error deleting session");
            return false;
        }
    }
}
