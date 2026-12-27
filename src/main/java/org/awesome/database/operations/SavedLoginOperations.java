package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.database.modals.SavedLoginModal;
import org.awesome.util.PasswordHelper;

import java.security.SecureRandom;
import java.util.Base64;

public class SavedLoginOperations {
    private static final SecureRandom random = new SecureRandom();

    public static String createSavedLogin(String schema, int userId) {
        byte[] bytes = new byte[32];
        random.nextBytes(bytes);
        String token = Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);

        int added = Query.update(schema, "INSERT INTO saved_logins (user_id, token) VALUES (?, ?)", userId, PasswordHelper.hashToken(token));
        if(added < 0) {
            return null;
        }

        return token;
    }

    public static boolean consumeSavedLogin(String schema, int userId, String token) {
        String sql = "DELETE FROM saved_logins WHERE user_id = ? AND token = ? AND created_at > NOW() - make_interval(days => ?)";

        return Query.update(schema, sql, userId, PasswordHelper.hashToken(token), SavedLoginModal.SAVED_LOGIN_DAYS) > 0;
    }

    public static void deleteOtherSavedLogins(String schema, int userId, String token) {
        Query.update(schema, "DELETE FROM saved_logins WHERE user_id = ? AND token <> ?", userId, PasswordHelper.hashToken(token));
    }

    public static void deleteSavedLogin(String schema, String token) {
        Query.update(schema, "DELETE FROM saved_logins WHERE token = ?", PasswordHelper.hashToken(token));
    }
}
