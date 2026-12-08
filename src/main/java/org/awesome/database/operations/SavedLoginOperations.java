package org.awesome.database.operations;

import org.awesome.database.Database;
import org.awesome.database.modals.SavedLoginModal;
import org.awesome.util.PasswordHelper;

import java.security.SecureRandom;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.util.Base64;

public class SavedLoginOperations {
    private static final SecureRandom random = new SecureRandom();

    public static String createSavedLogin(String schema, int userId) {
        byte[] bytes = new byte[32];
        random.nextBytes(bytes);
        String token = Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);

        String sql = "INSERT INTO saved_logins (user_id, token) VALUES (?, ?)";
        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);
            statement.setString(2, PasswordHelper.hashToken(token));
            statement.executeUpdate();

            return token;
        } catch(Exception error) {
            System.out.println(error);
            System.out.println("Error adding a saved login");

            return null;
        }
    }

    public static boolean consumeSavedLogin(String schema, int userId, String token) {
        String sql = """
            DELETE FROM saved_logins
            WHERE user_id = ? AND token = ? AND created_at > NOW() - make_interval(days => ?);
        """;

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);
            statement.setString(2, PasswordHelper.hashToken(token));
            statement.setInt(3, SavedLoginModal.SAVED_LOGIN_DAYS);

            return statement.executeUpdate() > 0;
        } catch(Exception error) {
            System.out.println(error);
            System.out.println("Error checking a saved login");

            return false;
        }
    }

    public static void deleteSavedLogin(String schema, String token) {
        String sql = "DELETE FROM saved_logins WHERE token = ?";

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setString(1, PasswordHelper.hashToken(token));
            statement.executeUpdate();
        } catch(Exception error) {
            System.out.println(error);
            System.out.println("Error deleting a saved login");
        }
    }
}
