package org.awesome.database.operations;

import org.awesome.database.Database;
import org.awesome.database.Query;
import org.awesome.dto.PenguinData;
import org.awesome.util.PasswordHelper;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public class PenguinOperations {
    public static final String DISPLAY_NAME = "CASE WHEN username_verified = 1 THEN COALESCE(display_name, username) ELSE 'P' || id END";
    private static final int RESEND_SECONDS = 60;
    private static final int RESET_MINUTES = 60;

    public static PenguinData getPenguinByUsername(String schema, String username) {
        List<PenguinData> penguins = getPenguins(schema, "WHERE LOWER(username) = LOWER(?)", username);

        return penguins.isEmpty() ? null : penguins.getFirst();
    }

    static List<PenguinData> getPenguins(String schema, String filter, Object... values) {
        String sql = """
            SELECT id, username, password, email_address, color, coins, head, face, neck, body, hand, feet, pin, background, membership, membership_badge_status, email_verified, username_verified, %s AS display_name
            FROM penguins %s
        """.formatted(DISPLAY_NAME, filter);

        return Query.getAll(schema, sql, PenguinOperations::readPenguin, values);
    }

    private static PenguinData readPenguin(ResultSet row) throws SQLException {
        Map<String, Integer> items = new LinkedHashMap<>();
        for(String slot : PenguinData.ITEM_SLOTS) {
            items.put(slot, row.getInt(slot));
        }

        return new PenguinData(
            row.getInt("id"),
            row.getString("username"),
            row.getString("display_name"),
            row.getString("password"),
            row.getString("email_address"),
            row.getInt("color"),
            row.getInt("coins"),
            row.getInt("membership") == 1,
            row.getInt("membership_badge_status"),
            row.getInt("email_verified") == 1,
            row.getInt("username_verified") == 1,
            items
        );
    }

    public static int getPenguinAge(String schema, String username) {
        return Query.getInt(schema, "SELECT CURRENT_DATE - created_at::date FROM penguins WHERE LOWER(username) = LOWER(?)", 0, username);
    }

    public static boolean isModerator(String schema, String username) {
        return Query.getInt(schema, "SELECT moderator FROM penguins WHERE LOWER(username) = LOWER(?)", 0, username) == 1;
    }

    public static boolean createPenguin(String schema, String username, String password, String email, int color, boolean emailVerified) {
        String sql = """
            INSERT INTO penguins (username, password, email_address, color, email_verified, username_verified, completed_intro)
            SELECT ?, ?, ?, ?, ?, 0, ? WHERE NOT EXISTS (SELECT 1 FROM penguins WHERE LOWER(email_address) = LOWER(?))
        """;

        boolean completedIntro = !Database.MODERN.equals(schema);

        return Query.update(schema, sql, username, PasswordHelper.hashPassword(password), email, color, emailVerified ? 1 : 0, completedIntro, email) > 0;
    }

    public static boolean isEmailTaken(String schema, String email) {
        return Query.getInt(schema, "SELECT COUNT(*) FROM penguins WHERE LOWER(email_address) = LOWER(?)", 1, email) > 0;
    }

    public static boolean setPassword(String schema, int userId, String password) {
        return Query.update(schema, "UPDATE penguins SET password = ?, reset_code = NULL WHERE id = ?", PasswordHelper.hashPassword(password), userId) > 0;
    }

    public static boolean setEmail(String schema, int userId, String email) {
        return Query.update(schema, "UPDATE penguins SET email_address = ?, pending_email = NULL, reset_code = NULL WHERE id = ?", email, userId) > 0;
    }

    public static boolean setActivationCode(String schema, String username, String code, String pendingEmail) {
        String sql = """
            UPDATE penguins SET activation_code = ?, activation_sent_at = NOW(), pending_email = ?
            WHERE LOWER(username) = LOWER(?) AND (activation_sent_at IS NULL OR activation_sent_at < NOW() - make_interval(secs => ?))
        """;

        return Query.update(schema, sql, code, pendingEmail, username, RESEND_SECONDS) > 0;
    }

    public static String activatePenguin(String schema, String code) {
        String sql = """
            UPDATE penguins SET email_verified = 1, email_address = COALESCE(pending_email, email_address), pending_email = NULL, reset_code = NULL
            WHERE activation_code = ? AND NOT EXISTS (SELECT 1 FROM penguins other WHERE LOWER(other.email_address) = LOWER(penguins.pending_email))
            RETURNING username
        """;

        return Query.getFirst(schema, sql, row -> row.getString(1), code);
    }

    public static boolean isEmailChange(String schema, String code) {
        return Query.getInt(schema, "SELECT COUNT(*) FROM penguins WHERE activation_code = ? AND pending_email IS NOT NULL", 0, code) > 0;
    }

    public static boolean setResetCode(String schema, int userId, String code) {
        String sql = """
            UPDATE penguins SET reset_code = ?, reset_sent_at = NOW()
            WHERE id = ? AND (reset_sent_at IS NULL OR reset_sent_at < NOW() - make_interval(secs => ?))
        """;

        return Query.update(schema, sql, code, userId, RESEND_SECONDS) > 0;
    }

    public static String getResetUsername(String schema, String code) {
        String sql = "SELECT username FROM penguins WHERE reset_code = ? AND reset_sent_at > NOW() - make_interval(mins => ?)";

        return Query.getFirst(schema, sql, row -> row.getString(1), code, RESET_MINUTES);
    }

    public static int resetPassword(String schema, String code, String password) {
        String sql = """
            UPDATE penguins SET password = ?, reset_code = NULL, activation_code = NULL, pending_email = NULL, email_verified = 1
            WHERE reset_code = ? AND reset_sent_at > NOW() - make_interval(mins => ?)
            RETURNING id
        """;

        return Query.getInt(schema, sql, 0, PasswordHelper.hashPassword(password), code, RESET_MINUTES);
    }

    public static boolean isUsernameDenied(String schema, int userId) {
        return Query.getInt(schema, "SELECT username_denied FROM penguins WHERE id = ?", 0, userId) == 1;
    }

    public static boolean changeDeniedUsername(String schema, int userId, String oldUsername, String newUsername) {
        String sql = """
            WITH names AS (SELECT ? AS old_name, ? AS new_name),
            chat AS (UPDATE chat_log SET username = new_name FROM names WHERE LOWER(username) = LOWER(old_name)),
            warnings AS (UPDATE chat_warnings SET username = LOWER(new_name) FROM names WHERE username = LOWER(old_name)),
            log AS (UPDATE moderation_log SET target = new_name FROM names WHERE LOWER(target) = LOWER(old_name))
            UPDATE penguins SET username = new_name, username_denied = 0 FROM names WHERE id = ? AND username_denied = 1
        """;

        return Query.update(schema, sql, oldUsername, newUsername, userId) > 0;
    }

    public static boolean updateItem(String schema, String username, String slot, int itemId) {
        if(!PenguinData.isWearSlot(slot)) {
            return false;
        }

        return Query.update(schema, "UPDATE penguins SET " + slot + " = ? WHERE LOWER(username) = LOWER(?)", itemId, username) > 0;
    }

    public static boolean isNewspaperRead(String schema, int userId) {
        return Query.getInt(schema, "SELECT COUNT(*) FROM penguins WHERE id = ? AND newspaper_read", 1, userId) > 0;
    }

    public static void setNewspaperRead(String schema, int userId) {
        Query.update(schema, "UPDATE penguins SET newspaper_read = TRUE WHERE id = ?", userId);
    }

    public static int addCoins(String schema, int userId, int amount) {
        return Query.getInt(schema, "UPDATE penguins SET coins = coins + ? WHERE id = ? RETURNING coins", -1, amount, userId);
    }

    public static int spendCoins(String schema, int userId, int cost) {
        return Query.getInt(schema, "UPDATE penguins SET coins = coins - ? WHERE id = ? AND coins >= ? RETURNING coins", -1, cost, userId, cost);
    }

    public static LocalDate getLastPaycheck(String schema, int userId) {
        return Query.getFirst(schema, "SELECT last_paycheck FROM penguins WHERE id = ?", row -> row.getObject(1, LocalDate.class), userId);
    }

    public static boolean payMonths(String schema, int userId, LocalDate lastPaid, LocalDate payday, int coins) {
        String sql = "UPDATE penguins SET coins = coins + ?, last_paycheck = ? WHERE id = ? AND last_paycheck = ?";

        return Query.update(schema, sql, coins, payday, userId, lastPaid) > 0;
    }

    public static int getEpfMedals(String schema, int userId) {
        return Query.getInt(schema, "SELECT epf_medals FROM penguins WHERE id = ?", 0, userId);
    }

    public static int getEpfCareerMedals(String schema, int userId) {
        return Query.getInt(schema, "SELECT epf_career_medals FROM penguins WHERE id = ?", 0, userId);
    }

    public static void addEpfMedals(String schema, int userId, int amount) {
        Query.update(schema, "UPDATE penguins SET epf_medals = epf_medals + ?, epf_career_medals = epf_career_medals + ? WHERE id = ?", amount, amount, userId);
    }

    // TODO: getPenguinById, updatePenguin, deletePenguin and getAllPenguins
}
