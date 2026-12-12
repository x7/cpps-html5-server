package org.awesome.database.operations;

import org.awesome.database.Database;
import org.awesome.database.modals.SessionModal;
import org.awesome.util.PasswordHelper;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

public class SessionOperations {
    public static boolean addSession(String schema, int userId, String username, String refreshToken) {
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
        } catch(Exception error) {
            System.out.println(error);
            System.out.println("Error adding a value to sessions table");

            return false;
        }
    }

    public static String consumeSession(String schema, String refreshToken) {
        String sql = """
            DELETE FROM sessions
            WHERE refresh_token = ? AND created_at > NOW() - make_interval(days => ?)
            RETURNING username;
        """;

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setString(1, PasswordHelper.hashToken(refreshToken));
            statement.setInt(2, SessionModal.SESSION_DAYS);

            try(ResultSet resultSet = statement.executeQuery()) {
                if(!resultSet.next()) {
                    return null;
                }

                return resultSet.getString(1);
            }
        } catch(Exception error) {
            System.out.println(error);
            System.out.println("Error reading session");

            return null;
        }
    }
}
